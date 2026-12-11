import { Suspense } from 'react';
import { OrderTrackingClient } from '@/components/OrderTrackingClient';

export default function TrackOrderPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-surface text-on-surface flex items-center justify-center font-mono text-mono-sm text-on-surface-muted">
          Loading order tracking...
        </div>
      }
    >
      <OrderTrackingClient />
    </Suspense>
  );
}
