import { NextResponse } from "next/server";
import { createId, Donation, readDb, writeDb } from "@/lib/db";

export async function GET() {
  const db = await readDb();
  return NextResponse.json(db.donations);
}

export async function POST(request: Request) {
  const body = await request.json();
  const db = await readDb();

  const donation: Donation = {
    id: createId(),
    food: String(body.food ?? "Alimento nao informado"),
    ngo: String(body.ngo ?? "ONG nao informada"),
    quantity: String(body.quantity ?? "Quantidade nao informada"),
    pickupTime: String(body.pickupTime ?? "Horario nao informado"),
    createdAt: new Date().toISOString(),
  };

  db.donations.unshift(donation);
  db.history.unshift(`Doacao registrada: ${donation.quantity} de ${donation.food} para ${donation.ngo}`);
  await writeDb(db);

  return NextResponse.json(donation, { status: 201 });
}
