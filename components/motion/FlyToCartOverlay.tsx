'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useHydratedReducedMotion } from '@/hooks/use-reduced-motion';
import { useCart } from '@/components/CartProvider';
import { ProductImage } from '@/components/ProductImage';
import { MOTION_EASE } from '@/lib/motion';

export function FlyToCartOverlay() {
  const { flyEvent } = useCart();
  const prefersReduced = useHydratedReducedMotion();

  if (prefersReduced) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[80] overflow-hidden"
    >
      <AnimatePresence>
        {flyEvent && (
          <motion.div
            key={flyEvent.id}
            initial={{
              x: flyEvent.startX - 28,
              y: flyEvent.startY - 28,
              scale: 1,
              opacity: 0.96,
              rotate: -6,
            }}
            animate={{
              x: [
                flyEvent.startX - 28,
                (flyEvent.startX + flyEvent.endX) / 2 - 28,
                flyEvent.endX - 18,
              ],
              y: [
                flyEvent.startY - 28,
                Math.min(flyEvent.startY, flyEvent.endY) - 85,
                flyEvent.endY - 18,
              ],
              scale: [1, 0.82, 0.32],
              opacity: [0.96, 0.95, 0.1],
              rotate: [-6, 4, 12],
            }}
            exit={{ opacity: 0 }}
            transition={{
              duration: 0.56,
              ease: MOTION_EASE.cinematic,
            }}
            className="fixed top-0 left-0 w-14 h-14 bg-surface-container border border-accent shadow-[0_8px_28px_rgba(232,83,30,0.35)] p-1 will-change-transform"
          >
            <ProductImage
              src={flyEvent.img}
              alt={flyEvent.name}
              containerClassName="w-full h-full"
              fit="contain"
              sizes="56px"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
