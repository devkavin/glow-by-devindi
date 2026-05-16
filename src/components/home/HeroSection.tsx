'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';

const HeroSection = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden pt-20">
      {/* Background Image / Ambient Color */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?auto=format&fit=crop&q=80&w=2000"
          alt="Premium Handmade Candles"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/40 to-transparent" />
      </div>

      <div className="container-wide px-6 relative z-20">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block text-primary font-medium tracking-widest uppercase text-xs mb-4">
              Hand-poured in Sri Lanka
            </span>
            <h1 className="text-5xl md:text-7xl font-heading mb-6 leading-[1.1]">
              Bring warmth and <br />
              <span className="italic text-primary/80">calm into your home.</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-10 max-w-lg leading-relaxed">
              Hand-poured scented candles made to bring warmth, calm, and a little glow into everyday moments. Small-batch quality with premium ingredients.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/catalog">
                <Button size="lg" className="px-8 h-14 rounded-full text-base">
                  Shop Candles
                </Button>
              </Link>
              <Link href="/custom-order">
                <Button size="lg" variant="outline" className="px-8 h-14 rounded-full text-base border-primary/20 hover:bg-primary/5">
                  Create Custom Candle
                </Button>
              </Link>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="mt-16 flex items-center space-x-8 opacity-60"
          >
            <div className="flex flex-col">
              <span className="text-2xl font-heading">100%</span>
              <span className="text-xs uppercase tracking-tighter">Natural Wax</span>
            </div>
            <div className="w-px h-8 bg-foreground/20" />
            <div className="flex flex-col">
              <span className="text-2xl font-heading">45h+</span>
              <span className="text-xs uppercase tracking-tighter">Burn Time</span>
            </div>
            <div className="w-px h-8 bg-foreground/20" />
            <div className="flex flex-col">
              <span className="text-2xl font-heading">Small</span>
              <span className="text-xs uppercase tracking-tighter">Batch Quality</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Decorative element */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.4, scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute right-[-10%] bottom-[-10%] w-1/2 aspect-square rounded-full bg-primary/10 blur-[100px] z-0"
      />
    </section>
  );
};

export default HeroSection;
