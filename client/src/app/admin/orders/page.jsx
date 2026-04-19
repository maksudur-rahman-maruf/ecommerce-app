'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import api from '@/lib/api';
import Loader from '@/components/Loader';
import Message from '@/components/Message';
import { toast } from 'react-hot-toast';
import { FiEye, FiCheckCircle } from 'react-icons/fi';

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [updating, setUpdating] = useState('');

  useEffect(() => {
    api.get('/orders')
      .then((r) => setOrders(r.data))
      .catch(() => setError('Failed to load orders'))
      .finally(() => setLoading(false));
  }, []);

  const handlePay = async (id) => {
    setUpdating(id + 'pay');
    try {
      const { data } = await api.put(`/orders/${id}/pay`);
      setOrders((o) => o.map((x) => x._id === id ? data : x));
      toast.success('Marked as paid');
    } catch { toast.error('Update failed'); }
    finally { setUpdating(''); }
  };

  const handleDeliver = async (id) => {
    setUpdating(id + 'deliver');
    try {
      const { data } = await api.put(`/orders/${id}/deliver`);
      setOrders((o) => o.map((x) => x._id === id ? data : x));
      toast.success('Marked as delivered');
    } catch { toast.error('Update failed'); }
    finally { setUpdating(''); }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">All Orders ({orders.length})</h1>
      {loading && <Loader />}
      {error && <Message type="error">{error}</Message>}
      {!loading && !error && (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-gray-600">
                <tr>
                  <th className="px-4 py-3 text-left">ID</th>
                  <th className="px-4 py-3 text-left">Customer</th>
                  <th className="px-4 py-3 text-left">Date</th>
                  <th className="px-4 py-3 text-right">Total</th>
                  <th className="px-4 py-3 text-center">Paid</th>
                  <th className="px-4 py-3 text-center">Delivered</th>
                  <th className="px-4 py-3 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {orders.map((o) => (
                  <tr key={o._id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 font-mono text-xs">{o._id.slice(-8).toUpperCase()}</td>
                    <td className="px-4 py-3">{o.user?.name || 'N/A'}</td>
                    <td className="px-4 py-3 text-gray-500">{new Date(o.createdAt).toLocaleDateString()}</td>
                    <td className="px-4 py-3 text-right font-semibold">৳{o.totalPrice.toLocaleString()}</td>
                    <td className="px-4 py-3 text-center">
                      {o.isPaid
                        ? <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">Paid</span>
                        : <button onClick={() => handlePay(o._id)} disabled={updating === o._id + 'pay'} className="text-xs bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded-full hover:bg-yellow-200 disabled:opacity-50">Mark Paid</button>}
                    </td>
                    <td className="px-4 py-3 text-center">
                      {o.isDelivered
                        ? <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">Delivered</span>
                        : <button onClick={() => handleDeliver(o._id)} disabled={updating === o._id + 'deliver'} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full hover:bg-gray-200 disabled:opacity-50">Mark Delivered</button>}
                    </td>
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
        </div>
      )}
    </div>
  );
}
