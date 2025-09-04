import Link from "next/link";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar";
import { Badge } from "@/components/ui/badge";
import { ChevronRightIcon, BookOpenIcon, FolderIcon, FileTextIcon } from "lucide-react";
import { getNavigation } from "@/lib/contentfulClient";

type NavigationData = {
  fields: {
    homeArticle?: {
      fields: {
        title: string;
        slug: string;
      };
    };
    topCategories: Array<{
      sys: { id: string };
      fields: {
        title: string;
        slug: string;
        subtitle?: string;
        articles?: Array<{
          sys: { id: string };
          fields: {
            title: string;
            slug: string;
            navigationTitle?: string;
          };
        }>;
        subCategories?: Array<{
          sys: { id: string };
          fields: {
            title: string;
            slug: string;
            articles?: Array<{
              sys: { id: string };
              fields: {
                title: string;
                slug: string;
                navigationTitle?: string;
              };
            }>;
          };
        }>;
      };
    }>;
  };
};

export default async function AppSidebar() {
  const navigation = await getNavigation() as any;

  if (!navigation) {
    return (
      <Sidebar>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Navegación no disponible</SidebarGroupLabel>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    );
  }

  const { homeArticle, topCategories } = navigation.fields;

  return (
    <Sidebar className="border-r">
      <SidebarContent>
        {/* Home Article */}
        {homeArticle && (
          <SidebarGroup>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link href="/" className="flex items-center gap-2">
                    <BookOpenIcon className="h-4 w-4" />
                    <span>Inicio</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        )}

                 {/* Categories */}
         {topCategories && topCategories.map((category: any) => (
          <SidebarGroup key={category.sys.id}>
            <SidebarGroupLabel className="flex items-center gap-2">
              <FolderIcon className="h-3 w-3" />
              {category.fields.title}
              {category.fields.subtitle && (
                <Badge variant="secondary" className="text-xs">
                  {category.fields.subtitle}
                </Badge>
              )}
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                                 {/* Direct articles in category */}
                 {category.fields.articles
                   ?.filter((article: any) => article?.fields?.slug)
                   ?.map((article: any) => (
                     <SidebarMenuItem key={article.sys.id}>
                       <SidebarMenuButton asChild>
                         <Link href={`/${article.fields.slug}`} className="flex items-center gap-2">
                           <FileTextIcon className="h-3 w-3" />
                           <span>{article.fields.navigationTitle || article.fields.title}</span>
                         </Link>
                       </SidebarMenuButton>
                     </SidebarMenuItem>
                   ))}

                                 {/* Subcategories */}
                 {category.fields.subCategories
                   ?.filter((subCategory: any) => subCategory?.fields?.slug)
                   ?.map((subCategory: any) => (
                     <SidebarMenuItem key={subCategory.sys.id}>
                       <SidebarMenuButton asChild>
                         <Link href={`/categoria/${subCategory.fields.slug}`} className="flex items-center gap-2">
                           <ChevronRightIcon className="h-3 w-3" />
                           <span>{subCategory.fields.title}</span>
                         </Link>
                       </SidebarMenuButton>
                       {subCategory.fields.articles && subCategory.fields.articles.length > 0 && (
                         <SidebarMenuSub>
                           {subCategory.fields.articles
                             ?.filter((article: any) => article?.fields?.slug)
                             ?.map((article: any) => (
                               <SidebarMenuSubItem key={article.sys.id}>
                                 <SidebarMenuSubButton asChild>
                                   <Link href={`/${article.fields.slug}`}>
                                     <FileTextIcon className="h-3 w-3" />
                                     <span>{article.fields.navigationTitle || article.fields.title}</span>
                                   </Link>
                                 </SidebarMenuSubButton>
                               </SidebarMenuSubItem>
                             ))}
                         </SidebarMenuSub>
                       )}
                     </SidebarMenuItem>
                   ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
    </Sidebar>
  );
}
