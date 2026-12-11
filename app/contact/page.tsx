'use client';

import Link from 'next/link';
import { FormEvent, useState } from 'react';
import { ArrowUpRight, MessageSquare } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useHydratedReducedMotion } from '@/hooks/use-reduced-motion';
import { MOTION_EASE } from '@/lib/motion';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import {
  Magnetic,
  RevealBlock,
  SplitTextReveal,
} from '@/components/motion/MotionPrimitives';

export default function ContactPage() {
  const prefersReduced = useHydratedReducedMotion();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [enquiryType, setEnquiryType] = useState('Product Pricing & Availability');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    try {
      const existing = JSON.parse(localStorage.getItem('testpoint_messages') || '[]');
      const next = [
        { name, phone, enquiryType, message, createdAt: new Date().toISOString() },
        ...(Array.isArray(existing) ? existing : []),
      ];
      localStorage.setItem('testpoint_messages', JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
    setSent(true);
    setName('');
    setPhone('');
    setMessage('');
  };

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-surface flex flex-col justify-between">
      <SiteHeader rightAction="cart-only" />

      <main className="w-full max-w-[1440px] mx-auto px-gutter-lg md:px-page-margin py-section-md grid grid-cols-1 lg:grid-cols-12 gap-gutter-2xl">
        {/* Direct Contact Channels */}
        <div className="lg:col-span-6 flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-sm text-accent">• contact &amp; support</span>
            <SplitTextReveal
              as="h1"
              immediate
              delay={0.04}
              className="font-headline text-display-lg-mobile md:text-display-lg text-on-surface"
              segments={[
                { text: 'Reach Our' },
                { text: 'Owerri Desk', className: 'text-headline-warm' },
              ]}
            />
            <RevealBlock delay={0.14} y={14}>
              <p className="font-body text-body-md text-on-surface-muted max-w-lg">
                Call directly, start a WhatsApp enquiry, or visit our showroom for equipment pickup,
                product selection help, and installation scheduling.
              </p>
            </RevealBlock>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <RevealBlock delay={0.1}>
              <a
                href="tel:08085024620"
                className="group bg-surface-container-low border border-outline p-gutter-lg flex flex-col gap-gutter-xs hover:border-accent transition-colors duration-150"
              >
                <span className="font-label text-label-sm text-accent uppercase">Click to Call</span>
                <span className="font-mono text-headline-md text-on-surface group-hover:text-headline-warm transition-colors">
                  08085024620
                </span>
              </a>
            </RevealBlock>
            <RevealBlock delay={0.16}>
              <a
                href="tel:08166771060"
                className="group bg-surface-container-low border border-outline p-gutter-lg flex flex-col gap-gutter-xs hover:border-accent transition-colors duration-150"
              >
                <span className="font-label text-label-sm text-accent uppercase">Click to Call</span>
                <span className="font-mono text-headline-md text-on-surface group-hover:text-headline-warm transition-colors">
                  08166771060
                </span>
              </a>
            </RevealBlock>
          </div>

          <RevealBlock delay={0.22} className="flex flex-wrap gap-gutter-md">
            <Magnetic strength={6}>
              <a
                href="https://wa.me/2348085024620"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-chamfer cta-sheen inline-flex items-center gap-gutter-sm bg-primary text-on-primary px-gutter-xl py-gutter-md font-label text-label-lg uppercase tracking-wider hover:bg-accent transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span>WhatsApp Enquiry</span>
                <MessageSquare className="w-4 h-4" aria-hidden="true" />
              </a>
            </Magnetic>
            <Link
              href="/installation"
              className="inline-flex items-center gap-gutter-sm border border-outline bg-surface-container-low px-gutter-lg py-gutter-md font-label text-label-lg uppercase tracking-wider text-on-surface hover:border-accent hover:text-headline-warm transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <span>Installation Enquiry</span>
            </Link>
          </RevealBlock>

          <RevealBlock delay={0.28} className="border-t border-outline-subtle pt-gutter-lg">
            <span className="font-label text-label-sm uppercase text-on-surface-muted block mb-gutter-xs">
              Showroom &amp; Dispatch Address
            </span>
            <p className="font-body text-body-lg text-on-surface">
              Balt-More Plaza, Plot 1045, Aroa N World Bank, By Wellness Pharmacy, Federal
              Secretariat Road, Off Port Harcourt Road, Owerri, Imo State, Nigeria.
            </p>
          </RevealBlock>
        </div>

        {/* Product / Support Enquiry Form */}
        <RevealBlock delay={0.14} className="lg:col-span-6">
          <div className="bg-surface-container-low border border-outline p-gutter-xl md:p-gutter-2xl">
            <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-lg">
              <h2 className="font-headline text-headline-md text-on-surface">
                Send a Direct Message
              </h2>
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-on-surface-muted">Your Name</span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full name"
                  className="bg-surface border border-outline text-on-surface placeholder:text-on-surface-dim px-gutter-md py-gutter-md font-body text-body-md focus:border-accent focus:ring-0 focus:outline-none transition-colors"
                />
              </label>
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-on-surface-muted">Phone Number</span>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="0808 000 0000"
                  className="bg-surface border border-outline text-on-surface placeholder:text-on-surface-dim px-gutter-md py-gutter-md font-body text-body-md focus:border-accent focus:ring-0 focus:outline-none transition-colors"
                />
              </label>
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-on-surface-muted">Enquiry Type</span>
                <select
                  value={enquiryType}
                  onChange={(e) => setEnquiryType(e.target.value)}
                  className="bg-surface border border-outline text-on-surface px-gutter-md py-gutter-md font-body text-body-md focus:border-accent focus:ring-0 focus:outline-none transition-colors"
                >
                  <option value="Product Pricing & Availability">
                    Product Pricing &amp; Availability
                  </option>
                  <option value="Order & Delivery Support">Order &amp; Delivery Support</option>
                  <option value="Installation Enquiry">Installation Enquiry</option>
                </select>
              </label>
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-on-surface-muted">Message</span>
                <textarea
                  rows={3}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="How can our team assist you?"
                  className="bg-surface border border-outline text-on-surface placeholder:text-on-surface-dim px-gutter-md py-gutter-md font-body text-body-md focus:border-accent focus:ring-0 focus:outline-none transition-colors"
                />
              </label>
              <div className="flex flex-wrap items-center justify-between gap-gutter-md">
                <Magnetic strength={6}>
                  <button
                    type="submit"
                    className="btn-chamfer cta-sheen group inline-flex items-center gap-gutter-sm bg-primary text-on-primary px-gutter-xl py-gutter-md font-label text-label-lg uppercase tracking-wider hover:bg-accent active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0"
                  >
                    <span>Send Message</span>
                    <ArrowUpRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </Magnetic>
                <AnimatePresence>
                  {sent && (
                    <motion.span
                      initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReduced ? undefined : { opacity: 0 }}
                      transition={{ duration: 0.3, ease: MOTION_EASE.cinematic }}
                      className="font-mono text-mono-sm text-headline-warm"
                    >
                      Message noted — call 08085024620 for immediate response.
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
            </form>
          </div>
        </RevealBlock>
      </main>

      <SiteFooter />
    </div>
  );
}
