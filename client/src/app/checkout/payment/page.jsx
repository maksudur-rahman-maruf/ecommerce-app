'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useCartStore } from '@/store/cartStore';
import { useAuthStore } from '@/store/authStore';
import CheckoutSteps from '@/components/CheckoutSteps';

const methods = ['Cash on Delivery', 'Bank Transfer', 'Mobile Banking'];

export default function PaymentPage() {
  const { setPaymentMethod, paymentMethod, shippingAddress } = useCartStore();
  const { user } = useAuthStore();
  const router = useRouter();
  const [selected, setSelected] = useState(paymentMethod || 'Cash on Delivery');

  useEffect(() => {
    if (!user) router.replace('/login');
    if (!shippingAddress) router.replace('/checkout/shipping');
  }, [user, shippingAddress]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setPaymentMethod(selected);
    router.push('/checkout/placeorder');
  };

  return (
    <div className="max-w-lg mx-auto">
      <CheckoutSteps active={2} />
      <div className="card p-8">
        <h1 className="text-2xl font-bold mb-6">Payment Method</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          {methods.map((m) => (
            <label key={m} className={`flex items-center gap-3 p-4 border rounded-lg cursor-pointer transition-colors ${selected === m ? 'border-blue-500 bg-blue-50' : 'hover:bg-gray-50'}`}>
              <input type="radio" value={m} checked={selected === m} onChange={() => setSelected(m)} className="accent-blue-600" />
              <span className="font-medium">{m}</span>
            </label>
          ))}
          <button type="submit" className="btn-primary w-full py-3 mt-4">Review Order</button>
        </form>
      </div>
    </div>
  );
}
