'use client';

import React, { useState } from 'react';
import { notFound } from 'next/navigation';
import { 
  Star, 
  ShoppingCart, 
  Heart, 
  Truck, 
  RotateCcw, 
  ShieldCheck, 
  Minus, 
  Plus,
  Flame,
  Clock,
  Leaf
} from 'lucide-react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { products } from '@/data/products';
import { useCart } from '@/lib/cart-store';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Accordion, 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from '@/components/ui/accordion';
import ProductCard from '@/components/catalog/ProductCard';

export default function ProductDetailPage({ params }: { params: { slug: string } }) {
  const product = products.find((p) => p.slug === params.slug);
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(product?.image);

  if (!product) {
    notFound();
  }

  const relatedProducts = products
    .filter((p) => p.fragranceFamily === product.fragranceFamily && p.id !== product.id)
    .slice(0, 4);

  const incrementQty = () => setQuantity(prev => prev + 1);
  const decrementQty = () => setQuantity(prev => (prev > 1 ? prev - 1 : 1));

  return (
    <div className="bg-background pt-32 pb-20">
      <div className="container-wide px-6">
        {/* Breadcrumbs placeholder */}
        <nav className="flex items-center space-x-2 text-sm text-muted-foreground mb-8">
          <a href="/" className="hover:text-primary transition-colors">Home</a>
          <span>/</span>
          <a href="/catalog" className="hover:text-primary transition-colors">Catalog</a>
          <span>/</span>
          <span className="text-foreground font-medium">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
          {/* Image Gallery */}
          <div className="space-y-6">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="aspect-square rounded-[2rem] overflow-hidden bg-secondary/30 border border-border/50 shadow-xl"
            >
              <Image
                src={selectedImage || product.image}
                alt={product.name}
                fill
                priority
                className="w-full h-full object-cover"
              />
            </motion.div>
            
            <div className="grid grid-cols-4 gap-4">
              {product.gallery.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(img)}
                  className={`aspect-square rounded-2xl overflow-hidden border-2 transition-all ${
                    selectedImage === img ? 'border-primary shadow-md' : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <div className="relative w-full h-full">
                    <Image 
                      src={img} 
                      alt={`${product.name} ${idx + 1}`} 
                      fill
                      sizes="100px"
                      className="object-cover" 
                    />
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            <div className="mb-8">
              <div className="flex items-center space-x-2 mb-4">
                {product.isBestSeller && (
                  <Badge className="bg-primary text-white border-none rounded-full px-3 py-1 text-[10px] uppercase tracking-wider font-bold">Best Seller</Badge>
                )}
                {product.isNew && (
                  <Badge className="bg-accent text-accent-foreground border-none rounded-full px-3 py-1 text-[10px] uppercase tracking-wider font-bold">New</Badge>
                )}
                <span className="text-sm font-medium text-primary italic uppercase tracking-widest">{product.fragranceFamily} Family</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl font-heading mb-4 tracking-tight leading-tight">{product.name}</h1>
              
              <div className="flex items-center space-x-4 mb-6">
                <div className="flex items-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${
                        i < Math.floor(product.rating) ? 'fill-accent text-accent' : 'fill-muted text-muted'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground font-medium underline cursor-pointer">{product.reviewCount} Reviews</span>
              </div>

              <div className="flex items-baseline space-x-3 mb-8">
                <span className="text-3xl font-bold text-foreground">LKR {product.price.toLocaleString()}</span>
                {product.compareAtPrice && (
                  <span className="text-xl text-muted-foreground line-through decoration-primary/30">LKR {product.compareAtPrice.toLocaleString()}</span>
                )}
              </div>

              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                {product.description}
              </p>
            </div>

            {/* Product Meta Icons */}
            <div className="grid grid-cols-3 gap-4 mb-10 p-6 bg-secondary/20 rounded-3xl border border-border/30">
              <div className="flex flex-col items-center text-center space-y-2">
                <Clock className="h-6 w-6 text-primary" />
                <span className="text-[10px] uppercase tracking-widest font-bold">Burn Time</span>
                <span className="text-sm font-medium">{product.burnTime}</span>
              </div>
              <div className="flex flex-col items-center text-center space-y-2 border-x border-border/30">
                <Leaf className="h-6 w-6 text-primary" />
                <span className="text-[10px] uppercase tracking-widest font-bold">Wax Type</span>
                <span className="text-sm font-medium">{product.waxType}</span>
              </div>
              <div className="flex flex-col items-center text-center space-y-2">
                <Flame className="h-6 w-6 text-primary" />
                <span className="text-[10px] uppercase tracking-widest font-bold">Size</span>
                <span className="text-sm font-medium">{product.size}</span>
              </div>
            </div>

            {/* Fragrance Notes */}
            <div className="mb-10">
              <h3 className="text-sm font-bold uppercase tracking-widest mb-4">Fragrance Profile</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-4 bg-white rounded-2xl border border-border/50 shadow-sm">
                  <span className="text-[10px] uppercase font-bold text-primary mb-2 block">Top Notes</span>
                  <p className="text-sm font-medium">{product.fragranceNotes.top.join(', ')}</p>
                </div>
                <div className="p-4 bg-white rounded-2xl border border-border/50 shadow-sm">
                  <span className="text-[10px] uppercase font-bold text-primary mb-2 block">Heart Notes</span>
                  <p className="text-sm font-medium">{product.fragranceNotes.heart.join(', ')}</p>
                </div>
                <div className="p-4 bg-white rounded-2xl border border-border/50 shadow-sm">
                  <span className="text-[10px] uppercase font-bold text-primary mb-2 block">Base Notes</span>
                  <p className="text-sm font-medium">{product.fragranceNotes.base.join(', ')}</p>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <div className="flex items-center h-14 bg-secondary/50 rounded-full px-2 border border-border/50">
                <Button 
                  variant="ghost" 
                  size="icon" 
                  onClick={decrementQty}
                  className="rounded-full h-10 w-10 hover:bg-white"
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="w-12 text-center font-bold text-lg">{quantity}</span>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  onClick={incrementQty}
                  className="rounded-full h-10 w-10 hover:bg-white"
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              <Button 
                className="flex-grow h-14 rounded-full text-lg font-bold shadow-lg shadow-primary/20"
                onClick={() => addItem(product, quantity)}
              >
                <ShoppingCart className="mr-2 h-5 w-5" /> Add to Cart
              </Button>
              <Button 
                variant="outline" 
                size="icon" 
                className="h-14 w-14 rounded-full border-primary/20"
              >
                <Heart className="h-5 w-5" />
              </Button>
            </div>

            {/* Shipping & Info Accordion */}
            <Accordion className="w-full">
              <AccordionItem value="shipping" className="border-border/50">
                <AccordionTrigger className="text-sm font-bold uppercase tracking-widest hover:text-primary">Shipping & Delivery</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  We offer islandwide delivery across Sri Lanka. Colombo and suburbs typically take 2-4 business days. Other areas may take 3-7 business days. Delivery rates are calculated at checkout.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="care" className="border-border/50">
                <AccordionTrigger className="text-sm font-bold uppercase tracking-widest hover:text-primary">Candle Care</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed space-y-2">
                  <p>• Trim the wick to 1/4" before every burn.</p>
                  <p>• Allow wax to melt to the edges on the first burn.</p>
                  <p>• Do not burn for more than 4 hours at a time.</p>
                  <p>• Keep away from drafts and children.</p>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="materials" className="border-border/50">
                <AccordionTrigger className="text-sm font-bold uppercase tracking-widest hover:text-primary">Materials & Ingredients</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  Our candles are made with a 100% natural soy wax blend, high-quality phthalate-free fragrance oils, and lead-free cotton wicks. All ingredients are vegan and cruelty-free.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mt-24">
            <h2 className="text-3xl font-heading mb-12 text-center">You May Also Love</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
