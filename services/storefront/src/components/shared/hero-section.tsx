"use client";

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

interface HeroSectionProps {
  title: string;
  subtitle: string;
  ctaText: string;
  ctaHref: string;
}

export function HeroSection({ title, subtitle, ctaText, ctaHref }: HeroSectionProps) {
  return (
    <section className="w-full min-h-[80vh] bg-stone-100 flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-3xl text-center"
      >
        <h1 className="font-serif text-5xl md:text-7xl text-stone-900 mb-6 tracking-tight">
          {title}
        </h1>
        <p className="text-lg md:text-xl text-stone-600 mb-10 max-w-xl mx-auto font-light">
          {subtitle}
        </p>
        <Link href={ctaHref}>
          <Button size="lg" className="bg-stone-900 text-stone-50 hover:bg-stone-800 rounded-none px-8 py-6 text-sm uppercase tracking-widest h-auto">
            {ctaText}
          </Button>
        </Link>
      </motion.div>
    </section>
  );
}
