"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { usePostHog } from "posthog-js/react";
import { motion } from "framer-motion";
import { useCartStore } from "@/store/useCartStore";
import { Product, products } from "@/lib/data/products";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { RestockReminder } from "@/components/shop/RestockReminder";
import { IngredientDecoder } from "@/components/shop/IngredientDecoder";
import { ProductReviews } from "@/components/shop/ProductReviews";
import { BeforeAfterSlider } from "@/components/ui/BeforeAfterSlider";

interface Props {
  product: Product;
}

export function ProductDetailClient({ product }: Props) {
  const [activeImage, setActiveImage] = useState(product.image);
  const addItem = useCartStore((state) => state.addItem);
  const posthog = usePostHog();

  useEffect(() => {
    posthog?.capture('Product Viewed', {
      product_id: product.id,
      product_name: product.name,
      product_price: product.price,
    });
  }, [product, posthog]);

  const suggestedProducts = products.filter(p => p.id !== product.id).slice(0, 2);

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      slug: product.slug,
    });
    
    posthog?.capture('Added to Cart', {
      product_id: product.id,
      product_name: product.name,
      product_price: product.price,
    });
  };

  return (
    <div className="bg-ira-cream min-h-screen pt-24 pb-24">
      <div className="container mx-auto px-6 md:px-12">
        <Breadcrumbs items={[
          { label: 'Shop', href: '/shop' },
          { label: product.name }
        ]} />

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
                sizes="(max-width: 1024px) 100vw, 50vw"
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
                  <Image src={img} alt={`Thumbnail ${i + 1}`} fill className="object-cover" sizes="96px" />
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
              <p className="text-2xl font-sans text-ira-deep mb-8">₹{product.price}</p>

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
                {product.inStock === false ? (
                  <RestockReminder />
                ) : (
                  <Button
                    variant="primary"
                    size="lg"
                    className="w-full sm:flex-1"
                    onClick={handleAddToCart}
                  >
                    Add to Cart
                  </Button>
                )}
              </div>

              {/* Ingredients Decoder */}
              <IngredientDecoder ingredients={product.ingredients} />
            </motion.div>
          </div>
        </div>

        {/* Before & After Results Section */}
        {product.beforeImage && product.afterImage && (
          <div className="mt-24 mb-12">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-display text-ira-deep mb-4">Real Results</h2>
              <p className="text-ira-deep/80 font-sans max-w-2xl mx-auto">
                See the difference our {product.name} can make. Drag the slider to compare before and after.
              </p>
            </div>
            <div className="max-w-3xl mx-auto">
              <BeforeAfterSlider 
                beforeImage={product.beforeImage} 
                afterImage={product.afterImage} 
                beforeLabel="Before"
                afterLabel="After 4 Weeks"
              />
            </div>
          </div>
        )}

        {/* Complete the Routine Section */}
        <div className="mt-24 mb-12 border-t border-ira-deep/10 pt-24">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display text-ira-deep mb-4">Complete Your Routine</h2>
            <p className="text-ira-deep/80 font-sans max-w-2xl mx-auto">
              Pair this with our other essentials for maximum results.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {suggestedProducts.map(p => (
              <Link href={`/shop/${p.slug}`} key={p.id} className="group border border-ira-deep/10 bg-white rounded-2xl p-6 hover:border-ira-deep/30 transition-colors flex gap-6 items-center">
                <div className="relative w-24 h-24 bg-ira-beige rounded-lg overflow-hidden shrink-0">
                  <Image src={p.image} alt={p.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" sizes="96px" />
                </div>
                <div>
                  <h3 className="font-display text-xl text-ira-deep mb-1">{p.name}</h3>
                  <p className="font-sans text-ira-deep/70 mb-2">₹{p.price}</p>
                  <span className="text-sm font-medium text-ira-deep underline underline-offset-4 decoration-ira-warm-tan decoration-2">Shop Now</span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Real Reviews Section */}
        <ProductReviews />
      </div>
    </div>
  );
}
