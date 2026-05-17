import React from 'react';

const PRESS_LOGOS = [
  { name: "Vogue", url: "VOGUE" },
  { name: "Allure", url: "allure" },
  { name: "Harper's Bazaar", url: "BAZAAR" },
  { name: "Elle", url: "ELLE" },
  { name: "GQ", url: "GQ" },
];

export function PressBar() {
  return (
    <section className="py-12 border-y border-ira-beige bg-ira-cream overflow-hidden relative">
      <div className="absolute inset-0 z-10 pointer-events-none" />
      <div className="text-center mb-6">
        <span className="text-xs font-sans tracking-[0.2em] uppercase text-ira-deep/60">
          As Seen In
        </span>
      </div>
      <div className="flex space-x-16 animate-marquee whitespace-nowrap">
        {/* We render it twice to create an infinite loop effect */}
        {[...PRESS_LOGOS, ...PRESS_LOGOS].map((logo, index) => (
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
