import { NextResponse } from "next/server";
import { createId, readDb, User, writeDb } from "@/lib/db";

export async function POST(request: Request) {
  const body = await request.json();
  const db = await readDb();
  const email = String(body.email ?? "").trim().toLowerCase();

  if (!email || !body.password) {
    return NextResponse.json({ message: "E-mail e senha sao obrigatorios" }, { status: 400 });
  }

  const existingUser = db.users.find((user) => user.email === email);

  if (existingUser) {
    return NextResponse.json(existingUser);
  }

  const user: User = {
    id: createId(),
    establishmentName: String(body.establishmentName ?? "Estabelecimento"),
    email,
    location: String(body.location ?? "Local nao informado"),
    password: String(body.password),
  };

  db.users.unshift(user);
  await writeDb(db);

  return NextResponse.json(user, { status: 201 });
}
