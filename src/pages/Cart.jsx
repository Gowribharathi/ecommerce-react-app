import { useContext } from "react"
import { CartContext } from "../context/CartContext";


const Cart = () => {
    const {cart, removeFromCart, increaseQty, decreaseQty} = useContext(CartContext);
    const total=cart.reduce((acc,item)=> acc+item.price*item.quantity,0);
   
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">

    {/* Header */}
    <h1 className="text-3xl font-bold text-gray-800 mb-8">
      Shopping Cart
    </h1>

    {/* Empty State */}
    {cart.length === 0 ? (
      <div className="flex flex-col items-center justify-center py-20 bg-white rounded-xl shadow text-center">
  <p className="text-gray-500 text-lg mb-2">Your cart is empty 🛒</p>
  <p className="text-sm text-gray-400">Add some products to get started</p>
</div>
    ) : (
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* LEFT: Cart Items */}
        <div className="lg:col-span-2 space-y-5">

          {cart.map((item) => (
            <div
              key={item.id}
              className="flex flex-col sm:flex-row items-center justify-between bg-white p-5 rounded-xl shadow-sm hover:shadow-md transition"
            >

              {/* Product Info */}
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-800">
                  {item.title}
                </h3>
                <p className="text-gray-500 mt-1">
                  Price: <span className="font-medium text-gray-700">${item.price}</span>
                </p>
              </div>

              {/* Quantity Controls */}
              <div className="flex items-center gap-3 mt-4 sm:mt-0">

                <button
                  onClick={() => decreaseQty(item.id)}
                  className="w-9 h-9 flex items-center justify-center border rounded-md hover:bg-gray-100 text-lg"
                >
                  -
                </button>

                <span className="font-semibold w-8 text-center">
                  {item.quantity}
                </span>

                <button
                  onClick={() => increaseQty(item.id)}
                  className="w-9 h-9 flex items-center justify-center border rounded-md hover:bg-gray-100 text-lg"
                >
                  +
                </button>

              </div>

              {/* Remove */}
              <button
                onClick={() => removeFromCart(item.id)}
                className="mt-4 sm:mt-0 text-sm text-red-500 hover:text-red-700 font-medium"
              >
                Remove
              </button>

            </div>
          ))}

        </div>

        {/* RIGHT: Summary */}
        <div className="bg-white p-6 rounded-xl shadow-md h-fit sticky top-10">

          <h2 className="text-xl font-bold text-gray-800 mb-5">
            Order Summary
          </h2>

          <div className="flex justify-between text-gray-600 mb-3">
            <span>Subtotal</span>
            <span>${total.toFixed(2)}</span>
          </div>

          <div className="flex justify-between text-gray-600 mb-3">
            <span>Shipping</span>
            <span>Free</span>
          </div>

          <div className="border-t pt-4 mt-4 flex justify-between">
            <span className="text-lg font-semibold">Total</span>
            <span className="text-lg font-bold text-gray-900">
              ${total.toFixed(2)}
            </span>
          </div>

          <button className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition">
            Checkout
          </button>

        </div>

      </div>
    )}
  </div>
  )
}

export default Cart