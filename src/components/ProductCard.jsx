import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

const ProductCard = ({ product , showToast }) => {
  const { cart, addToCart, removeFromCart } = useContext(CartContext);


  // Check if item already in cart
  const isInCart = cart.some(item => item.id === product.id);

  // Toggle Add / Remove
 const handleCartToggle = () => {
  if (isInCart) {
    removeFromCart(product.id);
    showToast("Removed from cart ❌");
  } else {
    addToCart(product);
    showToast("Added to cart ✅");
  }
};

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md hover:-translate-y-1 transition-all duration-300 p-4 flex flex-col">

      {/* Image */}
      <div className="bg-gray-100 rounded-xl p-3 mb-3">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="w-full h-40 object-contain"
        />
      </div>

      {/* Info */}
      <h2 className="text-gray-800 font-semibold text-base leading-snug line-clamp-2">
        {product.title}
      </h2>

      <p className="text-blue-600 text-lg font-bold mt-1">
        ${product.price}
      </p>

      {/* Buttons */}
      <div className="mt-3 flex gap-2">
        <button
          onClick={handleCartToggle}
          className={`flex-1 py-2 rounded-lg font-medium transition-all duration-200
            ${isInCart
              ? "bg-green-500 text-white hover:bg-red-500"
              : "bg-blue-600 text-white hover:bg-blue-700 active:scale-95"}
          `}
        >
          {isInCart ? "Added ✓" : "Add to Cart"}
        </button>

        <Link
          to={`/product/${product.id}`}
          className="flex-1 text-center border border-gray-300 py-2 rounded-lg font-medium hover:bg-gray-100 transition"
        >
          Details
        </Link>
      </div>

      
    </div>
  );
};

export default ProductCard;