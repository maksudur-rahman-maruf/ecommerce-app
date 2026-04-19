'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';
import { useEffect } from 'react';
import { FiGrid, FiPackage, FiUsers, FiShoppingBag } from 'react-icons/fi';

const navItems = [
  { href: '/admin', label: 'Dashboard', icon: <FiGrid /> },
  { href: '/admin/products', label: 'Products', icon: <FiPackage /> },
  { href: '/admin/users', label: 'Users', icon: <FiUsers /> },
  { href: '/admin/orders', label: 'Orders', icon: <FiShoppingBag /> },
];

export default function AdminLayout({ children }) {
  const { user } = useAuthStore();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!user) router.replace('/login');
    else if (!user.isAdmin) router.replace('/');
  }, [user]);

  if (!user?.isAdmin) return null;

  return (
    <div className="flex flex-col md:flex-row gap-6 -mt-2">
      <aside className="md:w-52 flex-shrink-0">
        <div className="card p-3 sticky top-20">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide px-3 mb-2">Admin Panel</p>
          <nav className="space-y-1">
            {navItems.map(({ href, label, icon }) => {
              const active = href === '/admin' ? pathname === href : pathname.startsWith(href);
              return (
                <Link key={href} href={href} className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${active ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-50'}`}>
                  {icon} {label}
                </Link>
              );
            })}
          </nav>
        </div>
      </aside>
      <div className="flex-1 min-w-0">{children}</div>
    </div>
  );
}
