import React from 'react';
import { Leaf, ShieldCheck, Rabbit } from 'lucide-react';

const BADGES = [
  {
    icon: Rabbit,
    title: 'Cruelty-Free',
    description: 'Never tested on animals'
  },
  {
    icon: Leaf,
    title: 'Vegan Formula',
    description: '100% plant-based ingredients'
  },
  {
    icon: ShieldCheck,
    title: 'Dermatologist Tested',
    description: 'Safe for all skin types'
  }
];

export function TrustBadges() {
  return (
    <section className="py-16 bg-ira-white">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {BADGES.map((badge, index) => (
            <div key={index} className="flex flex-col items-center text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-ira-cream flex items-center justify-center text-ira-sage">
                <badge.icon size={32} strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="font-display text-xl text-ira-deep mb-2">{badge.title}</h3>
                <p className="font-sans text-sm text-ira-deep/70">{badge.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
