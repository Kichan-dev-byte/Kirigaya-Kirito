import { useState, useRef, useEffect } from 'react';
import { Stage, Layer, Text, Image as KonvaImage, Transformer, Rect } from 'react-konva';
import useImage from 'use-image';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Download, Upload, Type, Square, Trash2, Maximize, Undo2, MousePointer2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { v4 as uuidv4 } from 'uuid';

type ShapeInfo = {
  id: string;
  type: 'text' | 'image' | 'rect';
  x: number;
  y: number;
  width?: number;
  height?: number;
  fill?: string;
  text?: string;
  fontSize?: number;
  fontFamily?: string;
  src?: string;
  rotation?: number;
  scaleX?: number;
  scaleY?: number;
};

// URLImage component for loading external images inside Konva
const URLImage = ({ shapeProps, onSelect, onChange }: any) => {
  const [image] = useImage(shapeProps.src);
  const shapeRef = useRef<any>(null);
  
  useEffect(() => {
    if (image && shapeRef.current) {
       shapeRef.current.cache();
    }
  }, [image]);

  return (
    <KonvaImage
      image={image}
      onClick={onSelect}
      onTap={onSelect}
      ref={shapeRef}
      {...shapeProps}
      draggable
      onDragEnd={(e) => {
        onChange({
          ...shapeProps,
          x: e.target.x(),
          y: e.target.y(),
        });
      }}
      onTransformEnd={(e) => {
        const node = shapeRef.current;
        const scaleX = node.scaleX();
        const scaleY = node.scaleY();
        node.scaleX(1);
        node.scaleY(1);
        onChange({
          ...shapeProps,
          x: node.x(),
          y: node.y(),
          rotation: node.rotation(),
          width: Math.max(5, node.width() * scaleX),
          height: Math.max(5, node.height() * scaleY),
        });
      }}
    />
  );
};

export function Builder() {
  const [shapes, setShapes] = useState<ShapeInfo[]>([]);
  const [selectedId, selectShape] = useState<string | null>(null);
  const stageRef = useRef<any>(null);
  const trRef = useRef<any>(null);
  
  // Canvas Size
  const [canvasWidth, setCanvasWidth] = useState(800);
  const [canvasHeight, setCanvasHeight] = useState(600);

  useEffect(() => {
    // Handle mounting container resizing later if needed
    const container = document.getElementById('canvas-container');
    if(container) {
      setCanvasWidth(container.offsetWidth);
      setCanvasHeight(container.offsetHeight);
    }
  }, []);

  const handleStageMouseDown = (e: any) => {
    // clicked on stage - clear selection
    if (e.target === e.target.getStage()) {
      selectShape(null);
      return;
    }
  };

  const addText = () => {
    const newShape: ShapeInfo = {
      id: uuidv4(),
      type: 'text',
      x: 100,
      y: 100,
      text: 'Custom Text',
      fontSize: 48,
      fill: '#ffffff',
      fontFamily: 'Inter',
    };
    setShapes([...shapes, newShape]);
  };

  const addRect = () => {
    const newShape: ShapeInfo = {
      id: uuidv4(),
      type: 'rect',
      x: 150,
      y: 150,
      width: 100,
      height: 100,
      fill: '#ff2a2a',
    };
    setShapes([...shapes, newShape]);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        const newShape: ShapeInfo = {
          id: uuidv4(),
          type: 'image',
          x: 50,
          y: 50,
          src: ev.target?.result as string,
          width: 200,
          height: 200,
        };
        setShapes([...shapes, newShape]);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDelete = () => {
    if (selectedId) {
      setShapes(shapes.filter(s => s.id !== selectedId));
      selectShape(null);
    }
  };

  const handleExport = () => {
    if (stageRef.current) {
      selectShape(null); // deselect to hide transformer
      setTimeout(() => {
        const dataURL = stageRef.current.toDataURL({ pixelRatio: 3 });
        const link = document.createElement('a');
        link.download = 'stickahub-design.png';
        link.href = dataURL;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }, 100);
    }
  };

  // Attach transformer
  useEffect(() => {
    if (selectedId && trRef.current && stageRef.current) {
      const selectedNode = stageRef.current.findOne(`#${selectedId}`);
      if (selectedNode) {
        trRef.current.nodes([selectedNode]);
        trRef.current.getLayer().batchDraw();
      }
    }
  }, [selectedId, shapes]);

  return (
    <div className="flex flex-col h-[calc(100vh-72px)] overflow-hidden bg-muted/20">
      {/* Top Toolbar */}
      <div className="h-16 bg-card border-b border-border flex items-center justify-between px-6 shrink-0 z-10 glass">
        <div className="flex items-center gap-2">
           <Badge variant="outline" className="border-primary text-primary bg-primary/10">Creator Studio Beta</Badge>
        </div>
        <div className="flex items-center gap-4">
          <Button variant="outline" onClick={handleExport} className="gap-2">
            <Download className="w-4 h-4" /> Export Design
          </Button>
          <Button className="gap-2 neon-glow font-bold">
            Proceed to Print
          </Button>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Left Toolbar */}
        <div className="w-16 md:w-64 bg-card border-r border-border p-4 flex flex-col gap-6 shrink-0 z-10 overflow-y-auto hidden md:flex">
           <div>
             <Label className="text-xs uppercase tracking-widest text-muted-foreground mb-4 block">Add Elements</Label>
             <div className="grid grid-cols-2 gap-2">
               <Button variant="outline" className="flex flex-col h-20 justify-center gap-2 bg-muted/50 border-dashed" onClick={addText}>
                 <Type className="w-5 h-5"/> Text
               </Button>
               <Button variant="outline" className="flex flex-col h-20 justify-center gap-2 bg-muted/50 border-dashed relative">
                 <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" accept="image/*" onChange={handleFileUpload} />
                 <Upload className="w-5 h-5"/> Image
               </Button>
               <Button variant="outline" className="flex flex-col h-20 justify-center gap-2 bg-muted/50 border-dashed" onClick={addRect}>
                 <Square className="w-5 h-5"/> Shape
               </Button>
             </div>
           </div>
           
           {selectedId && (
             <div className="border-t border-border pt-4">
                <div className="flex items-center justify-between mb-4">
                  <Label className="text-xs uppercase tracking-widest text-muted-foreground">Properties</Label>
                  <Button variant="ghost" size="icon" className="w-6 h-6 text-destructive hover:bg-destructive/20 hover:text-destructive" onClick={handleDelete}>
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
                {/* Primitive property editor (could map to selected shape state) */}
                <div className="text-xs text-muted-foreground bg-muted p-3 rounded">
                   Select shape to drag, resize, rotate. <br/> Use properties to change colors.
                </div>
             </div>
           )}
        </div>

        {/* Canvas Area */}
        <div className="flex-1 right-container relative overflow-hidden bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] dark:bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] bg-repeat" id="canvas-container">
          <div className="absolute inset-0 flex items-center justify-center p-8">
            <div className="bg-white/5 dark:bg-black/50 border-2 border-dashed border-border rounded-xl overflow-hidden shadow-2xl relative" style={{width: canvasWidth * 0.8, height: canvasHeight * 0.8}}>
               {/* Canvas Guidelines/Bleed area indicator could go here */}
               <Stage 
                  width={canvasWidth * 0.8} 
                  height={canvasHeight * 0.8} 
                  onMouseDown={handleStageMouseDown}
                  onTouchStart={handleStageMouseDown}
                  ref={stageRef}
               >
                 <Layer>
                   {/* Background color for export */}
                   <Rect width={2000} height={2000} fill="transparent" listening={false} />
                   
                   {shapes.map((shape, i) => {
                     const isSelected = shape.id === selectedId;
                     if (shape.type === 'rect') {
                       return (
                         <Rect
                           key={shape.id}
                           id={shape.id}
                           x={shape.x}
                           y={shape.y}
                           width={shape.width}
                           height={shape.height}
                           fill={shape.fill}
                           draggable
                           onClick={() => selectShape(shape.id)}
                           onTap={() => selectShape(shape.id)}
                           onDragEnd={(e) => {
                             const newShapes = shapes.slice();
                             newShapes[i] = { ...newShapes[i], x: e.target.x(), y: e.target.y() };
                             setShapes(newShapes);
                           }}
                           onTransformEnd={(e) => {
                              const node = e.target;
                              const scaleX = node.scaleX();
                              const scaleY = node.scaleY();
                              node.scaleX(1);
                              node.scaleY(1);
                              const newShapes = shapes.slice();
                              newShapes[i] = {
                                ...newShapes[i],
                                x: node.x(),
                                y: node.y(),
                                rotation: node.rotation(),
                                width: Math.max(5, node.width() * scaleX),
                                height: Math.max(5, node.height() * scaleY)
                              };
                              setShapes(newShapes);
                           }}
                         />
                       );
                     } else if (shape.type === 'text') {
                       return (
                         <Text
                           key={shape.id}
                           id={shape.id}
                           x={shape.x}
                           y={shape.y}
                           text={shape.text}
                           fontSize={shape.fontSize}
                           fontFamily={shape.fontFamily}
                           fill={shape.fill}
                           draggable
                           onClick={() => selectShape(shape.id)}
                           onTap={() => selectShape(shape.id)}
                           onDragEnd={(e) => {
                             const newShapes = shapes.slice();
                             newShapes[i] = { ...newShapes[i], x: e.target.x(), y: e.target.y() };
                             setShapes(newShapes);
                           }}
                         />
                       );
                     } else if (shape.type === 'image') {
                       return (
                         <URLImage
                           key={shape.id}
                           shapeProps={{ ...shape, id: shape.id }}
                           onSelect={() => selectShape(shape.id)}
                           onChange={(newAttrs: any) => {
                             const newShapes = shapes.slice();
                             newShapes[i] = newAttrs;
                             setShapes(newShapes);
                           }}
                         />
                       );
                     }
                     return null;
                   })}
                   
                   {selectedId && (
                     <Transformer
                       ref={trRef}
                       boundBoxFunc={(oldBox, newBox) => {
                         // limit resize
                         if (newBox.width < 5 || newBox.height < 5) {
                           return oldBox;
                         }
                         return newBox;
                       }}
                       anchorSize={8}
                       anchorCornerRadius={2}
                       borderStroke="#ff2a2a"
                       anchorStroke="#ff2a2a"
                       anchorFill="#ffffff"
                     />
                   )}
                 </Layer>
               </Stage>
            </div>
            
            <div className="absolute bottom-6 bg-card/80 backdrop-blur-md px-4 py-2 rounded-full text-xs font-mono border border-border">
              DESIGN CANVAS : 800 x 600
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
