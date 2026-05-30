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

      {/* HEADER */}
      <div className="text-center mb-12">

        <h1 className="text-5xl font-bold text-slate-800">
          Product Catalog
        </h1>

        <p className="text-slate-500 mt-4">
          Browse all available inventory products.
        </p>

      </div>

{/* SEARCH */}

      <div className="max-w-xl mx-auto mb-10">

        <input
          type="text"
          placeholder="Search product..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full px-5 py-4 rounded-2xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

      </div>

      {/* PRODUCTS */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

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
        className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 hover:shadow-xl hover:-translate-y-1 transition block"
      >

        <img
          src={
            product.image ||
            "https://via.placeholder.com/300x200"
          }
          alt={product.name}
          className="w-full h-48 object-cover rounded-xl mb-4"
        />

            <h2 className="text-2xl font-bold text-slate-800">
              {product.name}
            </h2>

            <p className="text-slate-500 mt-2">
              Category: {product.category}
            </p>

            <p className="mt-2">
              Stock: {product.stock}
            </p>

            <span
              className={`inline-block mt-4 px-3 py-1 rounded-full text-sm font-medium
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

          </Link>

        ))}

      </div>

    </div>

  );

};

export default ProductList;