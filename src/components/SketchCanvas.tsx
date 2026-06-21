import React, { useRef, useState, useEffect } from 'react';
import { Pencil, RotateCcw, Save, Trash2, Palette, Eye } from 'lucide-react';

interface SketchCanvasProps {
  onSaveSketch: (dataUrl: string, name: string) => void;
}

export default function SketchCanvas({ onSaveSketch }: SketchCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [color, setColor] = useState('#263238'); // Charcoal Default
  const [brushSize, setBrushSize] = useState(3);
  const [isEraser, setIsEraser] = useState(false);
  const [sketchName, setSketchName] = useState('');
  
  const colors = [
    { value: '#0d47a1', label: 'Azul Plano' },
    { value: '#d84315', label: 'Terracota' },
    { value: '#2e7d32', label: 'Verde Bio' },
    { value: '#263238', label: 'Carboncillo' },
    { value: '#78909c', label: 'Gris Cemento' }
  ];

  // Ajustar el tamaño del canvas al contenedor
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    // Obtener dimensiones reales del div contenedor
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = 300; // Altura fija representativa del bosquejo
    
    // Rellenar de fondo blanco
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // Dibujar cuadrícula sutil opcional (como libreta de arquitectura)
      ctx.strokeStyle = '#f1f5f9';
      ctx.lineWidth = 1;
      for (let i = 0; i < canvas.width; i += 20) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, canvas.height);
        ctx.stroke();
      }
      for (let j = 0; j < canvas.height; j += 20) {
        ctx.beginPath();
        ctx.moveTo(0, j);
        ctx.lineTo(canvas.width, j);
        ctx.stroke();
      }
    }
  }, []);

  const getCoordinates = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    
    const rect = canvas.getBoundingClientRect();
    
    if ('touches' in e) {
      if (e.touches.length === 0) return { x: 0, y: 0 };
      return {
        x: e.touches[0].clientX - rect.left,
        y: e.touches[0].clientY - rect.top
      };
    } else {
      return {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      };
    }
  };

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    const coords = getCoordinates(e);
    
    ctx.beginPath();
    ctx.moveTo(coords.x, coords.y);
    
    ctx.strokeStyle = isEraser ? '#ffffff' : color;
    ctx.lineWidth = brushSize;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    
    setIsDrawing(true);
    
    // Si es táctil, evitar el scroll
    if (e.cancelable) e.preventDefault();
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    const coords = getCoordinates(e);
    ctx.lineTo(coords.x, coords.y);
    ctx.stroke();
    
    if (e.cancelable) e.preventDefault();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Volver a dibujar cuadrícula sutil
    ctx.strokeStyle = '#f1f5f9';
    ctx.lineWidth = 1;
    for (let i = 0; i < canvas.width; i += 20) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, canvas.height);
      ctx.stroke();
    }
    for (let j = 0; j < canvas.height; j += 20) {
      ctx.beginPath();
      ctx.moveTo(0, j);
      ctx.lineTo(canvas.width, j);
      ctx.stroke();
    }
  };

  const handleSave = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const dataUrl = canvas.toDataURL('image/png');
    const finalName = sketchName.trim() || `Croquis Urbano ${new Date().toLocaleDateString()}`;
    onSaveSketch(dataUrl, finalName);
    setSketchName('');
    // Informar con mini alerta o similar
  };

  return (
    <div className="flex flex-col gap-3 p-3 bg-slate-900 border border-slate-800 rounded-xl">
      {/* Controles de Dibujo */}
      <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-950 p-2 rounded-lg border border-slate-800">
        <div className="flex items-center gap-2">
          {/* Selector de colores */}
          <div className="flex items-center gap-1.5 border-r border-slate-800 pr-2.5">
            {colors.map((c) => (
              <button
                key={c.value}
                type="button"
                id={`sketch-color-${c.label.toLowerCase().replace(' ', '-')}`}
                onClick={() => {
                  setColor(c.value);
                  setIsEraser(false);
                }}
                className={`w-5 h-5 rounded-full transition-all border ${
                  color === c.value && !isEraser ? 'scale-110 border-white ring-2 ring-slate-700' : 'border-slate-800 hover:scale-105'
                }`}
                style={{ backgroundColor: c.value }}
                title={c.label}
              />
            ))}
          </div>

          {/* Borrador */}
          <button
            type="button"
            id="sketch-eraser-btn"
            onClick={() => setIsEraser(!isEraser)}
            className={`p-1.5 rounded text-xs font-semibold flex items-center gap-1 transition-colors ${
              isEraser ? 'bg-amber-600 text-white' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
            }`}
            title="Borrador"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Goma</span>
          </button>
        </div>

        {/* Tamaño del trazo */}
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-slate-400 font-mono">Grosor:</span>
          <input
            type="range"
            min="1"
            max="12"
            value={brushSize}
            onChange={(e) => setBrushSize(parseInt(e.target.value))}
            className="w-16 accent-emerald-500 h-1 rounded"
          />
          <span className="text-[10px] font-mono text-slate-300 w-4">{brushSize}px</span>
        </div>
      </div>

      {/* El Lienzo de Dibujo */}
      <div className="relative border border-slate-200 rounded-lg overflow-hidden bg-white shadow-inner cursor-crosshair">
        <canvas
          ref={canvasRef}
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
          onTouchStart={startDrawing}
          onTouchMove={draw}
          onTouchEnd={stopDrawing}
          className="w-full h-[220px] block"
        />
        <div className="absolute top-2 right-2 bg-slate-900/80 border border-slate-800 text-[9px] font-mono text-slate-200 px-1.5 py-0.5 rounded pointer-events-none">
          LIENZO DE CROQUIS
        </div>
      </div>

      {/* Panel para guardar croquis */}
      <div className="flex flex-col sm:flex-row gap-2 mt-1">
        <input
          type="text"
          value={sketchName}
          onChange={(e) => setSketchName(e.target.value)}
          placeholder="Nombre del plano (Ej. Croquis de Sendas)"
          className="flex-1 p-2 bg-slate-950 border border-slate-800 text-xs rounded text-slate-100 focus:outline-none focus:border-emerald-500"
        />
        <div className="flex gap-1.5">
          <button
            type="button"
            id="sketch-clear-btn"
            onClick={clearCanvas}
            className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-red-400 rounded transition-colors text-xs flex items-center justify-center gap-1"
            title="Limpiar plantilla"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Borrar</span>
          </button>
          
          <button
            type="button"
            id="sketch-save-btn"
            onClick={handleSave}
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded font-semibold text-xs flex items-center justify-center gap-1.5 shadow"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Guardar en Portafolio</span>
          </button>
        </div>
      </div>
    </div>
  );
}
