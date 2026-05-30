import { NavLink } from "react-router-dom";

const PublicNavbar = () => {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">

      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* LOGO */}
        <h1 className="text-2xl font-bold text-blue-600">
          Caesar-Inventory
        </h1>

        {/* MENU */}
        <nav className="flex items-center gap-6">

          <NavLink
            to="/"
            className="text-slate-700 hover:text-blue-500"
          >
            Home
          </NavLink>

          <NavLink
            to="/about"
            className="text-slate-700 hover:text-blue-500"
          >
            About
          </NavLink>

          <NavLink
            to="/products"
            className="text-slate-700 hover:text-blue-500"
          >
            Products
          </NavLink>

          <NavLink
            to="/contact"
            className="text-slate-700 hover:text-blue-500"
          >
            Contact
          </NavLink>

        </nav>

        {/* BUTTON */}
        <div className="flex gap-3">

          <NavLink
            to="/login"
            className="px-4 py-2 rounded-lg border border-slate-300 hover:bg-slate-100"
          >
            Login
          </NavLink>

          <NavLink
            to="/register"
            className="px-4 py-2 rounded-lg bg-blue-500 text-white hover:bg-blue-600"
          >
            Register
          </NavLink>

        </div>

      </div>

    </header>
  );
};

export default PublicNavbar;