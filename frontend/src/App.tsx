import { FormEvent, useEffect, useState } from "react";

type Product = {
  id: number;
  name: string;
  price: number;
  createdAt: string;
};

type ProductForm = {
  name: string;
  price: string;
};

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:5000";

function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [form, setForm] = useState<ProductForm>({ name: "", price: "" });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadProducts();
  }, []);

  async function loadProducts() {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${apiBaseUrl}/api/products`);

      if (!response.ok) {
        throw new Error("Ürünler alınamadı.");
      }

      const data = (await response.json()) as Product[];
      setProducts(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Beklenmeyen bir hata oluştu.");
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!form.name.trim() || !form.price.trim()) {
      setError("Ürün adı ve fiyat alanları boş bırakılamaz.");
      return;
    }

    try {
      setError("");

      const response = await fetch(`${apiBaseUrl}/api/products`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: form.name,
          price: Number(form.price)
        })
      });

      if (!response.ok) {
        throw new Error("Ürün eklenemedi.");
      }

      const createdProduct = (await response.json()) as Product;
      setProducts((currentProducts) => [...currentProducts, createdProduct]);
      setForm({ name: "", price: "" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Beklenmeyen bir hata oluştu.");
    }
  }

  async function deleteProduct(id: number) {
    try {
      setError("");

      const response = await fetch(`${apiBaseUrl}/api/products/${id}`, {
        method: "DELETE"
      });

      if (!response.ok) {
        throw new Error("Ürün silinemedi.");
      }

      setProducts((currentProducts) => currentProducts.filter((product) => product.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Beklenmeyen bir hata oluştu.");
    }
  }

  return (
    <main className="min-h-screen px-6 py-10 text-slate-900">
      <section className="mx-auto max-w-4xl">
        <div className="mb-8">
          <p className="text-sm font-medium text-blue-600">Intern POC</p>
          <h1 className="mt-2 text-3xl font-bold">Product Management</h1>
          <p className="mt-3 max-w-2xl text-slate-600">
            React frontend ve .NET Web API arasında basit ürün listeleme, ekleme ve silme işlemleri.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mb-8 grid gap-4 rounded-xl bg-white p-5 shadow-sm md:grid-cols-[1fr_180px_auto]">
          <input
            className="rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
            placeholder="Ürün adı"
            value={form.name}
            onChange={(event) => setForm({ ...form, name: event.target.value })}
          />
          <input
            className="rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
            placeholder="Fiyat"
            type="number"
            min="0"
            step="0.01"
            value={form.price}
            onChange={(event) => setForm({ ...form, price: event.target.value })}
          />
          <button className="rounded-lg bg-blue-600 px-5 py-3 font-medium text-white hover:bg-blue-700" type="submit">
            Ekle
          </button>
        </form>

        {error && <div className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-red-700">{error}</div>}

        <div className="rounded-xl bg-white shadow-sm">
          <div className="border-b border-slate-200 px-5 py-4">
            <h2 className="text-lg font-semibold">Ürünler</h2>
          </div>

          {loading ? (
            <p className="px-5 py-6 text-slate-600">Yükleniyor...</p>
          ) : products.length === 0 ? (
            <p className="px-5 py-6 text-slate-600">Henüz ürün bulunmuyor.</p>
          ) : (
            <div className="divide-y divide-slate-200">
              {products.map((product) => (
                <div key={product.id} className="flex items-center justify-between gap-4 px-5 py-4">
                  <div>
                    <p className="font-medium">{product.name}</p>
                    <p className="text-sm text-slate-500">{new Date(product.createdAt).toLocaleDateString("tr-TR")}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-semibold">{product.price.toLocaleString("tr-TR")} TL</span>
                    <button className="rounded-lg border border-slate-300 px-3 py-2 text-sm hover:bg-slate-100" onClick={() => deleteProduct(product.id)}>
                      Sil
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

export default App;
