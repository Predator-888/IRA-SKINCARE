"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { useCartStore } from "@/store/useCartStore";
import { Product } from "@/lib/data/products";
import { Button } from "@/components/ui/Button";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      slug: product.slug,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="group relative flex flex-col"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link href={`/shop/${product.slug}`} className="relative aspect-[4/5] overflow-hidden bg-ira-beige rounded-md mb-4">
        {/* Primary Image */}
        <Image
          src={product.image}
          alt={product.name}
          fill
          className={`object-cover transition-opacity duration-700 ease-in-out ${isHovered ? 'opacity-0' : 'opacity-100'}`}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {/* Hover Secondary Image */}
        <Image
          src={product.hoverImage}
          alt={`${product.name} texture`}
          fill
          className={`object-cover transition-opacity duration-700 ease-in-out ${isHovered ? 'opacity-100' : 'opacity-0'}`}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2 z-10">
          <span className="bg-white/90 backdrop-blur-sm text-ira-deep text-xs font-semibold px-2 py-1 rounded-sm uppercase tracking-wider">
            {product.tier}
          </span>
          {product.concerns.length > 0 && (
            <span className="bg-ira-deep/90 text-white text-[10px] font-medium px-2 py-1 rounded-sm uppercase tracking-wider w-fit">
              {product.concerns[0]}
            </span>
          )}
        </div>

        {/* Quick Add Button - Desktop Hover */}
        <div className="absolute bottom-4 left-0 right-0 px-4 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 z-20 hidden md:block">
          <Button 
            variant="primary" 
            className="w-full bg-white text-ira-deep hover:bg-ira-deep hover:text-white"
            onClick={handleAddToCart}
          >
            Add to Cart - ₹{product.price}
          </Button>
        </div>
      </Link>

      {/* Details */}
      <Link href={`/shop/${product.slug}`} className="flex flex-col flex-1">
        <h3 className="font-display text-xl text-ira-deep mb-1">{product.name}</h3>
        <p className="text-ira-deep/70 text-sm font-sans mb-3 flex-1 line-clamp-2">{product.description}</p>
        <div className="flex items-center justify-between mt-auto">
          <span className="font-sans font-medium text-ira-deep">₹{product.price}</span>
          <button 
            onClick={handleAddToCart}
            className="md:hidden text-sm uppercase tracking-widest border-b border-ira-deep text-ira-deep pb-0.5"
          >
            Add
          </button>
        </div>
      </Link>
    </motion.div>
  );
}
