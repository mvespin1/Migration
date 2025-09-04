"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

type CodeExample = {
  sys: { id: string };
  fields: {
    description?: string;
    code?: string;
    language?: string;
  };
};

type Props = {
  description?: string;
  codeExamples?: CodeExample[];
  group?: string;
};

export default function CodeTabsBlock({ description, codeExamples, group }: Props) {
  if (!codeExamples || codeExamples.length === 0) {
    return null;
  }

  return (
    <Card className="my-4">
      {description && (
        <CardHeader>
          <CardDescription>{description}</CardDescription>
          {group && <Badge variant="secondary">{group}</Badge>}
        </CardHeader>
      )}
      <CardContent>
        <Tabs defaultValue={codeExamples[0]?.sys?.id} className="w-full">
          <TabsList className="grid w-full grid-cols-auto">
            {codeExamples.map((example) => (
              <TabsTrigger key={example.sys.id} value={example.sys.id}>
                {example.fields.language || example.fields.description || 'Código'}
              </TabsTrigger>
            ))}
          </TabsList>
          {codeExamples.map((example) => (
            <TabsContent key={example.sys.id} value={example.sys.id}>
              <div className="mt-4">
                {example.fields.description && (
                  <p className="text-sm text-gray-600 mb-2">{example.fields.description}</p>
                )}
                <pre className="bg-gray-100 p-4 rounded-md overflow-x-auto">
                  <code className={`language-${example.fields.language || 'text'}`}>
                    {example.fields.code || ''}
                  </code>
                </pre>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </CardContent>
    </Card>
  );
}
