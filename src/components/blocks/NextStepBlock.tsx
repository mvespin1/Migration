import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRightIcon, BookOpenIcon } from "lucide-react";

type Props = {
  title?: string;
  content?: string;
  link?: string;
  type?: string;
  side?: string;
};

export default function NextStepBlock({ title, content, link, type, side }: Props) {
  const getSideClass = () => {
    switch (side?.toLowerCase()) {
      case 'left':
        return 'md:mr-auto md:max-w-md';
      case 'right':
        return 'md:ml-auto md:max-w-md';
      default:
        return 'mx-auto max-w-lg';
    }
  };

  const getVariant = () => {
    switch (type?.toLowerCase()) {
      case 'primary':
      case 'principal':
        return 'default';
      case 'secondary':
      case 'secundario':
        return 'outline';
      default:
        return 'outline';
    }
  };

  return (
    <div className={`my-6 ${getSideClass()}`}>
      <Card className="border-2 border-dashed border-blue-200 bg-blue-50/50">
        <CardHeader>
          <div className="flex items-start gap-2">
            <BookOpenIcon className="h-5 w-5 text-blue-600 mt-0.5" />
            <div className="flex-1">
              {title && (
                <CardTitle className="text-lg text-blue-900 flex items-center gap-2">
                  {title}
                  {type && <Badge variant="secondary" className="text-xs">{type}</Badge>}
                </CardTitle>
              )}
              {content && <CardDescription className="mt-1 text-blue-700">{content}</CardDescription>}
            </div>
          </div>
        </CardHeader>
        {link && (
          <CardContent>
            <Link href={link} passHref>
              <Button variant={getVariant() as any} className="group w-full">
                Siguiente paso
                <ArrowRightIcon className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </CardContent>
        )}
      </Card>
    </div>
  );
}
