import { motion } from 'motion/react';
import { useCart } from '../context/CartContext';

export default function Checkout() {
  const { cart } = useCart();
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-4xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-serif font-bold text-gray-900 mb-12">Checkout</h1>
      <div className="grid md:grid-cols-2 gap-12">
        <form className="space-y-6">
          <h2 className="text-2xl font-bold mb-4">Shipping Information</h2>
          <input type="text" placeholder="Full Name" className="w-full p-3 border rounded" required />
          <input type="email" placeholder="Email" className="w-full p-3 border rounded" required />
          <input type="text" placeholder="Address" className="w-full p-3 border rounded" required />
          <input type="text" placeholder="City" className="w-full p-3 border rounded" required />
          <input type="text" placeholder="Postal Code" className="w-full p-3 border rounded" required />
          <h2 className="text-2xl font-bold mb-4 mt-8">Payment</h2>
          <input type="text" placeholder="Card Number" className="w-full p-3 border rounded" required />
          <div className="flex gap-4">
            <input type="text" placeholder="MM/YY" className="w-1/2 p-3 border rounded" required />
            <input type="text" placeholder="CVC" className="w-1/2 p-3 border rounded" required />
          </div>
          <button type="submit" className="w-full bg-gray-900 text-white p-4 rounded font-medium hover:bg-gray-800">Place Order</button>
        </form>
        <div className="bg-gray-50 p-8 rounded-lg">
          <h2 className="text-2xl font-bold mb-6">Order Summary</h2>
          {cart.map((item) => (
            <div key={item.id} className="flex justify-between mb-4">
              <p>{item.title} (x{item.quantity})</p>
              <p>Sh{(item.price * item.quantity).toFixed(2)}</p>
            </div>
          ))}
          <div className="border-t pt-4 mt-4">
            <p className="text-xl font-bold">Total: Sh{total.toFixed(2)}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
