import { useEffect, useState } from "react";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import {
  Package,
  CheckCircle,
  AlertTriangle,
  ClipboardList,
} from "lucide-react";

import api from "../../services/api";

const Dashboard = () => {

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [users, setUsers] = useState([]);
  const [reports, setReports] = useState([]);

  useEffect(() => {

    fetchProducts();
        const fetchCategories = async () => {

      try {

        const token = localStorage.getItem("token");

        const response = await api.get(
          "/categories",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setCategories(
          response.data.data || response.data
        );

      } catch (error) {

        console.log(error);

      }

    };

    const fetchUsers = async () => {

      try {

        const response = await api.get(
          "/users"
        );

        setUsers(
          response.data.data || response.data
        );

      } catch (error) {

        console.log(error);

      }

    };

    fetchCategories();
    fetchUsers();

  }, []);

  const fetchProducts = async () => {

    try {

      const token = localStorage.getItem("token");

      const response = await api.get("/products", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setProducts(response.data);

    } catch (error) {

      console.log(error);

    }

  };

  const availableProducts = products.filter(
    (product) => product.status === "Available"
  );

  const cards = [
    {
      title: "Products",
      value: products.length,
      icon: <Package size={28} />,
      color: "bg-blue-500",
    },
    {
      title: "Categories",
      value: categories.length,
      icon: <CheckCircle size={28} />,
      color: "bg-purple-500",
    },
    {
      title: "Users",
      value: users.length,
      icon: <AlertTriangle size={28} />,
      color: "bg-indigo-500",
    },
    {
      title: "Available",
      value: availableProducts.length,
      icon: <CheckCircle size={28} />,
      color: "bg-green-500",
    },
  ];

  const chartData = (categories || []).map((category) => {

  const totalProducts = products.filter(
    (product) => product.category === category.name
  ).length;

  return {
    category: category.name,
    total: totalProducts,
  };

});

  return (

    <div>

      {/* HEADER */}
      <div className="mb-8">

        <h1 className="text-3xl font-bold text-slate-800">
          Dashboard
        </h1>

        <p className="text-slate-500 mt-2">
          Inventory overview statistics
        </p>

      </div>

      {/* CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

        {cards.map((card, index) => (

          <div
            key={index}
            className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200"
          >

            <div className="flex items-center justify-between">

              <div>

                <p className="text-slate-500 text-sm">
                  {card.title}
                </p>

                <h2 className="text-3xl font-bold text-slate-800 mt-2">
                  {card.value}
                </h2>

              </div>

              <div
                className={`${card.color} text-white p-4 rounded-2xl`}
              >
                {card.icon}
              </div>

            </div>

          </div>

        ))}

      </div>

      {/* RECENT PRODUCTS */}

      <div className="mt-10">

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200">

          <div className="p-6 border-b border-slate-200">

            <h2 className="text-xl font-bold text-slate-800">
              Recent Products
            </h2>

            <p className="text-slate-500 text-sm mt-1">
              Latest inventory items
            </p>

          </div>

          <div>

            {products
              .slice()
              .reverse()
              .slice(0, 5)
              .map((product) => (

                <div
                  key={product.id}
                  className="flex items-center justify-between px-6 py-4 border-b border-slate-100 last:border-b-0"
                >

                  <div className="flex items-center gap-4">

                    <img
                      src={
                        product.image ||
                        "https://via.placeholder.com/60"
                      }
                      alt={product.name}
                      className="w-12 h-12 rounded-xl object-cover"
                    />

                    <div>

                      <h3 className="font-medium text-slate-800">
                        {product.name}
                      </h3>

                      <p className="text-sm text-slate-500">
                        {product.category}
                      </p>

                    </div>

                  </div>

                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium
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

              ))}

          </div>


        </div>

      </div>

               {/* CATEGORY CHART */}

<div className="mt-10">

  <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">

    <h2 className="text-xl font-bold text-slate-800 mb-6">
      Products by Category
    </h2>

    <div className="h-80">

      <ResponsiveContainer width="100%" height="100%">

        <BarChart data={chartData}>

          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="category" />

          <YAxis />

          <Tooltip />

          <Bar
            dataKey="total"
            fill="#3B82F6"
          />

        </BarChart>

      </ResponsiveContainer>

    </div>

  </div>

</div>

    </div>

  );

};

export default Dashboard;
