import { useState, useContext } from "react";
import { NavLink } from "react-router-dom";
import { CartContext } from "../context/CartContext"; // ✅ import context

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const { cart = [] } = useContext(CartContext); // ✅ get from context

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const linkStyle = ({ isActive }) =>
    isActive
      ? "text-black font-semibold border-b-2 border-black pb-1"
      : "text-gray-700 hover:text-black transition";

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-3">

        <div className="flex items-center justify-between">

          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-black text-white font-bold">
              SS
            </div>
            <h1 className="text-lg sm:text-xl font-semibold text-gray-800">
              ShopSphere
            </h1>
          </div>

          {/* Desktop Menu */}
          <div className="hidden sm:flex items-center space-x-6 font-medium">

            <NavLink to="/" className={linkStyle}>Home</NavLink>
            <NavLink to="/about" className={linkStyle}>About</NavLink>

            <NavLink to="/cart" className="relative text-gray-700 hover:text-black">
              Cart

              <span className="absolute -top-2 -right-3 bg-black text-white text-xs px-2 py-0.5 rounded-full">
                {totalItems}
              </span>
            </NavLink>

          </div>

          {/* Mobile button */}
          <button className="sm:hidden text-2xl" onClick={() => setOpen(!open)}>
            ☰
          </button>

        </div>

        {/* Mobile Menu */}
        {open && (
          <div className="sm:hidden mt-4 flex flex-col space-y-4 font-medium">

            <NavLink to="/" className={linkStyle} onClick={() => setOpen(false)}>Home</NavLink>
            <NavLink to="/about" className={linkStyle} onClick={() => setOpen(false)}>About</NavLink>

            <NavLink to="/cart" className="relative text-gray-700" onClick={() => setOpen(false)}>
              Cart
              <span className="absolute -top-2 left-12 bg-black text-white text-xs px-2 py-0.5 rounded-full">
                {totalItems}
              </span>
            </NavLink>

          </div>
        )}

      </div>
    </nav>
  );
};

export default Navbar;