import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { useSearchParams } from 'react-router-dom';
import { collection, getDocs } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { Painting } from '../types';
import PaintingModal from '../components/PaintingModal';
import Breadcrumbs from '../components/Breadcrumbs';

export default function Shop() {
  const [paintings, setPaintings] = useState<Painting[]>([]);
  const [selectedPainting, setSelectedPainting] = useState<Painting | null>(null);
  const [loading, setLoading] = useState(true);
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get('search')?.toLowerCase() || '';

  useEffect(() => {
    const fetchPaintings = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, 'paintings'));
        const data = querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() } as Painting));
        setPaintings(data);
      } catch (error) {
        handleFirestoreError(error, OperationType.LIST, 'paintings');
      } finally {
        setLoading(false);
      }
    };
    fetchPaintings();
  }, []);

  const filteredPaintings = paintings.filter(
    (p) =>
      p.title.toLowerCase().includes(searchQuery) ||
      p.artist.toLowerCase().includes(searchQuery)
  );

  if (loading) return <div className="p-16 text-center">Loading...</div>;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="max-w-7xl mx-auto px-6 py-16">
      <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Shop', path: '/shop' }]} />
      <h2 className="text-4xl font-serif font-bold text-gray-900 mb-12">
        {searchQuery ? `Results for "${searchQuery}"` : 'Shop Paintings'}
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {filteredPaintings.map((painting) => (
          <div key={painting.id} className="group cursor-pointer" onClick={() => setSelectedPainting(painting)}>
            <div className="bg-gray-100 mb-4 overflow-hidden aspect-[3/4]">
              <img src={painting.imageUrls[0]} alt={painting.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" referrerPolicy="no-referrer" />
            </div>
            <h3 className="text-lg font-medium text-gray-900">{painting.title}</h3>
            <p className="text-sm text-gray-600">{painting.artist}</p>
          </div>
        ))}
      </div>
      {selectedPainting && <PaintingModal painting={selectedPainting} onClose={() => setSelectedPainting(null)} />}
    </motion.div>
  );
}
