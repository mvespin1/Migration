import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { GlobeIcon } from "lucide-react";

type Props = {
  only?: string[];
  except?: string[];
  content?: any;
  currentCountry?: string; // Se pasará desde el contexto o props del padre
};

export default function CountryContentBlock({ only, except, content, currentCountry = 'ec' }: Props) {
  // Lógica de gating por país
  const shouldShow = () => {
    if (only && only.length > 0) {
      return only.includes(currentCountry);
    }
    
    if (except && except.length > 0) {
      return !except.includes(currentCountry);
    }
    
    return true;
  };

  const renderContent = () => {
    if (typeof content === 'string') {
      return content;
    }
    
    if (content?.content) {
      return content.content.map((node: any, index: number) => {
        if (node.nodeType === 'paragraph') {
          return (
            <p key={index} className="mb-2">
              {node.content?.map((textNode: any, textIndex: number) => (
                <span key={textIndex}>{textNode.value}</span>
              ))}
            </p>
          );
        }
        return null;
      });
    }
    
    return null;
  };

  if (!shouldShow()) {
    return null;
  }

  return (
    <Alert className="my-4 border-blue-200 bg-blue-50">
      <GlobeIcon className="h-4 w-4" />
      <AlertDescription>
        <div className="flex items-center gap-2 mb-2">
          <span className="text-sm font-medium">Contenido específico por país</span>
          {only && only.length > 0 && (
            <div className="flex gap-1">
              {only.map(country => (
                <Badge key={country} variant="outline" className="text-xs">
                  {country.toUpperCase()}
                </Badge>
              ))}
            </div>
          )}
          {except && except.length > 0 && (
            <div className="flex gap-1">
              <span className="text-xs text-gray-500">Excepto:</span>
              {except.map(country => (
                <Badge key={country} variant="secondary" className="text-xs">
                  {country.toUpperCase()}
                </Badge>
              ))}
            </div>
          )}
        </div>
        {renderContent()}
      </AlertDescription>
    </Alert>
  );
}
