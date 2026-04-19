'use client';
import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import api from '@/lib/api';
import { useAuthStore } from '@/store/authStore';
import Loader from '@/components/Loader';
import Message from '@/components/Message';
import { FiCheckCircle, FiClock } from 'react-icons/fi';

export default function OrderDetailPage() {
  const { id } = useParams();
  const { user } = useAuthStore();
  const router = useRouter();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user) { router.replace('/login'); return; }
    api.get(`/orders/${id}`)
      .then((r) => setOrder(r.data))
      .catch(() => setError('Order not found'))
      .finally(() => setLoading(false));
  }, [id, user]);

  if (loading) return <Loader />;
  if (error) return <Message type="error">{error}</Message>;
  if (!order) return null;

  const StatusRow = ({ label, done, date }) => (
    <div className="flex items-center gap-3">
      {done ? <FiCheckCircle className="text-green-500" size={20} /> : <FiClock className="text-gray-400" size={20} />}
      <div>
        <div className={`text-sm font-medium ${done ? 'text-green-700' : 'text-gray-500'}`}>{label}</div>
        {date && <div className="text-xs text-gray-400">{new Date(date).toLocaleString()}</div>}
      </div>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Order Details</h1>
        <Link href="/orders" className="text-blue-600 hover:underline text-sm">← My Orders</Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-4">
          {/* Items */}
          <div className="card p-4">
            <h2 className="font-semibold mb-3">Order Items</h2>
            <div className="space-y-3">
              {order.orderItems.map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="relative w-14 h-14 flex-shrink-0 bg-gray-100 rounded overflow-hidden">
                    {item.image && <Image src={item.image} alt={item.name} fill className="object-cover" sizes="56px" />}
                  </div>
                  <div className="flex-1 text-sm font-medium">{item.name}</div>
                  <span className="text-sm text-gray-600">{item.qty} × ৳{item.price.toLocaleString()} = <strong>৳{(item.qty * item.price).toLocaleString()}</strong></span>
                </div>
              ))}
            </div>
          </div>

          {/* Shipping */}
          <div className="card p-4">
            <h2 className="font-semibold mb-2">Shipping Address</h2>
            <p className="text-gray-600 text-sm">
              {order.shippingAddress.address}, {order.shippingAddress.city},{' '}
              {order.shippingAddress.postalCode}, {order.shippingAddress.country}
            </p>
          </div>

          {/* Payment */}
          <div className="card p-4">
            <h2 className="font-semibold mb-2">Payment</h2>
            <p className="text-gray-600 text-sm">Method: {order.paymentMethod}</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="card p-4">
            <h2 className="font-semibold mb-3">Order Summary</h2>
            <div className="text-sm space-y-1 mb-3">
              <div className="flex justify-between"><span>Subtotal</span><span>৳{order.totalPrice.toLocaleString()}</span></div>
              <div className="flex justify-between"><span>Shipping</span><span className="text-green-600">Free</span></div>
              <div className="border-t pt-2 flex justify-between font-bold"><span>Total</span><span>৳{order.totalPrice.toLocaleString()}</span></div>
            </div>
            <p className="text-xs text-gray-500 font-mono">ID: {order._id}</p>
            <p className="text-xs text-gray-400">{new Date(order.createdAt).toLocaleString()}</p>
          </div>

          <div className="card p-4 space-y-3">
            <h2 className="font-semibold">Order Status</h2>
            <StatusRow label="Order Placed" done date={order.createdAt} />
            <StatusRow label="Payment" done={order.isPaid} date={order.paidAt} />
            <StatusRow label="Delivered" done={order.isDelivered} date={order.deliveredAt} />
          </div>
        </div>
      </div>
    </div>
  );
}
