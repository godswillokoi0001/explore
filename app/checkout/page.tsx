'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FormEvent, useState } from 'react';
import { ArrowUpRight, Wrench } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useHydratedReducedMotion } from '@/hooks/use-reduced-motion';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { useCart } from '@/components/CartProvider';
import { DEFAULT_CART_ITEMS, formatNaira } from '@/lib/catalog';
import { MOTION_EASE } from '@/lib/motion';
import {
  Magnetic,
  RevealBlock,
  SplitTextReveal,
} from '@/components/motion/MotionPrimitives';

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotal, saveOrder } = useCart();
  const prefersReduced = useHydratedReducedMotion();

  const orderItems = items.length > 0 ? items : DEFAULT_CART_ITEMS;
  const orderSubtotal =
    items.length > 0
      ? subtotal
      : DEFAULT_CART_ITEMS.reduce((sum, i) => sum + i.price * i.qty, 0);

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [stateVal, setStateVal] = useState('');
  const [instructions, setInstructions] = useState('');
  const [deliveryMethod, setDeliveryMethod] = useState(
    'Doorstep Delivery (Arranged via Dispatch)'
  );
  const [paymentMethod, setPaymentMethod] = useState(
    'Bank Transfer (Account Confirmed on Order)'
  );
  const [includeInstallation, setIncludeInstallation] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const record = saveOrder({
      customerName: customerName.trim() || 'Chinedu Okafor (Sample)',
      phone: phone.trim() || '0808 000 0000',
      email: email.trim() || 'customer@example.com',
      address: address.trim() || 'Plot 1045, Aroa N World Bank',
      city: city.trim() || 'Owerri',
      state: stateVal.trim() || 'Imo State',
      instructions: instructions.trim() || undefined,
      deliveryMethod,
      paymentMethod,
      includeInstallation,
      items: orderItems,
      subtotal: orderSubtotal,
    });
    router.push(`/order-confirmation?ref=${encodeURIComponent(record.ref)}`);
  };

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-surface flex flex-col justify-between">
      <SiteHeader rightAction="back-to-cart" />

      <main className="w-full max-w-[1440px] mx-auto px-gutter-lg md:px-page-margin py-section-md flex flex-col gap-gutter-2xl">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-sm text-accent">• checkout &amp; delivery</span>
          <SplitTextReveal
            as="h1"
            immediate
            delay={0.04}
            className="font-headline text-display-lg-mobile md:text-display-lg text-on-surface"
            segments={[{ text: 'Complete Your Order' }]}
          />
          <p className="font-body text-body-md text-on-surface-muted max-w-2xl">
            Enter your delivery location and preferences. Sample checkout flow—delivery
            arrangements and final confirmation are coordinated directly with our Owerri desk.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-2xl items-start"
        >
          <div className="lg:col-span-7 flex flex-col gap-gutter-xl">
            {/* Customer Details */}
            <RevealBlock delay={0.05}>
              <section className="bg-surface-container-low border border-outline-subtle p-gutter-xl flex flex-col gap-gutter-lg">
                <h2 className="font-headline text-headline-md text-on-surface">
                  01. Customer Information
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <label className="flex flex-col gap-gutter-xs sm:col-span-2">
                    <span className="font-label text-label-sm text-on-surface-muted">
                      Customer Name
                    </span>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Chinedu Okafor (Sample)"
                      className="bg-surface border border-outline text-on-surface placeholder:text-on-surface-dim px-gutter-md py-gutter-md font-body text-body-md focus:border-accent focus:ring-0 focus:outline-none transition-colors"
                    />
                  </label>
                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm text-on-surface-muted">
                      Phone Number
                    </span>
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
                    <span className="font-label text-label-sm text-on-surface-muted">
                      Email Address
                    </span>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="customer@example.com"
                      className="bg-surface border border-outline text-on-surface placeholder:text-on-surface-dim px-gutter-md py-gutter-md font-body text-body-md focus:border-accent focus:ring-0 focus:outline-none transition-colors"
                    />
                  </label>
                </div>
              </section>
            </RevealBlock>

            {/* Delivery Address */}
            <RevealBlock delay={0.12}>
              <section className="bg-surface-container-low border border-outline-subtle p-gutter-xl flex flex-col gap-gutter-lg">
                <h2 className="font-headline text-headline-md text-on-surface">
                  02. Delivery Location
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <label className="flex flex-col gap-gutter-xs sm:col-span-2">
                    <span className="font-label text-label-sm text-on-surface-muted">
                      Delivery Address
                    </span>
                    <input
                      type="text"
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Street address, plot, or landmark"
                      className="bg-surface border border-outline text-on-surface placeholder:text-on-surface-dim px-gutter-md py-gutter-md font-body text-body-md focus:border-accent focus:ring-0 focus:outline-none transition-colors"
                    />
                  </label>
                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm text-on-surface-muted">City</span>
                    <input
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Owerri"
                      className="bg-surface border border-outline text-on-surface placeholder:text-on-surface-dim px-gutter-md py-gutter-md font-body text-body-md focus:border-accent focus:ring-0 focus:outline-none transition-colors"
                    />
                  </label>
                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm text-on-surface-muted">State</span>
                    <input
                      type="text"
                      required
                      value={stateVal}
                      onChange={(e) => setStateVal(e.target.value)}
                      placeholder="Imo State"
                      className="bg-surface border border-outline text-on-surface placeholder:text-on-surface-dim px-gutter-md py-gutter-md font-body text-body-md focus:border-accent focus:ring-0 focus:outline-none transition-colors"
                    />
                  </label>
                  <label className="flex flex-col gap-gutter-xs sm:col-span-2">
                    <span className="font-label text-label-sm text-on-surface-muted">
                      Delivery Instructions (Optional)
                    </span>
                    <textarea
                      rows={2}
                      value={instructions}
                      onChange={(e) => setInstructions(e.target.value)}
                      placeholder="Gate access, preferred call window, or landmark directions"
                      className="bg-surface border border-outline text-on-surface placeholder:text-on-surface-dim px-gutter-md py-gutter-md font-body text-body-md focus:border-accent focus:ring-0 focus:outline-none transition-colors"
                    />
                  </label>
                </div>
              </section>
            </RevealBlock>

            {/* Fulfillment & Payment */}
            <RevealBlock delay={0.18}>
              <section className="bg-surface-container-low border border-outline-subtle p-gutter-xl flex flex-col gap-gutter-lg">
                <h2 className="font-headline text-headline-md text-on-surface">
                  03. Fulfillment &amp; Payment
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm text-on-surface-muted">
                      Delivery Method
                    </span>
                    <select
                      value={deliveryMethod}
                      onChange={(e) => setDeliveryMethod(e.target.value)}
                      className="bg-surface border border-outline text-on-surface px-gutter-md py-gutter-md font-body text-body-md focus:border-accent focus:ring-0 focus:outline-none transition-colors"
                    >
                      <option value="Doorstep Delivery (Arranged via Dispatch)">
                        Doorstep Delivery (Arranged via Dispatch)
                      </option>
                      <option value="Pickup at Balt-More Plaza, Owerri">
                        Pickup at Balt-More Plaza, Owerri
                      </option>
                    </select>
                  </label>
                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm text-on-surface-muted">
                      Payment Method (Demo Selection)
                    </span>
                    <select
                      value={paymentMethod}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="bg-surface border border-outline text-on-surface px-gutter-md py-gutter-md font-body text-body-md focus:border-accent focus:ring-0 focus:outline-none transition-colors"
                    >
                      <option value="Bank Transfer (Account Confirmed on Order)">
                        Bank Transfer (Account Confirmed on Order)
                      </option>
                      <option value="Pay on Delivery / Pickup">Pay on Delivery / Pickup</option>
                    </select>
                  </label>
                </div>

                <label className="flex items-start gap-gutter-md pt-gutter-sm border-t border-outline-subtle cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeInstallation}
                    onChange={(e) => setIncludeInstallation(e.target.checked)}
                    className="mt-1 bg-surface border-outline text-primary focus:ring-accent"
                  />
                  <span className="font-body text-body-md text-on-surface">
                    Include an installation request with this order
                    <span className="text-on-surface-muted block text-mono-sm">
                      Our team will contact you to schedule a site check and installation quote.
                    </span>
                  </span>
                </label>

                <AnimatePresence>
                  {includeInstallation && (
                    <motion.div
                      initial={prefersReduced ? false : { opacity: 0, height: 0, y: -6 }}
                      animate={{ opacity: 1, height: 'auto', y: 0 }}
                      exit={prefersReduced ? { opacity: 0 } : { opacity: 0, height: 0, y: -6 }}
                      transition={{ duration: 0.28, ease: MOTION_EASE.cinematic }}
                      className="overflow-hidden"
                    >
                      <div className="bg-surface border border-accent/60 p-gutter-md flex items-center gap-gutter-md">
                        <Wrench className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                        <span className="font-mono text-mono-sm text-headline-warm">
                          Installation flag attached — an Owerri field engineer will confirm site
                          scheduling with your dispatch confirmation.
                        </span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </section>
            </RevealBlock>
          </div>

          {/* Right Order Summary */}
          <RevealBlock delay={0.14} className="lg:col-span-5">
            <aside className="bg-surface-container-low border border-outline p-gutter-xl flex flex-col gap-gutter-lg">
              <div className="flex items-center justify-between">
                <h2 className="font-headline text-headline-md text-on-surface">
                  Order Summary {items.length === 0 ? '(Sample)' : ''}
                </h2>
                <Link
                  href="/cart"
                  className="font-label text-label-sm uppercase tracking-wider text-accent hover:text-on-surface transition-colors"
                >
                  Edit Cart
                </Link>
              </div>

              <div className="flex flex-col gap-gutter-sm border-b border-outline-subtle pb-gutter-md font-body text-body-md">
                {orderItems.map((item) => (
                  <div key={item.id} className="flex justify-between gap-2">
                    <span className="text-on-surface-muted">
                      {item.qty} × {item.name}
                    </span>
                    <span className="font-mono text-on-surface tabular-nums shrink-0">
                      {formatNaira(item.price * item.qty)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex justify-between items-baseline">
                <span className="font-title text-title-lg text-on-surface">Sample Subtotal</span>
                <span className="font-mono text-headline-md text-headline-warm tabular-nums">
                  {formatNaira(orderSubtotal)}
                </span>
              </div>

              <p className="font-mono text-mono-sm text-on-surface-muted">
                Delivery fees are confirmed directly by our dispatch desk based on your city and
                state.
              </p>

              <Magnetic strength={5} className="w-full">
                <button
                  type="submit"
                  className="btn-chamfer cta-sheen group w-full inline-flex items-center justify-center gap-gutter-sm bg-primary text-on-primary px-gutter-xl py-gutter-md font-label text-label-lg uppercase tracking-wider hover:bg-accent active:scale-[0.98] transition-all duration-150"
                >
                  <span>Place Order</span>
                  <ArrowUpRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </button>
              </Magnetic>
            </aside>
          </RevealBlock>
        </form>
      </main>

      <SiteFooter />
    </div>
  );
}
