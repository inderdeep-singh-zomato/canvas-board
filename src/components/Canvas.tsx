import { useEffect, useRef, useState } from "react";
import { Canvas as FabricCanvas, Circle, Rect } from "fabric";
import { Toolbar } from "./Toolbar";
import { ColorPicker } from "./ColorPicker";
import { toast } from "sonner";

export const Canvas = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [fabricCanvas, setFabricCanvas] = useState<FabricCanvas | null>(null);
  const [activeColor, setActiveColor] = useState("#0ea5e9");
  const [activeTool, setActiveTool] = useState<"select" | "draw" | "rectangle" | "circle">("draw");

  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = new FabricCanvas(canvasRef.current, {
      width: window.innerWidth,
      height: window.innerHeight - 100,
      backgroundColor: "hsl(var(--canvas-bg))",
    });

    // Enable drawing mode first to initialize the brush
    canvas.isDrawingMode = true;
    if (canvas.freeDrawingBrush) {
      canvas.freeDrawingBrush.color = activeColor;
      canvas.freeDrawingBrush.width = 3;
    }
    canvas.isDrawingMode = false;

    setFabricCanvas(canvas);
    toast.success("Canvas ready! Start creating!");

    const handleResize = () => {
      canvas.setDimensions({
        width: window.innerWidth,
        height: window.innerHeight - 100,
      });
      canvas.renderAll();
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      canvas.dispose();
    };
  }, []);

  useEffect(() => {
    if (!fabricCanvas) return;

    const isDrawMode = activeTool === "draw";
    fabricCanvas.isDrawingMode = isDrawMode;
    
    if (isDrawMode) {
      // Wait for brush to be initialized when drawing mode is enabled
      setTimeout(() => {
        if (fabricCanvas.freeDrawingBrush) {
          fabricCanvas.freeDrawingBrush.color = activeColor;
          fabricCanvas.freeDrawingBrush.width = 3;
        }
      }, 0);
    }
  }, [activeTool, activeColor, fabricCanvas]);

  const handleToolClick = (tool: typeof activeTool) => {
    setActiveTool(tool);

    if (tool === "rectangle") {
      const rect = new Rect({
        left: 100,
        top: 100,
        fill: activeColor,
        width: 150,
        height: 100,
        stroke: activeColor,
        strokeWidth: 2,
      });
      fabricCanvas?.add(rect);
      fabricCanvas?.setActiveObject(rect);
      fabricCanvas?.renderAll();
      toast.success("Rectangle added!");
    } else if (tool === "circle") {
      const circle = new Circle({
        left: 100,
        top: 100,
        fill: activeColor,
        radius: 60,
        stroke: activeColor,
        strokeWidth: 2,
      });
      fabricCanvas?.add(circle);
      fabricCanvas?.setActiveObject(circle);
      fabricCanvas?.renderAll();
      toast.success("Circle added!");
    }
  };

  const handleClear = () => {
    if (!fabricCanvas) return;
    fabricCanvas.clear();
    fabricCanvas.backgroundColor = "hsl(var(--canvas-bg))";
    fabricCanvas.renderAll();
    toast.success("Canvas cleared!");
  };

  return (
    <div className="flex flex-col h-screen bg-background">
      <div className="flex items-center justify-between gap-4 p-4 bg-toolbar-bg shadow-md border-b border-border">
        <div className="flex items-center gap-4">
          <h1 className="text-2xl font-bold text-foreground">DrawBoard</h1>
          <Toolbar activeTool={activeTool} onToolClick={handleToolClick} onClear={handleClear} />
        </div>
        <ColorPicker color={activeColor} onChange={setActiveColor} />
      </div>
      <div className="flex-1 overflow-hidden">
        <canvas ref={canvasRef} className="w-full h-full" />
      </div>
    </div>
  );
};
