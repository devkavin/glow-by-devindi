export type FragranceFamily = 
  | 'Floral' 
  | 'Woody' 
  | 'Citrus' 
  | 'Fresh' 
  | 'Spicy' 
  | 'Sweet' 
  | 'Herbal';

export type Mood = 
  | 'Relax' 
  | 'Focus' 
  | 'Sleep' 
  | 'Romance' 
  | 'Fresh Home'
  | 'Calm';

export type CandleType = 
  | 'Jar Candle' 
  | 'Tin Candle' 
  | 'Pillar Candle' 
  | 'Wax Melt' 
  | 'Gift Set';

export interface FragranceNotes {
  top: string[];
  heart: string[];
  base: string[];
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  fragranceFamily: FragranceFamily;
  fragranceNotes: FragranceNotes;
  mood: Mood[];
  type: CandleType;
  size: string; // e.g., "200g", "400g"
  burnTime: string; // e.g., "40+ hours"
  waxType: string;
  ingredients: string[];
  image: string;
  gallery: string[];
  rating: number;
  reviewCount: number;
  isBestSeller: boolean;
  isNew: boolean;
  availability: 'In Stock' | 'Out of Stock' | 'Pre-order';
}
