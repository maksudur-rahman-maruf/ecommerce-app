'use client';
import { useRouter, useSearchParams } from 'next/navigation';

export default function Paginate({ page, pages }) {
  const router = useRouter();
  const params = useSearchParams();

  const go = (p) => {
    const q = new URLSearchParams(params.toString());
    q.set('page', p);
    router.push(`?${q.toString()}`);
  };

  if (pages <= 1) return null;

  return (
    <div className="flex justify-center gap-2 mt-8">
      <button onClick={() => go(page - 1)} disabled={page === 1} className="btn-secondary px-3 py-1 disabled:opacity-40">
        &laquo; Prev
      </button>
      {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
        <button
          key={p}
          onClick={() => go(p)}
          className={`px-3 py-1 rounded-md ${p === page ? 'bg-blue-600 text-white' : 'btn-secondary'}`}
        >
          {p}
        </button>
      ))}
      <button onClick={() => go(page + 1)} disabled={page === pages} className="btn-secondary px-3 py-1 disabled:opacity-40">
        Next &raquo;
      </button>
    </div>
  );
}
