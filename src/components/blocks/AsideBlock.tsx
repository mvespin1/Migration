import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { InfoIcon, AlertTriangleIcon, CheckCircleIcon } from "lucide-react";

type Props = {
  title?: string;
  type?: string;
  content?: any;
};

export default function AsideBlock({ title, type, content }: Props) {
  const getIcon = () => {
    switch (type?.toLowerCase()) {
      case 'warning':
      case 'advertencia':
        return <AlertTriangleIcon className="h-4 w-4" />;
      case 'success':
      case 'exito':
        return <CheckCircleIcon className="h-4 w-4" />;
      default:
        return <InfoIcon className="h-4 w-4" />;
    }
  };

  const getVariant = () => {
    switch (type?.toLowerCase()) {
      case 'warning':
      case 'advertencia':
        return 'destructive';
      default:
        return 'default';
    }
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

  return (
    <Alert variant={getVariant() as any} className="my-4">
      {getIcon()}
      {title && <AlertTitle className="flex items-center gap-2">
        {title}
        {type && <Badge variant="secondary" className="text-xs">{type}</Badge>}
      </AlertTitle>}
      <AlertDescription>
        {renderContent()}
      </AlertDescription>
    </Alert>
  );
}
