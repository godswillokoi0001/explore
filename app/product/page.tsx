import { Suspense } from 'react';
import { ProductDetailClient } from '@/components/ProductDetailClient';

export default function ProductPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-surface text-on-surface flex items-center justify-center font-mono text-mono-sm text-on-surface-muted">
          Loading product specifications...
        </div>
      }
    >
      <ProductDetailClient />
    </Suspense>
  );
}
