import { ProductGrid } from "@/components/shop/ProductGrid";

export const metadata = {
  title: "Shop All Skincare | IRA SKINCARE",
  description: "Explore our premium and budget-friendly skincare collection.",
};

export default function ShopPage() {
  return (
    <div className="bg-ira-cream min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-6 md:px-12">
        <header className="mb-16 md:mb-24 text-center max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-display text-ira-deep mb-6">Curated for Your Skin.</h1>
          <p className="text-lg text-ira-deep/80 font-sans font-light">
            Whether you are looking for our premium luxury line or accessible daily essentials, find the perfect formula for your unique concerns.
          </p>
        </header>
        
        <ProductGrid />
      </div>
    </div>
  );
}
