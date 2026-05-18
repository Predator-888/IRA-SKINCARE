export interface BlogPost {
  _id: string;
  title: string;
  slug: string;
  mainImage: string;
  excerpt: string;
  publishedAt: string;
  content: string;
  categories: { title: string; slug: string }[];
}

export const blogs: BlogPost[] = [
  {
    _id: "blog_1",
    title: "The Ultimate Hydration Duo: Hyaluronic Acid & Centella Asiatica",
    slug: "ultimate-hydration-duo-hyaluronic-acid-centella",
    mainImage: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&q=80&w=1200",
    excerpt: "Discover why combining Hyaluronic Acid and Centella Asiatica is the secret to plump, deeply hydrated, and calm skin.",
    publishedAt: "2026-05-17T00:00:00.000Z",
    categories: [{ title: "Ingredients", slug: "ingredients" }, { title: "Science", slug: "science" }],
    content: `
Hyaluronic acid and Centella Asiatica are both highly regarded in skincare for their ability to improve skin health, offering complimentary benefits that make them a powerhouse duo.

### Hyaluronic Acid: The Hydration Powerhouse

Hyaluronic acid (HA) is a naturally occurring molecule in the skin known for its incredible ability to bind and retain water.

* **Intense Hydration:** HA acts as a humectant, drawing moisture from the environment into the skin. It can hold up to 1,000 times its weight in water, helping replenish moisture and maintain natural balance.
* **Plumping & Anti-Aging:** By deeply hydrating, HA "plumps" the cells, reducing the appearance of fine lines and wrinkles.
* **Universal Compatibility:** It is lightweight, non-comedogenic, and suitable for all skin types, including oily and sensitive skin.

### Centella Asiatica: The Soothing Healer

Often referred to as "Cica" or "Tiger Grass," Centella Asiatica is a botanical extract celebrated for its calming and restorative properties.

* **Calms Irritation:** It is highly effective at soothing sensitive, reactive, or inflamed skin.
* **Skin Barrier Repair:** Centella helps strengthen the skin's protective barrier, making it more resilient against environmental stressors.
* **Promotes Healing:** Known for its wound-healing abilities, it supports the skin’s natural recovery process, particularly beneficial for compromised skin.

**The Perfect Match:** When used together, Hyaluronic Acid provides the deep hydration your skin craves, while Centella Asiatica locks it in and soothes any underlying inflammation. It's the ultimate combination for a healthy, radiant complexion.
    `
  },
  {
    _id: "blog_2",
    title: "Niacinamide: The Multi-Tasking Miracle Ingredient",
    slug: "niacinamide-multi-tasking-miracle",
    mainImage: "https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&q=80&w=1200",
    excerpt: "From minimizing pores to evening out skin tone, learn why Niacinamide deserves a permanent spot in your routine.",
    publishedAt: "2026-05-15T00:00:00.000Z",
    categories: [{ title: "Ingredients", slug: "ingredients" }],
    content: `
If there's one ingredient that truly does it all, it's Niacinamide. Also known as Vitamin B3, this versatile active is a crowd favorite in the dermatology world.

### What Does Niacinamide Do?

* **Minimizes Pore Appearance:** Niacinamide helps normalize the pore lining, preventing debris buildup and effectively reducing pore size over time.
* **Regulates Sebum Production:** It helps balance oil production, making it an excellent choice for oily and combination skin types.
* **Fades Dark Spots:** By inhibiting the transfer of melanin to the skin's surface, it helps fade hyperpigmentation and evens out skin tone.
* **Strengthens the Barrier:** It boosts ceramide production, which strengthens the lipid barrier, retaining moisture and keeping irritants out.

### How to Use It

Niacinamide is incredibly stable and plays well with almost every other skincare ingredient, including Retinol, Vitamin C, and AHAs/BHAs. Look for concentrations between 2% and 10% for optimal results without irritation.
    `
  }
];

export const blogCategories = [
  { _id: "cat_1", title: "Ingredients", slug: "ingredients" },
  { _id: "cat_2", title: "Science", slug: "science" },
  { _id: "cat_3", title: "Routines", slug: "routines" },
];
