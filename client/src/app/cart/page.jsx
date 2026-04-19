'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useCartStore } from '@/store/cartStore';
import { useAuthStore } from '@/store/authStore';
import { FiTrash2, FiArrowRight, FiShoppingBag } from 'react-icons/fi';
import { toast } from 'react-hot-toast';

export default function CartPage() {
  const { cartItems, removeFromCart, updateQty, clearCart } = useCartStore();
  const totalPrice = cartItems.reduce((a, i) => a + i.price * i.qty, 0);
  const { user } = useAuthStore();
  const router = useRouter();

  const handleCheckout = () => {
    if (!user) { toast.error('Please login to checkout'); router.push('/login'); return; }
    router.push('/checkout/shipping');
  };

  if (cartItems.length === 0) {
    return (
      <div className="text-center py-20">
        <FiShoppingBag size={64} className="mx-auto text-gray-300 mb-4" />
        <h2 className="text-2xl font-bold mb-2">Your cart is empty</h2>
        <p className="text-gray-500 mb-6">Start adding some products!</p>
        <Link href="/products" className="btn-primary inline-flex">Browse Products</Link>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Shopping Cart ({cartItems.length} items)</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {cartItems.map((item) => (
            <div key={item._id} className="card p-4 flex gap-4 items-center">
              <div className="relative w-20 h-20 flex-shrink-0 bg-gray-100 rounded-md overflow-hidden">
                {item.images?.[0] ? (
                  <Image src={item.images[0]} alt={item.name} fill className="object-cover" sizes="80px" />
                ) : <div className="w-full h-full bg-gray-200" />}
              </div>
              <div className="flex-1 min-w-0">
                <Link href={`/products/${item._id}`} className="font-semibold hover:text-blue-600 line-clamp-1">{item.name}</Link>
                <div className="text-blue-600 font-bold mt-1">৳{item.price.toLocaleString()}</div>
              </div>
              <div className="flex items-center border rounded-md">
                <button onClick={() => updateQty(item._id, item.qty - 1)} className="px-2 py-1 hover:bg-gray-100">−</button>
                <span className="px-3 py-1">{item.qty}</span>
                <button onClick={() => updateQty(item._id, item.qty + 1)} className="px-2 py-1 hover:bg-gray-100">+</button>
              </div>
              <div className="font-semibold w-24 text-right">৳{(item.price * item.qty).toLocaleString()}</div>
              <button onClick={() => removeFromCart(item._id)} className="text-red-500 hover:text-red-700 ml-2">
                <FiTrash2 size={18} />
              </button>
            </div>
          ))}
          <button onClick={() => { clearCart(); toast.success('Cart cleared'); }} className="btn-danger text-sm">
            Clear Cart
          </button>
        </div>

        <div className="card p-6 h-fit sticky top-20">
          <h2 className="text-lg font-bold mb-4">Order Summary</h2>
          <div className="space-y-2 mb-4">
            {cartItems.map((item) => (
              <div key={item._id} className="flex justify-between text-sm">
                <span className="text-gray-600 truncate mr-2">{item.name} × {item.qty}</span>
                <span>৳{(item.price * item.qty).toLocaleString()}</span>
              </div>
            ))}
          </div>
          <div className="border-t pt-4 flex justify-between font-bold text-lg mb-6">
            <span>Total</span>
            <span>৳{totalPrice.toLocaleString()}</span>
          </div>
          <button onClick={handleCheckout} className="btn-primary w-full flex items-center justify-center gap-2 py-3">
            Proceed to Checkout <FiArrowRight />
          </button>
          <Link href="/products" className="block text-center text-blue-600 hover:underline text-sm mt-3">
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
