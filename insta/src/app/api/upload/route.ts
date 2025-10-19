import { NextResponse } from "next/server";
import { saveFileToUploads } from "@/lib/upload";

export const runtime = "nodejs"; // ensure fs available
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const contentType = req.headers.get("content-type") || "";
    if (!contentType.includes("multipart/form-data")) {
      return NextResponse.json({ error: "Invalid content-type" }, { status: 400 });
    }

    const form = await req.formData();
    const file = form.get("file");
    if (!file || !(file instanceof File)) {
      return NextResponse.json({ error: "File missing" }, { status: 400 });
    }

    const stream: AsyncIterable<Uint8Array | Buffer> = (file as unknown as {
      stream: () => AsyncIterable<Uint8Array | Buffer>;
    }).stream();
    const url = await saveFileToUploads(file.name, stream);
    return NextResponse.json({ url });
  } catch (e) {
    return NextResponse.json({ error: "Upload failed" }, { status: 500 });
  }
}
