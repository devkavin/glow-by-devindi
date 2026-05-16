'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Moon, Sun, Focus, Heart, Home, Sparkles } from 'lucide-react';

const moods = [
  { name: 'Relax', icon: Sparkles, color: 'hover:bg-blue-50 hover:text-blue-600', href: '/catalog?mood=Relax' },
  { name: 'Focus', icon: Focus, color: 'hover:bg-amber-50 hover:text-amber-600', href: '/catalog?mood=Focus' },
  { name: 'Sleep', icon: Moon, color: 'hover:bg-indigo-50 hover:text-indigo-600', href: '/catalog?mood=Sleep' },
  { name: 'Romance', icon: Heart, color: 'hover:bg-rose-50 hover:text-rose-600', href: '/catalog?mood=Romance' },
  { name: 'Fresh Home', icon: Home, color: 'hover:bg-emerald-50 hover:text-emerald-600', href: '/catalog?mood=Fresh+Home' },
  { name: 'Calm', icon: Sun, color: 'hover:bg-orange-50 hover:text-orange-600', href: '/catalog?mood=Calm' },
];

const MoodSection = () => {
  return (
    <section className="section-padding bg-[#FAF9F6]">
      <div className="container-wide text-center">
        <h2 className="text-3xl md:text-5xl font-heading mb-6">Fragrance for Every Mood</h2>
        <p className="text-muted-foreground max-w-xl mx-auto mb-16 text-lg leading-relaxed">
          Whether you need to focus on work, unwind after a long day, or create a romantic atmosphere, we have the perfect scent for you.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {moods.map((mood, index) => (
            <motion.div
              key={mood.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              viewport={{ once: true }}
            >
              <Link
                href={mood.href}
                className={`flex flex-col items-center justify-center p-8 rounded-3xl bg-white border border-border/50 transition-all duration-300 premium-shadow group ${mood.color}`}
              >
                <div className="h-12 w-12 rounded-full bg-secondary flex items-center justify-center mb-4 transition-colors group-hover:bg-white/50">
                  <mood.icon className="h-6 w-6" />
                </div>
                <span className="font-heading text-lg">{mood.name}</span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MoodSection;
