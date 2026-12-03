import { NextResponse } from "next/server";

import {
  SESSION_COOKIE,
  SESSION_MAX_AGE,
  checkPassword,
  createSessionToken,
} from "@/lib/admin-auth";

export async function POST(request: Request) {
  if (!process.env.ADMIN_PASSWORD) {
    return NextResponse.json(
      { error: "Server sozlanmagan: ADMIN_PASSWORD kiritilmagan." },
      { status: 500 }
    );
  }

  let password = "";

  try {
    const body = (await request.json()) as { password?: unknown };
    password = typeof body.password === "string" ? body.password : "";
  } catch {
    return NextResponse.json({ error: "So‘rov noto‘g‘ri." }, { status: 400 });
  }

  if (!(await checkPassword(password))) {
    // Brute-force'ni sekinlashtirish uchun.
    await new Promise((resolve) => setTimeout(resolve, 1000));

    return NextResponse.json({ error: "Parol noto‘g‘ri." }, { status: 401 });
  }

  const token = await createSessionToken();

  if (!token) {
    return NextResponse.json({ error: "Sessiya yaratilmadi." }, { status: 500 });
  }

  const response = NextResponse.json({ ok: true });

  response.cookies.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });

  return response;
}
