import { Suspense } from 'react';
import { OrderConfirmationClient } from '@/components/OrderConfirmationClient';

export default function OrderConfirmationPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-surface text-on-surface flex items-center justify-center font-mono text-mono-sm text-on-surface-muted">
          Loading order confirmation...
        </div>
      }
    >
      <OrderConfirmationClient />
    </Suspense>
  );
}
