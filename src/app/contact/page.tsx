'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, CheckCircle2, Instagram, Facebook } from 'lucide-react';
import { contactFormSchema } from '@/lib/validations';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import * as z from 'zod';

type ContactFormValues = z.infer<typeof contactFormSchema>;

export default function ContactPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
  });

  const onSubmit = (data: ContactFormValues) => {
    console.log('Contact Data:', data);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitted(true);
      toast.success('Message sent! We will get back to you soon.');
    }, 1500);
  };

  return (
    <div className="bg-background pt-32 pb-20">
      <div className="container-wide px-6">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-heading mb-6 tracking-tight">Get in Touch</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
            Have a question about our scents, or want to collaborate? We'd love to hear from you. Send us a message and we'll get back to you as soon as possible.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 max-w-6xl mx-auto">
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-8">
            <div className="p-8 rounded-[2.5rem] bg-secondary/30 border border-border/30 space-y-8 h-full">
              <h3 className="text-2xl font-heading">Contact Info</h3>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="h-10 w-10 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm text-primary">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest font-bold text-primary mb-1">Email</p>
                    <p className="text-sm font-medium">hello@glowbydevindi.com</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="h-10 w-10 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm text-primary">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest font-bold text-primary mb-1">Phone</p>
                    <p className="text-sm font-medium">+94 77 123 4567</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="h-10 w-10 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm text-primary">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest font-bold text-primary mb-1">Location</p>
                    <p className="text-sm font-medium">Colombo, Sri Lanka</p>
                  </div>
                </div>
              </div>

              <div className="pt-8 border-t border-border/50">
                <p className="text-sm font-bold uppercase tracking-widest text-primary mb-4">Follow Us</p>
                <div className="flex space-x-4">
                  <a href="#" className="h-10 w-10 rounded-full bg-white flex items-center justify-center shadow-sm hover:text-primary transition-colors">
                    <Instagram className="h-5 w-5" />
                  </a>
                  <a href="#" className="h-10 w-10 rounded-full bg-white flex items-center justify-center shadow-sm hover:text-primary transition-colors">
                    <Facebook className="h-5 w-5" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2">
            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center p-12 rounded-[2.5rem] bg-white border border-border/50 text-center shadow-sm"
              >
                <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center mb-8">
                  <CheckCircle2 className="h-10 w-10 text-primary" />
                </div>
                <h3 className="text-3xl font-heading mb-4">Message Sent!</h3>
                <p className="text-muted-foreground mb-8 max-w-sm">
                  We've received your message and will get back to you within 24 hours. Thank you for reaching out!
                </p>
                <Button variant="outline" onClick={() => setIsSubmitted(false)} className="rounded-full px-8">
                  Send Another Message
                </Button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="p-8 md:p-12 rounded-[2.5rem] bg-white border border-border/50 shadow-sm space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    <Input id="name" placeholder="Your name" {...register('name')} className="h-12 rounded-2xl" />
                    {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="email@example.com" {...register('email')} className="h-12 rounded-2xl" />
                    {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="subject">Subject</Label>
                  <Input id="subject" placeholder="What is this regarding?" {...register('subject')} className="h-12 rounded-2xl" />
                  {errors.subject && <p className="text-xs text-destructive">{errors.subject.message}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea 
                    id="message" 
                    placeholder="Tell us what's on your mind..." 
                    className="min-h-[180px] rounded-2xl py-4"
                    {...register('message')}
                  />
                  {errors.message && <p className="text-xs text-destructive">{errors.message.message}</p>}
                </div>

                <Button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full h-14 rounded-full text-lg font-bold shadow-xl shadow-primary/10"
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'} <Send className="ml-2 h-4 w-4" />
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
