'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useCartStore } from '@/store/cartStore';
import { useAuthStore } from '@/store/authStore';
import CheckoutSteps from '@/components/CheckoutSteps';

export default function ShippingPage() {
  const { setShippingAddress, shippingAddress } = useCartStore();
  const { user } = useAuthStore();
  const router = useRouter();
  const [form, setForm] = useState({ address: '', city: '', postalCode: '', country: 'Bangladesh', ...(shippingAddress || {}) });

  useEffect(() => { if (!user) router.replace('/login'); }, [user]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setShippingAddress(form);
    router.push('/checkout/payment');
  };

  return (
    <div className="max-w-lg mx-auto">
      <CheckoutSteps active={1} />
      <div className="card p-8">
        <h1 className="text-2xl font-bold mb-6">Shipping Address</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Street Address</label>
            <input value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} required className="input" placeholder="123 Main Street, Apt 4" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">City</label>
              <input value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} required className="input" placeholder="Dhaka" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Postal Code</label>
              <input value={form.postalCode} onChange={(e) => setForm({ ...form, postalCode: e.target.value })} required className="input" placeholder="1200" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Country</label>
            <input value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })} required className="input" placeholder="Bangladesh" />
          </div>
          <button type="submit" className="btn-primary w-full py-3">Continue to Payment</button>
        </form>
      </div>
    </div>
  );
}
