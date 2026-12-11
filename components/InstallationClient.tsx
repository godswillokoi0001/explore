'use client';

import { useSearchParams } from 'next/navigation';
import { FormEvent, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useHydratedReducedMotion } from '@/hooks/use-reduced-motion';
import { MOTION_EASE } from '@/lib/motion';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';
import {
  Magnetic,
  RevealBlock,
  SplitTextReveal,
} from './motion/MotionPrimitives';

type ConsultCategory = 'solar' | 'cctv' | 'starlink' | 'protection';

const SERVICE_CARDS: {
  id: ConsultCategory;
  num: string;
  title: string;
  desc: string;
}[] = [
  {
    id: 'solar',
    num: '01',
    title: 'Solar Installation',
    desc: 'Panels, inverters, batteries & street lights.',
  },
  {
    id: 'cctv',
    num: '02',
    title: 'CCTV Installation',
    desc: 'Cameras, video doorbells & cabling.',
  },
  {
    id: 'starlink',
    num: '03',
    title: 'Starlink Setup',
    desc: 'Kit mounting & clean cable routing.',
  },
  {
    id: 'protection',
    num: '04',
    title: 'Electrical Protection',
    desc: 'SPDs, AVS, breakers & fire balls.',
  },
];

function InstallationInner({ initialCategory }: { initialCategory: ConsultCategory }) {
  const prefersReduced = useHydratedReducedMotion();
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [consultType, setConsultType] = useState<ConsultCategory>(initialCategory);
  const [location, setLocation] = useState('');
  const [propertyType, setPropertyType] = useState('Residential Home');
  const [appliances, setAppliances] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    try {
      const existing = JSON.parse(localStorage.getItem('testpoint_consultations') || '[]');
      const next = [
        {
          fullName,
          phone,
          consultType,
          location,
          propertyType,
          appliances,
          notes,
          createdAt: new Date().toISOString(),
        },
        ...(Array.isArray(existing) ? existing : []),
      ];
      localStorage.setItem('testpoint_consultations', JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
    setSubmitted(true);
    setFullName('');
    setPhone('');
    setLocation('');
    setAppliances('');
    setNotes('');
  };

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-surface flex flex-col justify-between">
      <SiteHeader rightAction="cart-only" />

      <main className="w-full max-w-[1440px] mx-auto px-gutter-lg md:px-page-margin py-section-md flex flex-col gap-gutter-2xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-2xl items-start">
          {/* Left Context & Service Types */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-xl">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm text-accent">
                • installation &amp; consultation
              </span>
              <SplitTextReveal
                as="h1"
                immediate
                delay={0.04}
                className="font-headline text-display-lg-mobile md:text-display-lg text-on-surface text-balance"
                segments={[
                  { text: 'Guidance & Site' },
                  { text: 'Installation', className: 'text-headline-warm' },
                ]}
              />
              <RevealBlock delay={0.14} y={14}>
                <p className="font-body text-body-md text-on-surface-muted">
                  Not sure which capacity or product fits your property? Describe your site and
                  requirements below so our team can recommend hardware and schedule installation.
                </p>
              </RevealBlock>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              {SERVICE_CARDS.map((card, idx) => {
                const selected = consultType === card.id;
                return (
                  <RevealBlock key={card.id} delay={0.08 + idx * 0.06}>
                    <button
                      type="button"
                      onClick={() => {
                        setConsultType(card.id);
                        setSubmitted(false);
                      }}
                      className="relative w-full h-full text-left bg-surface-container-low border border-outline-subtle hover:border-outline p-gutter-lg transition-colors duration-150"
                    >
                      {selected && (
                        <motion.span
                          layoutId={prefersReduced ? undefined : 'service-card-active'}
                          transition={{ duration: 0.3, ease: MOTION_EASE.cinematic }}
                          className="absolute inset-0 border border-accent pointer-events-none"
                          aria-hidden="true"
                        />
                      )}
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-mono-sm text-accent">{card.num}</span>
                        {selected && (
                          <span className="w-1.5 h-1.5 rounded-full bg-accent" aria-hidden="true" />
                        )}
                      </div>
                      <h2 className="font-title text-title-lg text-on-surface mt-1">{card.title}</h2>
                      <p className="font-body text-body-md text-on-surface-muted">{card.desc}</p>
                    </button>
                  </RevealBlock>
                );
              })}
            </div>
          </div>

          {/* Right Consultation Form */}
          <RevealBlock delay={0.14} className="lg:col-span-7">
            <div className="bg-surface-container-low border border-outline p-gutter-xl md:p-gutter-2xl">
              <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-lg">
                <h2 className="font-headline text-headline-md text-on-surface">
                  Request a Consultation
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm text-on-surface-muted">Full Name</span>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your name"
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
                      Installation Category
                    </span>
                    <select
                      value={consultType}
                      onChange={(e) => setConsultType(e.target.value as ConsultCategory)}
                      className="bg-surface border border-outline text-on-surface px-gutter-md py-gutter-md font-body text-body-md focus:border-accent focus:ring-0 focus:outline-none transition-colors"
                    >
                      <option value="solar">Solar Installation</option>
                      <option value="cctv">CCTV &amp; Video Doorbell Installation</option>
                      <option value="starlink">Starlink Installation</option>
                      <option value="protection">Electrical &amp; Fire Protection</option>
                    </select>
                  </label>
                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm text-on-surface-muted">
                      Property Location (City / State)
                    </span>
                    <input
                      type="text"
                      required
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="e.g. Owerri, Imo State"
                      className="bg-surface border border-outline text-on-surface placeholder:text-on-surface-dim px-gutter-md py-gutter-md font-body text-body-md focus:border-accent focus:ring-0 focus:outline-none transition-colors"
                    />
                  </label>
                </div>

                {/* Optional Guided Solar Requirements */}
                <div className="bg-surface border border-outline-subtle p-gutter-lg flex flex-col gap-gutter-md">
                  <span className="font-label text-label-sm text-accent uppercase">
                    Optional Guided Requirements (For Larger Solar Setups)
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                    <label className="flex flex-col gap-gutter-xs">
                      <span className="font-label text-label-sm text-on-surface-muted">
                        Property Type
                      </span>
                      <select
                        value={propertyType}
                        onChange={(e) => setPropertyType(e.target.value)}
                        className="bg-surface-container-low border border-outline text-on-surface px-gutter-md py-gutter-sm font-body text-body-md focus:border-accent focus:ring-0 focus:outline-none transition-colors"
                      >
                        <option value="Residential Home">Residential Home</option>
                        <option value="Office / Commercial Building">
                          Office / Commercial Building
                        </option>
                        <option value="Shop / Plaza Unit">Shop / Plaza Unit</option>
                      </select>
                    </label>
                    <label className="flex flex-col gap-gutter-xs">
                      <span className="font-label text-label-sm text-on-surface-muted">
                        Key Appliances to Power
                      </span>
                      <input
                        type="text"
                        value={appliances}
                        onChange={(e) => setAppliances(e.target.value)}
                        placeholder="e.g. Lights, fans, fridge, AC, office PCs"
                        className="bg-surface-container-low border border-outline text-on-surface placeholder:text-on-surface-dim px-gutter-md py-gutter-sm font-body text-body-md focus:border-accent focus:ring-0 focus:outline-none transition-colors"
                      />
                    </label>
                  </div>
                </div>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-on-surface-muted">Project Notes</span>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Tell us what you want to achieve or any equipment you already have"
                    className="bg-surface border border-outline text-on-surface placeholder:text-on-surface-dim px-gutter-md py-gutter-md font-body text-body-md focus:border-accent focus:ring-0 focus:outline-none transition-colors"
                  />
                </label>

                <div className="flex flex-wrap items-center justify-between gap-gutter-md">
                  <Magnetic strength={6}>
                    <button
                      type="submit"
                      className="btn-chamfer cta-sheen group inline-flex items-center gap-gutter-sm bg-primary text-on-primary px-gutter-xl py-gutter-md font-label text-label-lg uppercase tracking-wider hover:bg-accent active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0"
                    >
                      <span>Request a Consultation</span>
                      <ArrowUpRight
                        className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </Magnetic>
                  <AnimatePresence>
                    {submitted && (
                      <motion.span
                        initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={prefersReduced ? undefined : { opacity: 0 }}
                        transition={{ duration: 0.3, ease: MOTION_EASE.cinematic }}
                        className="font-mono text-mono-sm text-headline-warm"
                      >
                        Consultation request recorded — call 08085024620 for urgent scheduling.
                      </motion.span>
                    )}
                  </AnimatePresence>
                </div>
              </form>
            </div>
          </RevealBlock>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}

export function InstallationClient() {
  const searchParams = useSearchParams();
  const typeParam = searchParams.get('type');
  const initialCategory: ConsultCategory =
    typeParam === 'solar' ||
    typeParam === 'cctv' ||
    typeParam === 'starlink' ||
    typeParam === 'protection'
      ? typeParam
      : 'solar';

  return <InstallationInner key={initialCategory} initialCategory={initialCategory} />;
}
