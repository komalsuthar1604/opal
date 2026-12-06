import 'server-only'
import { S3Client, GetObjectCommand } from '@aws-sdk/client-s3'
import { getSignedUrl } from '@aws-sdk/s3-request-presigner'

// Backblaze B2 connection
export const b2 = new S3Client({
  endpoint: process.env.B2_ENDPOINT!,
  region: process.env.B2_REGION!,
  credentials: {
    accessKeyId: process.env.B2_KEY_ID!,
    secretAccessKey: process.env.B2_APPLICATION_KEY!,
  },
  forcePathStyle: true,
})

// Bucket name
export const bucketName = process.env.B2_BUCKET_NAME!

// Generate signed URL for video playback
export async function getVideoUrl(source: string) {
  const command = new GetObjectCommand({
    Bucket: bucketName,
    Key: source,
  })

  return await getSignedUrl(b2, command, {
    expiresIn: 3600,
  })
}