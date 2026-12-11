'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useMemo, useState } from 'react';
import { Check, ShoppingBag } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useHydratedReducedMotion } from '@/hooks/use-reduced-motion';
import { PRODUCTS, ProductItem, formatNaira, getProductByIdOrSlug } from '@/lib/catalog';
import { MOTION_EASE } from '@/lib/motion';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';
import { ProductImage } from './ProductImage';
import { useCart } from './CartProvider';
import {
  AnimatedNumber,
  Magnetic,
  RevealBlock,
  SplitTextReveal,
} from './motion/MotionPrimitives';

function ProductDetailInner({ product }: { product: ProductItem }) {
  const { addItem } = useCart();
  const prefersReduced = useHydratedReducedMotion();

  const [qty, setQty] = useState(1);
  const [activeThumbIdx, setActiveThumbIdx] = useState(0);
  const [galleryDir, setGalleryDir] = useState<1 | -1>(1);
  const [addedFeedback, setAddedFeedback] = useState(false);

  const activeImage = product.gallery[activeThumbIdx] ?? product.gallery[0];

  const relatedProducts = useMemo(() => {
    const preferredIds = ['solar-panel', 'electrical-protection', 'fire-ball'];
    const filtered = PRODUCTS.filter((p) => p.id !== product.id);
    const prioritized = preferredIds
      .map((id) => filtered.find((p) => p.id === id))
      .filter((p): p is NonNullable<typeof p> => Boolean(p));
    const extras = filtered.filter((p) => !preferredIds.includes(p.id));
    return [...prioritized, ...extras].slice(0, 3);
  }, [product.id]);

  const handleThumbSelect = (idx: number) => {
    if (idx === activeThumbIdx) return;
    setGalleryDir(idx > activeThumbIdx ? 1 : -1);
    setActiveThumbIdx(idx);
  };

  const handleAdd = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (product.price <= 0) return;
    addItem(
      {
        id: product.id,
        name: product.name,
        price: product.price,
        img: product.image,
      },
      qty,
      e.currentTarget
    );
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1200);
  };

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-surface flex flex-col justify-between">
      <SiteHeader rightAction="cart-only" />

      <main className="w-full max-w-[1440px] mx-auto px-gutter-lg md:px-page-margin py-section-md flex flex-col gap-gutter-2xl">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-gutter-sm font-mono text-mono-sm text-on-surface-muted"
        >
          <Link href="/shop" className="hover:text-on-surface transition-colors">
            Shop
          </Link>
          <span aria-hidden="true">/</span>
          <Link
            href={`/shop?cat=${product.category}`}
            className="hover:text-on-surface transition-colors"
          >
            {product.categoryLabel}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-on-surface">{product.name}</span>
        </nav>

        {/* Product Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-2xl items-start">
          {/* Large Studio Photography + Interactive Clip-Masked Gallery */}
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <div className="warm-glow-center relative bg-surface-container-low border border-outline-subtle p-gutter-2xl flex items-center justify-center overflow-hidden">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={`${activeImage.src}-${activeThumbIdx}`}
                  initial={
                    prefersReduced
                      ? { opacity: 0 }
                      : {
                          clipPath:
                            galleryDir > 0
                              ? 'inset(0% 0% 0% 10%)'
                              : 'inset(0% 10% 0% 0%)',
                          opacity: 0.25,
                          scale: 1.04,
                        }
                  }
                  animate={{
                    clipPath: 'inset(0% 0% 0% 0%)',
                    opacity: 1,
                    scale: 1,
                  }}
                  exit={
                    prefersReduced
                      ? { opacity: 0 }
                      : {
                          clipPath:
                            galleryDir > 0
                              ? 'inset(0% 10% 0% 0%)'
                              : 'inset(0% 0% 0% 10%)',
                          opacity: 0.2,
                          scale: 0.98,
                        }
                  }
                  transition={{ duration: 0.42, ease: MOTION_EASE.cinematic }}
                  className="w-full max-w-md will-change-transform"
                >
                  <ProductImage
                    src={activeImage.src}
                    alt={activeImage.alt}
                    containerClassName="w-full max-w-md h-80 md:h-[440px]"
                    fit={activeImage.fit ?? 'contain'}
                    priority
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            <div
              className="grid grid-cols-3 gap-gutter-sm"
              role="group"
              aria-label="Product gallery views"
            >
              {product.gallery.map((thumb, idx) => {
                const isActive = idx === activeThumbIdx;
                return (
                  <button
                    key={`${thumb.src}-${idx}`}
                    type="button"
                    onClick={() => handleThumbSelect(idx)}
                    aria-pressed={isActive}
                    className="relative bg-surface-container-low p-gutter-sm flex justify-center border border-outline hover:border-on-surface-muted transition-colors duration-150"
                  >
                    {isActive && (
                      <motion.span
                        layoutId={prefersReduced ? undefined : 'detail-thumb-ring'}
                        transition={{ duration: 0.28, ease: MOTION_EASE.cinematic }}
                        className="absolute inset-0 border-2 border-accent pointer-events-none"
                        aria-hidden="true"
                      />
                    )}
                    <ProductImage
                      src={thumb.src}
                      alt={thumb.alt}
                      containerClassName="w-full h-16"
                      fit={thumb.fit ?? 'contain'}
                      sizes="160px"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Product Decision Details */}
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-mono text-mono-sm text-accent uppercase">
                {product.categoryLabel} · Equipment Sales &amp; Installation
              </span>
              <SplitTextReveal
                as="h1"
                immediate
                delay={0.05}
                className="font-headline text-display-lg-mobile md:text-display-lg text-on-surface"
                segments={[{ text: product.name }]}
              />
              <div className="flex flex-wrap items-baseline gap-gutter-md pt-gutter-xs">
                {product.price > 0 ? (
                  <>
                    <span className="font-mono text-headline-lg text-headline-warm tabular-nums">
                      {formatNaira(product.price)}
                    </span>
                    <span className="font-mono text-mono-sm text-on-surface-muted">
                      Sample Demo Price · Or Request Current Quote
                    </span>
                  </>
                ) : (
                  <span className="font-mono text-headline-md text-headline-warm">
                    Price on Request
                  </span>
                )}
              </div>
            </div>

            <p className="font-body text-body-lg text-on-surface-muted text-pretty">
              {product.fullDescription}
            </p>

            {/* Quantity + Primary Actions */}
            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm border-y border-outline-subtle py-gutter-lg">
              {product.price > 0 ? (
                <>
                  <div className="inline-flex items-center border border-outline bg-surface-container-low">
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      aria-label="Decrease quantity"
                      className="px-gutter-md py-gutter-md text-on-surface hover:text-accent active:scale-90 transition-all font-mono"
                    >
                      -
                    </button>
                    <span className="px-gutter-lg py-gutter-md font-mono text-body-md text-on-surface tabular-nums min-w-[3rem] text-center">
                      <AnimatedNumber value={qty} />
                    </span>
                    <button
                      type="button"
                      onClick={() => setQty((q) => q + 1)}
                      aria-label="Increase quantity"
                      className="px-gutter-md py-gutter-md text-on-surface hover:text-accent active:scale-90 transition-all font-mono"
                    >
                      +
                    </button>
                  </div>

                  <Magnetic strength={6}>
                    <button
                      type="button"
                      onClick={handleAdd}
                      className="btn-chamfer cta-sheen inline-flex items-center gap-gutter-sm bg-primary text-on-primary px-gutter-xl py-gutter-md font-label text-label-lg uppercase tracking-wider hover:bg-accent active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0"
                    >
                      <span>{addedFeedback ? 'Added to Cart' : 'Add to Cart'}</span>
                      {addedFeedback ? (
                        <Check className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                      )}
                    </button>
                  </Magnetic>
                </>
              ) : (
                <Magnetic strength={6}>
                  <Link
                    href={`/installation?type=${product.consultCategory}`}
                    className="btn-chamfer cta-sheen inline-flex items-center gap-gutter-sm bg-primary text-on-primary px-gutter-xl py-gutter-md font-label text-label-lg uppercase tracking-wider hover:bg-accent transition-colors duration-150 whitespace-nowrap shrink-0"
                  >
                    <span>Request Current Quote</span>
                  </Link>
                </Magnetic>
              )}

              <Link
                href={`/installation?type=${product.consultCategory}`}
                className="inline-flex items-center gap-gutter-sm border border-outline bg-surface-container-low px-gutter-lg py-gutter-md font-label text-label-lg uppercase tracking-wider text-on-surface hover:border-accent hover:text-headline-warm transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span>Request Installation</span>
              </Link>
            </div>

            {/* Technical Overview & Compatibility */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg pt-gutter-sm">
              <RevealBlock delay={0.05} className="bg-surface-container-low border border-outline-subtle p-gutter-lg flex flex-col gap-gutter-sm">
                <h2 className="font-title text-title-lg text-on-surface">Key Features</h2>
                <ul className="font-body text-body-md text-on-surface-muted flex flex-col gap-gutter-xs list-disc pl-gutter-md">
                  {product.keyFeatures.map((feat) => (
                    <li key={feat}>{feat}</li>
                  ))}
                </ul>
              </RevealBlock>
              <RevealBlock delay={0.12} className="bg-surface-container-low border border-outline-subtle p-gutter-lg flex flex-col gap-gutter-sm">
                <h2 className="font-title text-title-lg text-on-surface">Recommended Pairing</h2>
                <ul className="font-body text-body-md text-on-surface-muted flex flex-col gap-gutter-xs list-disc pl-gutter-md">
                  {product.recommendedPairing.map((pair) => (
                    <li key={pair}>{pair}</li>
                  ))}
                </ul>
              </RevealBlock>
            </div>

            <RevealBlock delay={0.18} className="bg-surface-container border border-outline-subtle p-gutter-lg flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-accent uppercase">
                Direct Model Confirmation
              </span>
              <p className="font-body text-body-md text-on-surface-muted">
                Exact capacity, voltage rating, and battery compatibility are confirmed with our
                Owerri technical desk on{' '}
                <span className="font-mono text-on-surface">08085024620</span> or{' '}
                <span className="font-mono text-on-surface">08166771060</span> before dispatch.
              </p>
            </RevealBlock>
          </div>
        </div>

        {/* Related Products */}
        <section className="pt-gutter-2xl border-t border-outline-subtle flex flex-col gap-gutter-xl">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-headline-lg text-on-surface">
              Related Protection &amp; Solar Hardware
            </h2>
            <Link
              href="/shop"
              className="font-label text-label-sm uppercase tracking-wider text-accent hover:text-on-surface transition-colors"
            >
              View All
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            {relatedProducts.map((rel, idx) => (
              <RevealBlock key={rel.id} delay={idx * 0.08}>
                <Link
                  href={`/product?id=${rel.id}`}
                  className="group h-full bg-surface-container-low border border-outline-subtle p-gutter-lg flex flex-col gap-gutter-md hover:border-accent transition-colors duration-200"
                >
                  <div className="overflow-hidden">
                    <div className="transition-transform duration-500 ease-out group-hover:scale-[1.04]">
                      <ProductImage
                        src={rel.image}
                        alt={rel.name}
                        containerClassName="w-full h-44"
                        fit={rel.imageFit}
                      />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-title text-title-lg text-on-surface group-hover:text-headline-warm transition-colors">
                      {rel.name}
                    </h3>
                    <span className="font-mono text-mono-sm text-headline-warm tabular-nums">
                      {rel.price > 0 ? `${formatNaira(rel.price)} (Sample)` : 'Price on Request'}
                    </span>
                  </div>
                </Link>
              </RevealBlock>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}

export function ProductDetailClient() {
  const searchParams = useSearchParams();
  const productId = searchParams.get('id');
  const product = useMemo(() => getProductByIdOrSlug(productId), [productId]);

  return <ProductDetailInner key={product.id} product={product} />;
}
