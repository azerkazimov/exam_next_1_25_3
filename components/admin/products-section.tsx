"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

export type ProductItem = {
  id: string;
  name: string;
  price: number;
  description: string;
};

const emptyForm = { name: "", price: "", description: "" };

export function ProductsSection({ products }: { products: ProductItem[] }) {
  const router = useRouter();
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const response = await fetch(editingId ? `/api/products/${editingId}` : "/api/products", {
      method: editingId ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    if (!response.ok) {
      const body = await response.json().catch(() => null);
      setError(body?.error ?? "Could not save");
      return;
    }

    setForm(emptyForm);
    setEditingId(null);
    router.refresh();
  }

  async function onDelete(id: string) {
    setError("");
    const response = await fetch(`/api/products/${id}`, { method: "DELETE" });
    if (!response.ok) {
      setError("Sign in first");
      return;
    }
    if (editingId === id) {
      setForm(emptyForm);
      setEditingId(null);
    }
    router.refresh();
  }

  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-xl">Products</h2>
      <form onSubmit={onSubmit} className="flex flex-col gap-2">
        <input
          value={form.name}
          onChange={(event) => setForm({ ...form, name: event.target.value })}
          placeholder="Name"
          className="border px-3 py-2"
        />
        <input
          value={form.price}
          onChange={(event) => setForm({ ...form, price: event.target.value })}
          placeholder="Price"
          type="number"
          step="0.01"
          className="border px-3 py-2"
        />
        <input
          value={form.description}
          onChange={(event) => setForm({ ...form, description: event.target.value })}
          placeholder="Description"
          className="border px-3 py-2"
        />
        <button type="submit" className="border px-3 py-2">
          {editingId ? "Save" : "Add"}
        </button>
      </form>
      {error ? <p className="text-sm text-red-600">{error}</p> : null}
      <ul className="flex flex-col gap-3">
        {products.map((product) => (
          <li key={product.id} className="flex items-center justify-between gap-3 border px-3 py-2">
            <div>
              <p>{product.name}</p>
              <p className="text-sm">${product.price}</p>
              {product.description ? <p className="text-sm">{product.description}</p> : null}
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                className="border px-3 py-1"
                onClick={() => {
                  setEditingId(product.id);
                  setForm({
                    name: product.name,
                    price: String(product.price),
                    description: product.description,
                  });
                }}
              >
                Edit
              </button>
              <button type="button" className="border px-3 py-1" onClick={() => onDelete(product.id)}>
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
