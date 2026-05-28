"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import Image from "next/image";
import { useRouter } from "next/navigation";

const MOCK_PRODUCTS = [
  {
    id: 1,
    name: "Hydra Barrier Cream",
    concern: "Dehydration",
    price: 699,
    tier: "Premium",
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 2,
    name: "Gentle Oat Cleanser",
    concern: "Sensitive",
    price: 299,
    tier: "Budget",
    image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 3,
    name: "Vitamin C Brightening Serum",
    concern: "Dullness",
    price: 799,
    tier: "Premium",
    image: "https://images.unsplash.com/photo-1599305090598-fe179d501227?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 4,
    name: "Daily Mineral SPF 30",
    concern: "Protection",
    price: 349,
    tier: "Budget",
    image: "https://images.unsplash.com/photo-1629198688000-71f23e745b6e?q=80&w=800&auto=format&fit=crop",
  },
];

export function FeaturedProducts() {
  const router = useRouter();
  return (
    <section className="py-24 md:py-32 bg-ira-beige/30">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-4xl md:text-5xl font-display text-ira-deep mb-4">Curated for You</h2>
            <p className="text-ira-deep/70 font-sans max-w-md">
              Discover our most loved formulas, designed to bridge the gap between luxury results and accessible prices.
            </p>
          </div>
          <Button variant="outline" className="hidden md:inline-flex" onClick={() => router.push('/shop')}>
            Shop All Products
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {MOCK_PRODUCTS.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group cursor-pointer"
              onClick={() => router.push('/shop')}
            >
              <div className="relative aspect-[4/5] bg-ira-white rounded-2xl overflow-hidden mb-4 shadow-sm transition-all duration-700 ease-out group-hover:shadow-md group-hover:-translate-y-1">
                <Image 
                  src={product.image} 
                  alt={product.name} 
                  fill
                  className="object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                />
                
                {/* Badges */}
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  <span className={`text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider ${
                    product.tier === "Premium" ? "bg-ira-deep text-ira-cream" : "bg-white text-ira-deep"
                  }`}>
                    {product.tier}
                  </span>
                </div>

                {/* Quick Add overlay */}
                <div className="absolute inset-x-4 bottom-4 translate-y-16 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <Button className="w-full shadow-lg">Quick Add - ₹{product.price}</Button>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-start mb-1">
                  <h3 className="font-heading font-semibold text-lg text-ira-deep group-hover:text-ira-warm-tan transition-colors">
                    {product.name}
                  </h3>
                  <span className="font-sans font-medium text-ira-deep">₹{product.price}</span>
                </div>
                <p className="text-sm text-ira-deep/60 font-sans">{product.concern}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 md:hidden flex justify-center">
          <Button variant="outline" className="w-full" onClick={() => router.push('/shop')}>
            Shop All Products
          </Button>
        </div>
      </div>
    </section>
  );
}
