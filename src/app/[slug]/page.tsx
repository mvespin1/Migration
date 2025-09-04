import type { Metadata } from 'next';
import Link from 'next/link';
import contentfulClient from '../../lib/contentfulClient';
import Article from '../../components/blocks/Article';
import BlockRenderer from '../../components/renderers/BlockRenderer';
import { registerBlock } from '../../components/renderers/registry';
import ArticleContent from '../../components/blocks/ArticleContent';
import AsideBlock from '../../components/blocks/AsideBlock';
import CodeBlock from '../../components/blocks/CodeBlock';
import CodeTabsBlock from '../../components/blocks/CodeTabsBlock';
import CountryContentBlock from '../../components/blocks/CountryContentBlock';
import GuideLinkBlock from '../../components/blocks/GuideLinkBlock';
import IntroLinkBlock from '../../components/blocks/IntroLinkBlock';
import NextStepBlock from '../../components/blocks/NextStepBlock';

registerBlock('article', Article as any);
registerBlock('articleContent', ArticleContent as any);
registerBlock('asideBlock', AsideBlock as any);
registerBlock('codeBlock', CodeBlock as any);
registerBlock('codeTabsBlock', CodeTabsBlock as any);
registerBlock('countryContentBlock', CountryContentBlock as any);
registerBlock('guideLinkBlock', GuideLinkBlock as any);
registerBlock('introLinkBlock', IntroLinkBlock as any);
registerBlock('nextStepBlock', NextStepBlock as any);

type Params = { params: { slug: string } };

export const revalidate = 60;

export async function generateStaticParams() {
  const entries = await contentfulClient.getEntries({
    content_type: 'article',
    select: ['fields.slug'].join(','),
    limit: 1000,
  } as any);
  return entries.items
    .map((e: any) => e.fields?.slug)
    .filter(Boolean)
    .map((slug: string) => ({ slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const res = await contentfulClient.getEntries({
    content_type: 'article',
    'fields.slug': slug,
    limit: 1,
  } as any);
  const item = res.items[0] as any;
  const title = item?.fields?.title ?? 'Artículo';
  const description = item?.fields?.subtitle ?? 'Contenido';
  return { title, description };
}

export default async function ArticlePage({ params }: Params) {
  const { slug } = await params;
  const res = await contentfulClient.getEntries({
    content_type: 'article',
    'fields.slug': slug,
    include: 2,
    limit: 1,
  } as any);
  const article = res.items[0] as any;
  if (!article) {
    return (
      <div className="container mx-auto p-4">
        <p className="text-gray-600">No encontrado</p>
        <Link className="text-blue-600 underline" href="/">Volver</Link>
      </div>
    );
  }

  const contentItems = (article.fields?.content ?? []) as any[];

  return (
    <div className="max-w-4xl mx-auto">
      {/* Breadcrumb */}
      <nav className="mb-6">
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <Link href="/" className="hover:text-gray-700">Inicio</Link>
          <span>/</span>
          <span className="text-gray-900">{article.fields?.title}</span>
        </div>
      </nav>
      
      <Article title={article.fields?.title} subtitle={article.fields?.subtitle} />
      <BlockRenderer items={contentItems} />
    </div>
  );
}

