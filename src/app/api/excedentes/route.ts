import { NextResponse } from "next/server";
import { createId, readDb, SurplusItem, writeDb } from "@/lib/db";

export async function GET() {
  const db = await readDb();
  return NextResponse.json(db.surplusItems);
}

export async function POST(request: Request) {
  const body = await request.json();
  const db = await readDb();

  const item: SurplusItem = {
    id: createId(),
    name: String(body.name ?? "Novo excedente"),
    quantity: Number(body.quantity ?? 0),
    unit: String(body.unit ?? "unidades"),
    price: String(body.price ?? "R$ 0,00"),
    deadline: String(body.deadline ?? "Retirada hoje"),
    storage: String(body.storage ?? "Conservacao nao informada"),
    status: "Publicado",
  };

  db.surplusItems.unshift(item);
  db.history.unshift(`Produto publicado: ${item.name} - ${item.quantity} ${item.unit}`);
  await writeDb(db);

  return NextResponse.json(item, { status: 201 });
}
