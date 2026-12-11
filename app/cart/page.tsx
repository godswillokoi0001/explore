'use client';

import Link from 'next/link';
import { ArrowUpRight, Trash2 } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useHydratedReducedMotion } from '@/hooks/use-reduced-motion';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { ProductImage } from '@/components/ProductImage';
import { useCart } from '@/components/CartProvider';
import { formatNaira } from '@/lib/catalog';
import { MOTION_EASE } from '@/lib/motion';
import {
  AnimatedNumber,
  Magnetic,
  RevealBlock,
  SplitTextReveal,
} from '@/components/motion/MotionPrimitives';

export default function ShoppingCartPage() {
  const { items, subtotal, updateQty, removeItem } = useCart();
  const prefersReduced = useHydratedReducedMotion();

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-surface flex flex-col justify-between">
      <SiteHeader rightAction="cart-only" />

      <main className="w-full max-w-[1440px] mx-auto px-gutter-lg md:px-page-margin py-section-md flex flex-col gap-gutter-2xl">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-sm text-accent">• shopping cart</span>
          <SplitTextReveal
            as="h1"
            immediate
            delay={0.04}
            className="font-headline text-display-lg-mobile md:text-display-lg text-on-surface"
            segments={[{ text: 'Selected Equipment' }]}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-2xl items-start">
          {/* Cart Items List with Smooth Exit Choreography */}
          <div className="lg:col-span-8 flex flex-col divide-y divide-outline-subtle border-y border-outline-subtle">
            {items.length === 0 ? (
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: MOTION_EASE.cinematic }}
                className="py-gutter-2xl text-on-surface-muted font-body text-body-lg"
              >
                Your cart is empty.{' '}
                <Link href="/shop" className="text-accent underline hover:text-headline-warm">
                  Browse products
                </Link>
              </motion.div>
            ) : (
              <AnimatePresence initial={false}>
                {items.map((item) => (
                  <motion.div
                    layout={!prefersReduced}
                    key={item.id}
                    initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={
                      prefersReduced
                        ? { opacity: 0 }
                        : { opacity: 0, x: -24, height: 0, paddingTop: 0, paddingBottom: 0 }
                    }
                    transition={{ duration: 0.32, ease: MOTION_EASE.cinematic }}
                    className="py-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-lg overflow-hidden"
                  >
                    <div className="flex items-center gap-gutter-lg">
                      <Link
                        href={`/product?id=${item.id}`}
                        className="shrink-0 bg-surface-container-low border border-outline-subtle p-1 hover:border-accent transition-colors"
                      >
                        <ProductImage
                          src={item.img}
                          alt={item.name}
                          containerClassName="w-20 h-20"
                          fit="contain"
                          sizes="80px"
                        />
                      </Link>
                      <div>
                        <h2 className="font-headline text-title-lg text-on-surface">
                          <Link
                            href={`/product?id=${item.id}`}
                            className="hover:text-headline-warm transition-colors"
                          >
                            {item.name}
                          </Link>
                        </h2>
                        <span className="font-mono text-mono-sm text-on-surface-muted tabular-nums">
                          {formatNaira(item.price)} (Sample)
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-gutter-lg justify-between sm:justify-end">
                      <div className="inline-flex items-center border border-outline bg-surface-container-low">
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, -1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="px-gutter-md py-gutter-sm font-mono text-on-surface hover:text-accent active:scale-90 transition-all"
                        >
                          -
                        </button>
                        <span className="px-gutter-md py-gutter-sm font-mono tabular-nums min-w-[2.4rem] text-center">
                          <AnimatedNumber value={item.qty} />
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="px-gutter-md py-gutter-sm font-mono text-on-surface hover:text-accent active:scale-90 transition-all"
                        >
                          +
                        </button>
                      </div>

                      <span className="font-mono text-title-lg text-on-surface tabular-nums w-28 text-right">
                        <AnimatedNumber value={formatNaira(item.price * item.qty)} />
                      </span>

                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        aria-label={`Remove ${item.name}`}
                        className="text-on-surface-muted hover:text-accent active:scale-90 transition-all p-1"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            )}
          </div>

          {/* Order Summary */}
          <RevealBlock delay={0.12} className="lg:col-span-4">
            <aside className="bg-surface-container-low border border-outline p-gutter-xl flex flex-col gap-gutter-lg">
              <h2 className="font-headline text-headline-md text-on-surface">Order Summary</h2>
              <div className="flex flex-col gap-gutter-sm border-b border-outline-subtle pb-gutter-md">
                <div className="flex justify-between font-body text-body-md text-on-surface-muted">
                  <span>Items Subtotal (Sample)</span>
                  <span className="font-mono text-on-surface tabular-nums">
                    <AnimatedNumber value={formatNaira(subtotal)} />
                  </span>
                </div>
                <div className="flex justify-between font-body text-body-md text-on-surface-muted">
                  <span>Delivery / Installation</span>
                  <span className="font-mono text-mono-sm text-on-surface-muted">
                    Confirmed at Checkout
                  </span>
                </div>
              </div>

              <div className="flex justify-between items-baseline">
                <span className="font-title text-title-lg text-on-surface">Estimated Total</span>
                <span className="font-mono text-headline-md text-headline-warm tabular-nums">
                  <AnimatedNumber value={formatNaira(subtotal)} />
                </span>
              </div>

              {items.length > 0 ? (
                <Magnetic strength={5} className="w-full">
                  <Link
                    href="/checkout"
                    className="btn-chamfer cta-sheen group w-full inline-flex items-center justify-center gap-gutter-sm bg-primary text-on-primary px-gutter-xl py-gutter-md font-label text-label-lg uppercase tracking-wider hover:bg-accent transition-colors duration-150"
                  >
                    <span>Proceed to Checkout</span>
                    <ArrowUpRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </Magnetic>
              ) : (
                <Magnetic strength={5} className="w-full">
                  <Link
                    href="/shop"
                    className="btn-chamfer cta-sheen group w-full inline-flex items-center justify-center gap-gutter-sm bg-primary text-on-primary px-gutter-xl py-gutter-md font-label text-label-lg uppercase tracking-wider hover:bg-accent transition-colors duration-150"
                  >
                    <span>Shop Equipment</span>
                    <ArrowUpRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </Magnetic>
              )}

              <Link
                href="/shop"
                className="text-center font-label text-label-sm uppercase tracking-wider text-on-surface-muted hover:text-on-surface transition-colors"
              >
                Continue Shopping
              </Link>
            </aside>
          </RevealBlock>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
