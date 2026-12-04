import type { Metadata } from 'next';
import { seoDescription, seoTitle } from '@/lib/seo';
import { notFound } from 'next/navigation';
import { getBlogPosts, getBlogCategories, getBlogTags, categoriesFromPosts } from '@/lib/blogs';
import { BlogArchive, topicsFromPosts } from '@/components/BlogArchive';
import { categoryInfo } from '@/lib/blog-categories';

export async function generateStaticParams() {
  const tags = await getBlogTags();
  return tags.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const tags = await getBlogTags();
  const currentTag = tags.find((t) => t.slug === slug);
  if (!currentTag) return { title: 'Tag Not Found' };
  
  return {
    title: seoTitle(`${currentTag.name} · Blog`),
    description: seoDescription(`Articles tagged ${currentTag.name} from the Sorta Famous team in Mumbai.`),
    keywords: [currentTag.name],
    alternates: { canonical: `/tag/${currentTag.slug}` },
    // Tag archives are thin lists that overlap the categories; keep them out
    // of the index but let crawlers follow through to the posts.
    robots: { index: false, follow: true },
  };
}

export default async function TagPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [categories, tags] = await Promise.all([getBlogCategories(), getBlogTags()]);
  const currentTag = tags.find((t) => t.slug === slug);
  if (!currentTag) notFound();

  const { posts, totalPages, total } = await getBlogPosts({ page: 1, tagId: currentTag.id });
  // The category most of these articles sit in decides the service link.
  const mainCategory = categoriesFromPosts(posts)[0];
  const info = mainCategory ? categoryInfo[mainCategory.slug] : undefined;
  const count = total || currentTag.count || posts.length;

  return (
    <BlogArchive
      eyebrow="Topic"
      title={currentTag.name}
      intro={`Guides and articles from the Sorta Famous team in Mumbai about ${currentTag.name.toLowerCase()}.`}
      crumbs={[{ name: 'Home', href: '/' }, { name: 'Blog', href: '/blog' }, { name: currentTag.name }]}
      categories={categories}
      posts={posts}
      totalPages={totalPages}
      totalCount={count}
      tagId={currentTag.id}
      topics={topicsFromPosts(posts, 14, currentTag.id)}
      service={info?.service}
    />
  );
}
