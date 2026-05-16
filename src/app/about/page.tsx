import React from 'react';
import Image from 'next/image';
import { Heart, Sparkles, Coffee, Leaf } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="bg-background pt-32 pb-20">
      <div className="container-wide px-6">
        {/* Hero Section */}
        <div className="max-w-4xl mx-auto text-center mb-24">
          <span className="inline-block text-primary font-medium tracking-widest uppercase text-xs mb-4">Our Story</span>
          <h1 className="text-4xl md:text-7xl font-heading mb-8 tracking-tight leading-tight">
            Crafting light and warmth <br />
            <span className="italic text-primary/80">for your everyday moments.</span>
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Glow by Devindi started in a small home kitchen in Colombo with a simple mission: to create high-quality, sustainable candles that help people slow down and find peace.
          </p>
        </div>

        {/* Founder Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
          <div className="relative">
            <div className="aspect-square rounded-[3rem] overflow-hidden shadow-2xl">
              <Image
                src="/founder.png"
                alt="Devindi - Founder"
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 bg-accent p-8 rounded-3xl shadow-xl hidden md:block border-4 border-background">
              <Sparkles className="h-8 w-8 text-accent-foreground" />
            </div>
          </div>

          <div className="space-y-8">
            <h2 className="text-3xl md:text-5xl font-heading leading-tight">Meet the Founder</h2>
            <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
              <p>
                Hi, I'm Devindi. Glow by Devindi was born out of my personal love for scents and the way they can transform a space and mood. What started as a hobby in 2026 quickly turned into a passion for creating the perfect candle.
              </p>
              <p>
                As a young entrepreneur in Sri Lanka, I wanted to build a brand that reflects my values: quality, simplicity, and a touch of elegance. Every candle is hand-poured by me (and now my small team) using only the finest ingredients we can source.
              </p>
              <p>
                When I'm not pouring candles, you'll probably find me with a cup of tea, planning our next scent collection or chatting with our amazing community on Instagram.
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="h-px w-12 bg-primary/30" />
              <span className="font-heading italic text-2xl text-primary">Devindii</span>
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-32">
          <div className="text-center p-10 rounded-[3rem] bg-secondary/30 border border-border/30">
            <div className="h-16 w-16 rounded-full bg-white flex items-center justify-center mx-auto mb-6 shadow-sm">
              <Leaf className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-2xl font-heading mb-4">Quality First</h3>
            <p className="text-muted-foreground leading-relaxed">
              We never compromise on ingredients. From our natural soy wax to our phthalate-free oils, every component is chosen for its safety and performance.
            </p>
          </div>
          <div className="text-center p-10 rounded-[3rem] bg-secondary/30 border border-border/30">
            <div className="h-16 w-16 rounded-full bg-white flex items-center justify-center mx-auto mb-6 shadow-sm">
              <Heart className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-2xl font-heading mb-4">Handmade with Love</h3>
            <p className="text-muted-foreground leading-relaxed">
              There is a certain magic in handmade goods. Each candle is poured, labeled, and packed with care, ensuring that you receive a product that feels personal.
            </p>
          </div>
          <div className="text-center p-10 rounded-[3rem] bg-secondary/30 border border-border/30">
            <div className="h-16 w-16 rounded-full bg-white flex items-center justify-center mx-auto mb-6 shadow-sm">
              <Coffee className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-2xl font-heading mb-4">Local Heritage</h3>
            <p className="text-muted-foreground leading-relaxed">
              Being a Sri Lankan brand is central to our identity. We draw inspiration from our beautiful island's scents, culture, and nature in every collection.
            </p>
          </div>
        </div>

        {/* Process Section */}
        <div className="bg-primary rounded-[3rem] p-12 md:p-24 text-white text-center">
          <h2 className="text-3xl md:text-5xl font-heading mb-8">The Slow-Pour Process</h2>
          <p className="text-white/80 text-xl max-w-3xl mx-auto leading-relaxed mb-12">
            We don't believe in rush. Our slow-pour process allows the fragrance and wax to bond perfectly, resulting in a candle that smells as good on its last burn as its first.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <p className="text-4xl font-heading mb-2">01</p>
              <p className="text-xs uppercase tracking-widest font-bold opacity-60">Sourcing</p>
            </div>
            <div>
              <p className="text-4xl font-heading mb-2">02</p>
              <p className="text-xs uppercase tracking-widest font-bold opacity-60">Blending</p>
            </div>
            <div>
              <p className="text-4xl font-heading mb-2">03</p>
              <p className="text-xs uppercase tracking-widest font-bold opacity-60">Pouring</p>
            </div>
            <div>
              <p className="text-4xl font-heading mb-2">04</p>
              <p className="text-xs uppercase tracking-widest font-bold opacity-60">Curing</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
