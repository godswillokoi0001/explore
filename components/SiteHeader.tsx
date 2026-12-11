'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, ShoppingBag, X, Home } from 'lucide-react';
import { useHydratedReducedMotion } from '@/hooks/use-reduced-motion';
import { useCart } from './CartProvider';
import { MOTION_EASE } from '@/lib/motion';
import { AnimatedNumber } from './motion/MotionPrimitives';

interface SiteHeaderProps {
  variant?: 'hero' | 'standard';
  rightAction?:
    | 'cart-and-menu'
    | 'cart-and-home'
    | 'cart-only'
    | 'back-to-cart'
    | 'continue-shopping';
}

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/shop', label: 'Shop' },
  { href: '/installation', label: 'Installation' },
  { href: '/track-order', label: 'Track Order' },
  { href: '/contact', label: 'Contact' },
];

const DRAWER_LINKS = [
  { num: '01.', href: '/', label: 'Home' },
  { num: '02.', href: '/shop', label: 'Shop Catalogue' },
  { num: '03.', href: '/product', label: 'Product Detail' },
  { num: '04.', href: '/cart', label: 'Shopping Cart' },
  { num: '05.', href: '/checkout', label: 'Checkout & Delivery' },
  { num: '06.', href: '/track-order', label: 'Order Tracking' },
  { num: '07.', href: '/installation', label: 'Installation & Consultation' },
  { num: '08.', href: '/contact', label: 'Contact & Support', accent: true },
];

export function SiteHeader({
  variant = 'standard',
  rightAction = 'cart-and-menu',
}: SiteHeaderProps) {
  const pathname = usePathname();
  const { totalCount, cartPulseKey, openDrawer } = useCart();
  const prefersReduced = useHydratedReducedMotion();
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const [drawerState, setDrawerState] = useState<{ open: boolean; pathname: string }>({
    open: false,
    pathname,
  });

  const drawerOpen = drawerState.open && drawerState.pathname === pathname;

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDrawerState({ open: false, pathname });
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen, pathname]);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    if (href === '/shop') return pathname.startsWith('/shop') || pathname.startsWith('/product');
    return pathname.startsWith(href);
  };

  return (
    <>
      <motion.header
        initial={variant === 'hero' && !prefersReduced ? { opacity: 0, y: -14 } : false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.12, ease: MOTION_EASE.cinematic }}
        className={`relative z-20 w-full max-w-[1440px] mx-auto px-gutter-lg md:px-page-margin pt-gutter-xl pb-gutter-md flex items-center justify-between gap-gutter-md ${
          variant === 'standard' ? 'border-b border-outline-subtle' : ''
        }`}
      >
        {/* Zone 1: Brand Wordmark */}
        <Link
          href="/"
          className="group inline-flex items-center gap-gutter-xs whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
        >
          <span className="font-display text-headline-md text-on-surface tracking-tight transition-colors duration-200 group-hover:text-headline-warm">
            testpoint
          </span>
          <span
            className="w-2 h-2 rounded-full bg-accent inline-block transition-transform duration-200 group-hover:scale-125"
            aria-hidden="true"
          />
        </Link>

        {/* Zone 2: Primary Navigation Links with sliding active indicator */}
        <nav
          className="hidden lg:flex items-center gap-gutter-xl font-label text-label-sm uppercase tracking-widest"
          aria-label="Primary navigation"
          onMouseLeave={() => setHoveredNav(null)}
        >
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);
            const showIndicator = hoveredNav ? hoveredNav === link.href : active;
            return (
              <Link
                key={link.href}
                href={link.href}
                onMouseEnter={() => setHoveredNav(link.href)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  active
                    ? 'text-on-surface'
                    : variant === 'hero'
                      ? 'text-on-surface hover:text-headline-warm'
                      : 'text-on-surface-muted hover:text-on-surface'
                }`}
              >
                {link.label}
                {showIndicator && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-accent"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Primary Action */}
        <div className="flex items-center gap-gutter-md shrink-0">
          {rightAction === 'back-to-cart' ? (
            <Link
              href="/cart"
              data-cart-target="true"
              className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm bg-surface-container-low border border-outline text-on-surface hover:border-accent transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <ShoppingBag className="w-4 h-4 text-accent" aria-hidden="true" />
              <span className="font-label text-label-sm uppercase tracking-wider">
                Back to Cart
              </span>
            </Link>
          ) : rightAction === 'continue-shopping' ? (
            <Link
              href="/shop"
              className="font-label text-label-sm uppercase tracking-wider text-accent hover:text-on-surface transition-colors whitespace-nowrap shrink-0"
            >
              Continue Shopping
            </Link>
          ) : pathname === '/cart' ? (
            <Link
              href="/cart"
              data-cart-target="true"
              className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm bg-surface-container border border-accent text-on-surface whitespace-nowrap shrink-0"
            >
              <ShoppingBag className="w-4 h-4 text-accent" aria-hidden="true" />
              <span className="font-label text-label-sm uppercase tracking-wider">Cart</span>
              <AnimatedNumber
                value={totalCount}
                className="font-mono text-mono-sm text-headline-warm"
              />
            </Link>
          ) : (
            <motion.button
              type="button"
              data-cart-target="true"
              key={`cart-btn-${cartPulseKey}`}
              initial={cartPulseKey > 0 && !prefersReduced ? { scale: 1.09 } : false}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 460, damping: 22 }}
              onClick={openDrawer}
              aria-label={`Open cart drawer, ${totalCount} items`}
              className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm bg-surface-container-low border border-outline text-on-surface hover:border-accent transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4 text-accent" aria-hidden="true" />
              <span className="font-label text-label-sm uppercase tracking-wider">Cart</span>
              <AnimatedNumber
                value={totalCount}
                className="font-mono text-mono-sm text-headline-warm"
              />
            </motion.button>
          )}

          {rightAction === 'cart-and-home' && (
            <Link
              href="/"
              className="hidden sm:inline-flex items-center justify-center w-10 h-10 bg-surface-container-low border border-outline text-on-surface hover:border-accent transition-colors duration-150"
              aria-label="Home"
            >
              <Home className="w-4 h-4" aria-hidden="true" />
            </Link>
          )}

          <button
            type="button"
            onClick={() => setDrawerState({ open: true, pathname })}
            aria-label="Open navigation menu"
            aria-expanded={drawerOpen}
            aria-controls="nav-drawer"
            className={`inline-flex items-center justify-center w-10 h-10 bg-surface-container-low border border-outline text-on-surface hover:border-accent hover:text-accent transition-colors duration-150 cursor-pointer ${
              rightAction === 'cart-and-menu' ? '' : 'lg:hidden'
            }`}
          >
            <Menu className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </motion.header>

      {/* Choreographed Slide-Over Navigation Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.aside
            id="nav-drawer"
            aria-label="Site navigation"
            initial={
              prefersReduced
                ? { opacity: 0 }
                : { clipPath: 'inset(0% 0% 100% 0%)', opacity: 0.9 }
            }
            animate={
              prefersReduced
                ? { opacity: 1 }
                : { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }
            }
            exit={
              prefersReduced
                ? { opacity: 0 }
                : { clipPath: 'inset(0% 0% 100% 0%)', opacity: 0.6 }
            }
            transition={{ duration: 0.44, ease: MOTION_EASE.cinematic }}
            className="fixed inset-0 z-50 bg-surface/96 backdrop-blur-md flex flex-col justify-between p-gutter-xl md:p-page-margin overflow-y-auto"
          >
            <div className="flex items-center justify-between max-w-[1440px] w-full mx-auto">
              <span className="font-display text-headline-md text-on-surface">
                testpoint<span className="text-accent">.</span>
              </span>
              <button
                type="button"
                onClick={() => setDrawerState({ open: false, pathname })}
                aria-label="Close navigation menu"
                className="inline-flex items-center justify-center w-10 h-10 bg-surface-container-low border border-outline text-on-surface hover:border-accent hover:text-accent transition-colors duration-150 cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <nav className="max-w-[1440px] w-full mx-auto grid grid-cols-1 md:grid-cols-2 gap-gutter-md my-auto py-8">
              {DRAWER_LINKS.map((item, idx) => (
                <motion.div
                  key={item.href}
                  initial={prefersReduced ? false : { opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.42,
                    delay: 0.08 + idx * 0.04,
                    ease: MOTION_EASE.cinematic,
                  }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setDrawerState({ open: false, pathname })}
                    className={`group inline-flex items-baseline gap-3 font-headline text-headline-lg-mobile md:text-headline-lg transition-transform duration-200 hover:translate-x-2 ${
                      item.accent
                        ? 'text-accent hover:text-on-surface'
                        : 'text-on-surface hover:text-headline-warm'
                    }`}
                  >
                    <span className="font-mono text-title-lg text-accent/80">{item.num}</span>
                    <span>{item.label}</span>
                  </Link>
                </motion.div>
              ))}
            </nav>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.3, ease: MOTION_EASE.cinematic }}
              className="max-w-[1440px] w-full mx-auto border-t border-outline-subtle pt-gutter-lg flex flex-col sm:flex-row justify-between gap-gutter-md font-mono text-mono-sm text-on-surface-muted"
            >
              <span>Balt-More Plaza, Plot 1045, Aroa N World Bank, Owerri, Imo State</span>
              <span>08085024620 · 08166771060</span>
            </motion.div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
