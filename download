import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="min-h-screen bg-[#0a0a0a] text-white">
      <section id="hero" className="relative h-[80vh] flex items-center justify-center bg-[url('https://images.unsplash.com/photo-1549887534-3db6d7f7f59e')] bg-cover bg-center">
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="text-center px-6 relative z-10">
          <h1 className="text-6xl md:text-8xl font-serif font-bold tracking-tighter mb-6">
            Where Art Meets Emotion
          </h1>
          <div className="flex gap-4 justify-center">
            <Link to="/shop" className="bg-yellow-500 text-black px-10 py-4 rounded-full font-medium hover:bg-yellow-400 transition">
              Shop Now
            </Link>
            <Link to="/shop" className="border border-white text-white px-10 py-4 rounded-full font-medium hover:bg-white hover:text-black transition">
              Explore Gallery
            </Link>
          </div>
        </div>
      </section>
      
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <h2 className="text-4xl font-serif font-bold text-center mb-12">Featured Collections</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: 'Abstract Beauty', img: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262', price: 'Sh120' },
            { title: 'Modern Vibes', img: 'https://images.unsplash.com/photo-1504196606672-aef5c9cefc92', price: 'Sh150' },
            { title: 'Golden Portrait', img: 'https://images.unsplash.com/photo-1513351799227-75df2026350c', price: 'Sh200' },
          ].map((item) => (
            <div key={item.title} className="bg-[#111] p-4 border border-[#333] group">
              <img src={item.img} alt={item.title} className="w-full h-64 object-cover mb-4" referrerPolicy="no-referrer" />
              <h3 className="text-xl font-bold mb-2">{item.title}</h3>
              <p className="text-yellow-500 font-medium mb-4">{item.price}</p>
              <button className="w-full bg-yellow-500 text-black py-2 font-medium hover:bg-yellow-400 transition">Add to Cart</button>
            </div>
          ))}
        </div>
      </section>
    </motion.div>
  );
}
