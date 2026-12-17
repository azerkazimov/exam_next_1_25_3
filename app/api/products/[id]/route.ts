import { NextResponse } from "next/server";

// Изменение и удаление одного продукта.
// id приходит из адреса /api/products/[id].
// Запросы к базе пишут здесь, когда модель уже есть в prisma/schema.prisma.

export async function PATCH() {
  return NextResponse.json(
    { error: "Write the model in prisma/schema.prisma first" },
    { status: 501 },
  );
}

export async function DELETE() {
  return NextResponse.json(
    { error: "Write the model in prisma/schema.prisma first" },
    { status: 501 },
  );
}
