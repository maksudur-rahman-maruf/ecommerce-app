'use client';
import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import api from '@/lib/api';
import Rating from '@/components/Rating';
import Loader from '@/components/Loader';
import Message from '@/components/Message';
import { useCartStore } from '@/store/cartStore';
import { useAuthStore } from '@/store/authStore';
import { toast } from 'react-hot-toast';
import { FiArrowLeft, FiShoppingCart, FiStar } from 'react-icons/fi';

export default function ProductDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [qty, setQty] = useState(1);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [reviewLoading, setReviewLoading] = useState(false);
  const addToCart = useCartStore((s) => s.addToCart);
  const { user } = useAuthStore();

  const fetchProduct = () => {
    setLoading(true);
    api.get(`/products/${id}`)
      .then((r) => setProduct(r.data))
      .catch(() => setError('Product not found'))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchProduct(); }, [id]);

  const handleAddToCart = () => {
    addToCart(product, qty);
    toast.success(`${product.name} added to cart`);
    router.push('/cart');
  };

  const handleReview = async (e) => {
    e.preventDefault();
    if (!user) { router.push('/login'); return; }
    setReviewLoading(true);
    try {
      await api.post(`/products/${id}/reviews`, { rating, comment });
      toast.success('Review submitted!');
      setComment('');
      setRating(5);
      fetchProduct();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error submitting review');
    } finally {
      setReviewLoading(false);
    }
  };

  if (loading) return <Loader />;
  if (error) return <Message type="error">{error}</Message>;
  if (!product) return null;

  return (
    <div>
      <Link href="/products" className="inline-flex items-center gap-2 text-blue-600 hover:underline mb-6 text-sm">
        <FiArrowLeft size={14} /> Back to Products
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        {/* Image */}
        <div className="relative h-80 md:h-[420px] bg-gray-100 rounded-xl overflow-hidden">
          {product.images?.[0] ? (
            <Image src={product.images[0]} alt={product.name} fill className="object-cover" sizes="50vw" />
          ) : (
            <div className="flex items-center justify-center h-full text-gray-400">No Image</div>
          )}
        </div>

        {/* Info */}
        <div>
          <span className="text-blue-600 text-sm font-medium">{product.category}</span>
          <h1 className="text-2xl font-bold mt-1 mb-3">{product.name}</h1>
          <Rating value={product.rating} numReviews={product.numReviews} />
          <div className="text-3xl font-bold mt-4 mb-4">৳{product.price.toLocaleString()}</div>
          <p className="text-gray-600 mb-6">{product.description}</p>

          <div className="flex items-center gap-2 mb-4">
            <span className={`text-sm font-medium ${product.stock > 0 ? 'text-green-600' : 'text-red-600'}`}>
              {product.stock > 0 ? `In Stock (${product.stock})` : 'Out of Stock'}
            </span>
          </div>

          {product.stock > 0 && (
            <div className="flex items-center gap-4">
              <div className="flex items-center border rounded-md">
                <button onClick={() => setQty(Math.max(1, qty - 1))} className="px-3 py-2 hover:bg-gray-100">−</button>
                <span className="px-4 py-2 font-medium">{qty}</span>
                <button onClick={() => setQty(Math.min(product.stock, qty + 1))} className="px-3 py-2 hover:bg-gray-100">+</button>
              </div>
              <button onClick={handleAddToCart} className="btn-primary flex items-center gap-2 flex-1">
                <FiShoppingCart /> Add to Cart
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Reviews */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h2 className="text-xl font-bold mb-4">Customer Reviews</h2>
          {product.reviews.length === 0 && <Message type="info">No reviews yet.</Message>}
          <div className="space-y-4">
            {product.reviews.map((r) => (
              <div key={r._id} className="card p-4">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-semibold">{r.name}</span>
                  <Rating value={r.rating} size={13} />
                </div>
                <p className="text-gray-600 text-sm">{r.comment}</p>
                <p className="text-xs text-gray-400 mt-1">{new Date(r.createdAt).toLocaleDateString()}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-xl font-bold mb-4">Write a Review</h2>
          {!user ? (
            <Message type="info">Please <Link href="/login" className="text-blue-600 underline">login</Link> to write a review.</Message>
          ) : (
            <form onSubmit={handleReview} className="card p-4 space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Rating</label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <button key={s} type="button" onClick={() => setRating(s)}>
                      <FiStar size={24} className={s <= rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'} />
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Comment</label>
                <textarea value={comment} onChange={(e) => setComment(e.target.value)} required rows={3} className="input resize-none" placeholder="Share your experience..." />
              </div>
              <button type="submit" disabled={reviewLoading} className="btn-primary w-full">
                {reviewLoading ? 'Submitting...' : 'Submit Review'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
