import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRightIcon } from "lucide-react";
import Image from "next/image";

type Props = {
  title?: string;
  subtitle?: string;
  link?: string;
  exampleImage?: {
    sys: { id: string };
    fields: {
      file: {
        url: string;
        details: { image: { width: number; height: number } };
      };
      title?: string;
    };
  };
  accentColor?: string;
};

export default function GuideLinkBlock({ title, subtitle, link, exampleImage, accentColor }: Props) {
  const colorClass = accentColor ? `border-l-4 border-l-[${accentColor}]` : 'border-l-4 border-l-blue-500';
  
  return (
    <Card className={`my-4 hover:shadow-md transition-shadow ${colorClass}`}>
      <CardHeader>
        {title && <CardTitle className="text-xl">{title}</CardTitle>}
        {subtitle && <CardDescription>{subtitle}</CardDescription>}
      </CardHeader>
      <CardContent>
        <div className="flex flex-col md:flex-row gap-4 items-start">
          <div className="flex-1">
            {link && (
              <Link href={link} passHref>
                <Button variant="outline" className="group">
                  Ver guía
                  <ArrowRightIcon className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
            )}
          </div>
          {exampleImage && exampleImage.fields?.file?.url && (
            <div className="flex-shrink-0">
              <Image
                src={`https:${exampleImage.fields.file.url}`}
                alt={exampleImage.fields.title || title || 'Imagen de ejemplo'}
                width={200}
                height={120}
                className="rounded-md border"
              />
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
