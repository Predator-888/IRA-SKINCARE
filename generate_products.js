const fs = require('fs');

const productNames = [
  'Face mask', 'Ice roller', 'Lip Scrub', 'Pore Strip', 'Retinol cream',
  'Eye Cream', 'Night Cream', 'Exfoliator', 'Facial Oil', 'Face Mist',
  'BB Cream', 'Eye Serum', 'Facial Essence', 'Skin balm', 'AHA Serum',
  'CC Cream', 'Spot treatment', 'Makeup Remover', 'Clay Mask', 'Sheet Mask',
  'Lip Balm', 'Face streaming oil', 'Charcoal Mask', 'Cleansing balm',
  'After sun lotion', 'Skin detox water', 'Calming cream', 'Whitening lotion',
  'Pre-Cleanser', 'Collagen', 'Dewy Spray', 'Face primer', 'Peel off mask'
];

const bestsellers = [
  { name: 'Clarifying Gel Cleanser', base: 'Cleanser', image: '/products/bestseller_cleanser.png' },
  { name: 'Hydrating Milk Cleanser', base: 'Cleanser', image: '/products/bestseller_cleanser.png' },
  { name: 'Luminous Hydration Serum', base: 'Serum', image: '/products/bestseller_serum.png' },
  { name: 'Vitamin C Glow Serum', base: 'Serum', image: '/products/bestseller_serum.png' },
  { name: 'Barrier Restore Cream', base: 'Moisturizer', image: '/products/bestseller_moisturizer.png' },
  { name: 'Water Gel Moisturizer', base: 'Moisturizer', image: '/products/bestseller_moisturizer.png' },
  { name: 'Daily Shield SPF 50', base: 'Sunscreen', image: '/products/bestseller_sunscreen.png' },
  { name: 'Matte Mineral SPF 30', base: 'Sunscreen', image: '/products/bestseller_sunscreen.png' },
  { name: 'Calm & Balance Toner', base: 'Toner', image: 'https://images.unsplash.com/photo-1629198688000-71f23e745b6e?auto=format&fit=crop&q=80&w=800' }
];

let products = [];
let idCounter = 1;

bestsellers.forEach(b => {
  products.push({
    id: 'prod_' + idCounter++,
    name: b.name,
    slug: b.name.toLowerCase().replace(/ /g, '-').replace(/[^a-z0-9-]/g, ''),
    price: Math.floor(Math.random() * 40) + 15,
    tier: idCounter % 2 === 0 ? 'Premium' : 'Budget',
    skinType: ['All'],
    concerns: ['Dryness', 'Texture'],
    description: 'Our top-selling ' + b.base.toLowerCase() + ' designed for ultimate results.',
    ingredients: ['Hyaluronic Acid', 'Glycerin', 'Aloe Vera'],
    image: b.image,
    hoverImage: b.image,
    inStock: true
  });
});

productNames.forEach(name => {
  products.push({
    id: 'prod_' + idCounter++,
    name: name,
    slug: name.toLowerCase().replace(/ /g, '-').replace(/[^a-z0-9-]/g, ''),
    price: Math.floor(Math.random() * 30) + 10,
    tier: 'Budget',
    skinType: ['All'],
    concerns: ['Texture'],
    description: 'High-quality ' + name.toLowerCase() + ' to enhance your daily skincare routine.',
    ingredients: ['Water', 'Glycerin'],
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800',
    hoverImage: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800',
    inStock: true
  });
});

const tsCode = `export interface Product {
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

export const products: Product[] = ${JSON.stringify(products, null, 2)};
`;

fs.writeFileSync('src/lib/data/products.ts', tsCode);
console.log('Done');
