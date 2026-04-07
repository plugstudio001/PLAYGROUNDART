import { motion, AnimatePresence } from 'motion/react';
import { X, ShoppingCart } from 'lucide-react';
import { Painting } from '../types';
import { useCart } from '../context/CartContext';

interface PaintingModalProps {
  painting: Painting;
  onClose: () => void;
}

export default function PaintingModal({ painting, onClose }: PaintingModalProps) {
  const { addToCart } = useCart();

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.95 }}
          animate={{ scale: 1 }}
          exit={{ scale: 0.95 }}
          className="bg-white rounded-lg max-w-2xl w-full overflow-hidden shadow-xl"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="relative">
            <img src={painting.imageUrls[0]} alt={painting.title} className="w-full h-80 object-cover" referrerPolicy="no-referrer" />
            <button onClick={onClose} className="absolute top-4 right-4 p-2 bg-white/80 rounded-full hover:bg-white">
              <X size={20} />
            </button>
          </div>
          <div className="p-8">
            <h2 className="text-3xl font-serif font-bold text-gray-900 mb-2">{painting.title}</h2>
            <p className="text-gray-600 mb-4">by {painting.artist}</p>
            <p className="text-2xl font-medium text-gray-900 mb-6">Sh{painting.price.toFixed(2)}</p>
            <p className="text-gray-700 mb-8">{painting.description}</p>
            <button
              onClick={() => {
                addToCart({ ...painting, quantity: 1 });
                onClose();
              }}
              className="w-full bg-gray-900 text-white py-4 rounded-md font-medium hover:bg-gray-800 flex items-center justify-center gap-2"
            >
              <ShoppingCart size={20} />
              Add to Cart
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
