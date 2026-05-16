'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const collections = [
  {
    title: 'The Signature Jar',
    description: 'Our classic hand-poured jars for every room.',
    image: 'https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?q=80&w=800&auto=format&fit=crop',
    href: '/catalog?type=Jar+Candle',
    color: 'bg-[#F9F6F2]'
  },
  {
    title: 'Travel Tins',
    description: 'Portable luxury for your journeys.',
    image: 'https://images.unsplash.com/photo-1733954427235-9305b27c8f86?q=80&w=1183&auto=format&fit=crop',
    href: '/catalog?type=Tin+Candle',
    color: 'bg-[#F2F4F9]'
  },
  {
    title: 'Custom Creations',
    description: 'Bespoke scents and labels for your special moments.',
    image: 'https://plus.unsplash.com/premium_photo-1776970850348-eac2602d31ff?q=80&w=687&auto=format&fit=crop',
    href: '/custom-order',
    color: 'bg-[#F6F2F9]'
  }
];

const FeaturedCollections = () => {
  return (
    <section className="section-padding bg-white">
      <div className="container-wide">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h2 className="text-3xl md:text-4xl font-heading mb-4">Our Collections</h2>
            <p className="text-muted-foreground max-w-md">
              Each collection is thoughtfully curated to evoke a specific mood and atmosphere in your home.
            </p>
          </div>
          <Link href="/catalog" className="group flex items-center text-primary font-medium">
            Explore All <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {collections.map((collection, index) => (
            <motion.div
              key={collection.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-2xl aspect-[4/5]"
            >
              <div className={`absolute inset-0 ${collection.color} transition-transform duration-700 group-hover:scale-105`} />
              <img
                src={collection.image}
                alt={collection.title}
                className="absolute inset-0 w-full h-full object-cover mix-blend-multiply opacity-80 group-hover:opacity-100 transition-opacity"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

              <div className="absolute bottom-0 left-0 p-8 w-full">
                <h3 className="text-2xl font-heading text-white mb-2">{collection.title}</h3>
                <p className="text-white/80 text-sm mb-6 max-w-[200px] leading-relaxed">
                  {collection.description}
                </p>
                <Link href={collection.href}>
                  <Button variant="outline" className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white hover:text-black rounded-full px-6">
                    Shop Now
                  </Button>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Button = ({ children, variant, className, ...props }: any) => (
  <button className={`inline-flex items-center justify-center text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 h-10 py-2 ${className}`} {...props}>
    {children}
  </button>
);

export default FeaturedCollections;
