'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ShoppingCart, Heart, Star } from 'lucide-react';
import { Product } from '@/types/product';
import { useCart } from '@/lib/cart-store';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addItem } = useCart();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative bg-white rounded-3xl overflow-hidden premium-shadow hover-lift border border-border/50"
    >
      {/* Image Area */}
      <div className="relative aspect-square overflow-hidden bg-secondary/30">
        <Link href={`/catalog/${product.slug}`}>
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />
        </Link>
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {product.isBestSeller && (
            <Badge className="bg-primary text-white border-none rounded-full px-3 py-1 text-[10px] uppercase tracking-wider font-bold">
              Best Seller
            </Badge>
          )}
          {product.isNew && (
            <Badge className="bg-accent text-accent-foreground border-none rounded-full px-3 py-1 text-[10px] uppercase tracking-wider font-bold">
              New
            </Badge>
          )}
        </div>

        {/* Quick Actions */}
        <div className="absolute top-4 right-4 translate-x-12 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 flex flex-col gap-2">
          <Button variant="secondary" size="icon" className="h-10 w-10 rounded-full glass hover:bg-white transition-colors">
            <Heart className="h-4 w-4" />
          </Button>
        </div>

        {/* Add to Cart Overlay */}
        <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full transition-transform duration-300 group-hover:translate-y-0">
          <Button 
            className="w-full rounded-full shadow-lg" 
            onClick={() => addItem(product, 1)}
          >
            <ShoppingCart className="mr-2 h-4 w-4" /> Quick Add
          </Button>
        </div>
      </div>

      {/* Info Area */}
      <div className="p-6 text-center">
        <div className="flex items-center justify-center space-x-1 mb-2">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`h-3 w-3 ${
                i < Math.floor(product.rating) ? 'fill-accent text-accent' : 'fill-muted text-muted'
              }`}
            />
          ))}
          <span className="text-[10px] text-muted-foreground ml-1">({product.reviewCount})</span>
        </div>
        
        <Link href={`/catalog/${product.slug}`}>
          <h3 className="text-lg font-heading group-hover:text-primary transition-colors mb-1 truncate px-2">
            {product.name}
          </h3>
        </Link>
        <p className="text-xs text-muted-foreground mb-4 font-medium italic">
          {product.fragranceFamily} • {product.size}
        </p>
        
        <div className="flex items-center justify-center space-x-2">
          <span className="text-lg font-bold text-foreground">
            LKR {product.price.toLocaleString()}
          </span>
          {product.compareAtPrice && (
            <span className="text-sm text-muted-foreground line-through decoration-primary/30">
              LKR {product.compareAtPrice.toLocaleString()}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
