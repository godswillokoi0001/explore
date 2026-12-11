'use client';

import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';
import { useMemo, useState } from 'react';
import { ArrowUpRight, Check, Search } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useHydratedReducedMotion } from '@/hooks/use-reduced-motion';
import { CATEGORIES, PRODUCTS, formatNaira } from '@/lib/catalog';
import { MOTION_EASE } from '@/lib/motion';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';
import { ProductImage } from './ProductImage';
import { useCart } from './CartProvider';
import {
  Magnetic,
  RevealBlock,
  SplitTextReveal,
} from './motion/MotionPrimitives';

type SortMode = 'featured' | 'price-asc' | 'price-desc' | 'name';

export function ShopCatalogueClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { addItem } = useCart();
  const prefersReduced = useHydratedReducedMotion();

  const rawParamCat = searchParams.get('cat') || 'all';
  const activeCat = CATEGORIES.some((c) => c.id === rawParamCat) ? rawParamCat : 'all';

  const [searchQuery, setSearchQuery] = useState('');
  const [sortMode, setSortMode] = useState<SortMode>('featured');
  const [addedIds, setAddedIds] = useState<Record<string, boolean>>({});

  const handleCategoryChange = (catId: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (catId === 'all') {
      params.delete('cat');
    } else {
      params.set('cat', catId);
    }
    const qs = params.toString();
    router.replace(qs ? `/shop?${qs}` : '/shop', { scroll: false });
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    const list = PRODUCTS.filter((p) => {
      const catMatch =
        activeCat === 'all' ||
        p.category === activeCat ||
        (activeCat === 'solar-accessories' && p.category === 'electrical-protection');
      const textMatch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q);
      return catMatch && textMatch;
    });

    if (sortMode === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortMode === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    if (sortMode === 'name') {
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    return list;
  }, [activeCat, searchQuery, sortMode]);

  const handleAddToCart = (
    id: string,
    name: string,
    price: number,
    img: string,
    originEl: HTMLElement
  ) => {
    addItem({ id, name, price, img }, 1, originEl);
    setAddedIds((prev) => ({ ...prev, [id]: true }));
    window.setTimeout(() => {
      setAddedIds((prev) => ({ ...prev, [id]: false }));
    }, 1200);
  };

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-surface flex flex-col justify-between">
      <SiteHeader rightAction="cart-and-home" />

      <main className="w-full max-w-[1440px] mx-auto px-gutter-lg md:px-page-margin py-section-md flex flex-col gap-gutter-2xl">
        {/* Editorial Store Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-end">
          <div className="lg:col-span-7 flex flex-col gap-gutter-sm">
            <span className="font-label text-label-sm text-accent">• online store</span>
            <SplitTextReveal
              as="h1"
              immediate
              delay={0.04}
              className="font-headline text-display-xl-mobile md:text-display-xl text-on-surface"
              segments={[
                { text: 'Equipment' },
                { text: 'Catalogue', className: 'text-headline-warm' },
              ]}
            />
            <RevealBlock delay={0.14} y={14}>
              <p className="font-body text-body-lg text-on-surface-muted max-w-xl">
                Browse solar, surveillance, connectivity, electrical, and fire protection hardware.
                Prices shown are clearly labelled sample figures; select any item for specifications
                or request a quote.
              </p>
            </RevealBlock>
          </div>

          {/* Search & Sort Controls */}
          <RevealBlock delay={0.18} y={14} className="lg:col-span-5 flex flex-col sm:flex-row gap-gutter-md">
            <div className="relative flex-1">
              <Search
                className="w-4 h-4 text-on-surface-muted absolute left-gutter-md top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search solar, CCTV, Starlink, SPD..."
                aria-label="Search equipment catalogue"
                className="w-full bg-surface-container-low border border-outline text-on-surface placeholder:text-on-surface-dim pl-11 pr-gutter-md py-gutter-md font-body text-body-md focus:border-accent focus:ring-0 focus:outline-none transition-colors"
              />
            </div>
            <select
              value={sortMode}
              onChange={(e) => setSortMode(e.target.value as SortMode)}
              aria-label="Sort products"
              className="bg-surface-container-low border border-outline text-on-surface px-gutter-md py-gutter-md font-body text-body-md focus:border-accent focus:ring-0 focus:outline-none transition-colors"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Sample Price: Low to High</option>
              <option value="price-desc">Sample Price: High to Low</option>
              <option value="name">Name: A–Z</option>
            </select>
          </RevealBlock>
        </div>

        {/* Category Filter Strip with Sliding Active Indicator */}
        <div
          className="flex flex-wrap gap-gutter-sm border-y border-outline-subtle py-gutter-md"
          role="tablist"
          aria-label="Filter by product category"
        >
          {CATEGORIES.map((cat) => {
            const active = activeCat === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleCategoryChange(cat.id)}
                className={`relative px-gutter-md py-gutter-sm font-label text-label-sm uppercase tracking-wider transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  active
                    ? 'text-on-primary'
                    : 'bg-surface-container-low text-on-surface-muted border border-outline hover:text-on-surface hover:border-accent'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId={prefersReduced ? undefined : 'shop-cat-active'}
                    transition={{ duration: 0.3, ease: MOTION_EASE.cinematic }}
                    className="absolute inset-0 bg-primary -z-0"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Asymmetric Editorial Product Grid with Fluid Reflow */}
        {filteredProducts.length === 0 ? (
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: MOTION_EASE.cinematic }}
            className="bg-surface-container-low border border-outline-subtle p-gutter-2xl flex flex-col items-start gap-gutter-md"
          >
            <h2 className="font-headline text-headline-md text-on-surface">
              No matching equipment found
            </h2>
            <p className="font-body text-body-md text-on-surface-muted">
              Try adjusting your search keywords or switching back to all equipment categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                handleCategoryChange('all');
              }}
              className="btn-chamfer cta-sheen bg-primary text-on-primary px-gutter-lg py-gutter-sm font-label text-label-sm uppercase tracking-wider hover:bg-accent transition-colors"
            >
              Reset Filters
            </button>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl">
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product, idx) => {
                const isWide = Boolean(
                  product.featuredWide &&
                    activeCat === 'all' &&
                    !searchQuery &&
                    sortMode === 'featured'
                );
                const isAdded = Boolean(addedIds[product.id]);

                if (isWide) {
                  return (
                    <motion.article
                      layout={!prefersReduced}
                      key={product.id}
                      initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReduced ? undefined : { opacity: 0, scale: 0.96 }}
                      transition={{
                        duration: 0.45,
                        delay: Math.min(idx * 0.05, 0.25),
                        ease: MOTION_EASE.cinematic,
                      }}
                      className="group md:col-span-6 bg-surface-container-low border border-outline-subtle p-gutter-xl flex flex-col justify-between gap-gutter-lg hover:border-accent/70 transition-colors duration-200"
                    >
                      <div className="flex justify-between items-start gap-gutter-md">
                        <div>
                          <span className="font-mono text-mono-sm text-accent uppercase">
                            {product.categoryLabel}
                          </span>
                          <h2 className="font-headline text-headline-lg text-on-surface mt-1">
                            <Link
                              href={`/product?id=${product.id}`}
                              className="hover:text-headline-warm transition-colors"
                            >
                              {product.name}
                            </Link>
                          </h2>
                        </div>
                        <span className="font-mono text-title-lg text-headline-warm tabular-nums shrink-0 text-right">
                          {formatNaira(product.price)}
                          <span className="text-mono-sm text-on-surface-muted block">
                            Sample Price
                          </span>
                        </span>
                      </div>

                      <Link href={`/product?id=${product.id}`} className="block overflow-hidden">
                        <div className="transition-transform duration-500 ease-out group-hover:scale-[1.04]">
                          <ProductImage
                            src={product.image}
                            alt={product.name}
                            containerClassName="w-full h-64"
                            fit={product.imageFit}
                            priority
                          />
                        </div>
                      </Link>

                      <p className="font-body text-body-md text-on-surface-muted">
                        {product.shortDescription}
                      </p>

                      <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-md border-t border-outline-subtle">
                        <Link
                          href={`/product?id=${product.id}`}
                          className="group/link font-label text-label-lg uppercase tracking-wider text-on-surface hover:text-accent inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors"
                        >
                          <span>Product Details</span>
                          <ArrowUpRight
                            className="w-4 h-4 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </Link>
                        <Magnetic strength={5}>
                          <button
                            type="button"
                            onClick={(e) =>
                              handleAddToCart(
                                product.id,
                                product.name,
                                product.price,
                                product.image,
                                e.currentTarget
                              )
                            }
                            className="btn-chamfer cta-sheen inline-flex items-center gap-1.5 bg-primary text-on-primary px-gutter-lg py-gutter-sm font-label text-label-lg uppercase tracking-wider hover:bg-accent active:scale-[0.97] transition-all duration-150 whitespace-nowrap shrink-0"
                          >
                            {isAdded && <Check className="w-4 h-4" aria-hidden="true" />}
                            <span>{isAdded ? 'Added to Cart' : 'Add to Cart'}</span>
                          </button>
                        </Magnetic>
                      </div>
                    </motion.article>
                  );
                }

                return (
                  <motion.article
                    layout={!prefersReduced}
                    key={product.id}
                    initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, scale: 0.96 }}
                    transition={{
                      duration: 0.45,
                      delay: Math.min(idx * 0.04, 0.25),
                      ease: MOTION_EASE.cinematic,
                    }}
                    className="group md:col-span-4 bg-surface-container-low border border-outline-subtle p-gutter-lg flex flex-col justify-between gap-gutter-md hover:border-accent/70 transition-colors duration-200"
                  >
                    <div>
                      <span className="font-mono text-mono-sm text-accent uppercase">
                        {product.categoryLabel}
                      </span>
                      <h2 className="font-headline text-headline-md text-on-surface mt-1">
                        <Link
                          href={`/product?id=${product.id}`}
                          className="hover:text-headline-warm transition-colors"
                        >
                          {product.name}
                        </Link>
                      </h2>
                      {product.price > 0 ? (
                        <span className="font-mono text-body-lg text-headline-warm tabular-nums">
                          {formatNaira(product.price)}{' '}
                          <span className="text-mono-sm text-on-surface-muted">(Sample)</span>
                        </span>
                      ) : (
                        <span className="font-mono text-body-md text-headline-warm">
                          {product.priceLabel || 'Price on Request'}
                        </span>
                      )}
                    </div>

                    <Link href={`/product?id=${product.id}`} className="block overflow-hidden">
                      <div className="transition-transform duration-500 ease-out group-hover:scale-[1.04]">
                        <ProductImage
                          src={product.image}
                          alt={product.name}
                          containerClassName={`w-full h-48 ${
                            product.imageFit === 'cover' ? 'border border-outline-subtle' : ''
                          }`}
                          fit={product.imageFit}
                        />
                      </div>
                    </Link>

                    <p className="font-body text-body-md text-on-surface-muted">
                      {product.shortDescription}
                    </p>

                    <div className="flex items-center justify-between pt-gutter-md border-t border-outline-subtle gap-2">
                      <Link
                        href={`/product?id=${product.id}`}
                        className="font-label text-label-sm uppercase tracking-wider text-on-surface hover:text-accent whitespace-nowrap shrink-0 transition-colors"
                      >
                        Details
                      </Link>
                      {product.price > 0 ? (
                        <Magnetic strength={4}>
                          <button
                            type="button"
                            onClick={(e) =>
                              handleAddToCart(
                                product.id,
                                product.name,
                                product.price,
                                product.image,
                                e.currentTarget
                              )
                            }
                            className="btn-chamfer cta-sheen inline-flex items-center gap-1.5 bg-primary text-on-primary px-gutter-md py-gutter-sm font-label text-label-sm uppercase tracking-wider hover:bg-accent active:scale-[0.97] transition-all duration-150 whitespace-nowrap shrink-0"
                          >
                            {isAdded && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                            <span>{isAdded ? 'Added to Cart' : 'Add to Cart'}</span>
                          </button>
                        </Magnetic>
                      ) : (
                        <Link
                          href={`/installation?type=${product.consultCategory}`}
                          className="btn-chamfer bg-surface-container border border-outline text-on-surface px-gutter-md py-gutter-sm font-label text-label-sm uppercase tracking-wider hover:border-accent transition-colors whitespace-nowrap shrink-0"
                        >
                          Request Quote
                        </Link>
                      )}
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </div>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}
