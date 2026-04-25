import { useContext, useState, useEffect } from "react";
import ProductCard from "../components/ProductCard";
import Carousel from "../components/Carousel";
import { CartContext } from "../context/CartContext";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
const [toast, setToast] = useState("");
  const { addToCart } = useContext(CartContext);

  // 📡 Fetch Products
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("https://dummyjson.com/products");
        if (!res.ok) throw new Error("Failed to fetch data");

        const data = await res.json();
        setProducts(data.products); // ✅ important
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

      useEffect(() => {
  if (toast) {
    const timer = setTimeout(() => {
      setToast("");
    }, 2000);

    return () => clearTimeout(timer);
  }
}, [toast]);
  // 🔥 Dynamic Categories
  const categories = ["all", ...new Set(products.map((p) => p.category))];

  // 🔍 Search + Filter
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "all" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  if (loading) return <h2 className="text-center text-lg text-gray-600 mt-10">Loading...</h2>;
  if (error) return <h2 className="text-center text-red-500 mt-10" >Error: {error}</h2>;

  return (
   <div className="min-h-screen bg-gray-50">

  {/* 🔥 Carousel */}
  <div className="mb-10">
    <Carousel />
  </div>

  {/* 📦 Main Container */}
  <div className="max-w-7xl mx-auto px-4">

    {/* 🏷️ Section Title */}
    <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-6">
      New Arrivals
    </h2>

    {/* 🔍 Search + Category */}
    <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-8">

      {/* Search */}
      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full sm:flex-1 px-4 py-2 border border-gray-300 rounded-lg 
        bg-white shadow-sm
        focus:outline-none focus:ring-2 focus:ring-black transition duration-300"
      />

      {/* Category */}
      <select
        onChange={(e) => setCategory(e.target.value)}
        className="w-full sm:w-56 px-4 py-2 border border-gray-300 rounded-lg 
        bg-white shadow-sm
        focus:outline-none focus:ring-2 focus:ring-black transition"
      >
        {categories.map((cat) => (
          <option key={cat} value={cat}>
            {cat.toUpperCase()}
          </option>
        ))}
      </select>

    </div>

    {/* 🛒 Products Grid */}
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

      {filteredProducts.length > 0 ? (
        filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            addToCart={addToCart}
            showToast={setToast}
          />
        ))
      ) : (
        <div className="col-span-full text-center text-gray-500 py-10">
          No products found
        </div>
      )}

    </div>

  </div>
  {/* 🔔 Global Toast */}
{toast && (
  <div className="fixed bottom-5 right-5 bg-black text-white px-4 py-2 rounded-lg shadow-lg z-50">
    {toast}
  </div>
)}
</div>
  );
};

export default Home;