'use client';
import Link from 'next/link';
import Image from 'next/image';
import Rating from './Rating';
import { useCartStore } from '@/store/cartStore';
import { toast } from 'react-hot-toast';
import { FiShoppingCart } from 'react-icons/fi';

export default function ProductCard({ product }) {
  const addToCart = useCartStore((s) => s.addToCart);

  const handleAdd = (e) => {
    e.preventDefault();
    if (product.stock === 0) return;
    addToCart(product, 1);
    toast.success(`${product.name} added to cart`);
  };

  return (
    <Link href={`/products/${product._id}`} className="card hover:shadow-md transition-shadow flex flex-col">
      <div className="relative h-48 bg-gray-100 rounded-t-lg overflow-hidden">
        {product.images?.[0] ? (
          <Image src={product.images[0]} alt={product.name} fill className="object-cover" sizes="(max-width: 768px) 100vw, 25vw" />
        ) : (
          <div className="flex items-center justify-center h-full text-gray-400 text-sm">No Image</div>
        )}
        {product.stock === 0 && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-medium">Out of Stock</span>
          </div>
        )}
      </div>
      <div className="p-4 flex flex-col flex-1">
        <span className="text-xs text-blue-600 font-medium mb-1">{product.category}</span>
        <h3 className="font-semibold text-gray-800 mb-1 line-clamp-2">{product.name}</h3>
        <Rating value={product.rating} numReviews={product.numReviews} size={14} />
        <div className="mt-auto pt-3 flex items-center justify-between">
          <span className="text-lg font-bold text-gray-900">৳{product.price.toLocaleString()}</span>
          <button
            onClick={handleAdd}
            disabled={product.stock === 0}
            className="btn-primary text-sm flex items-center gap-1 py-1.5"
          >
            <FiShoppingCart size={16} /> Add
          </button>
        </div>
      </div>
    </Link>
  );
}
