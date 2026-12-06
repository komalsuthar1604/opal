const express = require("express");
const cors = require("cors");
const { Server } = require("socket.io");
const fs = require("fs");
const http = require("http");
const dotenv = require("dotenv");
const axios = require("axios");
const path = require("path");
const crypto = require("crypto");

const { S3Client } = require("@aws-sdk/client-s3");
const { Upload } = require("@aws-sdk/lib-storage");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const server = http.createServer(app);

// Backblaze configuration
const b2 = new S3Client({
  endpoint: process.env.B2_ENDPOINT,
  region: process.env.B2_REGION,
  credentials: {
    accessKeyId: process.env.B2_KEY_ID,
    secretAccessKey: process.env.B2_APPLICATION_KEY,
  },
  forcePathStyle: true,
});

// Socket.io configuration
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});

// Health check
app.get("/", (req, res) => {
  res.json({
    message: "Opal Express Backend is running",
  });
});

// Temporary upload directory
const uploadDir = path.join(__dirname, "temp_upload");

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

io.on("connection", (socket) => {
  console.log("Socket connected:", socket.id);

  const recordings = new Map();
  let pending = Promise.resolve();

  socket.emit("connected");

  // Receive video chunks
  socket.on("video-chunks", (data) => {
    pending = pending.then(async () => {
      try {
        const filename = data.filename;

        if (
          typeof filename !== "string" ||
          !/^[a-zA-Z0-9_-]+\.webm$/.test(filename)
        ) {
          throw new Error("Invalid filename");
        }

        let recording = recordings.get(filename);

        if (!recording) {
          recording = {
            filePath: path.join(
              uploadDir,
              crypto.randomUUID() + ".webm"
            ),
            failed: false,
          };

          recordings.set(filename, recording);
        }

        try {
          const buffer = Buffer.from(data.chunks);

          await fs.promises.appendFile(
            recording.filePath,
            buffer
          );

          console.log("Chunk saved:", filename);
        } catch (error) {
          recording.failed = true;
          throw error;
        }

      } catch (error) {
        console.error("Chunk error:", error.message);

        socket.emit("upload-error", {
          message: "Failed to save video chunk",
        });
      }
    });
  });

  // Process and upload video
  socket.on("process-video", (data) => {
    pending = pending.then(async () => {
      try {
        const filename = data.filename;
        const recording = recordings.get(filename);

        if (
          !recording ||
          recording.failed ||
          !fs.existsSync(recording.filePath)
        ) {
          throw new Error("Video file missing or incomplete");
        }

        const filePath = recording.filePath;

        console.log("Processing video:", filename);

        // Notify Next.js that processing has started
        const processing = await axios.post(
          `${process.env.NEXT_API_HOST}recording/${data.userId}/processing`,
          { filename }
        );

        if (processing.data.status !== 200) {
          throw new Error("Failed to start processing");
        }

        // Upload video to Backblaze
        const upload = new Upload({
          client: b2,
          params: {
            Bucket: process.env.B2_BUCKET_NAME,
            Key: filename,
            Body: fs.createReadStream(filePath),
            ContentType: "video/webm",
          },
        });

        await upload.done();

        console.log("Video uploaded to Backblaze:", filename);

        // Notify Next.js that upload is complete
        const complete = await axios.post(
          `${process.env.NEXT_API_HOST}recording/${data.userId}/complete`,
          { filename }
        );

        if (complete.data.status !== 200) {
          throw new Error("Failed to complete processing");
        }

        // Delete temporary file
        await fs.promises.unlink(filePath);

        recordings.delete(filename);

        console.log("Temporary file deleted:", filename);

        socket.emit("upload-success", {
          filename,
        });

      } catch (error) {
        console.error("Processing error:", error.message);

        socket.emit("upload-error", {
          message: "Video processing failed",
        });
      }
    });
  });

  socket.on("disconnect", () => {
    console.log("Socket disconnected:", socket.id);

    pending = pending.then(async () => {
      for (const recording of recordings.values()) {
        await fs.promises.unlink(recording.filePath)
          .catch(() => {});
      }

      recordings.clear();
    });
  });
});

process.on("unhandledRejection", (error) => {
  console.error("Unhandled Rejection:", error);
});

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});