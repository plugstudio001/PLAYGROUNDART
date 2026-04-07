import { motion } from 'motion/react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

export default function Cart() {
  const { cart, removeFromCart } = useCart();
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-4xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-serif font-bold text-gray-900 mb-12">Your Cart</h1>
      {cart.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-gray-600 mb-8">Your cart is empty.</p>
          <Link to="/shop" className="bg-gray-900 text-white px-8 py-3 rounded font-medium hover:bg-gray-800">Continue Shopping</Link>
        </div>
      ) : (
        <div className="space-y-8">
          {cart.map((item) => (
            <div key={item.id} className="flex items-center justify-between border-b pb-8">
              <div className="flex items-center gap-6">
                <img src={item.imageUrls[0]} alt={item.title} className="w-24 h-24 object-cover rounded" referrerPolicy="no-referrer" />
                <div>
                  <h3 className="font-bold text-lg">{item.title}</h3>
                  <p className="text-gray-600">{item.artist}</p>
                  <p className="font-medium">Sh{item.price.toFixed(2)} x {item.quantity}</p>
                </div>
              </div>
              <button onClick={() => removeFromCart(item.id)} className="text-red-600 hover:underline">Remove</button>
            </div>
          ))}
          <div className="text-right">
            <p className="text-2xl font-bold mb-6">Total: Sh{total.toFixed(2)}</p>
            <Link to="/checkout" className="bg-gray-900 text-white px-8 py-3 rounded font-medium hover:bg-gray-800">Proceed to Checkout</Link>
          </div>
        </div>
      )}
    </motion.div>
  );
}
