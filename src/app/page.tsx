import contentfulClient, { getNavigation } from '../lib/contentfulClient';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookOpenIcon, FolderIcon, ArrowRightIcon } from "lucide-react";

async function getArticles() {
  try {
    const entries = await contentfulClient.getEntries({ content_type: 'article' });
    return entries.items;
  } catch (error) {
    console.error('Error fetching from Contentful:', error);
    return [];
  }
}

export default async function Home() {
  const articles = await getArticles();
  const navigation = await getNavigation();

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4 text-gray-900">
          Bienvenidos a nuestra documentación
        </h1>
        <p className="text-xl text-gray-600">
          Aprenderás cómo integrar Kushki para brindar la solución de pagos ideal para tu negocio
        </p>
      </div>

      {/* Categorías principales */}
      {navigation?.fields?.topCategories && Array.isArray(navigation.fields.topCategories) && (
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-6 text-gray-800 flex items-center gap-2">
            <FolderIcon className="h-6 w-6" />
            Categorías principales
          </h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {navigation.fields.topCategories.map((category: any) => (
              <Card key={category.sys.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FolderIcon className="h-5 w-5" />
                    {category.fields.title}
                  </CardTitle>
                  {category.fields.subtitle && (
                    <CardDescription>{category.fields.subtitle}</CardDescription>
                  )}
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {category.fields.subCategories?.slice(0, 3).map((sub: any) => (
                      <Badge key={sub.sys.id} variant="secondary" className="text-xs">
                        {sub.fields.title}
                      </Badge>
                    ))}
                    {category.fields.subCategories?.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{category.fields.subCategories.length - 3} más
                      </Badge>
                    )}
                  </div>
                  <Link 
                    href={`/categoria/${category.fields.slug}`} 
                    className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-800 text-sm font-medium"
                  >
                    Explorar categoría
                    <ArrowRightIcon className="h-3 w-3" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      )}

      {/* Últimos artículos */}
      <section>
        <h2 className="text-2xl font-semibold mb-6 text-gray-800 flex items-center gap-2">
          <BookOpenIcon className="h-6 w-6" />
          Últimos artículos
        </h2>
        {articles.length === 0 ? (
          <Card>
            <CardContent className="p-6">
              <p className="text-center text-gray-500">
                No hay artículos disponibles. Verifica que existan "entries" de tipo "article" publicadas en Contentful.
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {articles.slice(0, 6).map((article: any) => {
              const title = article.fields.title ?? 'Título no disponible';
              const subtitle = article.fields.subtitle;
              const slug = article.fields.slug;
              return (
                <Card key={article.sys.id} className="hover:shadow-md transition-shadow">
                  <CardHeader>
                    <CardTitle className="text-lg">{title}</CardTitle>
                    {subtitle && <CardDescription>{subtitle}</CardDescription>}
                  </CardHeader>
                  {slug && (
                    <CardContent>
                      <Link 
                        href={`/${slug}`}
                        className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-800 text-sm font-medium"
                      >
                        Leer artículo
                        <ArrowRightIcon className="h-3 w-3" />
                      </Link>
                    </CardContent>
                  )}
                </Card>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
