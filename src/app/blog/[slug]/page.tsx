import Image from "next/image";

import { notFound } from "next/navigation";
import { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { blogs } from "@/lib/data/blogs";

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = blogs.find(p => p.slug === params.slug);
  if (!post) {
    return {};
  }
  return {
    title: `${post.title} | The Journal | IRA SKINCARE`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [{ url: post.mainImage }],
    },
  };
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = blogs.find(p => p.slug === params.slug);

  if (!post) {
    notFound();
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    image: [post.mainImage],
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    author: {
      '@type': 'Person',
      name: 'IRA Editorial Team',
    },
    description: post.excerpt,
  };

  // Very simple markdown parser for bold, italics, links, headers, and bullets
  const renderMarkdown = (text: string) => {
    let html = text
      .replace(/^### (.*$)/gim, '<h3 class="font-display text-2xl text-ira-deep mt-8 mb-4">$1</h3>')
      .replace(/^## (.*$)/gim, '<h2 class="font-display text-3xl text-ira-deep mt-12 mb-4">$1</h2>')
      .replace(/^# (.*$)/gim, '<h1 class="font-display text-4xl text-ira-deep mt-16 mb-6">$1</h1>')
      .replace(/\*\*(.*)\*\*/gim, '<strong>$1</strong>')
      .replace(/\*(.*)\*/gim, '<em>$1</em>')
      .replace(/^\* (.*$)/gim, '<li class="ml-6 list-disc mb-2">$1</li>')
      .replace(/\n\n/g, '</p><p class="font-sans text-lg text-ira-deep/80 leading-relaxed mb-6">');
    
    html = `<p class="font-sans text-lg text-ira-deep/80 leading-relaxed mb-6">${html}</p>`;
    // wrap li tags in ul
    html = html.replace(/(<li[\s\S]*?>[\s\S]*?<\/li>)/g, '<ul class="mb-6">$1</ul>');

    return html;
  };

  return (
    <main className="min-h-screen pt-32 pb-24 bg-ira-cream">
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
            By <span className="font-medium text-ira-deep">IRA Editorial Team</span>
          </p>
        </header>

        {/* Main Image */}
        {post.mainImage && (
          <div className="relative w-full h-[400px] md:h-[600px] mb-16 rounded-3xl overflow-hidden shadow-2xl shadow-ira-deep/10">
            <Image
              src={post.mainImage}
              alt={post.title}
              fill
              className="object-cover"
              priority
            />
          </div>
        )}

        {/* Content */}
        <div className="prose prose-lg prose-ira max-w-3xl mx-auto">
          {post.content ? (
            <div dangerouslySetInnerHTML={{ __html: renderMarkdown(post.content) }} />
          ) : (
            <p className="font-sans text-ira-deep/60 italic text-center">Content missing.</p>
          )}
        </div>
      </article>
    </main>
  );
}
