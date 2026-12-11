'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { FormEvent, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useHydratedReducedMotion } from '@/hooks/use-reduced-motion';
import { SAMPLE_ORDER, formatNaira } from '@/lib/catalog';
import { MOTION_EASE } from '@/lib/motion';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';
import { useCart } from './CartProvider';
import {
  Magnetic,
  SplitTextReveal,
} from './motion/MotionPrimitives';

const TRACKING_STAGES = [
  {
    num: '01',
    title: 'Order Received',
    desc: 'Order submitted online.',
  },
  {
    num: '02',
    title: 'Order Confirmed',
    desc: 'Verified by Owerri desk.',
  },
  {
    num: '03',
    title: 'Preparing Order',
    desc: 'Hardware packed for dispatch.',
  },
  {
    num: '04',
    title: 'Out for Delivery',
    desc: 'En route to customer address.',
  },
  {
    num: '05',
    title: 'Delivered',
    desc: 'Handover complete.',
  },
];

function OrderTrackingInner({ initialRef }: { initialRef: string }) {
  const { findOrder } = useCart();
  const prefersReduced = useHydratedReducedMotion();

  const [lookupInput, setLookupInput] = useState(initialRef);
  const [searchedRef, setSearchedRef] = useState(initialRef);

  const activeOrder = findOrder(searchedRef);
  const notFoundRef = activeOrder ? null : searchedRef.toUpperCase();

  const handleLookup = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = lookupInput.trim();
    if (!trimmed) {
      setLookupInput(SAMPLE_ORDER.ref);
      setSearchedRef(SAMPLE_ORDER.ref);
      return;
    }
    setSearchedRef(trimmed);
  };

  const currentStage = activeOrder ? activeOrder.stageIndex : 0;
  const currentStageLabel = TRACKING_STAGES[currentStage]?.title ?? 'Order Received';
  const progressFraction = (currentStage + 1) / TRACKING_STAGES.length;

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-surface flex flex-col justify-between">
      <SiteHeader rightAction="cart-only" />

      <main className="w-full max-w-[1440px] mx-auto px-gutter-lg md:px-page-margin py-section-md flex flex-col gap-gutter-2xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-end">
          <div className="lg:col-span-7 flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-accent">
              • proposed customer experience
            </span>
            <SplitTextReveal
              as="h1"
              immediate
              delay={0.04}
              className="font-headline text-display-lg-mobile md:text-display-lg text-on-surface"
              segments={[
                { text: 'Order' },
                { text: 'Tracking', className: 'text-headline-warm' },
              ]}
            />
            <p className="font-body text-body-md text-on-surface-muted max-w-xl">
              Proposed tracking interface illustrating how customers follow their equipment order
              from confirmation through doorstep delivery.
            </p>
          </div>

          <form onSubmit={handleLookup} className="lg:col-span-5 flex gap-gutter-sm">
            <input
              type="text"
              value={lookupInput}
              onChange={(e) => setLookupInput(e.target.value)}
              aria-label="Order reference"
              placeholder="TP-2026-0418"
              className="flex-1 bg-surface-container-low border border-outline text-on-surface px-gutter-md py-gutter-md font-mono text-body-md focus:border-accent focus:ring-0 focus:outline-none transition-colors"
            />
            <Magnetic strength={4}>
              <button
                type="submit"
                className="btn-chamfer cta-sheen bg-primary text-on-primary px-gutter-lg py-gutter-md font-label text-label-lg uppercase tracking-wider hover:bg-accent active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0"
              >
                Lookup
              </button>
            </Magnetic>
          </form>
        </div>

        <AnimatePresence mode="wait">
          {notFoundRef ? (
            <motion.section
              key={`not-found-${notFoundRef}`}
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: MOTION_EASE.cinematic }}
              className="bg-surface-container-low border border-outline-subtle p-gutter-xl md:p-gutter-2xl flex flex-col gap-gutter-md"
            >
              <span className="font-mono text-mono-sm text-accent uppercase">
                Reference Not Found
              </span>
              <h2 className="font-headline text-headline-md text-on-surface">
                No order matched <span className="font-mono text-headline-warm">{notFoundRef}</span>
              </h2>
              <p className="font-body text-body-md text-on-surface-muted max-w-xl">
                Check your confirmation reference or call our Owerri dispatch desk on{' '}
                <span className="font-mono text-on-surface">08085024620</span>. You can also load
                the sample order below.
              </p>
              <div className="flex flex-wrap gap-gutter-md pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setLookupInput(SAMPLE_ORDER.ref);
                    setSearchedRef(SAMPLE_ORDER.ref);
                  }}
                  className="btn-chamfer cta-sheen bg-primary text-on-primary px-gutter-lg py-gutter-sm font-label text-label-sm uppercase tracking-wider hover:bg-accent transition-colors"
                >
                  View Sample {SAMPLE_ORDER.ref}
                </button>
                <Link
                  href="/contact"
                  className="border border-outline px-gutter-lg py-gutter-sm font-label text-label-sm uppercase tracking-wider text-on-surface hover:border-accent transition-colors"
                >
                  Contact Dispatch
                </Link>
              </div>
            </motion.section>
          ) : (
            activeOrder && (
              <motion.section
                key={`order-${activeOrder.ref}`}
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.4, ease: MOTION_EASE.cinematic }}
                className="bg-surface-container-low border border-outline-subtle p-gutter-xl md:p-gutter-2xl flex flex-col gap-gutter-xl"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md border-b border-outline-subtle pb-gutter-lg">
                  <div>
                    <span className="font-mono text-mono-sm text-on-surface-muted uppercase">
                      {activeOrder.ref === SAMPLE_ORDER.ref
                        ? 'Sample Reference'
                        : 'Order Reference'}
                    </span>
                    <h2 className="font-mono text-headline-md text-on-surface">{activeOrder.ref}</h2>
                  </div>
                  <span className="font-mono text-mono-sm text-accent uppercase">
                    Current Stage: {currentStageLabel}{' '}
                    {activeOrder.ref === SAMPLE_ORDER.ref ? '(Sample)' : ''}
                  </span>
                </div>

                {/* Animated Progress Rail */}
                <div className="flex flex-col gap-gutter-md">
                  <div className="hidden md:block w-full h-[2px] bg-outline-subtle overflow-hidden">
                    <motion.div
                      initial={prefersReduced ? false : { scaleX: 0 }}
                      animate={{ scaleX: progressFraction }}
                      transition={{ duration: 0.75, delay: 0.1, ease: MOTION_EASE.cinematic }}
                      className="h-full w-full bg-accent origin-left"
                    />
                  </div>

                  {/* 5-Stage Tracking Stepper */}
                  <div className="grid grid-cols-1 md:grid-cols-5 gap-gutter-md">
                    {TRACKING_STAGES.map((stage, idx) => {
                      const isCompleted = idx < currentStage;
                      const isActive = idx === currentStage;

                      if (isActive) {
                        return (
                          <motion.div
                            key={stage.num}
                            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                              duration: 0.45,
                              delay: 0.08 + idx * 0.06,
                              ease: MOTION_EASE.cinematic,
                            }}
                            className="border-t-2 border-headline-warm pt-gutter-md flex flex-col gap-gutter-xs bg-surface-container p-gutter-md"
                          >
                            <span className="font-mono text-mono-sm text-headline-warm">
                              {stage.num} · Active
                            </span>
                            <h3 className="font-title text-title-lg text-on-surface">{stage.title}</h3>
                            <p className="font-body text-body-md text-on-surface-muted">{stage.desc}</p>
                          </motion.div>
                        );
                      }

                      if (isCompleted) {
                        return (
                          <motion.div
                            key={stage.num}
                            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                              duration: 0.45,
                              delay: 0.08 + idx * 0.06,
                              ease: MOTION_EASE.cinematic,
                            }}
                            className="border-t-2 border-accent pt-gutter-md flex flex-col gap-gutter-xs"
                          >
                            <span className="font-mono text-mono-sm text-accent">{stage.num}</span>
                            <h3 className="font-title text-title-lg text-on-surface">{stage.title}</h3>
                            <p className="font-body text-body-md text-on-surface-muted">{stage.desc}</p>
                          </motion.div>
                        );
                      }

                      return (
                        <motion.div
                          key={stage.num}
                          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            duration: 0.45,
                            delay: 0.08 + idx * 0.06,
                            ease: MOTION_EASE.cinematic,
                          }}
                          className="border-t-2 border-outline pt-gutter-md flex flex-col gap-gutter-xs"
                        >
                          <span className="font-mono text-mono-sm text-on-surface-muted">
                            {stage.num}
                          </span>
                          <h3 className="font-title text-title-lg text-on-surface-muted">
                            {stage.title}
                          </h3>
                          <p className="font-body text-body-md text-on-surface-muted">{stage.desc}</p>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>

                {/* Order Details Strip */}
                <div className="border-t border-outline-subtle pt-gutter-lg grid grid-cols-1 md:grid-cols-3 gap-gutter-lg font-body text-body-md">
                  <div>
                    <span className="font-label text-label-sm uppercase text-on-surface-muted block mb-1">
                      Destination
                    </span>
                    <span className="text-on-surface">
                      {activeOrder.address}, {activeOrder.city}, {activeOrder.state}
                    </span>
                  </div>
                  <div>
                    <span className="font-label text-label-sm uppercase text-on-surface-muted block mb-1">
                      Fulfillment
                    </span>
                    <span className="text-on-surface-muted">{activeOrder.deliveryMethod}</span>
                  </div>
                  <div>
                    <span className="font-label text-label-sm uppercase text-on-surface-muted block mb-1">
                      Items ({activeOrder.items.reduce((s, i) => s + i.qty, 0)})
                    </span>
                    <span className="font-mono text-headline-warm tabular-nums">
                      {formatNaira(activeOrder.subtotal)}
                    </span>
                  </div>
                </div>
              </motion.section>
            )
          )}
        </AnimatePresence>
      </main>

      <SiteFooter />
    </div>
  );
}

export function OrderTrackingClient() {
  const searchParams = useSearchParams();
  const initialRef = searchParams.get('ref') || SAMPLE_ORDER.ref;
  return <OrderTrackingInner key={initialRef} initialRef={initialRef} />;
}
