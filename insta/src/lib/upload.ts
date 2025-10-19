import { randomBytes } from "crypto";
import { createWriteStream } from "fs";
import { mkdir, stat } from "fs/promises";
import path from "path";

export async function saveFileToUploads(
  originalName: string,
  input: AsyncIterable<Uint8Array | Buffer>
): Promise<string> {
  const ext = path.extname(originalName) || ".jpg";
  const fileName = `${Date.now()}-${randomBytes(6).toString("hex")}${ext}`;
  const uploadsDir = path.join(process.cwd(), "public", "uploads");

  try {
    await stat(uploadsDir);
  } catch {
    await mkdir(uploadsDir, { recursive: true });
  }

  const filePath = path.join(uploadsDir, fileName);
  const writeStream = createWriteStream(filePath);
  for await (const chunk of input) {
    writeStream.write(chunk);
  }
  writeStream.end();

  return `/uploads/${fileName}`;
}
