"use client";
import { useState } from "react";
import { ChevronDown, ChevronUp, Info } from "lucide-react";

interface Props {
  ingredients: string[];
}

const ingredientDatabase: Record<string, { description: string, safeFor: string }> = {
  'Hyaluronic Acid': { description: 'A powerful humectant that draws moisture into the skin, holding up to 1000x its weight in water.', safeFor: 'All skin types' },
  'Ceramides': { description: 'Lipids that form the skin barrier and help retain moisture. Essential for protecting against environmental aggressors.', safeFor: 'Dry, Sensitive skin' },
  'Glycerin': { description: 'A natural compound that hydrates the outer layer of the skin, improves skin barrier function and protects against skin irritants.', safeFor: 'All skin types' },
  'Aloe Vera': { description: 'A plant extract with soothing, anti-inflammatory, and moisturizing properties.', safeFor: 'Sensitive, Sun-exposed skin' },
  'Salicylic Acid': { description: 'A beta hydroxy acid (BHA) that exfoliates inside the pore to clear out congestion and reduce breakouts.', safeFor: 'Oily, Acne-prone skin' },
  'Tea Tree Extract': { description: 'A natural antibacterial and anti-inflammatory ingredient that helps treat acne.', safeFor: 'Acne-prone skin' },
  'Niacinamide': { description: 'Vitamin B3. Helps visibly minimize enlarged pores, tighten lax pores, improve uneven skin tone, and soften fine lines.', safeFor: 'All skin types' },
  'Squalane': { description: 'A highly refined botanical lipid that mimics skin\'s natural oils to hydrate and lock in moisture.', safeFor: 'All skin types' },
  'Centella Asiatica': { description: 'Also known as Cica or Tiger Grass. Rich in amino acids, it soothes compromised skin and promotes healing.', safeFor: 'Sensitive, Redness-prone skin' },
  'Colloidal Oatmeal': { description: 'Finely ground oats that bind to the skin and form a protective barrier, locking in moisture and easing inflammation.', safeFor: 'Eczema, Dry skin' },
  'Zinc Oxide': { description: 'A mineral sunscreen filter that protects against broad-spectrum UVA and UVB rays.', safeFor: 'All skin types, Sensitive skin' },
  'Titanium Dioxide': { description: 'A mineral sunscreen ingredient that reflects UV light, preventing sun damage.', safeFor: 'All skin types' },
  'Vitamin E': { description: 'A potent antioxidant that protects the skin from free radicals and helps to strengthen the skin barrier.', safeFor: 'Dry, Aging skin' },
  'Retinol': { description: 'A derivative of Vitamin A that promotes cell turnover, reduces fine lines, and improves skin texture.', safeFor: 'Aging, Texture-prone skin (Use with caution for sensitive)' },
  'Rosehip Oil': { description: 'Rich in essential fatty acids and vitamins A & C. Helps hydrate, brighten, and boost collagen formation.', safeFor: 'Dry, Aging skin' },
  'Rose Water': { description: 'A fragrant floral water that hydrates, balances, and soothes the skin while reducing temporary redness.', safeFor: 'Sensitive, Dry skin' },
  'Chamomile Extract': { description: 'A soothing botanical extract known for its anti-inflammatory and calming properties.', safeFor: 'Sensitive, Irritated skin' },
  'Panthenol': { description: 'Pro-Vitamin B5. A humectant that attracts and holds moisture, while also soothing and protecting the skin barrier.', safeFor: 'All skin types' }
};

export function IngredientDecoder({ ingredients }: Props) {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  return (
    <div className="mt-12">
      <div className="flex items-center gap-2 mb-4">
        <h3 className="font-display text-2xl text-ira-deep">Ingredient Decoder</h3>
        <Info size={18} className="text-ira-deep/50" />
      </div>
      <p className="text-sm font-sans text-ira-deep/60 mb-6">Click on any ingredient to see what it does and why we included it.</p>
      
      <div className="space-y-3">
        {ingredients.map((ing, idx) => {
          const isExpanded = expandedIndex === idx;
          const details = ingredientDatabase[ing] || { description: 'A core component selected for its skin-enhancing properties.', safeFor: 'Tested safe for cosmetic use.' };
          
          return (
            <div key={ing} className="border border-ira-deep/10 rounded-lg overflow-hidden bg-white/50">
              <button 
                className="w-full flex items-center justify-between p-4 text-left hover:bg-ira-beige/20 transition-colors"
                onClick={() => setExpandedIndex(isExpanded ? null : idx)}
              >
                <span className="font-sans font-medium text-ira-deep">{ing}</span>
                {isExpanded ? <ChevronUp size={16} className="text-ira-deep/60" /> : <ChevronDown size={16} className="text-ira-deep/60" />}
              </button>
              
              {isExpanded && (
                <div className="p-4 pt-0 border-t border-ira-deep/5 bg-ira-beige/10">
                  <p className="font-sans text-sm text-ira-deep/80 mt-3 mb-2 leading-relaxed">{details.description}</p>
                  <p className="font-sans text-xs text-ira-deep/60"><span className="font-medium text-ira-deep/80">Best for:</span> {details.safeFor}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
