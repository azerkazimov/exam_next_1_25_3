import { NextResponse } from "next/server";

// Список и создание продукта.
// После модели в prisma/schema.prisma здесь вызывают prisma из lib/prisma.ts.

export async function GET() {
  return NextResponse.json([]);
}

export async function POST() {
  return NextResponse.json(
    { error: "Write the model in prisma/schema.prisma first" },
    { status: 501 },
  );
}
