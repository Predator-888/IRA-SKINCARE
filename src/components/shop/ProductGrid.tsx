"use client";

import { useState, useMemo } from "react";
import { ProductCard } from "./ProductCard";
import { products } from "@/lib/data/products";
import { motion } from "framer-motion";

type FilterState = {
  searchQuery: string;
  tier: string;
  concern: string;
  skinType: string;
};

export function ProductGrid() {
  const [filters, setFilters] = useState<FilterState>({
    searchQuery: '',
    tier: 'All',
    concern: 'All',
    skinType: 'All',
  });

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      if (filters.searchQuery && !p.name.toLowerCase().includes(filters.searchQuery.toLowerCase()) && !p.concerns.some(c => c.toLowerCase().includes(filters.searchQuery.toLowerCase())) && !p.ingredients.some(i => i.toLowerCase().includes(filters.searchQuery.toLowerCase()))) return false;
      if (filters.tier !== 'All' && p.tier !== filters.tier) return false;
      if (filters.concern !== 'All' && !p.concerns.includes(filters.concern as never)) return false;
      if (filters.skinType !== 'All' && !p.skinType.includes(filters.skinType as never) && !p.skinType.includes('All')) return false;
      return true;
    });
  }, [filters]);

  const tiers = ['All', 'Premium', 'Budget'];
  const concerns = ['All', 'Acne', 'Aging', 'Texture', 'Dryness', 'Redness'];
  const skinTypes = ['All', 'Oily', 'Dry', 'Combination', 'Sensitive'];

  return (
    <div className="flex flex-col md:flex-row gap-8">
      {/* Sidebar Filters */}
      <aside className="w-full md:w-64 shrink-0">
        <div className="sticky top-24 space-y-8">
          <div>
            <div className="mb-6 relative">
              <input
                type="text"
                placeholder="Search products, ingredients..."
                value={filters.searchQuery}
                onChange={(e) => setFilters(prev => ({ ...prev, searchQuery: e.target.value }))}
                className="w-full bg-white border border-ira-deep/10 rounded-full px-4 py-2 text-sm text-ira-deep focus:outline-none focus:border-ira-deep/30"
              />
            </div>
            <h3 className="font-display text-lg text-ira-deep mb-4 border-b border-ira-deep/10 pb-2">Category</h3>
            <div className="space-y-2">
              {tiers.map((tier) => (
                <label key={tier} className="flex items-center gap-2 cursor-pointer group">
                  <input 
                    type="radio" 
                    name="tier"
                    value={tier}
                    checked={filters.tier === tier}
                    onChange={(e) => setFilters(prev => ({ ...prev, tier: e.target.value }))}
                    className="accent-ira-deep"
                  />
                  <span className={`text-sm ${filters.tier === tier ? 'text-ira-deep font-medium' : 'text-ira-deep/70 group-hover:text-ira-deep'}`}>
                    {tier}
                  </span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-display text-lg text-ira-deep mb-4 border-b border-ira-deep/10 pb-2">Concern</h3>
            <div className="space-y-2">
              {concerns.map((c) => (
                <label key={c} className="flex items-center gap-2 cursor-pointer group">
                  <input 
                    type="radio" 
                    name="concern"
                    value={c}
                    checked={filters.concern === c}
                    onChange={(e) => setFilters(prev => ({ ...prev, concern: e.target.value }))}
                    className="accent-ira-deep"
                  />
                  <span className={`text-sm ${filters.concern === c ? 'text-ira-deep font-medium' : 'text-ira-deep/70 group-hover:text-ira-deep'}`}>
                    {c}
                  </span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-display text-lg text-ira-deep mb-4 border-b border-ira-deep/10 pb-2">Skin Type</h3>
            <div className="space-y-2">
              {skinTypes.map((s) => (
                <label key={s} className="flex items-center gap-2 cursor-pointer group">
                  <input 
                    type="radio" 
                    name="skinType"
                    value={s}
                    checked={filters.skinType === s}
                    onChange={(e) => setFilters(prev => ({ ...prev, skinType: e.target.value }))}
                    className="accent-ira-deep"
                  />
                  <span className={`text-sm ${filters.skinType === s ? 'text-ira-deep font-medium' : 'text-ira-deep/70 group-hover:text-ira-deep'}`}>
                    {s}
                  </span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </aside>

      {/* Grid */}
      <div className="flex-1">
        <div className="mb-6 flex justify-between items-center text-sm text-ira-deep/70">
          <span>Showing {filteredProducts.length} results</span>
        </div>
        
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-24 text-center bg-ira-beige/30 rounded-lg"
          >
            <p className="text-ira-deep font-display text-2xl mb-2">No products found</p>
            <p className="text-ira-deep/60 mb-6 font-sans">Try adjusting your filters to see more results.</p>
            <button 
              onClick={() => setFilters({ searchQuery: '', tier: 'All', concern: 'All', skinType: 'All' })}
              className="text-sm uppercase tracking-widest border-b border-ira-deep pb-1 text-ira-deep"
            >
              Clear Filters
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
