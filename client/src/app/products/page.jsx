'use client';
import { useEffect, useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import api from '@/lib/api';
import ProductCard from '@/components/ProductCard';
import Loader from '@/components/Loader';
import Message from '@/components/Message';
import Paginate from '@/components/Paginate';
import { FiSearch, FiFilter, FiX } from 'react-icons/fi';

function ProductsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [category, setCategory] = useState(searchParams.get('category') || '');
  const [minPrice, setMinPrice] = useState(searchParams.get('minPrice') || '');
  const [maxPrice, setMaxPrice] = useState(searchParams.get('maxPrice') || '');

  const currentPage = Number(searchParams.get('page')) || 1;

  useEffect(() => {
    api.get('/products/categories').then((r) => setCategories(r.data));
  }, []);

  useEffect(() => {
    setLoading(true);
    const q = new URLSearchParams();
    if (searchParams.get('search')) q.set('search', searchParams.get('search'));
    if (searchParams.get('category')) q.set('category', searchParams.get('category'));
    if (searchParams.get('minPrice')) q.set('minPrice', searchParams.get('minPrice'));
    if (searchParams.get('maxPrice')) q.set('maxPrice', searchParams.get('maxPrice'));
    q.set('page', currentPage);

    api.get(`/products?${q.toString()}`)
      .then((r) => {
        setProducts(r.data.products);
        setPage(r.data.page);
        setPages(r.data.pages);
        setTotal(r.data.total);
      })
      .catch(() => setError('Failed to load products'))
      .finally(() => setLoading(false));
  }, [searchParams]);

  const applyFilters = () => {
    const q = new URLSearchParams();
    if (search) q.set('search', search);
    if (category) q.set('category', category);
    if (minPrice) q.set('minPrice', minPrice);
    if (maxPrice) q.set('maxPrice', maxPrice);
    router.push(`/products?${q.toString()}`);
  };

  const clearFilters = () => {
    setSearch(''); setCategory(''); setMinPrice(''); setMaxPrice('');
    router.push('/products');
  };

  const hasFilters = searchParams.get('search') || searchParams.get('category') || searchParams.get('minPrice') || searchParams.get('maxPrice');

  return (
    <div className="flex flex-col md:flex-row gap-6">
      {/* Sidebar */}
      <aside className="md:w-60 flex-shrink-0">
        <div className="card p-4 sticky top-20">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold flex items-center gap-2"><FiFilter size={16}/> Filters</h2>
            {hasFilters && (
              <button onClick={clearFilters} className="text-red-500 text-xs flex items-center gap-1">
                <FiX size={12}/> Clear
              </button>
            )}
          </div>
          <div className="space-y-4">
            <div>
              <label className="text-sm text-gray-600 mb-1 block">Search</label>
              <input value={search} onChange={(e) => setSearch(e.target.value)} className="input text-sm" placeholder="Search products..." />
            </div>
            <div>
              <label className="text-sm text-gray-600 mb-1 block">Category</label>
              <select value={category} onChange={(e) => setCategory(e.target.value)} className="input text-sm">
                <option value="">All Categories</option>
                {categories.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="text-sm text-gray-600 mb-1 block">Price Range (৳)</label>
              <div className="flex gap-2">
                <input value={minPrice} onChange={(e) => setMinPrice(e.target.value)} className="input text-sm" placeholder="Min" type="number" />
                <input value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} className="input text-sm" placeholder="Max" type="number" />
              </div>
            </div>
            <button onClick={applyFilters} className="btn-primary w-full text-sm flex items-center justify-center gap-2">
              <FiSearch size={14}/> Apply
            </button>
          </div>
        </div>
      </aside>

      {/* Products */}
      <div className="flex-1">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-xl font-bold">Products</h1>
          {!loading && <span className="text-sm text-gray-500">{total} results</span>}
        </div>
        {loading && <Loader />}
        {error && <Message type="error">{error}</Message>}
        {!loading && !error && products.length === 0 && (
          <Message type="info">No products found. Try different filters.</Message>
        )}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((p) => <ProductCard key={p._id} product={p} />)}
        </div>
        <Paginate page={page} pages={pages} />
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<Loader />}>
      <ProductsContent />
    </Suspense>
  );
}
