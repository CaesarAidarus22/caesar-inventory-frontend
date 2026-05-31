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
        <section
        className="relative rounded-3xl overflow-hidden mb-16"
        style={{
            backgroundImage:
            "url('https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1600&q=80')",
            backgroundSize: "cover",
            backgroundPosition: "center",
        }}
        >

        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative py-24 px-6 text-center text-white">

            <h1 className="text-5xl md:text-6xl font-bold mb-4">
            Laporan Inventaris
            </h1>

            <p className="max-w-3xl mx-auto text-lg text-slate-200">
            Laporkan kondisi stok, barang rusak, stok menipis,
            maupun permintaan restock kepada administrator.
            </p>

        </div>

        </section>

      {/* REPORT TYPES */}
      <div className="grid md:grid-cols-4 gap-6 mb-12">

        <div className="
            bg-white
            p-6
            rounded-2xl
            shadow-sm
            border
            border-slate-200
            hover:shadow-xl
            hover:-translate-y-2
            transition
            duration-300
            ">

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

        <div className="
            bg-white
            p-6
            rounded-2xl
            shadow-sm
            border
            border-slate-200
            hover:shadow-xl
            hover:-translate-y-2
            transition
            duration-300
            ">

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

        <div className="
            bg-white
            p-6
            rounded-2xl
            shadow-sm
            border
            border-slate-200
            hover:shadow-xl
            hover:-translate-y-2
            transition
            duration-300
            ">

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

        <div className="
            bg-white
            p-6
            rounded-2xl
            shadow-sm
            border
            border-slate-200
            hover:shadow-xl
            hover:-translate-y-2
            transition
            duration-300
            ">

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

        <div className="grid md:grid-cols-3 gap-6 mb-12">

            <div className="bg-white rounded-2xl p-6 text-center shadow-sm border border-slate-200">
                <h3 className="text-4xl font-bold text-red-500">
                24/7
                </h3>
                <p className="text-slate-500 mt-2">
                Monitoring Inventaris
                </p>
            </div>

            <div className="bg-white rounded-2xl p-6 text-center shadow-sm border border-slate-200">
                <h3 className="text-4xl font-bold text-blue-500">
                Cepat
                </h3>
                <p className="text-slate-500 mt-2">
                Pelaporan Real-time
                </p>
            </div>

            <div className="bg-white rounded-2xl p-6 text-center shadow-sm border border-slate-200">
                <h3 className="text-4xl font-bold text-green-500">
                Aman
                </h3>
                <p className="text-slate-500 mt-2">
                Data Tersimpan
                </p>
            </div>

            </div>

            <form onSubmit={handleSubmit} className="space-y-5" >
                <div className="grid md:grid-cols-2 gap-5 mb-5">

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
        </div>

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
            className="
                w-full
                bg-blue-600
                hover:bg-blue-700
                text-white
                font-semibold
                py-4
                rounded-2xl
                transition
                shadow-lg
                hover:shadow-xl
                ">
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