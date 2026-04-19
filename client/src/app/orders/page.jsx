'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';
import { useAuthStore } from '@/store/authStore';
import Loader from '@/components/Loader';
import Message from '@/components/Message';
import { FiEye } from 'react-icons/fi';

export default function OrderHistoryPage() {
  const { user } = useAuthStore();
  const router = useRouter();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user) { router.replace('/login'); return; }
    api.get('/orders/my')
      .then((r) => setOrders(r.data))
      .catch(() => setError('Failed to load orders'))
      .finally(() => setLoading(false));
  }, [user]);

  const statusBadge = (order) => {
    if (order.isDelivered) return <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">Delivered</span>;
    if (order.isPaid) return <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">Paid</span>;
    return <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded-full">Pending</span>;
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">My Orders</h1>
      {loading && <Loader />}
      {error && <Message type="error">{error}</Message>}
      {!loading && orders.length === 0 && <Message type="info">You have no orders yet. <Link href="/products" className="text-blue-600 underline">Shop now!</Link></Message>}
      {orders.length > 0 && (
        <div className="card overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="px-4 py-3 text-left">Order ID</th>
                <th className="px-4 py-3 text-left">Date</th>
                <th className="px-4 py-3 text-right">Total</th>
                <th className="px-4 py-3 text-center">Status</th>
                <th className="px-4 py-3 text-center">View</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {orders.map((o) => (
                <tr key={o._id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-mono text-xs">{o._id.slice(-8).toUpperCase()}</td>
                  <td className="px-4 py-3 text-gray-600">{new Date(o.createdAt).toLocaleDateString()}</td>
                  <td className="px-4 py-3 text-right font-semibold">৳{o.totalPrice.toLocaleString()}</td>
                  <td className="px-4 py-3 text-center">{statusBadge(o)}</td>
                  <td className="px-4 py-3 text-center">
                    <Link href={`/orders/${o._id}`} className="text-blue-600 hover:text-blue-800">
                      <FiEye size={16} className="inline" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
