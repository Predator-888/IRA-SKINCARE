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
    "id": "prod_test_1rs",
    "name": "₹1 Razorpay Live Test Product",
    "slug": "razorpay-test-product",
    "price": 1,
    "tier": "Budget",
    "skinType": [
      "All"
    ],
    "concerns": [
      "Texture"
    ],
    "description": "A special 1 Rupee product created to safely test live Razorpay payments and bank transfers. Purchasing this will trigger a real 1 INR transaction.",
    "ingredients": [
      "Water",
      "Safety test essence"
    ],
    "image": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
    "hoverImage": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
    "inStock": true
  },
  {
    "id": "prod_1",
    "name": "Clarifying Gel Cleanser",
    "slug": "clarifying-gel-cleanser",
    "price": 499,
    "tier": "Premium",
    "skinType": [
      "All"
    ],
    "concerns": [
      "Dryness",
      "Texture"
    ],
    "description": "Our top-selling cleanser designed for ultimate results.",
    "ingredients": [
      "Hyaluronic Acid",
      "Glycerin",
      "Aloe Vera"
    ],
    "image": "/products/bestseller_cleanser.png",
    "hoverImage": "/products/bestseller_cleanser.png",
    "inStock": true
  },
  {
    "id": "prod_2",
    "name": "Hydrating Milk Cleanser",
    "slug": "hydrating-milk-cleanser",
    "price": 699,
    "tier": "Budget",
    "skinType": [
      "All"
    ],
    "concerns": [
      "Dryness",
      "Texture"
    ],
    "description": "Our top-selling cleanser designed for ultimate results.",
    "ingredients": [
      "Hyaluronic Acid",
      "Glycerin",
      "Aloe Vera"
    ],
    "image": "/products/bestseller_cleanser.png",
    "hoverImage": "/products/bestseller_cleanser.png",
    "inStock": true
  },
  {
    "id": "prod_3",
    "name": "Luminous Hydration Serum",
    "slug": "luminous-hydration-serum",
    "price": 599,
    "tier": "Premium",
    "skinType": [
      "All"
    ],
    "concerns": [
      "Dryness",
      "Texture"
    ],
    "description": "Our top-selling serum designed for ultimate results.",
    "ingredients": [
      "Hyaluronic Acid",
      "Glycerin",
      "Aloe Vera"
    ],
    "image": "/products/bestseller_serum.png",
    "hoverImage": "/products/bestseller_serum.png",
    "inStock": true
  },
  {
    "id": "prod_4",
    "name": "Vitamin C Glow Serum",
    "slug": "vitamin-c-glow-serum",
    "price": 799,
    "tier": "Budget",
    "skinType": [
      "All"
    ],
    "concerns": [
      "Dryness",
      "Texture"
    ],
    "description": "Our top-selling serum designed for ultimate results.",
    "ingredients": [
      "Hyaluronic Acid",
      "Glycerin",
      "Aloe Vera"
    ],
    "image": "/products/bestseller_serum.png",
    "hoverImage": "/products/bestseller_serum.png",
    "inStock": true
  },
  {
    "id": "prod_5",
    "name": "Barrier Restore Cream",
    "slug": "barrier-restore-cream",
    "price": 599,
    "tier": "Premium",
    "skinType": [
      "All"
    ],
    "concerns": [
      "Dryness",
      "Texture"
    ],
    "description": "Our top-selling moisturizer designed for ultimate results.",
    "ingredients": [
      "Hyaluronic Acid",
      "Glycerin",
      "Aloe Vera"
    ],
    "image": "/products/bestseller_moisturizer.png",
    "hoverImage": "/products/bestseller_moisturizer.png",
    "inStock": true
  },
  {
    "id": "prod_6",
    "name": "Water Gel Moisturizer",
    "slug": "water-gel-moisturizer",
    "price": 399,
    "tier": "Budget",
    "skinType": [
      "All"
    ],
    "concerns": [
      "Dryness",
      "Texture"
    ],
    "description": "Our top-selling moisturizer designed for ultimate results.",
    "ingredients": [
      "Hyaluronic Acid",
      "Glycerin",
      "Aloe Vera"
    ],
    "image": "/products/bestseller_moisturizer.png",
    "hoverImage": "/products/bestseller_moisturizer.png",
    "inStock": true
  },
  {
    "id": "prod_7",
    "name": "Daily Shield SPF 50",
    "slug": "daily-shield-spf-50",
    "price": 349,
    "tier": "Premium",
    "skinType": [
      "All"
    ],
    "concerns": [
      "Dryness",
      "Texture"
    ],
    "description": "Our top-selling sunscreen designed for ultimate results.",
    "ingredients": [
      "Hyaluronic Acid",
      "Glycerin",
      "Aloe Vera"
    ],
    "image": "/products/bestseller_sunscreen.png",
    "hoverImage": "/products/bestseller_sunscreen.png",
    "inStock": true
  },
  {
    "id": "prod_8",
    "name": "Matte Mineral SPF 30",
    "slug": "matte-mineral-spf-30",
    "price": 299,
    "tier": "Budget",
    "skinType": [
      "All"
    ],
    "concerns": [
      "Dryness",
      "Texture"
    ],
    "description": "Our top-selling sunscreen designed for ultimate results.",
    "ingredients": [
      "Hyaluronic Acid",
      "Glycerin",
      "Aloe Vera"
    ],
    "image": "/products/bestseller_sunscreen.png",
    "hoverImage": "/products/bestseller_sunscreen.png",
    "inStock": true
  },
  {
    "id": "prod_9",
    "name": "Calm & Balance Toner",
    "slug": "calm--balance-toner",
    "price": 299,
    "tier": "Premium",
    "skinType": [
      "All"
    ],
    "concerns": [
      "Dryness",
      "Texture"
    ],
    "description": "Our top-selling toner designed for ultimate results.",
    "ingredients": [
      "Hyaluronic Acid",
      "Glycerin",
      "Aloe Vera"
    ],
    "image": "https://images.unsplash.com/photo-1629198688000-71f23e745b6e?auto=format&fit=crop&q=80&w=800",
    "hoverImage": "https://images.unsplash.com/photo-1629198688000-71f23e745b6e?auto=format&fit=crop&q=80&w=800",
    "inStock": true
  },
  {
    "id": "prod_10",
    "name": "Face mask",
    "slug": "face-mask",
    "price": 249,
    "tier": "Budget",
    "skinType": [
      "All"
    ],
    "concerns": [
      "Texture"
    ],
    "description": "High-quality face mask to enhance your daily skincare routine.",
    "ingredients": [
      "Water",
      "Glycerin"
    ],
    "image": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
    "hoverImage": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
    "inStock": true
  },
  {
    "id": "prod_11",
    "name": "Ice roller",
    "slug": "ice-roller",
    "price": 149,
    "tier": "Budget",
    "skinType": [
      "All"
    ],
    "concerns": [
      "Texture"
    ],
    "description": "High-quality ice roller to enhance your daily skincare routine.",
    "ingredients": [
      "Water",
      "Glycerin"
    ],
    "image": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
    "hoverImage": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
    "inStock": true
  },
  {
    "id": "prod_12",
    "name": "Lip Scrub",
    "slug": "lip-scrub",
    "price": 499,
    "tier": "Budget",
    "skinType": [
      "All"
    ],
    "concerns": [
      "Texture"
    ],
    "description": "High-quality lip scrub to enhance your daily skincare routine.",
    "ingredients": [
      "Water",
      "Glycerin"
    ],
    "image": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
    "hoverImage": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
    "inStock": true
  },
  {
    "id": "prod_13",
    "name": "Pore Strip",
    "slug": "pore-strip",
    "price": 299,
    "tier": "Budget",
    "skinType": [
      "All"
    ],
    "concerns": [
      "Texture"
    ],
    "description": "High-quality pore strip to enhance your daily skincare routine.",
    "ingredients": [
      "Water",
      "Glycerin"
    ],
    "image": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
    "hoverImage": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
    "inStock": true
  },
  {
    "id": "prod_14",
    "name": "Retinol cream",
    "slug": "retinol-cream",
    "price": 299,
    "tier": "Budget",
    "skinType": [
      "All"
    ],
    "concerns": [
      "Texture"
    ],
    "description": "High-quality retinol cream to enhance your daily skincare routine.",
    "ingredients": [
      "Water",
      "Glycerin"
    ],
    "image": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
    "hoverImage": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
    "inStock": true
  },
  {
    "id": "prod_15",
    "name": "Eye Cream",
    "slug": "eye-cream",
    "price": 399,
    "tier": "Budget",
    "skinType": [
      "All"
    ],
    "concerns": [
      "Texture"
    ],
    "description": "High-quality eye cream to enhance your daily skincare routine.",
    "ingredients": [
      "Water",
      "Glycerin"
    ],
    "image": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
    "hoverImage": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
    "inStock": true
  },
  {
    "id": "prod_16",
    "name": "Night Cream",
    "slug": "night-cream",
    "price": 279,
    "tier": "Budget",
    "skinType": [
      "All"
    ],
    "concerns": [
      "Texture"
    ],
    "description": "High-quality night cream to enhance your daily skincare routine.",
    "ingredients": [
      "Water",
      "Glycerin"
    ],
    "image": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
    "hoverImage": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
    "inStock": true
  },
  {
    "id": "prod_17",
    "name": "Exfoliator",
    "slug": "exfoliator",
    "price": 499,
    "tier": "Budget",
    "skinType": [
      "All"
    ],
    "concerns": [
      "Texture"
    ],
    "description": "High-quality exfoliator to enhance your daily skincare routine.",
    "ingredients": [
      "Water",
      "Glycerin"
    ],
    "image": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
    "hoverImage": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
    "inStock": true
  },
  {
    "id": "prod_18",
    "name": "Facial Oil",
    "slug": "facial-oil",
    "price": 349,
    "tier": "Budget",
    "skinType": [
      "All"
    ],
    "concerns": [
      "Texture"
    ],
    "description": "High-quality facial oil to enhance your daily skincare routine.",
    "ingredients": [
      "Water",
      "Glycerin"
    ],
    "image": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
    "hoverImage": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
    "inStock": true
  },
  {
    "id": "prod_19",
    "name": "Face Mist",
    "slug": "face-mist",
    "price": 499,
    "tier": "Budget",
    "skinType": [
      "All"
    ],
    "concerns": [
      "Texture"
    ],
    "description": "High-quality face mist to enhance your daily skincare routine.",
    "ingredients": [
      "Water",
      "Glycerin"
    ],
    "image": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
    "hoverImage": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
    "inStock": true
  },
  {
    "id": "prod_20",
    "name": "BB Cream",
    "slug": "bb-cream",
    "price": 449,
    "tier": "Budget",
    "skinType": [
      "All"
    ],
    "concerns": [
      "Texture"
    ],
    "description": "High-quality bb cream to enhance your daily skincare routine.",
    "ingredients": [
      "Water",
      "Glycerin"
    ],
    "image": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
    "hoverImage": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
    "inStock": true
  },
  {
    "id": "prod_21",
    "name": "Eye Serum",
    "slug": "eye-serum",
    "price": 499,
    "tier": "Budget",
    "skinType": [
      "All"
    ],
    "concerns": [
      "Texture"
    ],
    "description": "High-quality eye serum to enhance your daily skincare routine.",
    "ingredients": [
      "Water",
      "Glycerin"
    ],
    "image": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
    "hoverImage": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
    "inStock": true
  },
  {
    "id": "prod_22",
    "name": "Facial Essence",
    "slug": "facial-essence",
    "price": 549,
    "tier": "Budget",
    "skinType": [
      "All"
    ],
    "concerns": [
      "Texture"
    ],
    "description": "High-quality facial essence to enhance your daily skincare routine.",
    "ingredients": [
      "Water",
      "Glycerin"
    ],
    "image": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
    "hoverImage": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
    "inStock": true
  },
  {
    "id": "prod_23",
    "name": "Skin balm",
    "slug": "skin-balm",
    "price": 279,
    "tier": "Budget",
    "skinType": [
      "All"
    ],
    "concerns": [
      "Texture"
    ],
    "description": "High-quality skin balm to enhance your daily skincare routine.",
    "ingredients": [
      "Water",
      "Glycerin"
    ],
    "image": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
    "hoverImage": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
    "inStock": true
  },
  {
    "id": "prod_24",
    "name": "AHA Serum",
    "slug": "aha-serum",
    "price": 499,
    "tier": "Budget",
    "skinType": [
      "All"
    ],
    "concerns": [
      "Texture"
    ],
    "description": "High-quality aha serum to enhance your daily skincare routine.",
    "ingredients": [
      "Water",
      "Glycerin"
    ],
    "image": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
    "hoverImage": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
    "inStock": true
  },
  {
    "id": "prod_25",
    "name": "CC Cream",
    "slug": "cc-cream",
    "price": 499,
    "tier": "Budget",
    "skinType": [
      "All"
    ],
    "concerns": [
      "Texture"
    ],
    "description": "High-quality cc cream to enhance your daily skincare routine.",
    "ingredients": [
      "Water",
      "Glycerin"
    ],
    "image": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
    "hoverImage": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
    "inStock": true
  },
  {
    "id": "prod_26",
    "name": "Spot treatment",
    "slug": "spot-treatment",
    "price": 449,
    "tier": "Budget",
    "skinType": [
      "All"
    ],
    "concerns": [
      "Texture"
    ],
    "description": "High-quality spot treatment to enhance your daily skincare routine.",
    "ingredients": [
      "Water",
      "Glycerin"
    ],
    "image": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
    "hoverImage": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
    "inStock": true
  },
  {
    "id": "prod_27",
    "name": "Makeup Remover",
    "slug": "makeup-remover",
    "price": 249,
    "tier": "Budget",
    "skinType": [
      "All"
    ],
    "concerns": [
      "Texture"
    ],
    "description": "High-quality makeup remover to enhance your daily skincare routine.",
    "ingredients": [
      "Water",
      "Glycerin"
    ],
    "image": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
    "hoverImage": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
    "inStock": true
  },
  {
    "id": "prod_28",
    "name": "Clay Mask",
    "slug": "clay-mask",
    "price": 229,
    "tier": "Budget",
    "skinType": [
      "All"
    ],
    "concerns": [
      "Texture"
    ],
    "description": "High-quality clay mask to enhance your daily skincare routine.",
    "ingredients": [
      "Water",
      "Glycerin"
    ],
    "image": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
    "hoverImage": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
    "inStock": true
  },
  {
    "id": "prod_29",
    "name": "Sheet Mask",
    "slug": "sheet-mask",
    "price": 279,
    "tier": "Budget",
    "skinType": [
      "All"
    ],
    "concerns": [
      "Texture"
    ],
    "description": "High-quality sheet mask to enhance your daily skincare routine.",
    "ingredients": [
      "Water",
      "Glycerin"
    ],
    "image": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
    "hoverImage": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
    "inStock": true
  },
  {
    "id": "prod_30",
    "name": "Lip Balm",
    "slug": "lip-balm",
    "price": 229,
    "tier": "Budget",
    "skinType": [
      "All"
    ],
    "concerns": [
      "Texture"
    ],
    "description": "High-quality lip balm to enhance your daily skincare routine.",
    "ingredients": [
      "Water",
      "Glycerin"
    ],
    "image": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
    "hoverImage": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
    "inStock": true
  },
  {
    "id": "prod_31",
    "name": "Face streaming oil",
    "slug": "face-streaming-oil",
    "price": 299,
    "tier": "Budget",
    "skinType": [
      "All"
    ],
    "concerns": [
      "Texture"
    ],
    "description": "High-quality face streaming oil to enhance your daily skincare routine.",
    "ingredients": [
      "Water",
      "Glycerin"
    ],
    "image": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
    "hoverImage": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
    "inStock": true
  },
  {
    "id": "prod_32",
    "name": "Charcoal Mask",
    "slug": "charcoal-mask",
    "price": 229,
    "tier": "Budget",
    "skinType": [
      "All"
    ],
    "concerns": [
      "Texture"
    ],
    "description": "High-quality charcoal mask to enhance your daily skincare routine.",
    "ingredients": [
      "Water",
      "Glycerin"
    ],
    "image": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
    "hoverImage": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
    "inStock": true
  },
  {
    "id": "prod_33",
    "name": "Cleansing balm",
    "slug": "cleansing-balm",
    "price": 499,
    "tier": "Budget",
    "skinType": [
      "All"
    ],
    "concerns": [
      "Texture"
    ],
    "description": "High-quality cleansing balm to enhance your daily skincare routine.",
    "ingredients": [
      "Water",
      "Glycerin"
    ],
    "image": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
    "hoverImage": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
    "inStock": true
  },
  {
    "id": "prod_34",
    "name": "After sun lotion",
    "slug": "after-sun-lotion",
    "price": 299,
    "tier": "Budget",
    "skinType": [
      "All"
    ],
    "concerns": [
      "Texture"
    ],
    "description": "High-quality after sun lotion to enhance your daily skincare routine.",
    "ingredients": [
      "Water",
      "Glycerin"
    ],
    "image": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
    "hoverImage": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
    "inStock": true
  },
  {
    "id": "prod_35",
    "name": "Skin detox water",
    "slug": "skin-detox-water",
    "price": 449,
    "tier": "Budget",
    "skinType": [
      "All"
    ],
    "concerns": [
      "Texture"
    ],
    "description": "High-quality skin detox water to enhance your daily skincare routine.",
    "ingredients": [
      "Water",
      "Glycerin"
    ],
    "image": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
    "hoverImage": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
    "inStock": true
  },
  {
    "id": "prod_36",
    "name": "Calming cream",
    "slug": "calming-cream",
    "price": 349,
    "tier": "Budget",
    "skinType": [
      "All"
    ],
    "concerns": [
      "Texture"
    ],
    "description": "High-quality calming cream to enhance your daily skincare routine.",
    "ingredients": [
      "Water",
      "Glycerin"
    ],
    "image": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
    "hoverImage": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
    "inStock": true
  },
  {
    "id": "prod_37",
    "name": "Whitening lotion",
    "slug": "whitening-lotion",
    "price": 499,
    "tier": "Budget",
    "skinType": [
      "All"
    ],
    "concerns": [
      "Texture"
    ],
    "description": "High-quality whitening lotion to enhance your daily skincare routine.",
    "ingredients": [
      "Water",
      "Glycerin"
    ],
    "image": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
    "hoverImage": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
    "inStock": true
  },
  {
    "id": "prod_38",
    "name": "Pre-Cleanser",
    "slug": "pre-cleanser",
    "price": 449,
    "tier": "Budget",
    "skinType": [
      "All"
    ],
    "concerns": [
      "Texture"
    ],
    "description": "High-quality pre-cleanser to enhance your daily skincare routine.",
    "ingredients": [
      "Water",
      "Glycerin"
    ],
    "image": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
    "hoverImage": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
    "inStock": true
  },
  {
    "id": "prod_39",
    "name": "Collagen",
    "slug": "collagen",
    "price": 549,
    "tier": "Budget",
    "skinType": [
      "All"
    ],
    "concerns": [
      "Texture"
    ],
    "description": "High-quality collagen to enhance your daily skincare routine.",
    "ingredients": [
      "Water",
      "Glycerin"
    ],
    "image": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
    "hoverImage": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
    "inStock": true
  },
  {
    "id": "prod_40",
    "name": "Dewy Spray",
    "slug": "dewy-spray",
    "price": 499,
    "tier": "Budget",
    "skinType": [
      "All"
    ],
    "concerns": [
      "Texture"
    ],
    "description": "High-quality dewy spray to enhance your daily skincare routine.",
    "ingredients": [
      "Water",
      "Glycerin"
    ],
    "image": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
    "hoverImage": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
    "inStock": true
  },
  {
    "id": "prod_41",
    "name": "Face primer",
    "slug": "face-primer",
    "price": 399,
    "tier": "Budget",
    "skinType": [
      "All"
    ],
    "concerns": [
      "Texture"
    ],
    "description": "High-quality face primer to enhance your daily skincare routine.",
    "ingredients": [
      "Water",
      "Glycerin"
    ],
    "image": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
    "hoverImage": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
    "inStock": true
  },
  {
    "id": "prod_42",
    "name": "Peel off mask",
    "slug": "peel-off-mask",
    "price": 599,
    "tier": "Budget",
    "skinType": [
      "All"
    ],
    "concerns": [
      "Texture"
    ],
    "description": "High-quality peel off mask to enhance your daily skincare routine.",
    "ingredients": [
      "Water",
      "Glycerin"
    ],
    "image": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
    "hoverImage": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
    "inStock": true
  }
];
