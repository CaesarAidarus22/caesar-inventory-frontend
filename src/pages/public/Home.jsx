import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../../services/api";

const Home = () => {

  const [products, setProducts] = useState([]);
const [categories, setCategories] = useState([]);

useEffect(() => {
  fetchProducts();
  fetchCategories();
}, []);

const fetchProducts = async () => {
  try {
    const response = await api.get("/products");
    setProducts(response.data);
  } catch (error) {
    console.log(error);
  }
};

  const fetchCategories = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await api.get("/categories", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setCategories(response.data.data || response.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>

      {/* HERO SECTION */}
      <section
        className="relative text-white"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1600')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative max-w-7xl mx-auto px-6 py-36 text-center">

          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            Caesar Inventory System
          </h1>

          <p className="text-xl max-w-3xl mx-auto mb-8 text-slate-200">
            Sistem manajemen inventaris modern untuk membantu pengelolaan
            produk, kategori, dan stok barang secara efisien, cepat,
            dan terintegrasi.
          </p>

          <Link
            to="/products"
            className="bg-blue-500 hover:bg-blue-600 px-8 py-4 rounded-xl font-semibold transition"
          >
            Jelajahi Produk
          </Link>

        </div>

      </section>

      {/* STATS */}
      <section className="max-w-7xl mx-auto px-6 py-16">

        <div className="grid md:grid-cols-3 gap-6">

          <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200 text-center">

          <h3 className="text-4xl font-bold text-blue-500">
            {products.length}
          </h3>

            <p className="text-slate-600 mt-2">
              Products Managed
            </p>

          </div>

          <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200 text-center">

          <h3 className="text-4xl font-bold text-green-500">
            {categories.length}
          </h3>

            <p className="text-slate-600 mt-2">
              Product Categories
            </p>

          </div>

          <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200 text-center">

          <h3 className="text-4xl font-bold text-purple-500">
            {
              products.filter(
                (product) => product.status === "Available"
              ).length
            }
          </h3>

            <p className="text-slate-600 mt-2">
              Available Products
            </p>

          </div>

        </div>

      </section>

      {/* FEATURED PRODUCTS */}

    <section className="max-w-7xl mx-auto px-6 py-16">

      <div className="text-center mb-12">

        <h2 className="text-4xl font-bold text-slate-800">
          Featured Products
        </h2>

        <p className="text-slate-500 mt-3">
          Latest inventory products
        </p>

      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

        {products.slice(0, 3).map((product) => (

          <Link
            key={product.id}
            to={`/products/${product.id}`}
            className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-lg transition"
          >

            <img
              src={
                product.image ||
                "https://via.placeholder.com/400x250"
              }
              alt={product.name}
              className="w-full h-52 object-cover"
            />

            <div className="p-6">

              <h3 className="text-xl font-bold text-slate-800">
                {product.name}
              </h3>

              <p className="text-slate-500 mt-2">
                {product.category}
              </p>

            </div>

          </Link>

        ))}

      </div>

    </section>

      {/* ABOUT PREVIEW */}
      <section className="bg-white">

        <div className="max-w-7xl mx-auto px-6 py-20 text-center">

          <h2 className="text-4xl font-bold text-slate-800 mb-6">
            Why Choose Caesar Inventory?
          </h2>

          <p className="text-slate-600 max-w-3xl mx-auto text-lg">
            Caesar Inventory helps businesses organize products,
            monitor stock levels, manage categories, and simplify
            inventory tracking through an intuitive web-based system.
          </p>

        </div>

      </section>

      {/* CTA */}
      <section className="bg-slate-900 text-white">

        <div className="max-w-7xl mx-auto px-6 py-20 text-center">

          <h2 className="text-4xl font-bold mb-4">
            Ready to Manage Your Inventory?
          </h2>

          <p className="text-slate-300 mb-8">
            Start exploring products and inventory information today.
          </p>

          <Link
            to="/products"
            className="bg-blue-500 hover:bg-blue-600 px-8 py-4 rounded-xl font-semibold transition"
          >
            View Products
          </Link>

        </div>

      </section>

    </div>
  );
};

export default Home;