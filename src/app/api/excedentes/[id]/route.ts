import { NextResponse } from "next/server";
import { readDb, SurplusStatus, writeDb } from "@/lib/db";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function PATCH(request: Request, context: RouteContext) {
  const { id } = await context.params;
  const body = await request.json();
  const db = await readDb();
  const item = db.surplusItems.find((surplus) => surplus.id === id);

  if (!item) {
    return NextResponse.json({ message: "Excedente nao encontrado" }, { status: 404 });
  }

  if (body.quantity !== undefined) item.quantity = Number(body.quantity);
  if (body.price !== undefined) item.price = String(body.price);
  if (body.status !== undefined) item.status = String(body.status) as SurplusStatus;
  if (body.name !== undefined) item.name = String(body.name);
  if (body.deadline !== undefined) item.deadline = String(body.deadline);
  if (body.storage !== undefined) item.storage = String(body.storage);

  db.history.unshift(`Excedente atualizado: ${item.name} - ${item.status}`);
  await writeDb(db);

  return NextResponse.json(item);
}

export async function DELETE(_request: Request, context: RouteContext) {
  const { id } = await context.params;
  const db = await readDb();
  const item = db.surplusItems.find((surplus) => surplus.id === id);

  if (!item) {
    return NextResponse.json({ message: "Excedente nao encontrado" }, { status: 404 });
  }

  db.surplusItems = db.surplusItems.filter((surplus) => surplus.id !== id);
  db.history.unshift(`Excedente removido: ${item.name}`);
  await writeDb(db);

  return NextResponse.json({ message: "Excedente removido" });
}
