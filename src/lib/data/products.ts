export interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  tier: 'Premium' | 'Budget';
  skinType: ('Oily' | 'Dry' | 'Combination' | 'Sensitive' | 'All')[];
  concerns: ('Acne' | 'Aging' | 'Texture' | 'Dryness' | 'Redness')[];
  description: string;
  ingredients: string[];
  image: string;
  hoverImage: string;
  inStock?: boolean;
  beforeImage?: string;
  afterImage?: string;
}

export const products: Product[] = [
  {
    id: 'prod_1',
    name: 'Luminous Hydration Serum',
    slug: 'luminous-hydration-serum',
    price: 45,
    tier: 'Premium',
    skinType: ['Dry', 'Combination', 'All'],
    concerns: ['Dryness', 'Texture'],
    description: 'A deeply hydrating serum infused with hyaluronic acid and ceramides to plump and restore your skin barrier for a luminous glow.',
    ingredients: ['Hyaluronic Acid', 'Ceramides', 'Glycerin', 'Aloe Vera'],
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800',
    hoverImage: 'https://images.unsplash.com/photo-1620916297397-a4a5402a3c6c?auto=format&fit=crop&q=80&w=800',
    beforeImage: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80&w=800',
    afterImage: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'prod_2',
    name: 'Clarifying Gel Cleanser',
    slug: 'clarifying-gel-cleanser',
    price: 18,
    tier: 'Budget',
    skinType: ['Oily', 'Combination'],
    concerns: ['Acne', 'Texture'],
    description: 'A gentle yet effective gel cleanser that removes impurities without stripping the skin. Formulated with salicylic acid.',
    ingredients: ['Salicylic Acid', 'Tea Tree Extract', 'Niacinamide'],
    image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&q=80&w=800',
    hoverImage: 'https://images.unsplash.com/photo-1620916297397-a4a5402a3c6c?auto=format&fit=crop&q=80&w=800',
    inStock: false,
  },
  {
    id: 'prod_3',
    name: 'Barrier Restore Cream',
    slug: 'barrier-restore-cream',
    price: 55,
    tier: 'Premium',
    skinType: ['Dry', 'Sensitive'],
    concerns: ['Dryness', 'Redness'],
    description: 'A rich, soothing cream designed to repair a compromised skin barrier. Calms redness and locks in moisture all day.',
    ingredients: ['Squalane', 'Centella Asiatica', 'Colloidal Oatmeal'],
    image: 'https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&q=80&w=800',
    hoverImage: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'prod_4',
    name: 'Daily Shield SPF 50',
    slug: 'daily-shield-spf-50',
    price: 22,
    tier: 'Budget',
    skinType: ['All'],
    concerns: ['Aging'],
    description: 'A lightweight, invisible daily sunscreen that protects against UVA/UVB rays without leaving a white cast.',
    ingredients: ['Zinc Oxide', 'Titanium Dioxide', 'Vitamin E'],
    image: 'https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&q=80&w=800',
    hoverImage: 'https://images.unsplash.com/photo-1629198688000-71f23e745b6e?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'prod_5',
    name: 'Youth Renewal Retinol Oil',
    slug: 'youth-renewal-retinol-oil',
    price: 68,
    tier: 'Premium',
    skinType: ['Oily', 'Combination', 'Dry'],
    concerns: ['Aging', 'Texture'],
    description: 'A potent yet gentle overnight retinol oil that targets fine lines and uneven texture while you sleep.',
    ingredients: ['Retinol', 'Rosehip Oil', 'Squalane'],
    image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&q=80&w=800',
    hoverImage: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'prod_6',
    name: 'Calm & Balance Toner',
    slug: 'calm-balance-toner',
    price: 16,
    tier: 'Budget',
    skinType: ['Sensitive', 'All'],
    concerns: ['Redness'],
    description: 'An alcohol-free soothing toner that preps the skin, balances pH, and provides an immediate calming effect.',
    ingredients: ['Rose Water', 'Chamomile Extract', 'Panthenol'],
    image: 'https://images.unsplash.com/photo-1629198688000-71f23e745b6e?auto=format&fit=crop&q=80&w=800',
    hoverImage: 'https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&q=80&w=800',
  }
];
