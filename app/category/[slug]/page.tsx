import type { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';
import { pageSchema, postListSchema, seoDescription, seoTitle } from '@/lib/seo';
import { ogDefaults } from '@/lib/site';
import { notFound } from 'next/navigation';
import { getBlogPosts, getBlogCategories } from '@/lib/blogs';
import { BlogArchive, topicsFromPosts } from '@/components/BlogArchive';
import { categoryInfo } from '@/lib/blog-categories';

export async function generateStaticParams() {
  const categories = await getBlogCategories();
  return categories.map((c) => ({ slug: c.slug }));
}

function categoryDescription(name: string) {
  return seoDescription(`${name} guides and articles for founders, brands and businesses in India, from the Sorta Famous team in Mumbai.`);
}

export async function generateMetadata({
  params,
}: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const categories = await getBlogCategories();
  const currentCategory = categories.find((c) => c.slug === slug);
  if (!currentCategory) return { title: 'Category Not Found' };
  
  return {
    title: seoTitle(`${currentCategory.name} Articles & Guides`),
    description: categoryInfo[currentCategory.slug]?.intro ? seoDescription(categoryInfo[currentCategory.slug].intro) : categoryDescription(currentCategory.name),
    keywords: [currentCategory.name, `${currentCategory.name} India`, `${currentCategory.name} guide`, `${currentCategory.name} Mumbai`, 'Sorta Famous blog'],
    alternates: { canonical: `/category/${currentCategory.slug}` },
    openGraph: { ...ogDefaults, url: `/category/${currentCategory.slug}`, title: `${currentCategory.name} · Sorta Famous Blog` },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const categories = await getBlogCategories();
  const currentCategory = categories.find((c) => c.slug === slug);
  if (!currentCategory) notFound();

  const { posts, totalPages, total } = await getBlogPosts({ page: 1, categoryId: currentCategory.id });
  const info = categoryInfo[currentCategory.slug];

  return (
    <BlogArchive
      eyebrow="Blog category"
      title={
        <>
          {currentCategory.name} <span className="serif-italic">guides</span>
        </>
      }
      intro={info?.intro ?? categoryDescription(currentCategory.name)}
      crumbs={[{ name: 'Home', href: '/' }, { name: 'Blog', href: '/blog' }, { name: currentCategory.name }]}
      categories={categories}
      activeCategoryId={currentCategory.id}
      posts={posts}
      totalPages={totalPages}
      totalCount={total || currentCategory.count || posts.length}
      categoryId={currentCategory.id}
      topics={topicsFromPosts(posts)}
      service={info?.service}
      schema={
        <JsonLd
          data={pageSchema({
            type: 'CollectionPage',
            path: `/category/${currentCategory.slug}`,
            name: `${currentCategory.name} articles`,
            description: categoryDescription(currentCategory.name),
            crumbs: [
              { name: 'Blog', path: '/blog' },
              { name: currentCategory.name, path: `/category/${currentCategory.slug}` },
            ],
            extra: [postListSchema(posts)],
          })}
        />
      }
    />
  );
}
