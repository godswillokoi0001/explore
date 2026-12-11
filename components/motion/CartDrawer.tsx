'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, ShoppingBag, Trash2, X } from 'lucide-react';
import { useHydratedReducedMotion } from '@/hooks/use-reduced-motion';
import { useCart } from '@/components/CartProvider';
import { ProductImage } from '@/components/ProductImage';
import { formatNaira } from '@/lib/catalog';
import { MOTION_EASE } from '@/lib/motion';
import { AnimatedNumber } from './MotionPrimitives';

export function CartDrawer() {
  const {
    items,
    subtotal,
    totalCount,
    drawerOpen,
    closeDrawer,
    updateQty,
    removeItem,
  } = useCart();
  const prefersReduced = useHydratedReducedMotion();

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeDrawer();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen, closeDrawer]);

  return (
    <AnimatePresence>
      {drawerOpen && (
        <div
          className="fixed inset-0 z-[65] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping cart drawer"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReduced ? 0 : 0.24 }}
            onClick={closeDrawer}
            className="absolute inset-0 bg-surface/80 backdrop-blur-xs"
          />

          {/* Panel */}
          <motion.aside
            initial={prefersReduced ? false : { x: '100%' }}
            animate={{ x: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { x: '100%' }}
            transition={{ duration: 0.36, ease: MOTION_EASE.cinematic }}
            className="relative z-10 w-full max-w-md h-full bg-surface-container-low border-l border-outline flex flex-col justify-between shadow-2xl"
          >
            {/* Header */}
            <div className="px-gutter-lg py-gutter-lg border-b border-outline-subtle flex items-center justify-between">
              <div className="flex items-center gap-gutter-sm">
                <ShoppingBag className="w-4 h-4 text-accent" aria-hidden="true" />
                <span className="font-headline text-title-lg text-on-surface">
                  Equipment Cart
                </span>
                <span className="font-mono text-mono-sm text-headline-warm tabular-nums">
                  ({totalCount})
                </span>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close cart drawer"
                className="inline-flex items-center justify-center w-9 h-9 bg-surface border border-outline text-on-surface hover:border-accent hover:text-accent transition-colors"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-gutter-lg py-gutter-md">
              {items.length === 0 ? (
                <div className="py-gutter-2xl flex flex-col gap-gutter-md">
                  <p className="font-body text-body-md text-on-surface-muted">
                    Your equipment cart is currently empty.
                  </p>
                  <Link
                    href="/shop"
                    onClick={closeDrawer}
                    className="btn-chamfer inline-flex items-center justify-center gap-gutter-sm bg-primary text-on-primary px-gutter-lg py-gutter-sm font-label text-label-sm uppercase tracking-wider hover:bg-accent transition-colors w-fit"
                  >
                    <span>Browse Catalogue</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              ) : (
                <ul className="divide-y divide-outline-subtle">
                  <AnimatePresence initial={false}>
                    {items.map((item) => (
                      <motion.li
                        key={item.id}
                        layout={!prefersReduced}
                        initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={prefersReduced ? { opacity: 0 } : { opacity: 0, x: 24 }}
                        transition={{ duration: 0.24, ease: MOTION_EASE.cinematic }}
                        className="py-gutter-md flex items-center gap-gutter-md"
                      >
                        <Link
                          href={`/product?id=${item.id}`}
                          onClick={closeDrawer}
                          className="shrink-0 bg-surface border border-outline-subtle p-1 hover:border-accent transition-colors"
                        >
                          <ProductImage
                            src={item.img}
                            alt={item.name}
                            containerClassName="w-16 h-16"
                            fit="contain"
                            sizes="64px"
                          />
                        </Link>

                        <div className="flex-1 min-w-0 flex flex-col gap-1">
                          <Link
                            href={`/product?id=${item.id}`}
                            onClick={closeDrawer}
                            className="font-headline text-body-md text-on-surface hover:text-headline-warm transition-colors truncate"
                          >
                            {item.name}
                          </Link>
                          <span className="font-mono text-mono-sm text-headline-warm tabular-nums">
                            {formatNaira(item.price * item.qty)}
                          </span>
                          <div className="flex items-center justify-between pt-1">
                            <div className="inline-flex items-center border border-outline bg-surface">
                              <button
                                type="button"
                                onClick={() => updateQty(item.id, -1)}
                                aria-label={`Decrease quantity of ${item.name}`}
                                className="px-2.5 py-1 font-mono text-body-md text-on-surface hover:text-accent"
                              >
                                -
                              </button>
                              <AnimatedNumber
                                value={item.qty}
                                className="px-2.5 py-1 font-mono text-mono-sm text-on-surface"
                              />
                              <button
                                type="button"
                                onClick={() => updateQty(item.id, 1)}
                                aria-label={`Increase quantity of ${item.name}`}
                                className="px-2.5 py-1 font-mono text-body-md text-on-surface hover:text-accent"
                              >
                                +
                              </button>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeItem(item.id)}
                              aria-label={`Remove ${item.name}`}
                              className="text-on-surface-muted hover:text-accent transition-colors p-1"
                            >
                              <Trash2 className="w-4 h-4" aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            {/* Footer Actions */}
            <div className="px-gutter-lg py-gutter-lg border-t border-outline-subtle bg-surface flex flex-col gap-gutter-md">
              <div className="flex items-baseline justify-between">
                <span className="font-title text-body-lg text-on-surface-muted">
                  Estimated Total
                </span>
                <AnimatedNumber
                  value={formatNaira(subtotal)}
                  className="font-mono text-headline-md text-headline-warm"
                />
              </div>

              <div className="flex flex-col gap-gutter-sm">
                <Link
                  href="/checkout"
                  onClick={closeDrawer}
                  className="btn-chamfer group w-full inline-flex items-center justify-center gap-gutter-sm bg-primary text-on-primary px-gutter-xl py-gutter-md font-label text-label-lg uppercase tracking-wider hover:bg-accent transition-colors duration-150"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowUpRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
                <Link
                  href="/cart"
                  onClick={closeDrawer}
                  className="w-full text-center border border-outline bg-surface-container-low py-gutter-sm font-label text-label-sm uppercase tracking-wider text-on-surface hover:border-accent hover:text-headline-warm transition-colors"
                >
                  Open Full Cart Page
                </Link>
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
