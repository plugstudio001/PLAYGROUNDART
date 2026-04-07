import { motion } from 'motion/react';

export default function About() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-4xl mx-auto px-6 py-16">
      <h1 className="text-5xl font-serif font-bold text-gray-900 mb-8">Our Story</h1>
      <div className="prose prose-lg text-gray-600">
        <p className="mb-6">
          PLAYGROUND ART was born from a passion for art and the belief that every space deserves a soul. 
          We curate a unique collection of paintings from emerging and established artists, bringing 
          the gallery experience directly to your home.
        </p>
        <p className="mb-6">
          Our mission is to support artists and foster creative expression by providing a platform 
          where art can be discovered, admired, and cherished. We believe that art is not just 
          decoration; it is an emotion, a conversation, and a reflection of the human spirit.
        </p>
        <p>
          Thank you for being part of our journey and for choosing PLAYGROUND ART to bring beauty 
          into your life.
        </p>
      </div>
    </motion.div>
  );
}
