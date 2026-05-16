"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";
import { useCartStore } from "@/store/useCartStore";
import { Product } from "@/lib/data/products";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface Props {
  product: Product;
}

export function ProductDetailClient({ product }: Props) {
  const [activeImage, setActiveImage] = useState(product.image);
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      slug: product.slug,
    });
  };

  return (
    <div className="bg-ira-cream min-h-screen pt-24 pb-24">
      <div className="container mx-auto px-6 md:px-12">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-ira-deep/60 mb-10 font-sans">
          <Link href="/shop" className="hover:text-ira-deep transition-colors">Shop</Link>
          <ChevronRight size={14} />
          <span className="text-ira-deep font-medium">{product.name}</span>
        </nav>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-24">
          {/* Image Section */}
          <div className="lg:w-1/2 flex flex-col gap-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="relative aspect-square md:aspect-[4/5] bg-ira-beige rounded-lg overflow-hidden group cursor-zoom-in"
            >
              <Image
                src={activeImage}
                alt={product.name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                priority
              />
            </motion.div>
            <div className="flex gap-4">
              {[product.image, product.hoverImage].map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(img)}
                  className={`relative w-24 h-24 rounded-md overflow-hidden border-2 transition-all ${activeImage === img ? 'border-ira-deep' : 'border-transparent opacity-60 hover:opacity-100'}`}
                >
                  <Image src={img} alt={`Thumbnail ${i+1}`} fill className="object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Details Section */}
          <div className="lg:w-1/2 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="bg-ira-beige text-ira-deep text-xs font-semibold px-2 py-1 rounded-sm uppercase tracking-wider">
                  {product.tier}
                </span>
                {product.concerns.map(c => (
                  <span key={c} className="bg-ira-deep/10 text-ira-deep text-xs font-medium px-2 py-1 rounded-sm uppercase tracking-wider">
                    {c}
                  </span>
                ))}
              </div>

              <h1 className="text-4xl md:text-5xl font-display text-ira-deep mb-4">{product.name}</h1>
              <p className="text-2xl font-sans text-ira-deep mb-8">${product.price}</p>
              
              <div className="mb-8 border-t border-b border-ira-deep/10 py-6">
                <p className="text-ira-deep/80 font-sans leading-relaxed text-lg mb-6">
                  {product.description}
                </p>
                
                <div className="bg-ira-deep/5 p-4 rounded-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <span className="text-sm font-medium text-ira-deep">Not sure if this is for you?</span>
                  <Link href="/skin-ai">
                    <Button variant="outline" className="text-xs py-1.5 px-3 h-auto">Scan Your Skin</Button>
                  </Link>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <Button 
                  variant="primary" 
                  size="lg" 
                  className="w-full sm:flex-1"
                  onClick={handleAddToCart}
                >
                  Add to Cart
                </Button>
              </div>

              {/* Ingredients Accordion */}
              <div>
                <h3 className="font-display text-xl text-ira-deep mb-4 border-b border-ira-deep/10 pb-2">Key Ingredients</h3>
                <ul className="space-y-3">
                  {product.ingredients.map((ing) => (
                    <li key={ing} className="flex items-center gap-3 text-ira-deep/80 font-sans">
                      <div className="w-1.5 h-1.5 rounded-full bg-ira-warm-tan" />
                      {ing}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
