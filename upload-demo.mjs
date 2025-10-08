import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
import { readFileSync } from 'fs';

const s3Client = new S3Client({
  region: 'us-east-1',
  endpoint: 'https://rmnmlaorcn-eyevinnmedia.minio-minio.auto.prod.osaas.io',
  credentials: {
    accessKeyId: 'eyevinn',
    secretAccessKey: 'eyevinn2024secure!',
  },
  forcePathStyle: true,
});

const videoBuffer = readFileSync('/tmp/bunny_1min.mp4');

const command = new PutObjectCommand({
  Bucket: 'eyevinn-media',
  Key: 'demo/big-buck-bunny-1min.mp4',
  Body: videoBuffer,
  ContentType: 'video/mp4',
});

try {
  await s3Client.send(command);
  console.log('Video uploaded successfully!');
  console.log('URL: https://rmnmlaorcn-eyevinnmedia.minio-minio.auto.prod.osaas.io/eyevinn-media/demo/big-buck-bunny-1min.mp4');
} catch (error) {
  console.error('Upload failed:', error);
}
