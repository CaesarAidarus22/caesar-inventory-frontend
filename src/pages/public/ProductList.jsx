import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";

const ProductList = () => {

  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  

  const fetchProducts = async () => {

    try {

      const response = await api.get(
        "/products"
      );

      setProducts(response.data);

    } catch (error) {

      console.log(error);

    }

  };

  useEffect(() => {

    fetchProducts();

  }, []);

  return (

    <div className="max-w-7xl mx-auto px-6 py-16">

    {/* HERO */}
    <section
      className="relative rounded-3xl overflow-hidden mb-12"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1600&q=80')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >

      <div className="absolute inset-0 bg-black/60"></div>

      <div className="relative py-24 px-6 text-center text-white">

        <h1 className="text-5xl md:text-6xl font-bold mb-4">
          Katalog Produk
        </h1>

        <p className="max-w-2xl mx-auto text-lg text-slate-200">
          Jelajahi seluruh produk inventaris yang tersedia
          dalam sistem Caesar Inventory.
        </p>

      </div>

    </section>

      {/* STATS */}
      <div className="grid md:grid-cols-3 gap-6 mb-12">

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 text-center">

          <h3 className="text-4xl font-bold text-blue-500">
            {products.length}
          </h3>

          <p className="text-slate-500 mt-2">
            Total Produk
          </p>

        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 text-center">

          <h3 className="text-4xl font-bold text-green-500">
            {
              products.filter(
                (product) =>
                  product.status === "Available"
              ).length
            }
          </h3>

          <p className="text-slate-500 mt-2">
            Produk Tersedia
          </p>

        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 text-center">

          <h3 className="text-4xl font-bold text-red-500">
            {
              products.filter(
                (product) =>
                  product.status === "Out of Stock"
              ).length
            }
          </h3>

          <p className="text-slate-500 mt-2">
            Stok Habis
          </p>

        </div>

      </div>


      {/* SEARCH */}

      <div className="max-w-2xl mx-auto mb-12">

        <input
          type="text"
          placeholder="Cari produk berdasarkan nama..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full px-6 py-4 rounded-2xl border border-slate-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

      </div>


{/* PRODUCTS */}
<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

  {products
    .filter((product) =>
      product.name
        .toLowerCase()
        .includes(search.toLowerCase())
    )
    .map((product) => (

      <Link
        to={`/products/${product.id}`}
        key={product.id}
        className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden hover:shadow-xl hover:-translate-y-2 transition duration-300"
      >

        <img
          src={
            product.image ||
            "https://via.placeholder.com/400x250"
          }
          alt={product.name}
          className="w-full h-56 object-cover"
        />

        <div className="p-6">

          <div className="flex justify-between items-start">

            <h2 className="text-2xl font-bold text-slate-800">
              {product.name}
            </h2>

            <span
              className={`px-3 py-1 rounded-full text-xs font-semibold
              ${
                product.status === "Available"
                  ? "bg-green-100 text-green-700"
                  : product.status === "Low Stock"
                  ? "bg-yellow-100 text-yellow-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {product.status}
            </span>

          </div>

          <p className="text-slate-500 mt-3">
            {product.category}
          </p>

          <div className="mt-4 flex justify-between items-center">

            <p className="font-medium text-slate-700">
              Stok: {product.stock}
            </p>

            <span className="text-blue-500 font-semibold">
              Detail →
            </span>

          </div>

        </div>

      </Link>

    ))}

  </div>

      <section className="mt-20">

        <div className="bg-blue-600 rounded-3xl text-white p-12 text-center">

          <h2 className="text-4xl font-bold mb-4">
            Caesar Inventory System
          </h2>

          <p className="max-w-2xl mx-auto text-blue-100">
            Sistem inventaris modern untuk membantu pengelolaan
            produk, kategori, stok, dan laporan inventaris
            secara terpusat.
          </p>

        </div>

      </section>

    </div>

  );

};

export default ProductList;