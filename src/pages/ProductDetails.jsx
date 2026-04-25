import { useState, useEffect, useContext } from "react";
import { useParams } from "react-router-dom";
import { CartContext } from "../context/CartContext";

const ProductDetails = () => {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(
          `https://dummyjson.com/products/${id}`
        );
        if (!res.ok) {
          throw new Error("Failed to fetch Data");
        }
        const data = await res.json();
        setProduct(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

 

  return (
     <div className="max-w-6xl mx-auto px-4 py-10">

    {/* Loading */}
    {loading && (
      <h2 className="text-center text-lg font-semibold text-gray-600">
        Loading...
      </h2>
    )}

    {/* Error */}
    {error && (
      <h2 className="text-center text-red-500 font-semibold">
        Error: {error}
      </h2>
    )}

    {/* Product */}
    {product && (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 bg-white shadow-lg rounded-2xl p-6">

        {/* Image Section */}
        <div className="flex justify-center items-center bg-gray-50 rounded-xl p-6">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="w-72 h-72 object-contain hover:scale-105 transition-transform duration-300"
          />
        </div>

        {/* Details Section */}
        <div className="flex flex-col justify-center space-y-4">

          <h2 className="text-3xl font-bold text-gray-800">
            {product.title}
          </h2>

          <p className="text-gray-600 leading-relaxed">
            {product.description}
          </p>

          <h4 className="text-2xl font-bold text-green-600">
            $ {product.price}
          </h4>

          {/* Add to Cart Button */}
          <button
            onClick={() => addToCart(product)}
            className="mt-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-300 shadow-md"
          >
            Add To Cart
          </button>

        </div>
      </div>
    )}
  </div>
  );
};

export default ProductDetails;