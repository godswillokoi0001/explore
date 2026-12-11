'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useMemo } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useHydratedReducedMotion } from '@/hooks/use-reduced-motion';
import { SAMPLE_ORDER, formatNaira } from '@/lib/catalog';
import { MOTION_EASE } from '@/lib/motion';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';
import { useCart } from './CartProvider';
import {
  Magnetic,
  RevealBlock,
  SplitTextReveal,
} from './motion/MotionPrimitives';

export function OrderConfirmationClient() {
  const searchParams = useSearchParams();
  const refParam = searchParams.get('ref');
  const { findOrder, lastOrder } = useCart();
  const prefersReduced = useHydratedReducedMotion();

  const order = useMemo(() => {
    if (refParam) {
      const matched = findOrder(refParam);
      if (matched) return matched;
    }
    return lastOrder ?? SAMPLE_ORDER;
  }, [refParam, findOrder, lastOrder]);

  const isSample = order.ref === SAMPLE_ORDER.ref;

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-surface flex flex-col justify-between">
      <SiteHeader rightAction="continue-shopping" />

      <main className="w-full max-w-[1440px] mx-auto px-gutter-lg md:px-page-margin py-section-md flex flex-col gap-gutter-2xl">
        <div className="flex flex-col gap-gutter-sm max-w-2xl">
          <div className="flex items-center gap-gutter-sm">
            {/* Animated Celebratory SVG Checkmark Draw */}
            <svg
              viewBox="0 0 28 28"
              className="w-7 h-7 text-accent shrink-0"
              fill="none"
              aria-hidden="true"
            >
              <motion.circle
                cx="14"
                cy="14"
                r="12"
                stroke="currentColor"
                strokeWidth="1.75"
                initial={prefersReduced ? false : { pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.55, ease: MOTION_EASE.cinematic }}
              />
              <motion.path
                d="M9 14.5L12.5 18L19.5 10.5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="square"
                strokeLinejoin="miter"
                initial={prefersReduced ? false : { pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.45, delay: 0.28, ease: MOTION_EASE.cinematic }}
              />
            </svg>
            <span className="font-label text-label-sm text-accent uppercase tracking-wider">
              Order Received {isSample ? '(Sample Confirmation)' : ''}
            </span>
          </div>

          <SplitTextReveal
            as="h1"
            immediate
            delay={0.08}
            className="font-headline text-display-lg-mobile md:text-display-lg text-on-surface"
            segments={[
              { text: 'Thank You. Your Order Reference is' },
              { text: order.ref, className: 'text-headline-warm font-mono' },
            ]}
          />

          <RevealBlock delay={0.22} y={14}>
            <p className="font-body text-body-md text-on-surface-muted">
              Our Owerri dispatch team will reach out to confirm hardware availability, delivery
              timing, and installation scheduling if requested.
            </p>
          </RevealBlock>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          <RevealBlock delay={0.14} className="lg:col-span-7">
            <section className="h-full bg-surface-container-low border border-outline-subtle p-gutter-xl flex flex-col gap-gutter-lg">
              <h2 className="font-headline text-headline-md text-on-surface">
                Products Ordered {isSample ? '(Sample)' : ''}
              </h2>
              <div className="flex flex-col divide-y divide-outline-subtle border-y border-outline-subtle">
                {order.items.map((item) => (
                  <div
                    key={item.id}
                    className="py-gutter-md flex justify-between gap-4 font-body text-body-md"
                  >
                    <span>
                      {item.qty} × {item.name}
                    </span>
                    <span className="font-mono tabular-nums shrink-0">
                      {formatNaira(item.price * item.qty)}
                    </span>
                  </div>
                ))}
              </div>
              <div className="flex justify-between items-baseline">
                <span className="font-title text-title-lg">
                  {isSample ? 'Sample Order Subtotal' : 'Order Subtotal (Sample Pricing)'}
                </span>
                <span className="font-mono text-headline-md text-headline-warm tabular-nums">
                  {formatNaira(order.subtotal)}
                </span>
              </div>
            </section>
          </RevealBlock>

          <RevealBlock delay={0.24} className="lg:col-span-5">
            <aside className="h-full bg-surface-container-low border border-outline-subtle p-gutter-xl flex flex-col justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-md">
                <div className="flex justify-between items-center border-b border-outline-subtle pb-gutter-sm">
                  <span className="font-label text-label-sm uppercase text-on-surface-muted">
                    Order Status
                  </span>
                  <span className="font-mono text-mono-sm text-accent uppercase">Order Received</span>
                </div>

                {!isSample && (
                  <div>
                    <span className="font-label text-label-sm uppercase text-on-surface-muted block mb-1">
                      Customer
                    </span>
                    <p className="font-body text-body-md text-on-surface">
                      {order.customerName} · {order.phone}
                    </p>
                  </div>
                )}

                <div>
                  <span className="font-label text-label-sm uppercase text-on-surface-muted block mb-1">
                    {isSample ? 'Sample Delivery Address' : 'Delivery Address'}
                  </span>
                  <p className="font-body text-body-md text-on-surface">
                    {order.address}, {order.city}, {order.state}
                  </p>
                </div>

                <div>
                  <span className="font-label text-label-sm uppercase text-on-surface-muted block mb-1">
                    Fulfillment
                  </span>
                  <p className="font-body text-body-md text-on-surface-muted">
                    {order.deliveryMethod} · {order.paymentMethod}
                    {order.includeInstallation ? ' · Installation Requested' : ''}
                  </p>
                </div>

                <div>
                  <span className="font-label text-label-sm uppercase text-on-surface-muted block mb-1">
                    Testpoint Contact
                  </span>
                  <p className="font-mono text-mono-sm text-on-surface">08085024620 · 08166771060</p>
                </div>
              </div>

              <Magnetic strength={5} className="w-full">
                <Link
                  href={`/track-order?ref=${encodeURIComponent(order.ref)}`}
                  className="btn-chamfer cta-sheen group w-full inline-flex items-center justify-center gap-gutter-sm bg-primary text-on-primary px-gutter-xl py-gutter-md font-label text-label-lg uppercase tracking-wider hover:bg-accent transition-colors duration-150"
                >
                  <span>Track Order Status</span>
                  <ArrowUpRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </Magnetic>
            </aside>
          </RevealBlock>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
