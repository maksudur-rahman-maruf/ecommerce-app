'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';
import { useCartStore } from '@/store/cartStore';
import { FiShoppingCart, FiUser, FiLogOut, FiGrid, FiMenu, FiX } from 'react-icons/fi';
import { useState } from 'react';

export default function Header() {
  const { user, logout } = useAuthStore();
  const cartItems = useCartStore((s) => s.cartItems);
  const totalItems = cartItems.reduce((a, i) => a + i.qty, 0);
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold text-blue-600">ShopZone</Link>

        <nav className="hidden md:flex items-center gap-6">
          <Link href="/products" className="text-gray-600 hover:text-blue-600 transition-colors">Products</Link>
          <Link href="/cart" className="relative text-gray-600 hover:text-blue-600">
            <FiShoppingCart size={22} />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </Link>
          {user ? (
            <div className="flex items-center gap-4">
              {user.isAdmin && (
                <Link href="/admin" className="flex items-center gap-1 text-gray-600 hover:text-blue-600">
                  <FiGrid size={18} /> Admin
                </Link>
              )}
              <Link href="/profile" className="flex items-center gap-1 text-gray-600 hover:text-blue-600">
                <FiUser size={18} /> {user.name.split(' ')[0]}
              </Link>
              <button onClick={handleLogout} className="flex items-center gap-1 text-gray-600 hover:text-red-600">
                <FiLogOut size={18} />
              </button>
            </div>
          ) : (
            <div className="flex gap-3">
              <Link href="/login" className="btn-secondary text-sm">Login</Link>
              <Link href="/register" className="btn-primary text-sm">Register</Link>
            </div>
          )}
        </nav>

        <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-white border-t px-4 py-3 flex flex-col gap-3">
          <Link href="/products" onClick={() => setMenuOpen(false)} className="text-gray-700">Products</Link>
          <Link href="/cart" onClick={() => setMenuOpen(false)} className="text-gray-700">Cart ({totalItems})</Link>
          {user ? (
            <>
              {user.isAdmin && <Link href="/admin" onClick={() => setMenuOpen(false)} className="text-gray-700">Admin Panel</Link>}
              <Link href="/profile" onClick={() => setMenuOpen(false)} className="text-gray-700">Profile</Link>
              <button onClick={() => { handleLogout(); setMenuOpen(false); }} className="text-red-600 text-left">Logout</button>
            </>
          ) : (
            <>
              <Link href="/login" onClick={() => setMenuOpen(false)} className="text-gray-700">Login</Link>
              <Link href="/register" onClick={() => setMenuOpen(false)} className="text-gray-700">Register</Link>
            </>
          )}
        </div>
      )}
    </header>
  );
}
