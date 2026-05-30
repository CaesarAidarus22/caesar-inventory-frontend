import {
  Package,
  AlertTriangle,
  ClipboardList,
  ShieldAlert,
} from "lucide-react";

import { useState } from "react";
import api from "../../services/api";

const Contact = () => {

      const [formData, setFormData] = useState({
    petugas: "",
    productName: "",
    reportType: "",
    priority: "",
    description: "",
  });

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await api.post(
        "/reports",
        {
          ...formData,
          status: "Pending",
        }
      );

      alert("Laporan berhasil dikirim");

      setFormData({
        petugas: "",
        productName: "",
        reportType: "",
        priority: "",
        description: "",
      });

    } catch (error) {

      console.log(error);

      alert("Gagal mengirim laporan");

    }

  };
  return (
    <div className="max-w-7xl mx-auto px-6 py-16">

      {/* HEADER */}
      <div className="text-center mb-12">

        <h1 className="text-5xl font-bold text-slate-800">
          Laporan Inventaris
        </h1>

        <p className="text-slate-500 mt-4 text-lg max-w-3xl mx-auto">
          Halaman ini digunakan oleh petugas gudang untuk melaporkan
          kondisi inventaris kepada administrator, seperti stok habis,
          stok menipis, barang rusak, atau permintaan restock produk.
        </p>

      </div>

      {/* REPORT TYPES */}
      <div className="grid md:grid-cols-4 gap-6 mb-12">

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">

          <Package
            className="text-blue-500 mb-3"
            size={28}
          />

          <h3 className="text-xl font-semibold text-slate-800 mb-2">
            Stok Habis
          </h3>

          <p className="text-slate-600">
            Laporkan produk yang sudah tidak tersedia di gudang.
          </p>

        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">

          <AlertTriangle
            className="text-yellow-500 mb-3"
            size={28}
          />

          <h3 className="text-xl font-semibold text-slate-800 mb-2">
            Stok Menipis
          </h3>

          <p className="text-slate-600">
            Berikan informasi apabila jumlah stok mulai berkurang.
          </p>

        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">

          <ShieldAlert
            className="text-red-500 mb-3"
            size={28}
          />

          <h3 className="text-xl font-semibold text-slate-800 mb-2">
            Barang Rusak
          </h3>

          <p className="text-slate-600">
            Laporkan produk yang mengalami kerusakan.
          </p>

        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">

          <ClipboardList
            className="text-green-500 mb-3"
            size={28}
          />

          <h3 className="text-xl font-semibold text-slate-800 mb-2">
            Permintaan Restock
          </h3>

          <p className="text-slate-600">
            Ajukan penambahan stok untuk produk tertentu.
          </p>

        </div>

      </div>

      {/* REPORT FORM */}
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">

        <h2 className="text-2xl font-bold text-slate-800 mb-2">
          Form Laporan
        </h2>

        <p className="text-slate-500 mb-6">
          Isi formulir berikut untuk mengirim laporan kepada admin gudang.
        </p>

            <form onSubmit={handleSubmit} className="space-y-5" >

                <input
                type="text"
                placeholder="Nama Petugas"
                value={formData.petugas}
                onChange={(e) =>
                    setFormData({
                    ...formData,
                    petugas: e.target.value,
                    })
                }
                className="w-full border border-slate-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />

                <input
                type="text"
                placeholder="Nama Produk"
                value={formData.productName}
                onChange={(e) =>
                    setFormData({
                    ...formData,
                    productName: e.target.value,
                    })
                }
                className="w-full border border-slate-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />

                <select
                value={formData.reportType}
                onChange={(e) =>
                    setFormData({
                    ...formData,
                    reportType: e.target.value,
                    })
                }
                className="w-full border border-slate-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                <option value="">
                    Pilih Jenis Laporan
                </option>

                <option value="Stok Habis">
                    Stok Habis
                </option>

                <option value="Stok Menipis">
                    Stok Menipis
                </option>

                <option value="Barang Rusak">
                    Barang Rusak
                </option>

                <option value="Permintaan Restock">
                    Permintaan Restock
                </option>
                </select>

        <select
        value={formData.priority}
        onChange={(e) =>
            setFormData({
            ...formData,
            priority: e.target.value,
            })
        }
        className="w-full border border-slate-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
        <option value="">
            Pilih Prioritas
        </option>

        <option value="Rendah">
            Rendah
        </option>

        <option value="Sedang">
            Sedang
        </option>

        <option value="Tinggi">
            Tinggi
        </option>
        </select>

        <textarea
        rows="6"
        value={formData.description}
        onChange={(e) =>
            setFormData({
            ...formData,
            description: e.target.value,
            })
        }
        placeholder="Jelaskan kondisi inventaris atau kendala yang ditemukan..."
        className="w-full border border-slate-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

          <button
            type="submit"
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-xl transition"
          >
            Kirim Laporan
          </button>

        </form>

      </div>

      {/* FOOTER INFO */}
      <div className="mt-16 bg-blue-600 rounded-3xl p-10 text-center text-white">

        <h2 className="text-3xl font-bold mb-4">
          Caesar Inventory System
        </h2>

        <p className="max-w-2xl mx-auto text-blue-100">
          Membantu petugas dan administrator gudang dalam mengelola,
          memantau, dan melaporkan kondisi inventaris secara cepat dan
          terintegrasi.
        </p>

      </div>

    </div>
  );
};

export default Contact;