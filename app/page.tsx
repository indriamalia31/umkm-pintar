
"use client";

import { useState, useEffect } from "react";

const menu = [
  { name: "Dashboard", icon: "▦" },
  { name: "Produk", icon: "□" },
  { name: "Stok Barang", icon: "▤" },
  { name: "Penjualan", icon: "↗" },
  { name: "Keuangan", icon: "◈" },
  { name: "Laporan", icon: "▥" },
  { name: "Promosi AI", icon: "✧" },
];

const transactions = [
  { id: "TRX-001", customer: "Siti Aminah", product: "Paket Sembako", amount: "Rp150.000", status: "Lunas" },
  { id: "TRX-002", customer: "Budi Santoso", product: "Minyak Goreng", amount: "Rp75.000", status: "Lunas" },
  { id: "TRX-003", customer: "Dewi Putri", product: "Beras Premium", amount: "Rp120.000", status: "Menunggu" },
  { id: "TRX-004", customer: "Andi Saputra", product: "Gula Pasir", amount: "Rp45.000", status: "Lunas" },
];

type Product = {
  id: number;
  name: string;
  price: number;
  stock: number;
  category: string;
};
type Sale = {
  id: number;
  productId: number;
  productName: string;
  quantity: number;
  price: number;
  total: number;
  date: string;
};
type Finance = {
  id: number;
  type: "Pemasukan" | "Pengeluaran";
  description: string;
  amount: number;
  date: string;
};

export default function Home() {
  const [active, setActive] = useState("Dashboard");
  const [search, setSearch] = useState("");
  const [products, setProducts] = useState<Product[]>(() => {
  if (typeof window !== "undefined") {
    const savedProducts = localStorage.getItem("umkm-products");
    return savedProducts ? JSON.parse(savedProducts) : [];
  }
  return [];
});
const [sales, setSales] = useState<Sale[]>(() => {
  if (typeof window !== "undefined") {
    const savedSales = localStorage.getItem("umkm-sales");
    return savedSales ? JSON.parse(savedSales) : [];
  }
  return [];
});
const [financeType, setFinanceType] = useState<"Pemasukan" | "Pengeluaran">("Pemasukan");
const [financeDescription, setFinanceDescription] = useState("");
const [financeAmount, setFinanceAmount] = useState("");
const [promoProduct, setPromoProduct] = useState("");
const [promoDescription, setPromoDescription] = useState("");
const [promoPlatform, setPromoPlatform] = useState("");
const [promoResult, setPromoResult] = useState("");
const [finances, setFinances] = useState<Finance[]>(() => {
  if (typeof window !== "undefined") {
    const savedFinances = localStorage.getItem("umkm-finances");
    return savedFinances ? JSON.parse(savedFinances) : [];
  }
  return [];
});
  const [showForm, setShowForm] = useState(false);
  const [productName, setProductName] = useState("");
  const [productPrice, setProductPrice] = useState("");
  const [productStock, setProductStock] = useState("");
  const [productCategory, setProductCategory] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [selectedProduct, setSelectedProduct] = useState("");
  const [saleQuantity, setSaleQuantity] = useState("1");
  useEffect(() => {
  localStorage.setItem("umkm-products", JSON.stringify(products));
}, [products]);
  useEffect(() => {
  localStorage.setItem("umkm-sales", JSON.stringify(sales));
}, [sales]);
useEffect(() => {
  localStorage.setItem("umkm-finances", JSON.stringify(finances));
}, [finances]);

    const resetProductForm = () => {
    setProductName("");
    setProductPrice("");
    setProductStock("");
    setProductCategory("");
    setEditingId(null);
    setShowForm(false);
  };

  const saveProduct = () => {
    if (
      !productName.trim() ||
      !productPrice ||
      !productStock ||
      !productCategory.trim()
    ) {
      alert("Mohon lengkapi semua data produk.");
      return;
    }

    const newProduct: Product = {
      id: editingId ?? Date.now(),
      name: productName.trim(),
      price: Number(productPrice),
      stock: Number(productStock),
      category: productCategory.trim(),
    };

    if (editingId !== null) {
      setProducts((current) =>
        current.map((p) => (p.id === editingId ? newProduct : p))
      );
    } else {
      setProducts((current) => [...current, newProduct]);
    }

    resetProductForm();
  };

  const editProduct = (product: Product) => {
    setProductName(product.name);
    setProductPrice(String(product.price));
    setProductStock(String(product.stock));
    setProductCategory(product.category);
    setEditingId(product.id);
    setShowForm(true);
  };

  const deleteProduct = (id: number) => {
    if (confirm("Apakah kamu yakin ingin menghapus produk ini?")) {
      setProducts((current) => current.filter((p) => p.id !== id));
    }
  };
  const saveSale = () => {
  const product = products.find(
    (p) => p.id === Number(selectedProduct)
  );

  const quantity = Number(saleQuantity);

  if (!product) {
    alert("Silakan pilih produk terlebih dahulu.");
    return;
  }

  if (!Number.isInteger(quantity) || quantity <= 0) {
    alert("Jumlah penjualan tidak valid.");
    return;
  }

  if (quantity > product.stock) {
    alert("Stok produk tidak mencukupi.");
    return;
  }

  const newSale: Sale = {
    id: Date.now(),
    productId: product.id,
    productName: product.name,
    quantity: quantity,
    price: product.price,
    total: product.price * quantity,
    date: new Date().toLocaleString("id-ID"),
  };

  setSales((current) => [...current, newSale]);

  setProducts((current) =>
    current.map((p) =>
      p.id === product.id
        ? { ...p, stock: p.stock - quantity }
        : p
    )
  );

  setSelectedProduct("");
  setSaleQuantity("1");

  alert("Penjualan berhasil disimpan!");
};
const saveFinance = () => {
  const amount = Number(financeAmount);

  if (!financeDescription.trim()) {
    alert("Silakan isi keterangan transaksi.");
    return;
  }

  if (!Number.isFinite(amount) || amount <= 0) {
    alert("Nominal harus lebih dari 0.");
    return;
  }

  const newFinance: Finance = {
    id: Date.now(),
    type: financeType,
    description: financeDescription,
    amount,
    date: new Date().toLocaleString("id-ID"),
  };

  setFinances((current) => [...current, newFinance]);

  setFinanceDescription("");
  setFinanceAmount("");

  alert("Transaksi keuangan berhasil disimpan!");
};
const generatePromo = () => {
  if (!promoProduct.trim()) {
    alert("Silakan isi nama produk.");
    return;
  }

  if (!promoDescription.trim()) {
    alert("Silakan isi keunggulan produk.");
    return;
  }

  if (!promoPlatform) {
    alert("Silakan pilih platform promosi.");
    return;
  }

  const result = `🔥 ${promoProduct} 🔥

${promoDescription}

Yuk, dapatkan produk ${promoProduct} sekarang juga!

Jangan sampai kehabisan. Pesan sekarang melalui ${promoPlatform}!

#UMKM #PromosiProduk #${promoProduct.replace(/\s+/g, "")} #ProdukLokal`;

  setPromoResult(result);
};

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 md:flex">
      <aside className="w-full bg-slate-950 p-5 text-white md:min-h-screen md:w-64 md:shrink-0">
        <div className="mb-8 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500 text-2xl font-bold">
            U
          </div>
          <div>
            <h1 className="text-xl font-bold">UMKM Pintar</h1>
            <p className="text-xs text-slate-400">Kelola usaha lebih mudah</p>
          </div>
        </div>

        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-slate-500">
          Menu Utama
        </p>

        <nav className="grid grid-cols-2 gap-2 md:grid-cols-1">
          {menu.map((item) => (
            <button
              key={item.name}
              onClick={() => setActive(item.name)}
              className={`flex items-center gap-3 rounded-xl px-4 py-3 text-left text-sm transition ${
                active === item.name
                  ? "bg-emerald-500 font-semibold text-white"
                  : "text-slate-300 hover:bg-slate-800"
              }`}
            >
              <span className="text-lg">{item.icon}</span>
              {item.name}
            </button>
          ))}
        </nav>

        <div className="mt-8 rounded-2xl border border-slate-700 bg-slate-900 p-4">
          <div className="mb-2 text-2xl">✦</div>
          <p className="font-semibold">Usaha makin maju!</p>
          <p className="mt-1 text-xs leading-5 text-slate-400">
            Kelola produk, transaksi, dan keuangan dalam satu tempat.
          </p>
        </div>

        <div className="mt-6 text-xs text-slate-500">
          UMKM Pintar © 2026
        </div>
      </aside>

      <main className="min-w-0 flex-1 p-5 md:p-8">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm text-slate-500">Selamat datang di</p>
            <h2 className="text-2xl font-bold text-slate-900">
              {active}
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Pantau dan kembangkan usaha kamu hari ini.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm">
              🔔 Notifikasi
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 font-bold text-emerald-700">
              U
            </div>
          </div>
        </header>

        {active === "Dashboard" ? (
          <>
            <section className="mb-6 rounded-2xl bg-gradient-to-r from-emerald-700 to-teal-500 p-6 text-white shadow-sm md:p-8">
              <p className="text-sm text-emerald-100">Ringkasan usaha kamu</p>
              <h3 className="mt-2 text-2xl font-bold md:text-3xl">
                Selamat datang, Pemilik Usaha!
              </h3>
              <p className="mt-2 max-w-xl text-sm leading-6 text-emerald-50">
                Saatnya mengelola bisnis dengan lebih praktis.
                Semua aktivitas usaha bisa dipantau dari satu dashboard.
              </p>
              <button
                onClick={() => setActive("Penjualan")}
                className="mt-5 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-emerald-800 hover:bg-emerald-50"
              >
                + Catat Penjualan
              </button>
            </section>

            <section className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {[
                { title: "Total Penjualan", value: "Rp8.450.000", icon: "💰", note: "Contoh data" },
                { title: "Total Produk", value: "48 Produk", icon: "📦", note: "Contoh data" },
                { title: "Pesanan Masuk", value: "24 Pesanan", icon: "🛒", note: "Contoh data" },
                { title: "Keuntungan", value: "Rp2.150.000", icon: "📈", note: "Contoh data" },
              ].map((stat) => (
                <div key={stat.title} className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-slate-500">{stat.title}</p>
                    <span className="text-2xl">{stat.icon}</span>
                  </div>
                  <h3 className="mt-4 text-2xl font-bold text-slate-900">
                    {stat.value}
                  </h3>
                  <p className="mt-2 text-xs text-slate-400">{stat.note}</p>
                </div>
              ))}
            </section>

            <section className="mb-6 grid gap-6 xl:grid-cols-3">
              <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm xl:col-span-2">
                <div className="mb-6 flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-slate-900">Grafik Penjualan</h3>
                    <p className="mt-1 text-xs text-slate-500">Ilustrasi penjualan mingguan</p>
                  </div>
                  <span className="rounded-lg bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700">
                    Minggu ini
                  </span>
                </div>

                <div className="flex h-48 items-end justify-around gap-3 border-b border-slate-100 pb-2">
                  {[45, 70, 55, 90, 65, 100, 78].map((height, i) => (
                    <div key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                      <div
                        className="w-full max-w-12 rounded-t-lg bg-emerald-500"
                        style={{ height: `${height}%` }}
                      />
                      <span className="text-xs text-slate-400">
                        {["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"][i]}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                <h3 className="font-bold text-slate-900">Akses Cepat</h3>
                <p className="mt-1 text-xs text-slate-500">Kelola usaha kamu</p>
                <div className="mt-5 space-y-3">
                  {[
                    ["＋", "Tambah Produk", "Produk"],
                    ["▣", "Catat Penjualan", "Penjualan"],
                    ["◈", "Lihat Keuangan", "Keuangan"],
                    ["✧", "Buat Promosi AI", "Promosi AI"],
                  ].map(([icon, label, page]) => (
                    <button
                      key={page}
                      onClick={() => setActive(page)}
                      className="flex w-full items-center gap-3 rounded-xl bg-slate-50 p-3 text-left text-sm font-medium hover:bg-emerald-50"
                    >
                      <span className="text-xl text-emerald-600">{icon}</span>
                      {label}
                      <span className="ml-auto text-slate-400">›</span>
                    </button>
                  ))}
                </div>
              </div>
            </section>

            <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-bold text-slate-900">Transaksi Terbaru</h3>
                  <p className="mt-1 text-xs text-slate-500">Contoh riwayat transaksi usaha</p>
                </div>
                <button
                  onClick={() => setActive("Penjualan")}
                  className="text-sm font-semibold text-emerald-700"
                >
                  Lihat semua →
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[550px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-100 text-xs text-slate-400">
                      <th className="pb-3">ID Transaksi</th>
                      <th className="pb-3">Pelanggan</th>
                      <th className="pb-3">Produk</th>
                      <th className="pb-3">Total</th>
                      <th className="pb-3">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {transactions.map((trx) => (
                      <tr key={trx.id} className="border-b border-slate-50">
                        <td className="py-4 font-medium">{trx.id}</td>
                        <td className="py-4">{trx.customer}</td>
                        <td className="py-4">{trx.product}</td>
                        <td className="py-4 font-semibold">{trx.amount}</td>
                        <td className="py-4">
                          <span className={`rounded-full px-3 py-1 text-xs ${
                            trx.status === "Lunas"
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-amber-50 text-amber-700"
                          }`}>
                            {trx.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </>
                ) : active === "Produk" ? (
          <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <h2 className="mb-2 text-xl font-bold">Kelola Produk</h2>
            <p className="mb-5 text-sm text-slate-500">
              Tambahkan dan kelola produk usaha kamu.
            </p>

            <button
              onClick={() => {
                resetProductForm();
                setShowForm(true);
              }}
              className="mb-5 rounded-xl bg-emerald-600 px-4 py-3 text-white"
            >
              + Tambah Produk
            </button>

            {showForm && (
              <div className="mb-6 space-y-3 rounded-xl bg-slate-50 p-5">
                <input value={productName} onChange={(e) => setProductName(e.target.value)} placeholder="Nama produk" className="w-full rounded-lg border p-3" />
                <input type="number" value={productPrice} onChange={(e) => setProductPrice(e.target.value)} placeholder="Harga produk" className="w-full rounded-lg border p-3" />
                <input type="number" value={productStock} onChange={(e) => setProductStock(e.target.value)} placeholder="Jumlah stok" className="w-full rounded-lg border p-3" />
                <input value={productCategory} onChange={(e) => setProductCategory(e.target.value)} placeholder="Kategori produk" className="w-full rounded-lg border p-3" />

                <button onClick={saveProduct} className="rounded-lg bg-emerald-600 px-5 py-3 text-white">
                  Simpan
                </button>
                <button onClick={resetProductForm} className="ml-2 rounded-lg bg-slate-200 px-5 py-3">
                  Batal
                </button>
              </div>
            )}

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="p-3">Nama Produk</th>
                    <th className="p-3">Kategori</th>
                    <th className="p-3">Harga</th>
                    <th className="p-3">Stok</th>
                    <th className="p-3">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((product) => (
                    <tr key={product.id} className="border-b">
                      <td className="p-3">{product.name}</td>
                      <td className="p-3">{product.category}</td>
                      <td className="p-3">Rp{product.price.toLocaleString("id-ID")}</td>
                      <td className="p-3">{product.stock}</td>
                      <td className="p-3">
                        <button onClick={() => editProduct(product)} className="mr-3 text-blue-600">Edit</button>
                        <button onClick={() => deleteProduct(product.id)} className="text-red-600">Hapus</button>
                      </td>
                    </tr>
                  ))}
                  {products.length === 0 && (
                    <tr>
                      <td colSpan={5} className="p-5 text-center text-slate-400">
                        Belum ada produk.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
                ) : active === "Stok Barang" ? (
          <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <h2 className="mb-2 text-xl font-bold text-slate-900">
              Manajemen Stok Barang
            </h2>
            <p className="mb-6 text-sm text-slate-500">
              Pantau dan kelola persediaan produk usaha kamu.
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl bg-emerald-50 p-5">
                <p className="text-sm text-emerald-700">Total Jenis Produk</p>
                <h3 className="mt-2 text-2xl font-bold text-emerald-900">
                  {products.length}
                </h3>
              </div>
              <div className="rounded-xl bg-amber-50 p-5">
                <p className="text-sm text-amber-700">Stok Menipis</p>
                <h3 className="mt-2 text-2xl font-bold text-amber-900">
                  {products.filter((p) => p.stock <= 5).length}
                </h3>
              </div>
            </div>

            <div className="mt-6 overflow-x-auto">
              <table className="w-full min-w-[550px] text-left text-sm">
                <thead>
                  <tr className="border-b text-slate-500">
                    <th className="p-3">Nama Produk</th>
                    <th className="p-3">Kategori</th>
                    <th className="p-3">Stok Saat Ini</th>
                    <th className="p-3">Status</th>
                    <th className="p-3">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((product) => (
                    <tr key={product.id} className="border-b">
                      <td className="p-3 font-medium">{product.name}</td>
                      <td className="p-3">{product.category}</td>
                      <td className="p-3">{product.stock}</td>
                      <td className="p-3">
                        {product.stock <= 5 ? (
                          <span className="rounded-full bg-red-50 px-3 py-1 text-xs text-red-600">
                            Stok Menipis
                          </span>
                        ) : (
                          <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs text-emerald-700">
                            Tersedia
                          </span>
                        )}
                      </td>
                      <td className="p-3">
                        <button
                          onClick={() => {
                            const jumlah = Number(prompt("Masukkan jumlah stok yang ingin ditambahkan:"));
                            if (Number.isInteger(jumlah) && jumlah > 0) {
                              setProducts((current) =>
                                current.map((p) =>
                                  p.id === product.id
                                    ? { ...p, stock: p.stock + jumlah }
                                    : p
                                )
                              );
                            }
                          }}
                          className="text-emerald-600 font-semibold"
                        >
                          + Tambah
                        </button>
                        <button
                          onClick={() => {
                            const jumlah = Number(prompt("Masukkan jumlah stok yang ingin dikurangi:"));
                            if (Number.isInteger(jumlah) && jumlah > 0) {
                              if (jumlah > product.stock) {
                                alert("Stok tidak mencukupi.");
                                return;
                              }
                              setProducts((current) =>
                                current.map((p) =>
                                  p.id === product.id
                                    ? { ...p, stock: p.stock - jumlah }
                                    : p
                                )
                              );
                            }
                          }}
                          className="ml-3 text-red-600 font-semibold"
                        >
                          - Kurangi
                        </button>
                      </td>
                    </tr>
                  ))}
                  {products.length === 0 && (
                    <tr>
                      <td colSpan={5} className="p-5 text-center text-slate-400">
                        Belum ada produk.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        ) : active === "Penjualan" ? (
          <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <h2 className="mb-2 text-xl font-bold text-slate-900">
              Catat Penjualan
            </h2>
            <p className="mb-6 text-sm text-slate-500">
              Catat transaksi dan stok akan berkurang otomatis.
            </p>

            <div className="mb-6 grid gap-4 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium">
                  Pilih Produk
                </label>
                <select
                  value={selectedProduct}
                  onChange={(e) => setSelectedProduct(e.target.value)}
                  className="w-full rounded-lg border p-3"
                >
                  <option value="">-- Pilih Produk --</option>
                  {products.map((product) => (
                    <option key={product.id} value={product.id}>
                      {product.name} - Stok: {product.stock}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Jumlah Terjual
                </label>
                <input
                  type="number"
                  min="1"
                  value={saleQuantity}
                  onChange={(e) => setSaleQuantity(e.target.value)}
                  className="w-full rounded-lg border p-3"
                />
              </div>
            </div>

            <div className="mb-5 rounded-xl bg-emerald-50 p-5">
              <p className="text-sm text-emerald-700">Total Pembayaran</p>
              <h3 className="mt-2 text-2xl font-bold text-emerald-900">
                Rp{(
                  (products.find((p) => p.id === Number(selectedProduct))?.price || 0) *
                  (Number(saleQuantity) || 0)
                ).toLocaleString("id-ID")}
              </h3>
            </div>

            <button
              onClick={saveSale}
              className="rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white hover:bg-emerald-700"
            >
              Simpan Penjualan
            </button>

            <div className="mt-8">
              <h3 className="mb-4 text-lg font-bold">Riwayat Penjualan</h3>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[600px] text-left text-sm">
                  <thead>
                    <tr className="border-b text-slate-500">
                      <th className="p-3">Tanggal</th>
                      <th className="p-3">Produk</th>
                      <th className="p-3">Jumlah</th>
                      <th className="p-3">Harga</th>
                      <th className="p-3">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sales.map((sale) => (
                      <tr key={sale.id} className="border-b">
                        <td className="p-3">{sale.date}</td>
                        <td className="p-3">{sale.productName}</td>
                        <td className="p-3">{sale.quantity}</td>
                        <td className="p-3">
                          Rp{sale.price.toLocaleString("id-ID")}
                        </td>
                        <td className="p-3 font-semibold">
                          Rp{sale.total.toLocaleString("id-ID")}
                        </td>
                      </tr>
                    ))}
                    {sales.length === 0 && (
                      <tr>
                        <td colSpan={5} className="p-5 text-center text-slate-400">
                          Belum ada transaksi penjualan.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        ) : active === "Keuangan" ? (
          <section className="space-y-6">
            <h2 className="text-xl font-bold text-slate-900">
              Manajemen Keuangan
            </h2>

            <div className="grid gap-4 md:grid-cols-3">
              <div className="rounded-2xl bg-green-50 p-5">
                <p className="text-sm text-green-700">Total Pemasukan</p>
                <h3 className="mt-2 text-xl font-bold text-green-800">
                  Rp {finances
                    .filter((f) => f.type === "Pemasukan")
                    .reduce((sum, f) => sum + f.amount, 0)
                    .toLocaleString("id-ID")}
                </h3>
              </div>

              <div className="rounded-2xl bg-red-50 p-5">
                <p className="text-sm text-red-700">Total Pengeluaran</p>
                <h3 className="mt-2 text-xl font-bold text-red-800">
                  Rp {finances
                    .filter((f) => f.type === "Pengeluaran")
                    .reduce((sum, f) => sum + f.amount, 0)
                    .toLocaleString("id-ID")}
                </h3>
              </div>

              <div className="rounded-2xl bg-blue-50 p-5">
                <p className="text-sm text-blue-700">Saldo</p>
                <h3 className="mt-2 text-xl font-bold text-blue-800">
                  Rp {(finances
                    .filter((f) => f.type === "Pemasukan")
                    .reduce((sum, f) => sum + f.amount, 0) -
                    finances
                    .filter((f) => f.type === "Pengeluaran")
                    .reduce((sum, f) => sum + f.amount, 0))
                    .toLocaleString("id-ID")}
                </h3>
              </div>
            </div>

            <div className="rounded-2xl border bg-white p-6 shadow-sm">
              <h3 className="mb-4 text-lg font-bold">Tambah Transaksi</h3>

              <div className="space-y-4">
                <select
                  value={financeType}
                  onChange={(e) => setFinanceType(e.target.value as "Pemasukan" | "Pengeluaran")}
                  className="w-full rounded-lg border p-3"
                >
                  <option value="Pemasukan">Pemasukan</option>
                  <option value="Pengeluaran">Pengeluaran</option>
                </select>

                <input
                  type="text"
                  value={financeDescription}
                  onChange={(e) => setFinanceDescription(e.target.value)}
                  placeholder="Keterangan transaksi"
                  className="w-full rounded-lg border p-3"
                />

                <input
                  type="number"
                  value={financeAmount}
                  onChange={(e) => setFinanceAmount(e.target.value)}
                  placeholder="Nominal uang"
                  className="w-full rounded-lg border p-3"
                />

                <button
                  onClick={saveFinance}
                  className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
                >
                  Simpan Transaksi
                </button>
              </div>
            </div>

            <div className="rounded-2xl border bg-white p-6 shadow-sm">
              <h3 className="mb-4 text-lg font-bold">Riwayat Keuangan</h3>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b text-slate-500">
                      <th className="p-3">Tanggal</th>
                      <th className="p-3">Keterangan</th>
                      <th className="p-3">Jenis</th>
                      <th className="p-3">Nominal</th>
                    </tr>
                  </thead>
                  <tbody>
                    {finances.map((finance) => (
                      <tr key={finance.id} className="border-b">
                        <td className="p-3">{finance.date}</td>
                        <td className="p-3">{finance.description}</td>
                        <td className="p-3">{finance.type}</td>
                        <td className="p-3">
                          Rp {finance.amount.toLocaleString("id-ID")}
                        </td>
                      </tr>
                    ))}

                    {finances.length === 0 && (
                      <tr>
                        <td colSpan={4} className="p-4 text-center text-slate-400">
                          Belum ada transaksi keuangan.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        ) : active === "Laporan" ? (
          <section className="space-y-6">
            <h2 className="text-xl font-bold text-slate-900">
              Laporan Usaha
            </h2>

            <div className="grid gap-4 md:grid-cols-3">
              <div className="rounded-2xl bg-blue-50 p-5">
                <p className="text-sm text-blue-700">Total Penjualan</p>
                <h3 className="mt-2 text-xl font-bold text-blue-800">
                  Rp {sales
                    .reduce((sum, sale) => sum + sale.total, 0)
                    .toLocaleString("id-ID")}
                </h3>
              </div>

              <div className="rounded-2xl bg-green-50 p-5">
                <p className="text-sm text-green-700">Total Pemasukan</p>
                <h3 className="mt-2 text-xl font-bold text-green-800">
                  Rp {finances
                    .filter((f) => f.type === "Pemasukan")
                    .reduce((sum, f) => sum + f.amount, 0)
                    .toLocaleString("id-ID")}
                </h3>
              </div>

              <div className="rounded-2xl bg-red-50 p-5">
                <p className="text-sm text-red-700">Total Pengeluaran</p>
                <h3 className="mt-2 text-xl font-bold text-red-800">
                  Rp {finances
                    .filter((f) => f.type === "Pengeluaran")
                    .reduce((sum, f) => sum + f.amount, 0)
                    .toLocaleString("id-ID")}
                </h3>
              </div>
            </div>

            <div className="rounded-2xl border bg-white p-6 shadow-sm">
              <h3 className="mb-4 text-lg font-bold">Ringkasan Keuntungan</h3>

              <p className="text-sm text-slate-500">
                Total pemasukan dikurangi total pengeluaran.
              </p>

              <h2 className="mt-3 text-2xl font-bold text-blue-700">
                Rp {(finances
                  .filter((f) => f.type === "Pemasukan")
                  .reduce((sum, f) => sum + f.amount, 0) -
                  finances
                  .filter((f) => f.type === "Pengeluaran")
                  .reduce((sum, f) => sum + f.amount, 0))
                  .toLocaleString("id-ID")}
              </h2>
            </div>

            <div className="rounded-2xl border bg-white p-6 shadow-sm">
              <h3 className="mb-4 text-lg font-bold">Produk Paling Laris</h3>

              {sales.length === 0 ? (
                <p className="text-sm text-slate-400">
                  Belum ada data penjualan.
                </p>
              ) : (
                <div className="space-y-3">
                  {products
                    .map((product) => ({
                      ...product,
                      sold: sales
                        .filter((sale) => sale.productId === product.id)
                        .reduce((sum, sale) => sum + sale.quantity, 0),
                    }))
                    .filter((product) => product.sold > 0)
                    .sort((a, b) => b.sold - a.sold)
                    .map((product) => (
                      <div
                        key={product.id}
                        className="flex justify-between border-b pb-3"
                      >
                        <span className="font-medium">{product.name}</span>
                        <span className="font-semibold text-blue-700">
                          {product.sold} terjual
                        </span>
                      </div>
                    ))}
                </div>
              )}
            </div>
          </section>
        ) : active === "Promosi AI" ? (
          <section className="space-y-6">
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Asisten Promosi AI
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Buat ide promosi menarik untuk produk UMKM kamu.
              </p>
            </div>

            <div className="rounded-2xl border bg-white p-6 shadow-sm">
              <h3 className="mb-4 text-lg font-bold">
                Buat Promosi Produk
              </h3>

              <div className="space-y-4">
                <input
                 type="text"
                 value={promoProduct}
                 onChange={(e) => setPromoProduct(e.target.value)}
                 placeholder="Nama produk"
                 className="w-full rounded-lg border p-3"
              />

                <textarea
                 value={promoDescription}
                 onChange={(e) => setPromoDescription(e.target.value)}
                 placeholder="Jelaskan keunggulan produk kamu..."
                 rows={4}
                 className="w-full rounded-lg border p-3"
                />

                <select
                 value={promoPlatform}
                 onChange={(e) => setPromoPlatform(e.target.value)}
                 className="w-full rounded-lg border p-3"
                >
                  <option value="">Pilih platform promosi</option>
                  <option value="Instagram">Instagram</option>
                  <option value="TikTok">TikTok</option>
                  <option value="Facebook">Facebook</option>
                  <option value="WhatsApp">WhatsApp</option>
                </select>

                <button
                 onClick={generatePromo}
                 className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
                >
                  Buat Ide Promosi
                </button>
              </div>
            </div>

            <div className="rounded-2xl border bg-white p-6 shadow-sm">
              <h3 className="mb-3 text-lg font-bold">
                Hasil Promosi
              </h3>

              {promoResult ? (
               <div className="rounded-xl bg-slate-50 p-4">
                <p className="whitespace-pre-line text-sm text-slate-700">
                  {promoResult}
                </p>

                <button
                 onClick={() => navigator.clipboard.writeText(promoResult)}
                 className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
                >
                 Salin Hasil Promosi
               </button>
             </div>
           ) : (
             <p className="text-sm text-slate-400">
              Hasil promosi akan ditampilkan di sini.
            </p>
           )}
            </div>
          </section>
        ) : (
          <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <h3 className="text-xl font-bold text-slate-900">{active}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              Halaman {active} sedang disiapkan. Nantinya fitur ini akan
              terhubung dengan data usaha kamu.
            </p>
            <div className="mt-6 max-w-md">
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={`Cari di ${active}...`}
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-500"
              />
            </div>
            <p className="mt-4 text-xs text-slate-400">
              {search ? `Kata pencarian: ${search}` : "Belum ada data untuk ditampilkan."}
            </p>
            <button
              onClick={() => setActive("Dashboard")}
              className="mt-6 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-700"
            >
              Kembali ke Dashboard
            </button>
          </section>
        )}
      </main>
    </div>
  );
}
