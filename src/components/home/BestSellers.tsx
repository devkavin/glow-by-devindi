import React from 'react';
import Link from 'next/link';
import { products } from '@/data/products';
import ProductCard from '@/components/catalog/ProductCard';
import { Button } from '@/components/ui/button';

const BestSellers = () => {
  const bestSellers = products.filter(p => p.isBestSeller).slice(0, 4);

  return (
    <section className="section-padding bg-[#FAF9F6]">
      <div className="container-wide">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-heading mb-6">Best Sellers</h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-lg leading-relaxed">
            Our most loved scents, hand-poured and perfected over time. Discover why these are our customer favorites.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link href="/catalog">
            <Button variant="outline" size="lg" className="rounded-full px-12 h-14 border-primary/20 hover:bg-primary/5">
              View All Products
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default BestSellers;
