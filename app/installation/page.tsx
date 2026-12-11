import { Suspense } from 'react';
import { InstallationClient } from '@/components/InstallationClient';

export default function InstallationPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-surface text-on-surface flex items-center justify-center font-mono text-mono-sm text-on-surface-muted">
          Loading consultation form...
        </div>
      }
    >
      <InstallationClient />
    </Suspense>
  );
}
