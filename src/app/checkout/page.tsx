'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import { CheckCircle2, Lock, ArrowRight, ShoppingBag } from 'lucide-react';
import { checkoutSchema } from '@/lib/validations';
import { useCart } from '@/lib/cart-store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import * as z from 'zod';

type CheckoutFormValues = z.infer<typeof checkoutSchema>;

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
  });

  const onSubmit = (data: CheckoutFormValues) => {
    console.log('Order Data:', data);
    setLoading(true);
    // Simulate payment and order processing
    setTimeout(() => {
      setLoading(false);
      setIsSubmitted(true);
      clearCart();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 2000);
  };

  if (isSubmitted) {
    return (
      <div className="bg-background pt-32 pb-20">
        <div className="container-wide px-6 max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-12 rounded-[3rem] bg-secondary/30 border border-border/50 shadow-xl"
          >
            <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-8">
              <CheckCircle2 className="h-10 w-10 text-primary" />
            </div>
            <h1 className="text-3xl md:text-5xl font-heading mb-6 tracking-tight">Order Confirmed!</h1>
            <p className="text-muted-foreground text-lg mb-10 leading-relaxed">
              Your order has been placed successfully. We've sent a confirmation email to your inbox. Your candles will be on their way soon!
            </p>
            <div className="bg-white p-6 rounded-2xl border border-border/50 mb-10 text-left">
              <p className="text-sm font-bold uppercase tracking-widest text-primary mb-4">Order Details</p>
              <div className="flex justify-between mb-2">
                <span className="text-muted-foreground">Order Number</span>
                <span className="font-medium">#GBD-{Math.floor(Math.random() * 90000) + 10000}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Delivery</span>
                <span className="font-medium">3-5 Business Days</span>
              </div>
            </div>
            <Button render={<a href="/" />} className="rounded-full px-12 h-14">
              Back to Home
            </Button>
          </motion.div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="bg-background pt-32 pb-20">
        <div className="container-wide px-6 text-center">
          <h1 className="text-2xl font-heading mb-6">Your cart is empty.</h1>
          <Button render={<a href="/catalog" />} className="rounded-full">
            Go to Catalog
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-background pt-32 pb-20">
      <div className="container-wide px-6">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl md:text-5xl font-heading mb-12">Checkout</h1>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Form */}
            <div>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-10">
                <div className="space-y-6">
                  <h3 className="text-xl font-heading flex items-center">
                    <span className="h-8 w-8 rounded-full bg-secondary text-sm flex items-center justify-center mr-3 font-bold">1</span>
                    Contact Information
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">First Name</Label>
                      <Input id="firstName" {...register('firstName')} className="h-12 rounded-2xl" />
                      {errors.firstName && <p className="text-xs text-destructive">{errors.firstName.message}</p>}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input id="lastName" {...register('lastName')} className="h-12 rounded-2xl" />
                      {errors.lastName && <p className="text-xs text-destructive">{errors.lastName.message}</p>}
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" type="email" {...register('email')} className="h-12 rounded-2xl" />
                      {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone</Label>
                      <Input id="phone" {...register('phone')} className="h-12 rounded-2xl" />
                      {errors.phone && <p className="text-xs text-destructive">{errors.phone.message}</p>}
                    </div>
                  </div>
                </div>

                <Separator className="bg-border/50" />

                <div className="space-y-6">
                  <h3 className="text-xl font-heading flex items-center">
                    <span className="h-8 w-8 rounded-full bg-secondary text-sm flex items-center justify-center mr-3 font-bold">2</span>
                    Shipping Address
                  </h3>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="address">Street Address</Label>
                      <Input id="address" {...register('address')} className="h-12 rounded-2xl" />
                      {errors.address && <p className="text-xs text-destructive">{errors.address.message}</p>}
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="city">City</Label>
                        <Input id="city" {...register('city')} className="h-12 rounded-2xl" />
                        {errors.city && <p className="text-xs text-destructive">{errors.city.message}</p>}
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="postalCode">Postal Code (Optional)</Label>
                        <Input id="postalCode" {...register('postalCode')} className="h-12 rounded-2xl" />
                      </div>
                    </div>
                  </div>
                </div>

                <Separator className="bg-border/50" />

                <div className="space-y-6">
                  <h3 className="text-xl font-heading flex items-center">
                    <span className="h-8 w-8 rounded-full bg-secondary text-sm flex items-center justify-center mr-3 font-bold">3</span>
                    Payment Method
                  </h3>
                  <div className="p-6 rounded-3xl bg-secondary/20 border border-border/50">
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="h-4 w-4 rounded-full border-2 border-primary bg-primary" />
                      <span className="font-medium">Cash on Delivery</span>
                    </div>
                    <p className="text-sm text-muted-foreground ml-7 leading-relaxed">
                      Pay with cash when your candles arrive. We'll contact you to confirm the order before dispatching.
                    </p>
                  </div>
                  <p className="text-xs text-muted-foreground flex items-center">
                    <Lock className="h-3 w-3 mr-2" /> More payment options coming soon.
                  </p>
                </div>

                <Button 
                  type="submit" 
                  disabled={loading}
                  className="w-full h-16 rounded-full text-lg font-bold shadow-xl shadow-primary/20"
                >
                  {loading ? 'Processing...' : 'Place Order'}
                </Button>
              </form>
            </div>

            {/* Sidebar Summary */}
            <div className="lg:sticky lg:top-32 h-fit">
              <div className="bg-white rounded-[2.5rem] p-8 md:p-10 border border-border/50 shadow-sm">
                <h3 className="text-xl font-heading mb-8">Your Order</h3>
                <div className="space-y-6 mb-8 overflow-y-auto max-h-[400px] pr-2">
                  {items.map((item) => (
                    <div key={item.id} className="flex space-x-4">
                      <div className="h-16 w-16 rounded-xl overflow-hidden bg-secondary/30 shrink-0">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-grow min-w-0">
                        <p className="text-sm font-bold truncate">{item.name}</p>
                        <p className="text-xs text-muted-foreground">{item.quantity} × LKR {item.price.toLocaleString()}</p>
                      </div>
                      <span className="text-sm font-bold">LKR {(item.price * item.quantity).toLocaleString()}</span>
                    </div>
                  ))}
                </div>
                
                <Separator className="my-6 bg-border/50" />
                
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="font-medium">LKR {subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Shipping</span>
                    <span className="font-medium">LKR 450</span>
                  </div>
                  <Separator className="my-4 bg-border/50" />
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-lg">Total</span>
                    <span className="font-bold text-2xl text-primary">LKR {(subtotal + 450).toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
