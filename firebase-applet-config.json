import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ShoppingCart, ChevronLeft, ChevronRight } from 'lucide-react';
import { doc, getDoc } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { useCart } from '../context/CartContext';
import { Painting } from '../types';
import Breadcrumbs from '../components/Breadcrumbs';

const MOCK_REVIEWS = [
  { id: '1', user: 'Alice', rating: 5, comment: 'Absolutely stunning piece!' },
  { id: '2', user: 'Bob', rating: 4, comment: 'Great quality, looks perfect in my living room.' },
];

export default function ProductPage() {
  const { id } = useParams<{ id: string }>();
  const { addToCart } = useCart();
  const [painting, setPainting] = useState<Painting | null>(null);
  const [loading, setLoading] = useState(true);
  const [reviews, setReviews] = useState(MOCK_REVIEWS);
  const [newReview, setNewReview] = useState('');
  const [rating, setRating] = useState(5);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  useEffect(() => {
    const fetchPainting = async () => {
      if (!id) return;
      try {
        const docRef = doc(db, 'paintings', id);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setPainting({ id: docSnap.id, ...docSnap.data() } as Painting);
        }
      } catch (error) {
        handleFirestoreError(error, OperationType.GET, `paintings/${id}`);
      } finally {
        setLoading(false);
      }
    };
    fetchPainting();
  }, [id]);

  if (loading) return <div className="p-16 text-center">Loading...</div>;
  if (!painting) return <div className="p-16 text-center">Painting not found.</div>;

  const nextImage = () => setCurrentImageIndex((prev) => (prev + 1) % painting.imageUrls.length);
  const prevImage = () => setCurrentImageIndex((prev) => (prev - 1 + painting.imageUrls.length) % painting.imageUrls.length);

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const review = { id: Date.now().toString(), user: 'You', rating, comment: newReview };
    setReviews([...reviews, review]);
    setNewReview('');
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-7xl mx-auto px-6 py-16">
      <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Shop', path: '/shop' }, { label: painting.title, path: `/product/${id}` }]} />
      <div className="grid md:grid-cols-2 gap-12 mb-16">
        <div className="relative group">
          <AnimatePresence mode="wait">
            <motion.img
              key={currentImageIndex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              src={painting.imageUrls[currentImageIndex]}
              alt={painting.title}
              className="w-full h-auto rounded-lg shadow-lg"
              referrerPolicy="no-referrer"
            />
          </AnimatePresence>
          {painting.imageUrls.length > 1 && (
            <>
              <button onClick={prevImage} className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-white/50 rounded-full hover:bg-white"><ChevronLeft /></button>
              <button onClick={nextImage} className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-white/50 rounded-full hover:bg-white"><ChevronRight /></button>
            </>
          )}
        </div>
        <div>
          <h1 className="text-4xl font-serif font-bold text-gray-900 mb-4">{painting.title}</h1>
          <p className="text-xl text-gray-600 mb-6">by {painting.artist}</p>
          <p className="text-3xl font-medium text-gray-900 mb-8">Sh{painting.price.toFixed(2)}</p>
          <p className="text-gray-700 mb-8">{painting.description}</p>
          <div className="flex gap-4">
            <button
              onClick={() => addToCart({ ...painting, quantity: 1 })}
              className="bg-gray-900 text-white px-8 py-4 rounded-md font-medium hover:bg-gray-800 flex items-center gap-2"
            >
              <ShoppingCart size={20} />
              Add to Cart
            </button>
            <button
              onClick={() => setShowPaymentModal(true)}
              className="bg-yellow-500 text-black px-8 py-4 rounded-md font-medium hover:bg-yellow-400"
            >
              Buy Now
            </button>
          </div>
        </div>
      </div>

      {showPaymentModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-lg shadow-xl max-w-md w-full">
            <h2 className="text-2xl font-bold mb-4">Select Payment Method</h2>
            <div className="space-y-4">
              {['Credit Card', 'PayPal', 'M-Pesa'].map((method) => (
                <button
                  key={method}
                  onClick={() => {
                    alert(`Processing payment via ${method}...`);
                    setShowPaymentModal(false);
                  }}
                  className="w-full p-4 border rounded-md hover:bg-gray-100 text-left"
                >
                  {method}
                </button>
              ))}
              <button
                onClick={() => setShowPaymentModal(false)}
                className="w-full p-4 text-gray-500 hover:text-gray-700"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="border-t pt-12">
        <h2 className="text-2xl font-serif font-bold text-gray-900 mb-8">Customer Reviews</h2>
        <div className="space-y-6 mb-12">
          {reviews.map((review) => (
            <div key={review.id} className="bg-gray-50 p-6 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                {[...Array(review.rating)].map((_, i) => <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />)}
              </div>
              <p className="font-medium text-gray-900">{review.user}</p>
              <p className="text-gray-700">{review.comment}</p>
            </div>
          ))}
        </div>

        <form onSubmit={handleReviewSubmit} className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold mb-4">Submit a Review</h3>
          <div className="flex gap-2 mb-4">
            {[1, 2, 3, 4, 5].map((r) => (
              <button key={r} type="button" onClick={() => setRating(r)} className={r <= rating ? 'text-yellow-400' : 'text-gray-300'}>
                <Star size={24} className="fill-current" />
              </button>
            ))}
          </div>
          <textarea value={newReview} onChange={(e) => setNewReview(e.target.value)} className="w-full p-3 border rounded-md mb-4" rows={4} placeholder="Write your review..." required />
          <button type="submit" className="bg-gray-900 text-white px-6 py-2 rounded-md font-medium hover:bg-gray-800">Submit Review</button>
        </form>
      </div>
    </motion.div>
  );
}
