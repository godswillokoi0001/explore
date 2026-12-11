'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Plus } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useHydratedReducedMotion } from '@/hooks/use-reduced-motion';
import { formatNaira, IMAGES, PINNED_SOLUTIONS, PRODUCTS } from '@/lib/catalog';
import {
  MOTION_DURATION,
  MOTION_EASE,
  computeActiveStageIndex,
} from '@/lib/motion';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';
import { ProductImage } from './ProductImage';
import { useCart } from './CartProvider';
import {
  Magnetic,
  MaskedImageReveal,
  RevealBlock,
  SplitTextReveal,
} from './motion/MotionPrimitives';

export function HomeClient() {
  const { addItem } = useCart();
  const prefersReduced = useHydratedReducedMotion();

  const rootRef = useRef<HTMLDivElement | null>(null);
  const heroBgRef = useRef<HTMLDivElement | null>(null);
  const heroCopyRef = useRef<HTMLDivElement | null>(null);
  const heroWordmarkRef = useRef<HTMLDivElement | null>(null);

  const featuredSectionRef = useRef<HTMLElement | null>(null);
  const featuredImageRef = useRef<HTMLDivElement | null>(null);
  const featuredTypeRef = useRef<HTMLDivElement | null>(null);

  const reelSectionRef = useRef<HTMLElement | null>(null);
  const reelViewportRef = useRef<HTMLDivElement | null>(null);
  const reelTrackRef = useRef<HTMLDivElement | null>(null);
  const reelProgressBarRef = useRef<HTMLDivElement | null>(null);

  const pinSectionRef = useRef<HTMLElement | null>(null);
  const pinProgressBarRef = useRef<HTMLDivElement | null>(null);
  const pinTriggerRef = useRef<ScrollTrigger | null>(null);

  const [activePinIndex, setActivePinIndex] = useState(0);
  const [activeReelIndex, setActiveReelIndex] = useState(0);
  const [mobileReelProgress, setMobileReelProgress] = useState(0);
  const [featuredAdded, setFeaturedAdded] = useState(false);
  const [reelAddedId, setReelAddedId] = useState<string | null>(null);

  const featuredProduct = PRODUCTS[0]; // Hybrid Solar Inverter Unit

  // Master GSAP + ScrollTrigger choreography (desktop + mobile matchMedia)
  useEffect(() => {
    if (prefersReduced || typeof window === 'undefined') return;
    gsap.registerPlugin(ScrollTrigger);

    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      // 1. Hero multi-layer scroll parallax
      if (heroBgRef.current) {
        gsap.to(heroBgRef.current, {
          yPercent: 14,
          scale: 1.12,
          ease: 'none',
          scrollTrigger: {
            trigger: '#hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.5,
          },
        });
      }

      if (heroCopyRef.current) {
        gsap.to(heroCopyRef.current, {
          y: -48,
          opacity: 0.3,
          ease: 'none',
          scrollTrigger: {
            trigger: '#hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.5,
          },
        });
      }

      if (heroWordmarkRef.current) {
        gsap.to(heroWordmarkRef.current, {
          x: -24,
          y: -18,
          ease: 'none',
          scrollTrigger: {
            trigger: '#hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
          },
        });
      }

      // 2. Scroll-linked object travel on Featured Hybrid Solar Inverter
      if (featuredSectionRef.current && featuredImageRef.current) {
        gsap.fromTo(
          featuredImageRef.current,
          { y: 40, scale: 0.93, rotate: -1.8 },
          {
            y: -36,
            scale: 1.04,
            rotate: 1.2,
            ease: 'none',
            scrollTrigger: {
              trigger: featuredSectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.85,
            },
          }
        );
      }

      if (featuredSectionRef.current && featuredTypeRef.current) {
        gsap.fromTo(
          featuredTypeRef.current,
          { y: -24, x: 14 },
          {
            y: 34,
            x: -10,
            ease: 'none',
            scrollTrigger: {
              trigger: featuredSectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.85,
            },
          }
        );
      }
    }, root);

    // Desktop-only ScrollTrigger pins (horizontal showcase & pinned storytelling)
    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      // 3. Vertical-scroll-driven Horizontal Hardware Showcase
      const reelSection = reelSectionRef.current;
      const reelViewport = reelViewportRef.current;
      const reelTrack = reelTrackRef.current;

      if (reelSection && reelViewport && reelTrack) {
        const getScrollDistance = () =>
          Math.max(0, reelTrack.scrollWidth - reelViewport.clientWidth);

        gsap.to(reelTrack, {
          x: () => -getScrollDistance(),
          ease: 'none',
          scrollTrigger: {
            trigger: reelSection,
            pin: true,
            scrub: 0.65,
            start: 'top top',
            end: () => `+=${Math.max(getScrollDistance(), 600)}`,
            invalidateOnRefresh: true,
            anticipatePin: 1,
            onUpdate: (self) => {
              if (reelProgressBarRef.current) {
                reelProgressBarRef.current.style.transform = `scaleX(${self.progress})`;
              }
              const nextIdx = computeActiveStageIndex(self.progress, PRODUCTS.length);
              setActiveReelIndex((prev) => (prev === nextIdx ? prev : nextIdx));
            },
          },
        });
      }

      // 4. Immersive Pinned Storytelling for Popular Solutions (Steps 01–04)
      const pinSection = pinSectionRef.current;
      if (pinSection) {
        const st = ScrollTrigger.create({
          trigger: pinSection,
          pin: true,
          start: 'top top',
          end: '+=210%',
          scrub: 0.45,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (pinProgressBarRef.current) {
              pinProgressBarRef.current.style.transform = `scaleY(${Math.max(0.06, self.progress)})`;
            }
            const nextStage = computeActiveStageIndex(
              self.progress,
              PINNED_SOLUTIONS.length
            );
            setActivePinIndex((prev) => (prev === nextStage ? prev : nextStage));
          },
        });
        pinTriggerRef.current = st;
      }

      return () => {
        pinTriggerRef.current = null;
      };
    });

    const refreshId = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 150);

    return () => {
      window.clearTimeout(refreshId);
      mm.revert();
      ctx.revert();
    };
  }, [prefersReduced]);

  const handleFeaturedAdd = (e: React.MouseEvent<HTMLButtonElement>) => {
    addItem(
      {
        id: featuredProduct.id,
        name: featuredProduct.name,
        price: featuredProduct.price,
        img: featuredProduct.image,
      },
      1,
      e.currentTarget
    );
    setFeaturedAdded(true);
    window.setTimeout(() => setFeaturedAdded(false), 1400);
  };

  const handleReelAdd = (
    product: (typeof PRODUCTS)[number],
    e: React.MouseEvent<HTMLButtonElement>
  ) => {
    addItem(
      {
        id: product.id,
        name: product.name,
        price: product.price,
        img: product.image,
      },
      1,
      e.currentTarget
    );
    setReelAddedId(product.id);
    window.setTimeout(() => {
      setReelAddedId((cur) => (cur === product.id ? null : cur));
    }, 1200);
  };

  const handlePinStepClick = (idx: number) => {
    setActivePinIndex(idx);
    const st = pinTriggerRef.current;
    if (st && typeof window !== 'undefined' && window.innerWidth >= 1024) {
      const targetProgress = (idx + 0.12) / PINNED_SOLUTIONS.length;
      const targetY = st.start + (st.end - st.start) * targetProgress;
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  };

  const handleMobileReelScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const max = el.scrollWidth - el.clientWidth;
    if (max <= 0) return;
    const progress = Math.min(1, Math.max(0, el.scrollLeft / max));
    setMobileReelProgress(progress);
    const idx = computeActiveStageIndex(progress, PRODUCTS.length);
    setActiveReelIndex((prev) => (prev === idx ? prev : idx));
  };

  const activePin = PINNED_SOLUTIONS[activePinIndex] ?? PINNED_SOLUTIONS[0];

  return (
    <div ref={rootRef} className="min-h-screen w-full overflow-x-clip bg-surface">
      {/* 01 — HERO / DIGITAL STOREFRONT ENTRY */}
      <section
        id="hero"
        className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-surface"
      >
        {/* Cinematic Masked Backdrop Entrance + Scroll Parallax */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <motion.div
            ref={heroBgRef}
            initial={
              prefersReduced
                ? false
                : { scale: 1.12, clipPath: 'inset(3% 0% 0% 0%)', opacity: 0.72 }
            }
            animate={{ scale: 1.04, clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
            transition={{
              duration: MOTION_DURATION.hero,
              ease: MOTION_EASE.cinematic,
            }}
            className="w-full h-full will-change-transform"
          >
            <ProductImage
              src={IMAGES.heroSolarSunset}
              alt="Monocrystalline solar panels in warm golden-hour sunlight"
              containerClassName="w-full h-full"
              fit="cover"
              priority
              sizes="100vw"
            />
          </motion.div>
          <div className="hero-scrim absolute inset-0" />
        </div>

        <SiteHeader variant="hero" rightAction="cart-and-menu" />

        {/* Asymmetric Hero Copy */}
        <div
          ref={heroCopyRef}
          className="relative z-10 w-full max-w-[1440px] mx-auto px-gutter-lg md:px-page-margin my-auto pt-gutter-xl pb-gutter-lg will-change-transform"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-end">
            <div className="md:col-span-7 flex flex-col gap-gutter-md">
              <motion.span
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.48, delay: 0.04, ease: MOTION_EASE.cinematic }}
                className="font-mono text-mono-sm text-headline-warm uppercase tracking-widest"
              >
                Owerri Showroom &amp; Online Storefront
              </motion.span>

              <SplitTextReveal
                as="h1"
                immediate
                delay={0.08}
                stagger={0.045}
                className="font-headline text-display-xl-mobile md:text-display-xl text-on-surface text-balance"
                segments={[{ text: 'Smart Technology. Delivered to Your Door.' }]}
              />

              <motion.p
                initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.56, delay: 0.24, ease: MOTION_EASE.cinematic }}
                className="font-body text-body-lg text-on-surface max-w-lg text-pretty"
              >
                Explore reliable solar, security and connectivity products. Find what you need,
                order from home and get in touch with our team for delivery and installation.
              </motion.p>

              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.52, delay: 0.34, ease: MOTION_EASE.cinematic }}
                className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm"
              >
                <Magnetic strength={7}>
                  <Link
                    href="/shop"
                    className="btn-chamfer cta-sheen group inline-flex items-center gap-gutter-sm bg-primary text-on-primary px-gutter-xl py-gutter-md font-label text-label-lg uppercase tracking-wider hover:bg-accent transition-colors duration-150 whitespace-nowrap shrink-0"
                  >
                    <span>Shop Products</span>
                    <ArrowUpRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </Magnetic>
                <a
                  href="#popular-solutions"
                  className="group inline-flex items-center gap-gutter-sm bg-surface-container-low/90 border border-outline text-on-surface px-gutter-lg py-gutter-md font-label text-label-lg uppercase tracking-wider hover:border-accent hover:text-headline-warm transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <span>Explore Our Solutions</span>
                </a>
              </motion.div>
            </div>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.36, ease: MOTION_EASE.cinematic }}
              className="md:col-span-5 flex md:justify-end items-end"
            >
              <p className="font-mono text-mono-sm text-on-surface max-w-xs md:text-right">
                Direct Equipment Sales · Doorstep Delivery · Professional Installation
              </p>
            </motion.div>
          </div>
        </div>

        {/* Bottom Oversized Brand Wordmark — Masked Vertical Entrance + Parallax Drift */}
        <div
          ref={heroWordmarkRef}
          className="relative z-10 w-full max-w-[1440px] mx-auto px-gutter-lg md:px-page-margin pb-gutter-xl overflow-hidden will-change-transform"
        >
          <motion.div
            initial={prefersReduced ? false : { y: '104%', opacity: 0.01 }}
            animate={{ y: '0%', opacity: 1 }}
            transition={{
              duration: 0.85,
              delay: 0.22,
              ease: MOTION_EASE.cinematic,
            }}
            className="font-display text-wordmark-display-mobile md:text-wordmark-display leading-none tracking-tighter select-none"
            aria-label="Testpoint"
          >
            <span className="text-on-surface">tes</span>
            <span className="wordmark-outline">t</span>
            <span className="text-on-surface">point</span>
          </motion.div>
        </div>
      </section>

      {/* 02 — FEATURED PRODUCTS (Editorial Storefront Stage with Scroll-Linked Object Motion) */}
      <section
        id="featured-products"
        ref={featuredSectionRef}
        className="relative warm-glow-product py-section-md md:py-section-lg border-t border-outline-subtle bg-surface overflow-hidden"
      >
        <div className="w-full max-w-[1440px] mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-2xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-sm">
              <div className="flex items-center gap-gutter-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-accent inline-block" aria-hidden="true" />
                <span className="font-label text-label-sm text-accent">featured products</span>
              </div>
              <SplitTextReveal
                as="h2"
                className="font-headline text-display-lg-mobile md:text-display-lg text-on-surface"
                segments={[
                  { text: 'Ready to Order' },
                  { text: 'From Home', className: 'text-headline-warm' },
                ]}
              />
            </div>
            <Link
              href="/shop"
              className="group inline-flex items-center gap-gutter-xs font-label text-label-lg uppercase tracking-wider text-on-surface hover:text-accent transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <span>Browse Full Catalogue</span>
              <ArrowUpRight
                className="w-4 h-4 text-accent transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <RevealBlock className="lg:col-span-4 flex flex-col gap-gutter-lg order-2 lg:order-1">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-mono text-mono-sm text-accent uppercase">
                  Sample Catalogue Item
                </span>
                <h3 className="font-headline text-headline-lg text-on-surface">
                  Hybrid Solar Inverter Unit
                </h3>
                <span className="font-mono text-title-lg text-headline-warm tabular-nums">
                  ₦485,000{' '}
                  <span className="text-mono-sm text-on-surface-muted">(Sample Price)</span>
                </span>
              </div>
              <p className="font-body text-body-md text-on-surface-muted text-pretty">
                Built for solar backup power management across homes and offices. Order directly
                for delivery or pair with a site installation request.
              </p>
              <div className="flex flex-wrap gap-gutter-md">
                <Magnetic strength={6}>
                  <Link
                    href="/product?id=inverter"
                    className="btn-chamfer cta-sheen group inline-flex items-center gap-gutter-sm bg-primary text-on-primary px-gutter-lg py-gutter-md font-label text-label-lg uppercase tracking-wider hover:bg-accent transition-colors duration-150 whitespace-nowrap shrink-0"
                  >
                    <span>View Product</span>
                    <ArrowUpRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </Magnetic>
                <button
                  type="button"
                  onClick={handleFeaturedAdd}
                  className="inline-flex items-center gap-gutter-xs border border-outline px-gutter-lg py-gutter-md font-label text-label-lg uppercase tracking-wider text-on-surface hover:border-accent hover:text-headline-warm active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0"
                >
                  {featuredAdded ? (
                    <>
                      <Check className="w-4 h-4 text-accent" aria-hidden="true" />
                      <span>Added to Cart</span>
                    </>
                  ) : (
                    <span>Add to Cart</span>
                  )}
                </button>
              </div>
            </RevealBlock>

            <div className="lg:col-span-8 relative flex flex-col md:flex-row items-center justify-end order-1 lg:order-2">
              <div
                ref={featuredImageRef}
                className="w-full md:w-3/4 flex justify-center will-change-transform"
              >
                <MaskedImageReveal direction="center" className="w-full max-w-md">
                  <ProductImage
                    src={IMAGES.productInverter}
                    alt="Matte black hybrid solar inverter unit"
                    containerClassName="w-full max-w-md h-80 md:h-[400px]"
                    fit="contain"
                  />
                </MaskedImageReveal>
              </div>
              <div
                ref={featuredTypeRef}
                className="md:w-2/5 md:-ml-16 z-10 text-left md:text-right mt-gutter-md md:mt-0 will-change-transform"
              >
                <span className="font-display text-display-lg-mobile md:text-display-lg leading-none text-on-surface block">
                  <span className="text-accent block">Hybrid</span>
                  <span className="block">Solar</span>
                  <span className="block">Inverter</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 03 — SHOP BY CATEGORY (Asymmetric Editorial Grid with Varied Masked Reveals) */}
      <section
        id="shop-categories"
        className="py-section-md md:py-section-lg border-t border-outline-subtle bg-surface"
      >
        <div className="w-full max-w-[1440px] mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-end">
            <div className="lg:col-span-6 flex flex-col gap-gutter-sm">
              <div className="flex items-center gap-gutter-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-accent inline-block" aria-hidden="true" />
                <span className="font-label text-label-sm text-accent">shop by category</span>
              </div>
              <SplitTextReveal
                as="h2"
                className="font-headline text-display-lg-mobile md:text-display-lg text-on-surface"
                segments={[{ text: 'Nine Equipment Categories' }]}
              />
            </div>
            <RevealBlock delay={0.1} className="lg:col-span-6 lg:text-right">
              <p className="font-body text-body-md text-on-surface-muted max-w-md lg:ml-auto">
                Select a category to filter hardware in the online store, compare options, or add
                directly to your cart.
              </p>
            </RevealBlock>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg">
            <MaskedImageReveal direction="up" delay={0.04} className="md:col-span-5">
              <Link
                href="/shop?cat=solar-panels"
                className="group h-full bg-surface-container-low border border-outline-subtle p-gutter-xl flex flex-col justify-between gap-gutter-lg hover:border-accent transition-colors duration-200"
              >
                <div className="flex justify-between items-start">
                  <span className="font-mono text-mono-sm text-accent">01</span>
                  <ArrowUpRight
                    className="w-4 h-4 text-on-surface-muted group-hover:text-accent transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </div>
                <div className="overflow-hidden">
                  <div className="transition-transform duration-500 ease-out group-hover:scale-[1.04]">
                    <ProductImage
                      src={IMAGES.productSolarPanel}
                      alt="Solar panels"
                      containerClassName="w-full h-44"
                      fit="contain"
                    />
                  </div>
                </div>
                <div>
                  <h3 className="font-headline text-headline-md text-on-surface group-hover:text-headline-warm transition-colors duration-150">
                    Solar Panels &amp; Accessories
                  </h3>
                  <p className="font-body text-body-md text-on-surface-muted">
                    Panels, inverters, batteries, and solar protective hardware.
                  </p>
                </div>
              </Link>
            </MaskedImageReveal>

            <MaskedImageReveal direction="left" delay={0.12} className="md:col-span-4">
              <Link
                href="/shop?cat=cctv"
                className="group h-full bg-surface-container-low border border-outline-subtle p-gutter-xl flex flex-col justify-between gap-gutter-lg hover:border-accent transition-colors duration-200"
              >
                <div className="flex justify-between items-start">
                  <span className="font-mono text-mono-sm text-accent">02</span>
                  <ArrowUpRight
                    className="w-4 h-4 text-on-surface-muted group-hover:text-accent transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </div>
                <div className="overflow-hidden">
                  <div className="transition-transform duration-500 ease-out group-hover:scale-[1.04]">
                    <ProductImage
                      src={IMAGES.productCctvCamera}
                      alt="CCTV cameras"
                      containerClassName="w-full h-44"
                      fit="contain"
                    />
                  </div>
                </div>
                <div>
                  <h3 className="font-headline text-headline-md text-on-surface group-hover:text-headline-warm transition-colors duration-150">
                    CCTV &amp; Video Doorbells
                  </h3>
                  <p className="font-body text-body-md text-on-surface-muted">
                    Surveillance cameras and smart entry hardware.
                  </p>
                </div>
              </Link>
            </MaskedImageReveal>

            <MaskedImageReveal direction="right" delay={0.2} className="md:col-span-3">
              <Link
                href="/shop?cat=starlink"
                className="group h-full bg-surface-container border border-outline-subtle p-gutter-xl flex flex-col justify-between gap-gutter-lg hover:border-accent transition-colors duration-200"
              >
                <div className="flex justify-between items-start">
                  <span className="font-mono text-mono-sm text-accent">03</span>
                  <ArrowUpRight
                    className="w-4 h-4 text-on-surface-muted group-hover:text-accent transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </div>
                <div className="overflow-hidden">
                  <div className="transition-transform duration-500 ease-out group-hover:scale-[1.04]">
                    <ProductImage
                      src={IMAGES.productStarlinkKit}
                      alt="Starlink kits"
                      containerClassName="w-full h-44"
                      fit="contain"
                    />
                  </div>
                </div>
                <div>
                  <h3 className="font-headline text-headline-md text-on-surface group-hover:text-headline-warm transition-colors duration-150">
                    Starlink Kits
                  </h3>
                  <p className="font-body text-body-md text-on-surface-muted">
                    Satellite connectivity kits.
                  </p>
                </div>
              </Link>
            </MaskedImageReveal>

            <RevealBlock delay={0.06} className="md:col-span-4">
              <Link
                href="/shop?cat=street-lights"
                className="group h-full bg-surface-container-low border border-outline-subtle p-gutter-xl flex items-center justify-between gap-gutter-md hover:border-accent transition-colors duration-200"
              >
                <div>
                  <span className="font-mono text-mono-sm text-accent block mb-1">04</span>
                  <h3 className="font-headline text-title-lg text-on-surface group-hover:text-headline-warm transition-colors">
                    Solar Street Lights
                  </h3>
                  <p className="font-body text-body-md text-on-surface-muted">
                    Outdoor dusk-to-dawn lighting.
                  </p>
                </div>
                <ArrowUpRight
                  className="w-5 h-5 text-accent shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
            </RevealBlock>

            <RevealBlock delay={0.14} className="md:col-span-4">
              <Link
                href="/shop?cat=electrical-protection"
                className="group h-full bg-surface-container-low border border-outline-subtle p-gutter-xl flex items-center justify-between gap-gutter-md hover:border-accent transition-colors duration-200"
              >
                <div>
                  <span className="font-mono text-mono-sm text-accent block mb-1">05</span>
                  <h3 className="font-headline text-title-lg text-on-surface group-hover:text-headline-warm transition-colors">
                    Electrical Protection
                  </h3>
                  <p className="font-body text-body-md text-on-surface-muted">
                    SPDs, AVS &amp; AC/DC breakers.
                  </p>
                </div>
                <ArrowUpRight
                  className="w-5 h-5 text-accent shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
            </RevealBlock>

            <RevealBlock delay={0.22} className="md:col-span-4">
              <Link
                href="/shop?cat=fire-protection"
                className="group h-full bg-surface-container-low border border-outline-subtle p-gutter-xl flex items-center justify-between gap-gutter-md hover:border-accent transition-colors duration-200"
              >
                <div>
                  <span className="font-mono text-mono-sm text-accent block mb-1">06</span>
                  <h3 className="font-headline text-title-lg text-on-surface group-hover:text-headline-warm transition-colors">
                    Fire Protection
                  </h3>
                  <p className="font-body text-body-md text-on-surface-muted">
                    Fire breakers &amp; fire balls.
                  </p>
                </div>
                <ArrowUpRight
                  className="w-5 h-5 text-accent shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* 03B — HORIZONTAL HARDWARE SHOWCASE (Vertical-to-Horizontal Scroll Sequence) */}
      <section
        id="hardware-reel"
        ref={reelSectionRef}
        className="border-t border-outline-subtle bg-surface-container-low py-section-md lg:py-0 lg:min-h-screen lg:flex lg:flex-col lg:justify-center overflow-hidden"
      >
        <div className="w-full max-w-[1440px] mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <div className="flex items-center gap-gutter-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-accent inline-block" aria-hidden="true" />
                <span className="font-label text-label-sm text-accent">
                  catalogue reel · scroll showcase
                </span>
              </div>
              <SplitTextReveal
                as="h2"
                immediate
                className="font-headline text-headline-lg-mobile md:text-display-lg text-on-surface"
                segments={[
                  { text: 'Hardware Ready' },
                  { text: 'for Dispatch', className: 'text-headline-warm' },
                ]}
              />
            </div>

            <div className="flex items-center gap-gutter-lg">
              <span className="font-mono text-mono-sm text-on-surface-muted tabular-nums">
                {String(activeReelIndex + 1).padStart(2, '0')} /{' '}
                {String(PRODUCTS.length).padStart(2, '0')}
              </span>
              <Link
                href="/shop"
                className="group inline-flex items-center gap-gutter-xs font-label text-label-sm uppercase tracking-wider text-on-surface hover:text-accent transition-colors whitespace-nowrap"
              >
                <span>Open Full Store</span>
                <ArrowUpRight
                  className="w-4 h-4 text-accent transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          {/* Horizontal Track Viewport */}
          <div
            ref={reelViewportRef}
            onScroll={handleMobileReelScroll}
            className="overflow-x-auto lg:overflow-hidden snap-x snap-mandatory lg:snap-none no-scrollbar"
          >
            <div
              ref={reelTrackRef}
              className="flex gap-gutter-lg w-max pr-gutter-xl will-change-transform"
            >
              {PRODUCTS.map((product, index) => {
                const isAdded = reelAddedId === product.id;
                return (
                  <article
                    key={product.id}
                    className="group snap-start w-[290px] sm:w-[330px] lg:w-[370px] shrink-0 bg-surface border border-outline-subtle hover:border-accent transition-colors duration-200 flex flex-col justify-between"
                  >
                    <Link
                      href={`/product?id=${product.id}`}
                      className="block p-gutter-lg bg-surface-container-lowest border-b border-outline-subtle overflow-hidden"
                    >
                      <div className="flex items-center justify-between mb-gutter-sm">
                        <span className="font-mono text-mono-sm text-accent">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span className="font-mono text-[11px] uppercase tracking-wider text-on-surface-muted">
                          {product.categoryLabel}
                        </span>
                      </div>
                      <div className="transition-transform duration-500 ease-out group-hover:scale-[1.045]">
                        <ProductImage
                          src={product.image}
                          alt={product.name}
                          containerClassName="w-full h-48"
                          fit={product.imageFit}
                        />
                      </div>
                    </Link>

                    <div className="p-gutter-lg flex flex-col gap-gutter-md flex-1 justify-between">
                      <div className="flex flex-col gap-1">
                        <Link
                          href={`/product?id=${product.id}`}
                          className="font-headline text-title-lg text-on-surface group-hover:text-headline-warm transition-colors"
                        >
                          {product.name}
                        </Link>
                        <p className="font-body text-body-md text-on-surface-muted line-clamp-2">
                          {product.shortDescription}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-gutter-sm border-t border-outline-subtle gap-gutter-sm">
                        {product.price > 0 ? (
                          <>
                            <span className="font-mono text-title-md text-headline-warm tabular-nums">
                              {formatNaira(product.price)}
                            </span>
                            <button
                              type="button"
                              onClick={(e) => handleReelAdd(product, e)}
                              className="btn-chamfer inline-flex items-center gap-1.5 bg-primary text-on-primary px-gutter-md py-2 font-label text-label-sm uppercase tracking-wider hover:bg-accent active:scale-[0.97] transition-all whitespace-nowrap shrink-0"
                            >
                              {isAdded ? (
                                <>
                                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                                  <span>Added</span>
                                </>
                              ) : (
                                <>
                                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                                  <span>Add</span>
                                </>
                              )}
                            </button>
                          </>
                        ) : (
                          <>
                            <span className="font-mono text-mono-sm text-headline-warm">
                              {product.priceLabel || 'Price on Request'}
                            </span>
                            <Link
                              href={`/installation?type=${product.consultCategory}`}
                              className="btn-chamfer inline-flex items-center gap-1 bg-surface-container border border-outline text-on-surface px-gutter-md py-2 font-label text-label-sm uppercase tracking-wider hover:border-accent transition-colors whitespace-nowrap shrink-0"
                            >
                              <span>Quote</span>
                              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </Link>
                          </>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Scrubbed Copper Reel Progress Rail */}
          <div className="flex items-center gap-gutter-md">
            <span className="font-mono text-[11px] uppercase tracking-widest text-on-surface-muted hidden lg:inline">
              Scroll to pan catalogue
            </span>
            <span className="font-mono text-[11px] uppercase tracking-widest text-on-surface-muted lg:hidden">
              Swipe to explore
            </span>
            <div className="flex-1 h-[2px] bg-outline-subtle overflow-hidden relative">
              <div
                ref={reelProgressBarRef}
                className="hidden lg:block h-full w-full bg-accent origin-left will-change-transform"
                style={{ transform: 'scaleX(0.05)' }}
              />
              <div
                className="lg:hidden h-full w-full bg-accent origin-left transition-transform duration-150"
                style={{ transform: `scaleX(${Math.max(0.08, mobileReelProgress)})` }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 04 — PINNED STORYTELLING: POPULAR SOLUTIONS & INSTALLATION SERVICES */}
      <section
        id="popular-solutions"
        ref={pinSectionRef}
        className="py-section-md lg:py-0 lg:min-h-screen lg:flex lg:items-center border-t border-outline-subtle bg-surface-container-low"
      >
        <div className="w-full max-w-[1440px] mx-auto px-gutter-lg md:px-page-margin py-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-2xl items-center">
            {/* Left Storytelling Steps with Live Copper Timeline Rail */}
            <div className="lg:col-span-5 flex flex-col gap-gutter-xl">
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex items-center gap-gutter-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent inline-block" aria-hidden="true" />
                  <span className="font-label text-label-sm text-accent">
                    pinned solutions · scroll story
                  </span>
                </div>
                <SplitTextReveal
                  as="h2"
                  immediate
                  className="font-headline text-display-lg-mobile md:text-display-lg text-on-surface text-balance"
                  segments={[
                    { text: 'Technology Systems' },
                    { text: 'Built Together', className: 'text-headline-warm' },
                  ]}
                />
              </div>

              <div className="relative flex flex-col gap-gutter-md pl-gutter-lg">
                {/* Continuous Vertical Progress Track */}
                <div
                  className="absolute left-0 top-1 bottom-1 w-[2px] bg-outline-subtle overflow-hidden"
                  aria-hidden="true"
                >
                  <div
                    ref={pinProgressBarRef}
                    className="w-full h-full bg-accent origin-top will-change-transform transition-transform duration-150 lg:transition-none"
                    style={{
                      transform: `scaleY(${(activePinIndex + 1) / PINNED_SOLUTIONS.length})`,
                    }}
                  />
                </div>

                {PINNED_SOLUTIONS.map((step, idx) => {
                  const active = idx === activePinIndex;
                  return (
                    <article
                      key={step.index}
                      data-step-index={idx}
                      onClick={() => handlePinStepClick(idx)}
                      className={`cursor-pointer py-gutter-sm px-gutter-md border transition-all duration-300 ${
                        active
                          ? 'bg-surface border-accent/60 opacity-100'
                          : 'bg-transparent border-transparent opacity-60 hover:opacity-90 hover:border-outline'
                      }`}
                    >
                      <span
                        className={`font-mono text-mono-sm uppercase transition-colors duration-200 ${
                          active ? 'text-accent' : 'text-on-surface-muted'
                        }`}
                      >
                        {step.kicker}
                      </span>
                      <h3 className="font-headline text-title-lg md:text-headline-md text-on-surface mt-0.5">
                        {step.title}
                      </h3>
                      <p className="font-body text-body-md text-on-surface-muted mt-1">
                        {step.description}
                      </p>
                    </article>
                  );
                })}
              </div>

              <div className="pt-gutter-xs">
                <Magnetic strength={6}>
                  <Link
                    href="/installation"
                    className="btn-chamfer cta-sheen group inline-flex items-center gap-gutter-sm bg-primary text-on-primary px-gutter-xl py-gutter-md font-label text-label-lg uppercase tracking-wider hover:bg-accent transition-colors duration-150 whitespace-nowrap shrink-0"
                  >
                    <span>Request a Consultation</span>
                    <ArrowUpRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </Magnetic>
              </div>
            </div>

            {/* Right Pinned Visual Stage with Clip-Masked Image Transitions */}
            <div className="lg:col-span-7">
              <div className="bg-surface border border-outline p-gutter-md flex flex-col gap-gutter-md">
                <div className="relative overflow-hidden bg-surface-container-low h-80 md:h-[480px]">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={activePin.index}
                      initial={
                        prefersReduced
                          ? { opacity: 0 }
                          : {
                              clipPath: 'inset(10% 0% 0% 0%)',
                              scale: 1.07,
                              opacity: 0.35,
                            }
                      }
                      animate={{
                        clipPath: 'inset(0% 0% 0% 0%)',
                        scale: 1,
                        opacity: 1,
                      }}
                      exit={
                        prefersReduced
                          ? { opacity: 0 }
                          : {
                              clipPath: 'inset(0% 0% 10% 0%)',
                              scale: 0.98,
                              opacity: 0.25,
                            }
                      }
                      transition={{
                        duration: 0.55,
                        ease: MOTION_EASE.cinematic,
                      }}
                      className="w-full h-full will-change-transform"
                    >
                      <ProductImage
                        src={activePin.image}
                        alt={activePin.imageAlt}
                        containerClassName="w-full h-80 md:h-[480px]"
                        fit="cover"
                      />
                    </motion.div>
                  </AnimatePresence>

                  {/* Scene Index Overlay Tag */}
                  <div className="absolute top-gutter-md left-gutter-md bg-surface/85 backdrop-blur-sm border border-outline px-gutter-sm py-1">
                    <span className="font-mono text-mono-sm text-accent tabular-nums">
                      SCENE {activePin.index} / 0{PINNED_SOLUTIONS.length}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between px-gutter-xs gap-gutter-md overflow-hidden">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={activePin.caption}
                      initial={prefersReduced ? false : { y: 12, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={prefersReduced ? undefined : { y: -12, opacity: 0 }}
                      transition={{ duration: 0.3, ease: MOTION_EASE.cinematic }}
                      className="font-mono text-mono-sm text-headline-warm"
                    >
                      {activePin.caption}
                    </motion.span>
                  </AnimatePresence>
                  <Link
                    href={`/shop?cat=${activePin.categoryId}`}
                    className="font-label text-label-sm uppercase tracking-wider text-on-surface hover:text-accent transition-colors whitespace-nowrap shrink-0"
                  >
                    Shop Category ↗
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 05 — WHY SHOP WITH TESTPOINT & HOW ORDERING WORKS */}
      <section
        id="why-shop"
        className="py-section-md md:py-section-lg border-t border-outline-subtle bg-surface"
      >
        <div className="w-full max-w-[1440px] mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-2xl">
            <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
              <div className="flex items-center gap-gutter-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-accent inline-block" aria-hidden="true" />
                <span className="font-label text-label-sm text-accent">why shop with testpoint</span>
              </div>
              <SplitTextReveal
                as="h2"
                className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface"
                segments={[
                  { text: 'Direct Hardware Sales &' },
                  { text: 'Guided Selection', className: 'text-headline-warm' },
                ]}
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                {[
                  {
                    title: 'Multi-Category Access',
                    body: 'Solar, CCTV, Starlink, electrical & fire safety in one place.',
                  },
                  {
                    title: 'Selection Assistance',
                    body: 'Direct guidance before you buy so components match your site.',
                  },
                  {
                    title: 'Online Ordering',
                    body: 'Browse, add to cart, and arrange delivery from home.',
                  },
                  {
                    title: 'Installation Support',
                    body: 'Optional on-site installation for any equipment you order.',
                  },
                ].map((card, i) => (
                  <RevealBlock
                    key={card.title}
                    delay={i * 0.07}
                    className="bg-surface-container-low border border-outline-subtle hover:border-accent/60 transition-colors duration-200 p-gutter-lg flex flex-col gap-gutter-xs"
                  >
                    <span className="font-title text-title-lg text-on-surface">
                      {card.title}
                    </span>
                    <p className="font-body text-body-md text-on-surface-muted">{card.body}</p>
                  </RevealBlock>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
              <div className="flex items-center gap-gutter-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-accent inline-block" aria-hidden="true" />
                <span className="font-label text-label-sm text-accent">how ordering works</span>
              </div>
              <SplitTextReveal
                as="h2"
                className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface"
                segments={[
                  { text: 'From Browse to' },
                  { text: 'Delivery', className: 'text-headline-warm' },
                ]}
              />
              <div className="flex flex-col gap-gutter-md">
                {[
                  {
                    step: '01',
                    notch: true,
                    title: 'Browse & Select Hardware',
                    body: 'Compare categories in the Shop or inspect specifications on the Product Detail page.',
                  },
                  {
                    step: '02',
                    notch: false,
                    title: 'Checkout & Choose Delivery or Install',
                    body: 'Enter your delivery address and optionally request installation during checkout.',
                  },
                  {
                    step: '03',
                    notch: false,
                    title: 'Confirm & Track Your Order',
                    body: 'Receive your order reference and follow dispatch status through our tracking view.',
                  },
                ].map((item, i) => (
                  <RevealBlock
                    key={item.step}
                    delay={i * 0.09}
                    className={`${
                      item.notch ? 'card-notch ' : ''
                    }bg-surface-container-low border border-outline-subtle hover:border-accent/60 transition-colors duration-200 p-gutter-lg flex items-start gap-gutter-md`}
                  >
                    <span className="font-mono text-title-lg text-accent tabular-nums">
                      {item.step}
                    </span>
                    <div>
                      <h3 className="font-title text-title-lg text-on-surface">{item.title}</h3>
                      <p className="font-body text-body-md text-on-surface-muted">{item.body}</p>
                    </div>
                  </RevealBlock>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 06 — CUSTOMER ENQUIRY SECTION */}
      <section
        id="enquiry"
        className="py-section-md border-t border-outline-subtle bg-surface-container-low"
      >
        <div className="w-full max-w-[1440px] mx-auto px-gutter-lg md:px-page-margin flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-xl">
          <RevealBlock className="flex flex-col gap-gutter-sm max-w-xl">
            <span className="font-label text-label-sm text-accent">• customer enquiry</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Questions About Pricing, Availability, or Installation?
            </h2>
            <p className="font-body text-body-md text-on-surface-muted">
              Call <span className="font-mono text-on-surface">08085024620</span> or{' '}
              <span className="font-mono text-on-surface">08166771060</span>, or visit Balt-More
              Plaza, Plot 1045, Aroa N World Bank, Owerri.
            </p>
          </RevealBlock>
          <RevealBlock delay={0.1} className="flex flex-wrap gap-gutter-md">
            <Magnetic strength={7}>
              <Link
                href="/contact"
                className="btn-chamfer cta-sheen group inline-flex items-center gap-gutter-sm bg-primary text-on-primary px-gutter-xl py-gutter-md font-label text-label-lg uppercase tracking-wider hover:bg-accent transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span>Contact &amp; Support</span>
                <ArrowUpRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
            </Magnetic>
          </RevealBlock>
        </div>
      </section>

      <SiteFooter expanded />
    </div>
  );
}
