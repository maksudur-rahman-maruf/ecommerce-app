'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import api from '@/lib/api';
import Loader from '@/components/Loader';
import Message from '@/components/Message';
import { toast } from 'react-hot-toast';
import { FiPlus, FiEdit2, FiTrash2 } from 'react-icons/fi';

export default function AdminProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleting, setDeleting] = useState('');

  const fetchProducts = () => {
    setLoading(true);
    api.get('/products?limit=100')
      .then((r) => setProducts(r.data.products))
      .catch(() => setError('Failed to load products'))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchProducts(); }, []);

  const handleDelete = async (id, name) => {
    if (!confirm(`Delete "${name}"?`)) return;
    setDeleting(id);
    try {
      await api.delete(`/products/${id}`);
      toast.success('Product deleted');
      setProducts((p) => p.filter((x) => x._id !== id));
    } catch {
      toast.error('Delete failed');
    } finally {
      setDeleting('');
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Products</h1>
        <Link href="/admin/products/create" className="btn-primary flex items-center gap-2 text-sm">
          <FiPlus /> Add Product
        </Link>
      </div>
      {loading && <Loader />}
      {error && <Message type="error">{error}</Message>}
      {!loading && !error && (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-gray-600">
                <tr>
                  <th className="px-4 py-3 text-left">Product</th>
                  <th className="px-4 py-3 text-left">Category</th>
                  <th className="px-4 py-3 text-right">Price</th>
                  <th className="px-4 py-3 text-right">Stock</th>
                  <th className="px-4 py-3 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {products.map((p) => (
                  <tr key={p._id} className="hover:bg-gray-50">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="relative w-10 h-10 flex-shrink-0 bg-gray-100 rounded overflow-hidden">
                          {p.images?.[0] && <Image src={p.images[0]} alt={p.name} fill className="object-cover" sizes="40px" />}
                        </div>
                        <span className="font-medium line-clamp-1">{p.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-gray-600">{p.category}</td>
                    <td className="px-4 py-3 text-right font-semibold">৳{p.price.toLocaleString()}</td>
                    <td className="px-4 py-3 text-right">
                      <span className={p.stock > 0 ? 'text-green-600' : 'text-red-600'}>{p.stock}</span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <div className="flex justify-center gap-2">
                        <Link href={`/admin/products/${p._id}`} className="p-1.5 text-blue-600 hover:bg-blue-50 rounded">
                          <FiEdit2 size={15} />
                        </Link>
                        <button onClick={() => handleDelete(p._id, p.name)} disabled={deleting === p._id} className="p-1.5 text-red-600 hover:bg-red-50 rounded disabled:opacity-50">
                          <FiTrash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
