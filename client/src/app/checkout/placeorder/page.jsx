'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { useCartStore } from '@/store/cartStore';
import { useAuthStore } from '@/store/authStore';
import CheckoutSteps from '@/components/CheckoutSteps';
import api from '@/lib/api';
import { toast } from 'react-hot-toast';

export default function PlaceOrderPage() {
  const { cartItems, shippingAddress, paymentMethod, clearCart } = useCartStore();
  const { user } = useAuthStore();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const totalPrice = cartItems.reduce((a, i) => a + i.price * i.qty, 0);

  useEffect(() => {
    if (!user) router.replace('/login');
    if (!shippingAddress) router.replace('/checkout/shipping');
    if (cartItems.length === 0) router.replace('/cart');
  }, [user, shippingAddress, cartItems]);

  const placeOrder = async () => {
    setLoading(true);
    try {
      const { data } = await api.post('/orders', {
        orderItems: cartItems.map((i) => ({
          product: i._id,
          name: i.name,
          qty: i.qty,
          price: i.price,
          image: i.images?.[0] || '',
        })),
        shippingAddress,
        paymentMethod,
        totalPrice,
      });
      clearCart();
      toast.success('Order placed successfully!');
      router.push(`/orders/${data._id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <CheckoutSteps active={3} />
      <h1 className="text-2xl font-bold mb-6">Review Your Order</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-4">
          {/* Shipping */}
          <div className="card p-4">
            <h2 className="font-semibold mb-2">Shipping Address</h2>
            {shippingAddress && (
              <p className="text-gray-600 text-sm">
                {shippingAddress.address}, {shippingAddress.city}, {shippingAddress.postalCode}, {shippingAddress.country}
              </p>
            )}
            <Link href="/checkout/shipping" className="text-blue-600 text-sm hover:underline mt-1 block">Edit</Link>
          </div>

          {/* Payment */}
          <div className="card p-4">
            <h2 className="font-semibold mb-2">Payment Method</h2>
            <p className="text-gray-600 text-sm">{paymentMethod}</p>
            <Link href="/checkout/payment" className="text-blue-600 text-sm hover:underline mt-1 block">Edit</Link>
          </div>

          {/* Items */}
          <div className="card p-4">
            <h2 className="font-semibold mb-3">Order Items</h2>
            <div className="space-y-3">
              {cartItems.map((item) => (
                <div key={item._id} className="flex items-center gap-3">
                  <div className="relative w-14 h-14 flex-shrink-0 bg-gray-100 rounded overflow-hidden">
                    {item.images?.[0] && <Image src={item.images[0]} alt={item.name} fill className="object-cover" sizes="56px" />}
                  </div>
                  <div className="flex-1">
                    <Link href={`/products/${item._id}`} className="text-sm font-medium hover:text-blue-600">{item.name}</Link>
                  </div>
                  <span className="text-sm text-gray-600">{item.qty} × ৳{item.price.toLocaleString()} = <strong>৳{(item.qty * item.price).toLocaleString()}</strong></span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Summary */}
        <div className="card p-6 h-fit sticky top-20">
          <h2 className="font-bold mb-4">Order Summary</h2>
          <div className="space-y-2 text-sm mb-4">
            <div className="flex justify-between"><span>Items</span><span>৳{totalPrice.toLocaleString()}</span></div>
            <div className="flex justify-between"><span>Shipping</span><span className="text-green-600">Free</span></div>
            <div className="border-t pt-2 flex justify-between font-bold text-base"><span>Total</span><span>৳{totalPrice.toLocaleString()}</span></div>
          </div>
          <button onClick={placeOrder} disabled={loading || cartItems.length === 0} className="btn-primary w-full py-3">
            {loading ? 'Placing Order...' : 'Place Order'}
          </button>
        </div>
      </div>
    </div>
  );
}
