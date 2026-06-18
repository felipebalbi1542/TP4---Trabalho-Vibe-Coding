import { NextResponse } from "next/server";
import { readDb } from "@/lib/db";

export async function POST(request: Request) {
  const body = await request.json();
  const emailOrPhone = String(body.emailOrPhone ?? "").trim().toLowerCase();
  const password = String(body.password ?? "");
  const db = await readDb();
  const user = db.users.find(
    (candidate) => candidate.email === emailOrPhone && candidate.password === password,
  );

  if (!user && db.users.length > 0) {
    return NextResponse.json({ message: "Login invalido" }, { status: 401 });
  }

  return NextResponse.json(
    user ?? {
      id: "demo",
      establishmentName: "Padaria do Francisco",
      email: emailOrPhone || "demo@ecoprato.com",
      location: "Centro",
    },
  );
}
