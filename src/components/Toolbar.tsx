import { Button } from "@/components/ui/button";
import { MousePointer2, Pencil, Square, Circle, Eraser } from "lucide-react";
import { cn } from "@/lib/utils";

interface ToolbarProps {
  activeTool: "select" | "draw" | "rectangle" | "circle";
  onToolClick: (tool: "select" | "draw" | "rectangle" | "circle") => void;
  onClear: () => void;
}

export const Toolbar = ({ activeTool, onToolClick, onClear }: ToolbarProps) => {
  const tools = [
    { id: "select" as const, icon: MousePointer2, label: "Select" },
    { id: "draw" as const, icon: Pencil, label: "Draw" },
    { id: "rectangle" as const, icon: Square, label: "Rectangle" },
    { id: "circle" as const, icon: Circle, label: "Circle" },
  ];

  return (
    <div className="flex items-center gap-2">
      {tools.map((tool) => (
        <Button
          key={tool.id}
          variant={activeTool === tool.id ? "default" : "outline"}
          size="icon"
          onClick={() => onToolClick(tool.id)}
          className={cn(
            "transition-all duration-300",
            activeTool === tool.id && "shadow-lg scale-105"
          )}
          title={tool.label}
        >
          <tool.icon className="h-4 w-4" />
        </Button>
      ))}
      <div className="w-px h-8 bg-border mx-2" />
      <Button
        variant="outline"
        size="icon"
        onClick={onClear}
        className="transition-all duration-300 hover:scale-105"
        title="Clear Canvas"
      >
        <Eraser className="h-4 w-4" />
      </Button>
    </div>
  );
};
