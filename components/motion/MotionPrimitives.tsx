'use client';

import React, { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useSpring,
} from 'motion/react';
import { useHydratedReducedMotion } from '@/hooks/use-reduced-motion';
import {
  MOTION_DURATION,
  MOTION_EASE,
  computeMagneticOffset,
} from '@/lib/motion';

export interface TextSegment {
  text: string;
  className?: string;
}

interface SplitTextRevealProps {
  segments: TextSegment[];
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'div';
  className?: string;
  delay?: number;
  stagger?: number;
  immediate?: boolean;
}

export function SplitTextReveal({
  segments,
  as = 'h2',
  className = '',
  delay = 0,
  stagger = 0.04,
  immediate = false,
}: SplitTextRevealProps) {
  const prefersReduced = useHydratedReducedMotion();
  const Tag = as;

  const words: { word: string; className?: string }[] = [];
  segments.forEach((seg) => {
    seg.text
      .split(/\s+/)
      .filter(Boolean)
      .forEach((w) => {
        words.push({ word: w, className: seg.className });
      });
  });

  if (prefersReduced) {
    return (
      <Tag className={className}>
        {segments.map((seg, i) => (
          <span key={i} className={seg.className}>
            {seg.text}
            {i < segments.length - 1 ? ' ' : ''}
          </span>
        ))}
      </Tag>
    );
  }

  return (
    <Tag className={className} aria-label={segments.map((s) => s.text).join(' ')}>
      {words.map((item, idx) => (
        <span
          key={`${item.word}-${idx}`}
          className="inline-block overflow-hidden align-top pb-[0.06em] -mb-[0.06em] mr-[0.26em] last:mr-0"
          aria-hidden="true"
        >
          <motion.span
            className={`inline-block will-change-transform ${item.className ?? ''}`}
            initial={{ y: '108%', opacity: 0.01 }}
            {...(immediate
              ? { animate: { y: '0%', opacity: 1 } }
              : {
                  whileInView: { y: '0%', opacity: 1 },
                  viewport: { once: true, amount: 'some' },
                })}
            transition={{
              duration: MOTION_DURATION.reveal,
              delay: delay + idx * stagger,
              ease: MOTION_EASE.cinematic,
            }}
          >
            {item.word}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

interface MaskedImageRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'left' | 'right' | 'center';
}

const MASK_INITIAL: Record<NonNullable<MaskedImageRevealProps['direction']>, string> = {
  up: 'inset(14% 0% 0% 0%)',
  left: 'inset(0% 14% 0% 0%)',
  right: 'inset(0% 0% 0% 14%)',
  center: 'inset(6% 6% 6% 6%)',
};

export function MaskedImageReveal({
  children,
  className = '',
  delay = 0,
  direction = 'up',
}: MaskedImageRevealProps) {
  const prefersReduced = useHydratedReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={`overflow-hidden will-change-transform ${className}`}
      initial={{
        clipPath: MASK_INITIAL[direction],
        opacity: 0.25,
        scale: 1.05,
      }}
      whileInView={{
        clipPath: 'inset(0% 0% 0% 0%)',
        opacity: 1,
        scale: 1,
      }}
      viewport={{ once: true, amount: 'some' }}
      transition={{
        duration: MOTION_DURATION.image,
        delay,
        ease: MOTION_EASE.cinematic,
      }}
    >
      {children}
    </motion.div>
  );
}

interface RevealBlockProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function RevealBlock({
  children,
  className = '',
  delay = 0,
  y = 20,
}: RevealBlockProps) {
  const prefersReduced = useHydratedReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{
        duration: MOTION_DURATION.reveal,
        delay,
        ease: MOTION_EASE.cinematic,
      }}
    >
      {children}
    </motion.div>
  );
}

interface MagneticProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}

export function Magnetic({ children, className = '', strength = 7 }: MagneticProps) {
  const prefersReduced = useHydratedReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const x = useSpring(0, { stiffness: 320, damping: 24, mass: 0.4 });
  const y = useSpring(0, { stiffness: 320, damping: 24, mass: 0.4 });
  const [pressed, setPressed] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced) return;
    if (typeof window !== 'undefined' && !window.matchMedia('(pointer: fine)').matches) {
      return;
    }
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const offset = computeMagneticOffset(e.clientX, e.clientY, rect, strength);
    x.set(offset.x);
    y.set(offset.y);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setPressed(false);
  };

  if (prefersReduced) {
    return <div className={`inline-block ${className}`}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      animate={{ scale: pressed ? 0.975 : 1 }}
      transition={{ duration: MOTION_DURATION.micro, ease: MOTION_EASE.snap }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      className={`inline-block will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}

interface AnimatedNumberProps {
  value: string | number;
  className?: string;
}

export function AnimatedNumber({ value, className = '' }: AnimatedNumberProps) {
  const prefersReduced = useHydratedReducedMotion();
  const str = String(value);

  if (prefersReduced) {
    return <span className={className}>{str}</span>;
  }

  return (
    <span className={`inline-flex overflow-hidden align-bottom ${className}`}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={str}
          initial={{ y: '75%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          exit={{ y: '-75%', opacity: 0 }}
          transition={{ duration: 0.22, ease: MOTION_EASE.cinematic }}
          className="inline-block tabular-nums"
        >
          {str}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
