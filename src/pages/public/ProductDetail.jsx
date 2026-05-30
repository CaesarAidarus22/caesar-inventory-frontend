import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../../services/api";

const ProductDetail = () => {

  const { id } = useParams();

  const [product, setProduct] = useState(null);

  const fetchProduct = async () => {

    try {

      const response = await api.get(
        `/products/${id}`
      );

      setProduct(response.data);

    } catch (error) {

      console.log(error);

    }

  };

  useEffect(() => {

    fetchProduct();

  }, []);

  if (!product) {

    return (
      <div className="p-10">
        Loading...
      </div>
    );

  }

    return (

    <div className="max-w-6xl mx-auto px-6 py-16">

        <div className="bg-white rounded-3xl shadow-lg p-10">

        <div className="grid md:grid-cols-2 gap-10">

            {/* IMAGE */}
            <div>

                <img
                src={
                    product.image ||
                    "https://via.placeholder.com/600x400"
                }
                alt={product.name}
                className="w-full h-96 object-cover rounded-3xl"
                />

            </div>

            {/* INFO */}
            <div>

            <h1 className="text-5xl font-bold text-slate-800">
                {product.name}
            </h1>

            <p className="mt-6 text-lg text-slate-600">
                Category: {product.category}
            </p>

            <p className="mt-3 text-lg text-slate-600">
                Stock: {product.stock}
            </p>

            <div className="mt-5">

                <span
                className={`px-4 py-2 rounded-full text-sm font-medium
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

                <div className="mt-8 bg-slate-50 rounded-2xl p-6">

                    <h3 className="font-semibold text-slate-800">
                    Deskripsi Produk
                    </h3>

                    <p className="text-slate-500 mt-3">
                    {product.description || "No description available"}
                    </p>

                </div>

            </div>

        </div>

        </div>

    </div>

    );

};

export default ProductDetail;