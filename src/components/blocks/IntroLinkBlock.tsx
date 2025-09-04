import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRightIcon } from "lucide-react";
import Image from "next/image";

type Props = {
  title?: string;
  description?: string;
  link?: string;
  icon?: {
    sys: { id: string };
    fields: {
      file: {
        url: string;
        details: { image: { width: number; height: number } };
      };
      title?: string;
    };
  };
};

export default function IntroLinkBlock({ title, description, link, icon }: Props) {
  return (
    <Card className="my-4 hover:shadow-md transition-shadow">
      <CardHeader>
        <div className="flex items-start gap-3">
          {icon && icon.fields?.file?.url && (
            <div className="flex-shrink-0">
              <Image
                src={`https:${icon.fields.file.url}`}
                alt={icon.fields.title || title || 'Icono'}
                width={32}
                height={32}
                className="rounded"
              />
            </div>
          )}
          <div className="flex-1">
            {title && <CardTitle className="text-lg">{title}</CardTitle>}
            {description && <CardDescription className="mt-1">{description}</CardDescription>}
          </div>
        </div>
      </CardHeader>
      {link && (
        <CardContent>
          <Link href={link} passHref>
            <Button variant="outline" size="sm" className="group">
              Comenzar
              <ArrowRightIcon className="ml-2 h-3 w-3 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </CardContent>
      )}
    </Card>
  );
}
