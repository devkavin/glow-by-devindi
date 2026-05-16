import React from 'react';
import { Leaf, Flame, Sparkles, Heart } from 'lucide-react';
import Image from 'next/image';

const features = [
  {
    icon: Leaf,
    title: 'Natural Wax Blend',
    description: 'We use premium soy and coconut wax for a cleaner, longer-lasting burn that is safe for your home.'
  },
  {
    icon: Flame,
    title: 'Hand-Poured',
    description: 'Every single candle is poured by hand in small batches to ensure the highest attention to detail.'
  },
  {
    icon: Sparkles,
    title: 'Premium Fragrance',
    description: 'Phthalate-free fragrance oils and natural essential oils create sophisticated, multi-layered scents.'
  },
  {
    icon: Heart,
    title: 'Founder-Led',
    description: 'Glow by Devindi is a labor of love, driven by a passion for creating moments of calm and joy.'
  }
];

const WhyChooseUs = () => {
  return (
    <section className="section-padding bg-white">
      <div className="container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-5xl font-heading mb-8 leading-tight">
              Crafted for your <br />
              <span className="text-primary italic">peace of mind.</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-12 leading-relaxed">
              We believe that the little things make the biggest difference. Our candles are designed not just to smell good, but to transform your environment and elevate your mood.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {features.map((feature) => (
                <div key={feature.title} className="space-y-4">
                  <div className="h-12 w-12 rounded-2xl bg-secondary flex items-center justify-center text-primary">
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-heading">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1603218678692-3967d7523bb0?q=80&w=1170&auto=format&fit=crop"
                alt="Candle making process"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative Card */}
            <div className="absolute -bottom-10 -left-10 bg-white p-8 rounded-2xl shadow-xl hidden md:block max-w-[280px] border border-border/50">
              <p className="text-primary font-heading italic text-xl mb-4">"Creating warmth, one pour at a time."</p>
              <div className="flex items-center space-x-3">
                <div className="h-10 w-10 rounded-full bg-secondary overflow-hidden relative">
                  <Image
                    src="/founder.png"
                    alt="Devindi - Founder"
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="text-sm font-bold">Devindi</p>
                  <p className="text-[10px] uppercase tracking-widest text-muted-foreground">Founder</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
