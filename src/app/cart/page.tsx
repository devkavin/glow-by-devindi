'use client';

import React from 'react';
import Link from 'next/link';
import { Minus, Plus, X, ArrowLeft, ShoppingBag } from 'lucide-react';
import { useCart } from '@/lib/cart-store';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';

const CartPage = () => {
  const { items, removeItem, updateQuantity, subtotal, totalItems } = useCart();

  if (totalItems === 0) {
    return (
      <div className="bg-background pt-32 pb-20">
        <div className="container-wide px-6 text-center max-w-lg mx-auto">
          <div className="h-24 w-24 rounded-full bg-secondary/30 flex items-center justify-center mx-auto mb-8">
            <ShoppingBag className="h-10 w-10 text-muted-foreground/50" />
          </div>
          <h1 className="text-3xl font-heading mb-4">Your cart is empty</h1>
          <p className="text-muted-foreground mb-10 leading-relaxed">
            It looks like you haven't added any candles to your cart yet. Explore our collection and find your perfect scent.
          </p>
          <Link href="/catalog">
            <Button size="lg" className="rounded-full px-10 h-14">
              Continue Shopping
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-background pt-32 pb-20">
      <div className="container-wide px-6">
        <div className="flex flex-col lg:flex-row gap-16">
          {/* Cart Items */}
          <div className="flex-grow">
            <div className="flex items-center justify-between mb-10">
              <h1 className="text-3xl md:text-5xl font-heading">Shopping Cart</h1>
              <span className="text-sm font-bold uppercase tracking-widest text-primary">
                {totalItems} {totalItems === 1 ? 'Item' : 'Items'}
              </span>
            </div>

            <div className="space-y-8">
              <AnimatePresence>
                {items.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -100 }}
                    className="flex items-center space-x-6 pb-8 border-b border-border/50"
                  >
                    <div className="h-24 w-24 sm:h-32 sm:w-32 rounded-2xl overflow-hidden bg-secondary/30 shrink-0 border border-border/30">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    
                    <div className="flex-grow">
                      <div className="flex justify-between items-start mb-2">
                        <Link href={`/catalog/${item.slug}`} className="hover:text-primary transition-colors">
                          <h3 className="text-lg font-heading md:text-xl">{item.name}</h3>
                        </Link>
                        <button 
                          onClick={() => removeItem(item.id)}
                          className="text-muted-foreground hover:text-destructive transition-colors p-1"
                        >
                          <X className="h-5 w-5" />
                        </button>
                      </div>
                      
                      <p className="text-sm text-muted-foreground mb-6">{item.size}</p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center h-10 bg-secondary/50 rounded-full px-1 border border-border/30">
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="rounded-full h-8 w-8 hover:bg-white"
                          >
                            <Minus className="h-3 w-3" />
                          </Button>
                          <span className="w-10 text-center font-bold text-sm">{item.quantity}</span>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="rounded-full h-8 w-8 hover:bg-white"
                          >
                            <Plus className="h-3 w-3" />
                          </Button>
                        </div>
                        <span className="font-bold text-lg">LKR {(item.price * item.quantity).toLocaleString()}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            <div className="mt-12">
              <Link href="/catalog" className="inline-flex items-center text-sm font-bold text-primary uppercase tracking-widest hover:translate-x-[-4px] transition-transform">
                <ArrowLeft className="mr-2 h-4 w-4" /> Continue Shopping
              </Link>
            </div>
          </div>

          {/* Order Summary */}
          <aside className="w-full lg:w-96 shrink-0">
            <div className="bg-secondary/20 rounded-[2.5rem] p-8 md:p-10 sticky top-32 border border-border/30">
              <h2 className="text-2xl font-heading mb-8">Order Summary</h2>
              
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span>
                  <span className="font-medium text-foreground">LKR {subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Estimated Shipping</span>
                  <span className="font-medium text-foreground italic">Calculated at checkout</span>
                </div>
                <div className="border-t border-border/50 pt-4 flex justify-between items-center">
                  <span className="font-bold text-lg">Total</span>
                  <span className="font-bold text-2xl text-primary">LKR {subtotal.toLocaleString()}</span>
                </div>
              </div>
              
              <Link href="/checkout">
                <Button className="w-full h-14 rounded-full text-lg font-bold shadow-xl shadow-primary/20">
                  Proceed to Checkout
                </Button>
              </Link>
              
              <div className="mt-8 space-y-4">
                <div className="flex items-center space-x-3 text-xs text-muted-foreground">
                  <div className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  <span>Secure checkout with SSL encryption</span>
                </div>
                <div className="flex items-center space-x-3 text-xs text-muted-foreground">
                  <div className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  <span>Delivery within 3-5 business days</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
