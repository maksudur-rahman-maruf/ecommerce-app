'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import api from '@/lib/api';
import ProductCard from '@/components/ProductCard';
import Loader from '@/components/Loader';
import Message from '@/components/Message';
import { FiArrowRight, FiShoppingBag, FiTruck, FiShield } from 'react-icons/fi';

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/products?limit=8')
      .then((r) => setProducts(r.data.products))
      .catch(() => setError('Failed to load products'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white rounded-2xl p-8 md:p-16 mb-12 text-center">
        <h1 className="text-3xl md:text-5xl font-bold mb-4">Welcome to ShopZone</h1>
        <p className="text-blue-100 text-lg mb-8 max-w-xl mx-auto">
          Discover thousands of products at unbeatable prices. Shop with confidence.
        </p>
        <Link href="/products" className="inline-flex items-center gap-2 bg-white text-blue-700 font-semibold px-6 py-3 rounded-full hover:bg-blue-50 transition-colors">
          Shop Now <FiArrowRight />
        </Link>
      </section>

      {/* Features */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
        {[
          { icon: <FiShoppingBag size={28} />, title: 'Wide Selection', desc: 'Thousands of products across all categories' },
          { icon: <FiTruck size={28} />, title: 'Fast Delivery', desc: 'Quick and reliable shipping to your door' },
          { icon: <FiShield size={28} />, title: 'Secure Shopping', desc: 'Your data and payments are always protected' },
        ].map(({ icon, title, desc }) => (
          <div key={title} className="card p-6 flex flex-col items-center text-center">
            <div className="text-blue-600 mb-3">{icon}</div>
            <h3 className="font-semibold mb-1">{title}</h3>
            <p className="text-sm text-gray-500">{desc}</p>
          </div>
        ))}
      </section>

      {/* Featured Products */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Featured Products</h2>
          <Link href="/products" className="text-blue-600 hover:underline flex items-center gap-1 text-sm">
            View all <FiArrowRight size={14} />
          </Link>
        </div>
        {loading && <Loader />}
        {error && <Message type="error">{error}</Message>}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((p) => <ProductCard key={p._id} product={p} />)}
        </div>
      </section>
    </div>
  );
}
