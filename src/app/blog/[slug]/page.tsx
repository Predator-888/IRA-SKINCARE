import { client, urlFor, isSanityConfigured } from "@/sanity/client";
import Image from "next/image";
import Link from "next/link";
import { PortableText } from '@portabletext/react';
import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const revalidate = 60;

async function getPost(slug: string) {
  if (!isSanityConfigured) return null;

  const query = `*[_type == "post" && slug.current == $slug][0]`;
  try {
    return await client.fetch(query, { slug });
  } catch (error) {
    console.warn("Failed to fetch Sanity post", error instanceof Error ? error.message : error);
    return null;
  }
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = await getPost(params.slug);
  if (!post) {
    return {};
  }
  return {
    title: `${post.title} | The Journal | IRA SKINCARE`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: post.mainImage ? [{ url: urlFor(post.mainImage).width(1200).height(630).url() }] : [],
    },
  };
}

// Custom components for rendering PortableText
const ptComponents = {
  types: {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    image: ({ value }: any) => {
      if (!value?.asset?._ref) {
        return null;
      }
      return (
        <div className="relative w-full h-[400px] md:h-[600px] my-12 rounded-2xl overflow-hidden shadow-lg">
          <Image
            src={urlFor(value).url()}
            alt={value.alt || 'Blog image'}
            fill
            className="object-cover"
          />
        </div>
      );
    },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    productCTA: ({ value }: any) => {
      if (!value) return null;
      return (
        <div className="my-12 p-8 rounded-3xl bg-white border border-ira-deep/10 shadow-lg flex flex-col md:flex-row items-center gap-8 group">
          {value.image && (
            <div className="relative w-32 h-32 md:w-48 md:h-48 shrink-0 rounded-2xl overflow-hidden bg-ira-beige border border-ira-deep/5">
              <Image 
                src={urlFor(value.image).width(400).height(400).url()} 
                alt={value.productName || 'Product'} 
                fill 
                className="object-cover group-hover:scale-105 transition-transform duration-500" 
              />
            </div>
          )}
          <div className="flex-1 text-center md:text-left">
            <h3 className="font-display text-2xl text-ira-deep mb-2">{value.productName}</h3>
            <p className="font-sans text-ira-deep/70 mb-6 text-sm">Recommended by our experts for your routine.</p>
            <Link 
              href={value.link || '/shop'} 
              className="inline-block px-8 py-3 bg-ira-deep text-white font-sans text-sm rounded-full hover:bg-ira-warm-tan transition-colors"
            >
              {value.buttonText || 'Shop Now'}
            </Link>
          </div>
        </div>
      );
    }
  },
  block: {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    h1: ({children}: any) => <h1 className="font-display text-4xl md:text-5xl text-ira-deep mt-16 mb-6">{children}</h1>,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    h2: ({children}: any) => <h2 className="font-display text-3xl text-ira-deep mt-12 mb-4">{children}</h2>,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    h3: ({children}: any) => <h3 className="font-display text-2xl text-ira-deep mt-8 mb-4">{children}</h3>,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    normal: ({children}: any) => <p className="font-sans text-lg text-ira-deep/80 leading-relaxed mb-6">{children}</p>,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    blockquote: ({children}: any) => <blockquote className="border-l-4 border-ira-deep pl-6 py-2 my-8 italic font-sans text-xl text-ira-deep/70 bg-ira-beige/20">{children}</blockquote>,
  },
};

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = await getPost(params.slug);

  if (!post) {
    notFound();
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    image: post.mainImage ? [urlFor(post.mainImage).url()] : [],
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    author: {
      '@type': 'Person',
      name: post.author || 'IRA Editorial Team',
    },
    description: post.excerpt,
  };

  return (
    <main className="min-h-screen pt-32 pb-24 bg-ira-cream">
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      
      <article className="container mx-auto px-6 md:px-12 max-w-4xl">
        
        <div className="mb-12">
          <Breadcrumbs items={[
            { label: 'Journal', href: '/blog' },
            { label: post.title }
          ]} />
        </div>

        {/* Header */}
        <header className="mb-16 text-center">
          <span className="text-sm font-sans tracking-widest text-ira-deep/50 uppercase mb-4 block">
            {new Date(post.publishedAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
          </span>
          <h1 className="font-display text-4xl md:text-6xl text-ira-deep mb-8 leading-tight">
            {post.title}
          </h1>
          <p className="font-sans text-ira-deep/60 text-sm">
            By <span className="font-medium text-ira-deep">{post.author || 'IRA Editorial Team'}</span>
          </p>
        </header>

        {/* Main Image */}
        {post.mainImage && (
          <div className="relative w-full h-[400px] md:h-[600px] mb-16 rounded-3xl overflow-hidden shadow-2xl shadow-ira-deep/10">
            <Image
              src={urlFor(post.mainImage).width(1600).height(900).url()}
              alt={post.title}
              fill
              className="object-cover"
              priority
            />
          </div>
        )}

        {/* Content */}
        <div className="prose prose-lg prose-ira max-w-3xl mx-auto">
          {post.body ? (
            <PortableText value={post.body} components={ptComponents} />
          ) : (
            <p className="font-sans text-ira-deep/60 italic text-center">Content missing.</p>
          )}
        </div>
      </article>
    </main>
  );
}
