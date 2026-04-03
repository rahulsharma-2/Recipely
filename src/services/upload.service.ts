import { uploadToS3, deleteFromS3 } from '../lib/s3';

export async function uploadFile(
  key: string,
  body: Buffer | Uint8Array,
  contentType: string
): Promise<string> {
  return uploadToS3(key, body, contentType);
}

export async function deleteFile(key: string): Promise<void> {
  return deleteFromS3(key);
}
