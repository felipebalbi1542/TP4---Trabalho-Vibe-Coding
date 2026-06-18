import { readFile, writeFile } from "fs/promises";
import path from "path";

export type SurplusStatus =
  | "Publicado"
  | "Poucas unidades"
  | "Reservas abertas"
  | "Reservado"
  | "Aguardando retirada"
  | "Retirado"
  | "Cancelado"
  | "Expirado"
  | "Vendido";

export type SurplusItem = {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  price: string;
  deadline: string;
  storage: string;
  status: SurplusStatus;
};

export type Reservation = {
  id: string;
  surplusId: string;
  productName: string;
  quantity: number;
  status: "Reservado" | "Aguardando retirada" | "Retirado" | "Cancelado" | "Expirado";
  createdAt: string;
};

export type Donation = {
  id: string;
  food: string;
  ngo: string;
  quantity: string;
  pickupTime: string;
  createdAt: string;
};

export type User = {
  id: string;
  establishmentName: string;
  email: string;
  location: string;
  password: string;
};

export type Database = {
  surplusItems: SurplusItem[];
  reservations: Reservation[];
  donations: Donation[];
  users: User[];
  history: string[];
};

const dbPath = path.join(process.cwd(), "data", "ecoprato-db.json");

export async function readDb(): Promise<Database> {
  const content = await readFile(dbPath, "utf-8");
  return JSON.parse(content) as Database;
}

export async function writeDb(data: Database) {
  await writeFile(dbPath, `${JSON.stringify(data, null, 2)}\n`, "utf-8");
}

export function createId() {
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}
