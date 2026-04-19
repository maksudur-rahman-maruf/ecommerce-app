'use client';
import { useEffect, useState } from 'react';
import api from '@/lib/api';
import Loader from '@/components/Loader';
import { FiShoppingBag, FiDollarSign, FiCheckCircle, FiPackage } from 'react-icons/fi';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [products, setProducts] = useState(0);
  const [users, setUsers] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get('/orders/stats'),
      api.get('/products?limit=1'),
      api.get('/auth/users'),
    ]).then(([s, p, u]) => {
      setStats(s.data);
      setProducts(p.data.total);
      setUsers(u.data.length);
    }).finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader />;

  const cards = [
    { label: 'Total Orders', value: stats?.totalOrders || 0, icon: <FiShoppingBag size={24} />, color: 'bg-blue-500' },
    { label: 'Total Sales', value: `৳${(stats?.totalSales || 0).toLocaleString()}`, icon: <FiDollarSign size={24} />, color: 'bg-green-500' },
    { label: 'Paid Orders', value: stats?.paidOrders || 0, icon: <FiCheckCircle size={24} />, color: 'bg-purple-500' },
    { label: 'Total Products', value: products, icon: <FiPackage size={24} />, color: 'bg-orange-500' },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {cards.map(({ label, value, icon, color }) => (
          <div key={label} className="card p-5 flex items-center gap-4">
            <div className={`${color} text-white p-3 rounded-lg`}>{icon}</div>
            <div>
              <p className="text-2xl font-bold">{value}</p>
              <p className="text-sm text-gray-500">{label}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="card p-5">
          <h2 className="font-semibold mb-2">Users</h2>
          <p className="text-3xl font-bold text-blue-600">{users}</p>
          <p className="text-sm text-gray-500 mt-1">Registered accounts</p>
        </div>
        <div className="card p-5">
          <h2 className="font-semibold mb-2">Pending Orders</h2>
          <p className="text-3xl font-bold text-yellow-600">{(stats?.totalOrders || 0) - (stats?.paidOrders || 0)}</p>
          <p className="text-sm text-gray-500 mt-1">Awaiting payment</p>
        </div>
      </div>
    </div>
  );
}
