const About = () => {
  return (
    <div>

      {/* HERO */}
      <section
        className="relative text-white"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1600&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative max-w-7xl mx-auto px-6 py-28 text-center">

          <h1 className="text-6xl font-bold mb-6">
            Tentang Caesar Inventory
          </h1>

          <p className="max-w-3xl mx-auto text-xl text-slate-200">
            Sistem manajemen inventaris modern yang membantu administrator
            dan petugas gudang dalam mengelola produk, stok, kategori,
            serta laporan inventaris secara terintegrasi.
          </p>

        </div>
      </section>

      {/* DESCRIPTION */}
      <section className="max-w-7xl mx-auto px-6 py-16">

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">

          <h2 className="text-3xl font-bold text-slate-800 mb-4">
            Tentang Proyek
          </h2>

          <p className="text-slate-600 leading-8">
            Caesar Inventory dikembangkan sebagai aplikasi web fullstack
            menggunakan ReactJS pada sisi frontend dan AdonisJS pada sisi
            backend. Sistem ini memungkinkan administrator untuk mengelola
            data produk, kategori, pengguna, serta stok barang melalui
            dashboard yang aman dan mudah digunakan.
          </p>

          <p className="text-slate-600 leading-8 mt-4">
            Selain itu, pengguna umum dapat melihat katalog produk dan
            informasi inventaris tanpa harus melakukan login ke dalam
            sistem.
          </p>

        </div>

      </section>

      <section className="max-w-7xl mx-auto px-6 py-12">

        <div className="grid md:grid-cols-2 gap-10 items-center">

          <div>

            <h2 className="text-4xl font-bold text-slate-800 mb-6">
              Tujuan Sistem
            </h2>

            <p className="text-slate-600 leading-8">
              Caesar Inventory dibuat untuk membantu proses pengelolaan
              inventaris agar lebih cepat, akurat, dan terstruktur.
              Sistem memungkinkan administrator memantau stok barang,
              mengelola kategori produk, serta menerima laporan dari
              petugas gudang secara real-time.
            </p>

          </div>

          <div>

            <img
              src="https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=900&q=80"
              alt="Warehouse"
              className="rounded-3xl shadow-lg"
            />

          </div>

        </div>

      </section>

      {/* FEATURES */}
      <section className="max-w-7xl mx-auto px-6 py-10">

        <h2 className="text-3xl font-bold text-center text-slate-800 mb-10">
          Fitur Utama
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4">

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">

            <h3 className="text-xl font-semibold mb-3">
              📦 Manajemen Produk
            </h3>

            <p className="text-slate-600">
              Menambah, mengubah, menghapus, dan melihat data produk
              melalui dashboard admin.
            </p>

          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">

            <h3 className="text-xl font-semibold mb-3">
              🏷️ Manajemen Kategori
            </h3>

            <p className="text-slate-600">
              Mengelompokkan produk berdasarkan kategori agar pengelolaan
              inventaris lebih terstruktur dan mudah dipantau.
            </p>

          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">

            <h3 className="text-xl font-semibold mb-3">
              👥 Manajemen Pengguna
            </h3>

            <p className="text-slate-600">
              Menampilkan daftar pengguna yang terdaftar dan membantu
              pengelolaan akses sistem.
            </p>

          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">

              <h3 className="text-xl font-semibold mb-3">
                📋 Laporan Inventaris
              </h3>

              <p className="text-slate-600">
                Petugas gudang dapat mengirim laporan stok habis,
                stok menipis, barang rusak, atau permintaan restock
                kepada administrator.
              </p>

            </div>

        </div>

      </section>

      <section className="max-w-7xl mx-auto px-6 py-16">

        <h2 className="text-3xl font-bold text-center text-slate-800 mb-10">
          Statistik Sistem
        </h2>

        <div className="grid md:grid-cols-4 gap-6">

          <div className="bg-blue-500 text-white p-8 rounded-2xl text-center">
            <h3 className="text-4xl font-bold">5+</h3>
            <p className="mt-2">Produk</p>
          </div>

          <div className="bg-green-500 text-white p-8 rounded-2xl text-center">
            <h3 className="text-4xl font-bold">3+</h3>
            <p className="mt-2">Kategori</p>
          </div>

          <div className="bg-purple-500 text-white p-8 rounded-2xl text-center">
            <h3 className="text-4xl font-bold">2</h3>
            <p className="mt-2">Role Pengguna</p>
          </div>

          <div className="bg-orange-500 text-white p-8 rounded-2xl text-center">
            <h3 className="text-4xl font-bold">100%</h3>
            <p className="mt-2">Web Based</p>
          </div>

        </div>

      </section>

      {/* TECHNOLOGY */}
      <section className="max-w-7xl mx-auto px-6 py-16">

        <h2 className="text-3xl font-bold text-center text-slate-800 mb-10">
          Teknologi yang Digunakan
        </h2>

        <div className="grid md:grid-cols-4 gap-6">

          <div className="bg-white p-6 rounded-2xl text-center shadow-sm border border-slate-200">

            <h3 className="font-bold text-blue-500 text-xl">
              ReactJS
            </h3>

            <p className="text-slate-600 mt-2">
              Frontend
            </p>

          </div>

          <div className="bg-white p-6 rounded-2xl text-center shadow-sm border border-slate-200">

            <h3 className="font-bold text-cyan-500 text-xl">
              Tailwind CSS
            </h3>

            <p className="text-slate-600 mt-2">
              Styling
            </p>

          </div>

          <div className="bg-white p-6 rounded-2xl text-center shadow-sm border border-slate-200">

            <h3 className="font-bold text-green-500 text-xl">
              AdonisJS
            </h3>

            <p className="text-slate-600 mt-2">
              Backend API
            </p>

          </div>

          <div className="bg-white p-6 rounded-2xl text-center shadow-sm border border-slate-200">

            <h3 className="font-bold text-orange-500 text-xl">
              MySQL
            </h3>

            <p className="text-slate-600 mt-2">
              Database
            </p>

          </div>

        </div>

      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-6 py-20">

        <div className="bg-blue-600 rounded-3xl text-white text-center p-12">

          <h2 className="text-4xl font-bold mb-4">
            Caesar Inventory System
          </h2>

          <p className="max-w-2xl mx-auto text-blue-100">
            Solusi modern untuk pengelolaan inventaris yang lebih efisien,
            terstruktur, dan mudah digunakan.
          </p>

        </div>

      </section>

    </div>
  );
};

export default About;