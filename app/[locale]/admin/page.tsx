import { ProductsSection } from "@/components/admin/products-section";

export default function AdminPage() {
  // Когда модель будет в prisma/schema.prisma, список читают здесь:
  // const products = await prisma.product.findMany()
  // и передают в ProductsSection.

  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-6 p-8">
      <h1 className="text-3xl">Admin</h1>
      <ProductsSection products={[]} />
    </main>
  );
}
