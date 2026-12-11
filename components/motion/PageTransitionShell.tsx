'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { motion } from 'motion/react';
import { useHydratedReducedMotion } from '@/hooks/use-reduced-motion';
import { MOTION_DURATION, MOTION_EASE } from '@/lib/motion';

export function PageTransitionShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const prefersReduced = useHydratedReducedMotion();

  if (prefersReduced) {
    return <>{children}</>;
  }

  return (
    <>
      {/* Crisp top-edge copper transition sweep */}
      <motion.div
        key={`sweep-${pathname}`}
        aria-hidden="true"
        initial={{ scaleX: 0, opacity: 1 }}
        animate={{ scaleX: 1, opacity: 0 }}
        transition={{
          scaleX: { duration: 0.42, ease: MOTION_EASE.cinematic },
          opacity: { duration: 0.25, delay: 0.28, ease: 'easeOut' },
        }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-primary via-accent to-headline-warm origin-left z-[70] pointer-events-none"
      />

      <motion.div
        key={pathname}
        initial={{ opacity: 0.01, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: MOTION_DURATION.transition,
          ease: MOTION_EASE.cinematic,
        }}
      >
        {children}
      </motion.div>
    </>
  );
}
