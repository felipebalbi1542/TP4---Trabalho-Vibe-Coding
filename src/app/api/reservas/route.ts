import { NextResponse } from "next/server";
import { createId, Reservation, readDb, writeDb } from "@/lib/db";

export async function GET() {
  const db = await readDb();
  return NextResponse.json(db.reservations);
}

export async function POST(request: Request) {
  const body = await request.json();
  const surplusId = String(body.surplusId ?? "");
  const quantity = Number(body.quantity ?? 1);
  const db = await readDb();
  const item = db.surplusItems.find((surplus) => surplus.id === surplusId);

  if (!item) {
    return NextResponse.json({ message: "Excedente nao encontrado" }, { status: 404 });
  }

  if (item.quantity < quantity || item.quantity <= 0) {
    return NextResponse.json({ message: "Quantidade indisponivel" }, { status: 400 });
  }

  item.quantity -= quantity;
  item.status = item.quantity === 0 ? "Reservado" : "Aguardando retirada";

  const reservation: Reservation = {
    id: createId(),
    surplusId,
    productName: item.name,
    quantity,
    status: "Reservado",
    createdAt: new Date().toISOString(),
  };

  db.reservations.unshift(reservation);
  db.history.unshift(`Reserva concluida: ${item.name} - ${quantity} ${item.unit}`);
  await writeDb(db);

  return NextResponse.json({ reservation, item }, { status: 201 });
}
