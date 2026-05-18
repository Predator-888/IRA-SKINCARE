import React from 'react';

const TRUST_BADGES = [
  { name: "Cruelty-Free", url: "CRUELTY-FREE" },
  { name: "Dermatologist Tested", url: "DERMATOLOGIST TESTED" },
  { name: "Vegan Formula", url: "VEGAN FORMULA" },
  { name: "Eco Packaging", url: "ECO PACKAGING" },
  { name: "Sulfate Free", url: "SULFATE FREE" },
];

export function PressBar() {
  return (
    <section className="py-12 border-y border-ira-beige bg-ira-cream overflow-hidden relative">
      <div className="absolute inset-0 z-10 pointer-events-none" />
      <div className="text-center mb-6">
        <span className="text-xs font-sans tracking-[0.2em] uppercase text-ira-deep/60">
          Our Commitment
        </span>
      </div>
      <div className="flex space-x-16 animate-marquee whitespace-nowrap">
        {/* We render it twice to create an infinite loop effect */}
        {[...TRUST_BADGES, ...TRUST_BADGES].map((logo, index) => (
          <span 
            key={index} 
            className="text-2xl font-display font-medium text-ira-deep/40 px-8"
          >
            {logo.url}
          </span>
        ))}
      </div>
    </section>
  );
}
