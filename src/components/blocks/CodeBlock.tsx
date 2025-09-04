import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

type Props = {
  description?: string;
  code?: string;
  language?: string;
};

export default function CodeBlock({ description, code, language }: Props) {
  return (
    <Card className="my-4">
      {(description || language) && (
        <CardHeader>
          {description && <CardDescription>{description}</CardDescription>}
          {language && <Badge variant="outline">{language}</Badge>}
        </CardHeader>
      )}
      <CardContent>
        <pre className="bg-gray-100 p-4 rounded-md overflow-x-auto">
          <code className={`language-${language || 'text'}`}>
            {code || ''}
          </code>
        </pre>
      </CardContent>
    </Card>
  );
}
