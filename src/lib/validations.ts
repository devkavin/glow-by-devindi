import * as z from 'zod';

export const contactFormSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  subject: z.string().min(5, { message: 'Subject must be at least 5 characters.' }),
  message: z.string().min(10, { message: 'Message must be at least 10 characters.' }),
});

export const customOrderSchema = z.object({
  customerName: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  phone: z.string().min(10, { message: 'Please enter a valid phone number.' }),
  size: z.string().min(1, { message: 'Please select a size.' }),
  waxType: z.string().min(1, { message: 'Please select a wax type.' }),
  mood: z.string().min(1, { message: 'Please select a fragrance mood.' }),
  fragranceNotes: z.string().optional(),
  jarStyle: z.string().min(1, { message: 'Please select a jar style.' }),
  labelDetails: z.string().optional(),
  quantity: z.number().min(1, { message: 'Quantity must be at least 1.' }),
  occasion: z.string().min(1, { message: 'Please select an occasion.' }),
  budgetRange: z.string().optional(),
  deliveryDate: z.string().optional(),
  message: z.string().optional(),
});

export const checkoutSchema = z.object({
  firstName: z.string().min(2, { message: 'First name is required.' }),
  lastName: z.string().min(2, { message: 'Last name is required.' }),
  email: z.string().email({ message: 'Valid email is required.' }),
  phone: z.string().min(10, { message: 'Valid phone number is required.' }),
  address: z.string().min(5, { message: 'Address is required.' }),
  city: z.string().min(2, { message: 'City is required.' }),
  postalCode: z.string().optional(),
  notes: z.string().optional(),
});
