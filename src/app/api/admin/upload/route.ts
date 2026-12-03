import { NextResponse } from "next/server";

import { createBlob } from "@/lib/github";

const MAX_BYTES = 4 * 1024 * 1024; // Vercel so‘rov limiti ~4.5 MB
const TYPES = ["image/png", "image/jpeg", "image/webp"];

export async function POST(request: Request) {
  try {
    const form = await request.formData();
    const file = form.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "Fayl topilmadi." }, { status: 400 });
    }

    if (!TYPES.includes(file.type)) {
      return NextResponse.json(
        { error: "Faqat PNG, JPG yoki WEBP." },
        { status: 400 }
      );
    }

    if (file.size > MAX_BYTES) {
      return NextResponse.json(
        { error: "Rasm hajmi 4 MB dan oshmasligi kerak." },
        { status: 413 }
      );
    }

    const sha = await createBlob(Buffer.from(await file.arrayBuffer()));

    return NextResponse.json({ sha });
  } catch (problem) {
    return NextResponse.json(
      {
        error:
          problem instanceof Error ? problem.message : "Yuklashda xatolik.",
      },
      { status: 500 }
    );
  }
}
