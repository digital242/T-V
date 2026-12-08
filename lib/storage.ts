import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { randomUUID } from "node:crypto";

const enabled = () => Boolean(process.env.S3_BUCKET && process.env.S3_ACCESS_KEY_ID && process.env.S3_SECRET_ACCESS_KEY);

let client: S3Client | null = null;
function s3() {
  if (!client) {
    client = new S3Client({
      region: process.env.S3_REGION || "auto",
      endpoint: process.env.S3_ENDPOINT || undefined,
      forcePathStyle: Boolean(process.env.S3_ENDPOINT),
      credentials: { accessKeyId: process.env.S3_ACCESS_KEY_ID!, secretAccessKey: process.env.S3_SECRET_ACCESS_KEY! },
    });
  }
  return client;
}

export type StoredFile = { name: string; size: number; url?: string; content?: Buffer; type: string };

/** Uploads files to S3-compatible object storage when configured; otherwise returns buffers for email attachment. */
export async function storeFiles(files: File[], prefix: string): Promise<StoredFile[]> {
  const out: StoredFile[] = [];
  for (const f of files) {
    const buf = Buffer.from(await f.arrayBuffer());
    const safe = f.name.replace(/[^\w.\-]+/g, "_").slice(-120);
    if (enabled()) {
      const key = `${prefix}/${randomUUID()}-${safe}`;
      await s3().send(new PutObjectCommand({ Bucket: process.env.S3_BUCKET!, Key: key, Body: buf, ContentType: f.type || "application/octet-stream" }));
      const base = (process.env.S3_PUBLIC_BASE_URL || "").replace(/\/$/, "");
      out.push({ name: f.name, size: f.size, type: f.type, url: base ? `${base}/${key}` : `s3://${process.env.S3_BUCKET}/${key}` });
    } else {
      out.push({ name: f.name, size: f.size, type: f.type, content: buf });
    }
  }
  return out;
}
