import { Card } from "@/components/ui/card";

interface ContentPlaceholderProps {
  type?: "image" | "text" | "chart";
  height?: string;
  title?: string;
}

const ContentPlaceholder = ({ 
  type = "image", 
  height = "h-64",
  title 
}: ContentPlaceholderProps) => {
  return (
    <Card className={`${height} flex items-center justify-center bg-muted/50 border-2 border-dashed`}>
      <div className="text-center space-y-2 p-6">
        <div className="text-muted-foreground">
          {type === "image" && "📷"}
          {type === "text" && "📝"}
          {type === "chart" && "📊"}
        </div>
        <p className="text-sm text-muted-foreground">
          {title || `${type.charAt(0).toUpperCase() + type.slice(1)} Placeholder`}
        </p>
      </div>
    </Card>
  );
};

export default ContentPlaceholder;
