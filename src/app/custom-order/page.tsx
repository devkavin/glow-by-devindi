'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { 
  CheckCircle2, 
  ChevronRight, 
  ChevronLeft, 
  Sparkles, 
  Gift, 
  Calendar as CalendarIcon,
  Info
} from 'lucide-react';
import { customOrderSchema } from '@/lib/validations';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { toast } from 'sonner';
import * as z from 'zod';

type CustomOrderFormValues = z.infer<typeof customOrderSchema>;

const steps = [
  { id: 'basics', title: 'The Basics' },
  { id: 'scent', title: 'Scent & Mood' },
  { id: 'style', title: 'Style & Detail' },
  { id: 'occasion', title: 'Occasion' },
];

export default function CustomOrderPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<CustomOrderFormValues>({
    resolver: zodResolver(customOrderSchema),
    defaultValues: {
      quantity: 1,
      size: '200g',
      waxType: 'Soy Wax',
      jarStyle: 'Clear Glass',
      occasion: 'Personal Use',
    }
  });

  const onSubmit = (data: CustomOrderFormValues) => {
    console.log('Custom Order Data:', data);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitted(true);
      toast.success('Your custom order request has been received!');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 1500);
  };

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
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
            <h1 className="text-3xl md:text-5xl font-heading mb-6 tracking-tight">Request Received!</h1>
            <p className="text-muted-foreground text-lg mb-10 leading-relaxed">
              Thank you for your interest in a custom creation. Devindi will review your request and reach out to you via email within 24-48 hours to discuss the details and provide a quote.
            </p>
            <Button render={<a href="/" />} className="rounded-full px-12 h-14">
              Return to Home
            </Button>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-background pt-32 pb-20">
      <div className="container-wide px-6">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-heading mb-6 tracking-tight">Create Your Own Glow</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            From wedding favors to personalized gifts, we help you create unique scents and designs that tell your story.
          </p>
        </div>

        {/* Stepper */}
        <div className="max-w-4xl mx-auto mb-12">
          <div className="flex justify-between items-center relative">
            <div className="absolute top-1/2 left-0 w-full h-0.5 bg-border -translate-y-1/2 z-0" />
            {steps.map((step, idx) => (
              <div key={step.id} className="relative z-10 flex flex-col items-center">
                <div 
                  className={`h-10 w-10 rounded-full flex items-center justify-center transition-colors duration-300 ${
                    idx <= currentStep ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-secondary text-muted-foreground'
                  }`}
                >
                  {idx < currentStep ? <CheckCircle2 className="h-6 w-6" /> : <span>{idx + 1}</span>}
                </div>
                <span className={`text-[10px] uppercase tracking-widest font-bold mt-2 hidden sm:block ${
                  idx <= currentStep ? 'text-primary' : 'text-muted-foreground'
                }`}>
                  {step.title}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Side Info / Image */}
          <div className="lg:col-span-2 space-y-8">
            <div className="aspect-[4/5] rounded-[3rem] overflow-hidden relative shadow-2xl bg-secondary/20">
              <Image
                src="https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&q=80&w=1200"
                alt="Custom wedding favor candles"
                fill
                className="object-cover"
              />
            </div>
            <div className="p-8 rounded-[2rem] bg-secondary/30 border border-border/50">
              <h3 className="text-xl font-heading mb-4">Why choose custom?</h3>
              <ul className="space-y-4 text-sm text-muted-foreground">
                <li className="flex items-start">
                  <Sparkles className="h-4 w-4 mr-3 text-primary shrink-0 mt-0.5" />
                  <span>Unique scents tailored to your preferences or event theme.</span>
                </li>
                <li className="flex items-start">
                  <Gift className="h-4 w-4 mr-3 text-primary shrink-0 mt-0.5" />
                  <span>Personalized labels with names, dates, or custom messages.</span>
                </li>
                <li className="flex items-start">
                  <CalendarIcon className="h-4 w-4 mr-3 text-primary shrink-0 mt-0.5" />
                  <span>Perfect for weddings, corporate gifts, or special occasions.</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-3">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 bg-white p-8 md:p-12 rounded-[3rem] shadow-xl border border-border/50">
              <AnimatePresence mode="wait">
                {/* Step 1: Basics */}
                {currentStep === 0 && (
                  <motion.div
                    key="basics"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <div className="space-y-2">
                      <Label htmlFor="customerName">Full Name</Label>
                      <Input id="customerName" placeholder="Enter your name" {...register('customerName')} className="h-12 rounded-2xl" />
                      {errors.customerName && <p className="text-xs text-destructive">{errors.customerName.message}</p>}
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="email">Email Address</Label>
                        <Input id="email" type="email" placeholder="email@example.com" {...register('email')} className="h-12 rounded-2xl" />
                        {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input id="phone" placeholder="+94 77 123 4567" {...register('phone')} className="h-12 rounded-2xl" />
                        {errors.phone && <p className="text-xs text-destructive">{errors.phone.message}</p>}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label>Preferred Quantity</Label>
                      <Input 
                        type="number" 
                        {...register('quantity', { valueAsNumber: true })} 
                        className="h-12 rounded-2xl" 
                      />
                      <p className="text-[10px] text-muted-foreground flex items-center mt-1">
                        <Info className="h-3 w-3 mr-1" /> Minimum 10 units for custom wholesale orders.
                      </p>
                    </div>
                  </motion.div>
                )}

                {/* Step 2: Scent & Mood */}
                {currentStep === 1 && (
                  <motion.div
                    key="scent"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <div className="space-y-4">
                      <Label>Desired Mood</Label>
                      <RadioGroup 
                        defaultValue="Relax" 
                        className="grid grid-cols-2 gap-4"
                        onValueChange={(val) => setValue('mood', val || 'Relax')}
                      >
                        {['Relax', 'Focus', 'Sleep', 'Romance', 'Fresh Home', 'Calm'].map((m) => (
                          <div key={m}>
                            <RadioGroupItem value={m} id={m} className="peer sr-only" />
                            <Label
                              htmlFor={m}
                              className="flex items-center justify-center p-4 rounded-2xl border border-border bg-background hover:bg-secondary/50 cursor-pointer peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5 transition-all text-sm font-medium"
                            >
                              {m}
                            </Label>
                          </div>
                        ))}
                      </RadioGroup>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="fragranceNotes">Specific Scent Notes (Optional)</Label>
                      <Textarea 
                        id="fragranceNotes" 
                        placeholder="e.g., Jasmine, Sandalwood, Vanilla..." 
                        className="min-h-[120px] rounded-2xl"
                        {...register('fragranceNotes')}
                      />
                    </div>
                  </motion.div>
                )}

                {/* Step 3: Style */}
                {currentStep === 2 && (
                  <motion.div
                    key="style"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label>Preferred Jar Style</Label>
                        <Select defaultValue="Clear Glass" onValueChange={(val) => setValue('jarStyle', val || 'Clear Glass')}>
                          <SelectTrigger className="h-12 rounded-2xl">
                            <SelectValue placeholder="Select a style" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Clear Glass">Clear Glass</SelectItem>
                            <SelectItem value="Amber Glass">Amber Glass</SelectItem>
                            <SelectItem value="Matte Black">Matte Black</SelectItem>
                            <SelectItem value="Travel Tin">Travel Tin</SelectItem>
                            <SelectItem value="Ceramic Jar">Ceramic Jar</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label>Candle Size</Label>
                        <Select defaultValue="200g" onValueChange={(val) => setValue('size', val || '200g')}>
                          <SelectTrigger className="h-12 rounded-2xl">
                            <SelectValue placeholder="Select a size" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="100g">100g (Travel size)</SelectItem>
                            <SelectItem value="200g">200g (Standard size)</SelectItem>
                            <SelectItem value="400g">400g (Large size)</SelectItem>
                            <SelectItem value="Custom">Custom Size</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="labelDetails">Label Customization</Label>
                      <Textarea 
                        id="labelDetails" 
                        placeholder="Enter the text or design ideas for your custom labels..." 
                        className="min-h-[120px] rounded-2xl"
                        {...register('labelDetails')}
                      />
                    </div>
                  </motion.div>
                )}

                {/* Step 4: Occasion */}
                {currentStep === 3 && (
                  <motion.div
                    key="occasion"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <div className="space-y-4">
                      <Label>Occasion / Use Case</Label>
                      <RadioGroup 
                        defaultValue="Personal Use" 
                        className="grid grid-cols-2 gap-4"
                        onValueChange={(val) => setValue('occasion', val || 'Personal Use')}
                      >
                        {['Wedding', 'Birthday', 'Corporate', 'Bridesmaid Box', 'Personal Use', 'Other'].map((o) => (
                          <div key={o}>
                            <RadioGroupItem value={o} id={o} className="peer sr-only" />
                            <Label
                              htmlFor={o}
                              className="flex items-center justify-center p-4 rounded-2xl border border-border bg-background hover:bg-secondary/50 cursor-pointer peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5 transition-all text-sm font-medium"
                            >
                              {o}
                            </Label>
                          </div>
                        ))}
                      </RadioGroup>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Additional Message</Label>
                      <Textarea 
                        id="message" 
                        placeholder="Anything else you'd like us to know?" 
                        className="min-h-[120px] rounded-2xl"
                        {...register('message')}
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Form Footer Buttons */}
              <div className="pt-8 border-t flex items-center justify-between">
                {currentStep > 0 ? (
                  <Button 
                    type="button" 
                    variant="ghost" 
                    onClick={prevStep}
                    className="rounded-full px-6"
                  >
                    <ChevronLeft className="mr-2 h-4 w-4" /> Back
                  </Button>
                ) : <div />}

                {currentStep < steps.length - 1 ? (
                  <Button 
                    type="button" 
                    onClick={nextStep}
                    className="rounded-full px-10 h-12 shadow-lg shadow-primary/20"
                  >
                    Continue <ChevronRight className="ml-2 h-4 w-4" />
                  </Button>
                ) : (
                  <Button 
                    type="submit" 
                    className="rounded-full px-12 h-14 bg-accent text-accent-foreground hover:bg-accent/90 shadow-xl"
                  >
                    Send Request <Sparkles className="ml-2 h-4 w-4" />
                  </Button>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
