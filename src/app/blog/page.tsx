import { client, urlFor, isSanityConfigured } from "@/sanity/client";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export const revalidate = 60; // Revalidate every minute

export const metadata = {
  title: "The Journal | IRA SKINCARE",
  description: "Read our latest articles on skincare science, routines, and wellness.",
};

async function getCategories() {
  if (!isSanityConfigured) return [];

  const query = `*[_type == "category"] | order(title asc) {
    _id,
    title,
    "slug": slug.current
  }`;
  try {
    return await client.fetch(query);
  } catch (error) {
    console.warn("Failed to fetch Sanity categories", error instanceof Error ? error.message : error);
    return [];
  }
}

async function getPosts(categorySlug?: string) {
  if (!isSanityConfigured) return [];

  let query = `*[_type == "post"] | order(publishedAt desc) {
    _id,
    title,
    slug,
    mainImage,
    excerpt,
    publishedAt,
    categories[]->{
      title,
      "slug": slug.current
    }
  }`;
  
  if (categorySlug) {
    query = `*[_type == "post" && $categorySlug in categories[]->slug.current] | order(publishedAt desc) {
      _id,
      title,
      slug,
      mainImage,
      excerpt,
      publishedAt,
      categories[]->{
        title,
        "slug": slug.current
      }
    }`;
  }
  
  try {
    return await client.fetch(query, categorySlug ? { categorySlug } : {});
  } catch (error) {
    console.warn("Failed to fetch Sanity posts", error instanceof Error ? error.message : error);
    return [];
  }
}

export default async function BlogPage({ searchParams }: { searchParams: { category?: string } }) {
  const selectedCategory = searchParams.category || "";
  const [posts, categories] = await Promise.all([
    getPosts(selectedCategory),
    getCategories()
  ]);

  return (
    <main className="min-h-screen pt-32 pb-24 bg-ira-cream">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-12">
          <h1 className="font-display text-5xl md:text-6xl text-ira-deep mb-4">The Journal</h1>
          <p className="font-sans text-ira-deep/70 max-w-xl mx-auto mb-8">
            Deep dives into skincare science, expert advice, and community stories.
          </p>
          
          {/* Category Filter */}
          {categories && categories.length > 0 && (
            <div className="flex flex-wrap justify-center gap-3">
              <Link
                href="/blog"
                className={`px-6 py-2 rounded-full font-sans text-sm transition-colors border ${
                  selectedCategory === ""
                    ? "bg-ira-deep text-white border-ira-deep"
                    : "bg-white text-ira-deep border-ira-deep/20 hover:border-ira-deep/50"
                }`}
              >
                All
              </Link>
              {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
              {categories.map((category: any) => (
                <Link
                  key={category._id}
                  href={`/blog?category=${category.slug}`}
                  className={`px-6 py-2 rounded-full font-sans text-sm transition-colors border ${
                    selectedCategory === category.slug
                      ? "bg-ira-deep text-white border-ira-deep"
                      : "bg-white text-ira-deep border-ira-deep/20 hover:border-ira-deep/50"
                  }`}
                >
                  {category.title}
                </Link>
              ))}
            </div>
          )}
        </div>

        {posts.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl shadow-sm border border-ira-deep/5">
            <h2 className="font-display text-2xl text-ira-deep mb-2">No Articles Found</h2>
            <p className="font-sans text-ira-deep/60">We couldn&apos;t find any articles for this category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
            {posts.map((post: any) => (
              <Link 
                href={`/blog/${post.slug.current}`} 
                key={post._id}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-ira-deep/5 flex flex-col"
              >
                <div className="relative h-64 w-full bg-ira-beige overflow-hidden">
                  {post.mainImage ? (
                    <Image
                      src={urlFor(post.mainImage).width(800).height(600).url()}
                      alt={post.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-ira-deep/20 font-display">
                      IRA
                    </div>
                  )}
                  {post.categories && post.categories.length > 0 && (
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-sans tracking-wide text-ira-deep z-10">
                      {post.categories[0].title}
                    </div>
                  )}
                </div>
                
                <div className="p-8 flex-1 flex flex-col">
                  <span className="text-xs font-sans tracking-widest text-ira-deep/50 uppercase mb-3 block">
                    {new Date(post.publishedAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                  </span>
                  <h2 className="font-display text-2xl text-ira-deep mb-3 group-hover:text-ira-warm-tan transition-colors">
                    {post.title}
                  </h2>
                  <p className="font-sans text-ira-deep/70 mb-6 flex-1 line-clamp-3">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center text-sm font-sans font-medium text-ira-deep group-hover:text-ira-warm-tan transition-colors">
                    Read Article <ArrowRight size={16} className="ml-2" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
