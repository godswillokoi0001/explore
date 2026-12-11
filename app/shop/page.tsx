import { Suspense } from 'react';
import { ShopCatalogueClient } from '@/components/ShopCatalogueClient';

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-surface text-on-surface flex items-center justify-center font-mono text-mono-sm text-on-surface-muted">
          Loading equipment catalogue...
        </div>
      }
    >
      <ShopCatalogueClient />
    </Suspense>
  );
}
