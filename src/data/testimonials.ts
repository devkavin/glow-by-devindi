export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    name: 'Sarah Mendis',
    role: 'Home Decor Enthusiast',
    content: "The Ceylon Cinnamon candle is hands down the best I've ever owned. It smells like a warm hug and fills my entire living room without being overpowering. Premium quality!",
    rating: 5
  },
  {
    id: 't2',
    name: 'Dilshan Perera',
    role: 'Gift Buyer',
    content: "I ordered custom candles for my sister's wedding favors and they were perfect. The packaging was elegant and Devindi was so helpful throughout the process.",
    rating: 5
  },
  {
    id: 't3',
    name: 'Anjali Silva',
    role: 'Wellness Coach',
    content: "I use the Lavender Dream candle during my meditation sessions. The scent is so pure and natural. You can really tell these are hand-poured with love.",
    rating: 5
  },
  {
    id: 't4',
    name: 'Tharindu Gunasekara',
    role: 'Architect',
    content: "Minimalistic design that fits perfectly in any modern interior. The Nuwara Mist fragrance is incredibly refreshing and sophisticated.",
    rating: 4
  }
];
