"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useRouter } from "next/navigation";

const BESTSELLERS = [
  {
    id: "hydra-barrier",
    name: "Hydra Barrier Cream",
    tagline: "Your skin's invisible shield.",
    description: "A rich, deeply replenishing cream that restores the skin barrier and locks in moisture for 48 hours.",
    productImage: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=1200&auto=format&fit=crop",
    ingredient: "Ceramides & Oat Extract",
    ingredientDesc: "Restores the lipid barrier and instantly soothes irritation.",
    ingredientImage: "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?q=80&w=1200&auto=format&fit=crop",
    color: "bg-ira-beige",
    textColor: "text-ira-deep"
  },
  {
    id: "vit-c-serum",
    name: "Vitamin C Brightening Serum",
    tagline: "Liquid sunshine for your face.",
    description: "A potent 15% Vitamin C complex that targets dullness, evens tone, and delivers an undeniable glow.",
    productImage: "https://images.unsplash.com/photo-1599305090598-fe179d501227?q=80&w=1200&auto=format&fit=crop",
    ingredient: "L-Ascorbic Acid & Ferulic Acid",
    ingredientDesc: "Brightens hyperpigmentation and provides environmental protection.",
    ingredientImage: "https://images.unsplash.com/photo-1618331835717-801e976710b2?q=80&w=1200&auto=format&fit=crop",
    color: "bg-ira-deep",
    textColor: "text-ira-cream"
  },
  {
    id: "oat-cleanser",
    name: "Gentle Oat Cleanser",
    tagline: "The softest wash you'll ever experience.",
    description: "A non-stripping, milky cleanser that melts away makeup and impurities without disrupting your skin's natural pH.",
    productImage: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=1200&auto=format&fit=crop",
    ingredient: "Colloidal Oatmeal & Glycerin",
    ingredientDesc: "Draws in moisture while washing away the day's debris.",
    ingredientImage: "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?q=80&w=1200&auto=format&fit=crop",
    color: "bg-ira-cream",
    textColor: "text-ira-deep"
  }
];

export function Bestsellers() {
  const router = useRouter();
  return (
    <section className="flex flex-col w-full">
      {BESTSELLERS.map((product, index) => (
        <div key={product.id} className={`relative w-full min-h-[80vh] flex items-center overflow-hidden ${product.color}`}>
          
          <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10 py-24">
            
            {/* Product Details */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className={`flex flex-col space-y-6 max-w-xl ${product.textColor}`}
            >
              <h4 className="font-sans text-sm tracking-widest uppercase opacity-70">Bestseller 0{index + 1}</h4>
              <h2 className="text-5xl md:text-6xl font-display font-medium leading-tight text-balance">
                {product.name}
              </h2>
              <p className="text-xl font-heading italic opacity-90">{product.tagline}</p>
              <p className="text-base md:text-lg font-sans font-light opacity-80 text-balance">
                {product.description}
              </p>
              
              {/* Ingredient Reveal Trigger (Hover/Tap) */}
              <div className="pt-8 group cursor-crosshair">
                <div className="h-[1px] w-full bg-current opacity-20 mb-6" />
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-sans text-xs tracking-widest uppercase opacity-60 mb-2">Hover for Hero Ingredient</p>
                    <h3 className="text-2xl font-display">{product.ingredient}</h3>
                  </div>
                  <span 
                    className="text-sm font-sans underline underline-offset-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 cursor-pointer"
                    onClick={() => router.push('/shop')}
                  >
                    Discover More
                  </span>
                </div>
                <div className="overflow-hidden max-h-0 group-hover:max-h-40 transition-all duration-700 ease-in-out mt-0 group-hover:mt-4">
                  <p className="font-sans font-light opacity-80">
                    {product.ingredientDesc}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Images */}
            <div className="relative aspect-square md:aspect-[4/3] lg:aspect-square w-full rounded-2xl overflow-hidden group">
              {/* Main Product Image */}
              <motion.div
                initial={{ scale: 1.05, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 z-10 transition-opacity duration-1000 ease-in-out group-hover:opacity-0"
              >
                <Image 
                  src={product.productImage}
                  alt={product.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </motion.div>

              {/* Revealed Ingredient Image */}
              <div className="absolute inset-0 z-0">
                <Image 
                  src={product.ingredientImage}
                  alt={product.ingredient}
                  fill
                  className="object-cover scale-105 group-hover:scale-100 transition-transform duration-[1.5s] ease-out"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-black/10" />
              </div>
            </div>

          </div>
        </div>
      ))}
    </section>
  );
}
