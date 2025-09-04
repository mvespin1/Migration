import type { Metadata } from 'next';
import Link from 'next/link';
import contentfulClient from '../../../lib/contentfulClient';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BookOpenIcon, ArrowRightIcon, FolderIcon } from "lucide-react";

type Params = { params: { slug: string } };

export const revalidate = 60;

export async function generateStaticParams() {
  const entries = await contentfulClient.getEntries({
    content_type: 'category',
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
    content_type: 'category',
    'fields.slug': slug,
    limit: 1,
  } as any);
  const item = res.items[0] as any;
  const title = item?.fields?.title ?? 'Categoría';
  const description = item?.fields?.subtitle ?? 'Contenido de categoría';
  return { 
    title: `${title} - Kushki Docs`,
    description 
  };
}

export default async function CategoryPage({ params }: Params) {
  const { slug } = await params;
  const res = await contentfulClient.getEntries({
    content_type: 'category',
    'fields.slug': slug,
    include: 2,
    limit: 1,
  } as any);
  
  const category = res.items[0] as any;
  
  if (!category) {
    return (
      <div className="max-w-4xl mx-auto">
        <Card>
          <CardContent className="p-8 text-center">
            <h1 className="text-2xl font-semibold mb-2 text-gray-800">Categoría no encontrada</h1>
            <p className="text-gray-600 mb-4">La categoría que buscas no existe o no está disponible.</p>
            <Link href="/">
              <Button variant="outline">Volver al inicio</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  const { title, subtitle, articles, subCategories } = category.fields;

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header de la categoría */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-4">
          <FolderIcon className="h-8 w-8 text-blue-600" />
          <h1 className="text-4xl font-bold text-gray-900">{title}</h1>
        </div>
        {subtitle && (
          <p className="text-xl text-gray-600">{subtitle}</p>
        )}
      </div>

      {/* Breadcrumb simple */}
      <nav className="mb-6">
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <Link href="/" className="hover:text-gray-700">Inicio</Link>
          <span>/</span>
          <span className="text-gray-900">{title}</span>
        </div>
      </nav>

      {/* Artículos directos de la categoría */}
      {articles && articles.length > 0 && (
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800 flex items-center gap-2">
            <BookOpenIcon className="h-6 w-6" />
            Artículos principales
          </h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article: any) => (
              <Card key={article.sys.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <CardTitle className="text-lg">{article.fields.title}</CardTitle>
                  {article.fields.subtitle && (
                    <CardDescription>{article.fields.subtitle}</CardDescription>
                  )}
                </CardHeader>
                <CardContent>
                  <Link href={`/${article.fields.slug}`}>
                    <Button variant="outline" size="sm" className="group">
                      Leer artículo
                      <ArrowRightIcon className="ml-2 h-3 w-3 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      )}

      {/* Subcategorías */}
      {subCategories && subCategories.length > 0 && (
        <section>
          <h2 className="text-2xl font-semibold mb-4 text-gray-800 flex items-center gap-2">
            <FolderIcon className="h-6 w-6" />
            Subcategorías
          </h2>
          <div className="grid gap-6">
            {subCategories.map((subCategory: any) => (
              <Card key={subCategory.sys.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FolderIcon className="h-5 w-5 text-gray-600" />
                    {subCategory.fields.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {subCategory.fields.articles && subCategory.fields.articles.length > 0 ? (
                    <div>
                      <p className="text-sm text-gray-600 mb-3">
                        {subCategory.fields.articles.length} artículo{subCategory.fields.articles.length !== 1 ? 's' : ''}
                      </p>
                      <div className="grid gap-2 md:grid-cols-2">
                        {subCategory.fields.articles.map((article: any) => (
                          <Link
                            key={article.sys.id}
                            href={`/${article.fields.slug}`}
                            className="flex items-center gap-2 p-2 rounded-md hover:bg-gray-50 transition-colors group"
                          >
                            <BookOpenIcon className="h-4 w-4 text-gray-400" />
                            <span className="text-sm text-gray-700 group-hover:text-gray-900">
                              {article.fields.navigationTitle || article.fields.title}
                            </span>
                            <ArrowRightIcon className="h-3 w-3 text-gray-400 ml-auto transition-transform group-hover:translate-x-1" />
                          </Link>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <p className="text-sm text-gray-500">No hay artículos disponibles en esta subcategoría.</p>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      )}

      {/* Mensaje si no hay contenido */}
      {(!articles || articles.length === 0) && (!subCategories || subCategories.length === 0) && (
        <Card>
          <CardContent className="p-8 text-center">
            <p className="text-gray-500">Esta categoría no tiene contenido disponible por el momento.</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
