import React, { useRef, useEffect, useState } from 'react';
import { Compass, Plus, Info, Trash2, MapPin } from 'lucide-react';

export interface LynchElement {
  id: string;
  name: string;
  description: string;
  type: 'SENDA' | 'BORDE' | 'DISTRITO' | 'NODO' | 'HITO';
  x: number; // Percent width of map (0 - 100)
  y: number; // Percent height of map (0 - 100)
  lat: number;
  lng: number;
  userCreated?: boolean;
}

interface InteractiveMapProps {
  elements: LynchElement[];
  onAddElement: (elem: Omit<LynchElement, 'id' | 'lat' | 'lng'> & { lat: number; lng: number }) => void;
  onDeleteElement?: (id: string) => void;
  selectedTypeFilter: string;
}

export default function InteractiveMap({ elements, onAddElement, onDeleteElement, selectedTypeFilter }: InteractiveMapProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  
  const [hoveredElement, setHoveredElement] = useState<LynchElement | null>(null);
  const [selectedElement, setSelectedElement] = useState<LynchElement | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [clickPos, setClickPos] = useState<{ x: number; y: number } | null>(null);
  
  // Data for adding a new pin
  const [newFormName, setNewFormName] = useState('');
  const [newFormDesc, setNewFormDesc] = useState('');
  const [newFormType, setNewFormType] = useState<'SENDA' | 'BORDE' | 'DISTRITO' | 'NODO' | 'HITO'>('HITO');

  // Metros de la Ciudad de México o TecNM de referencia
  const referenceCenter = { lat: 19.4326, lng: -99.1332 };

  // Dibujar el mapa urbano estilizado en el Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Ajustar resolución de alta definición
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * window.devicePixelRatio;
    canvas.height = rect.height * window.devicePixelRatio;
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio);

    const w = rect.width;
    const h = rect.height;

    // 1. Fondo de Concreto Urbano (Material 3 Gray)
    ctx.fillStyle = '#1e293b'; // Slate dark mode for city map
    ctx.fillRect(0, 0, w, h);

    // Dibujar cuadriculas sutiles
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 0.5;
    for (let i = 0; i < w; i += 40) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, h);
      ctx.stroke();
    }
    for (let j = 0; j < h; j += 40) {
      ctx.beginPath();
      ctx.moveTo(0, j);
      ctx.lineTo(w, j);
      ctx.stroke();
    }

    // 2. Dibujar Distrito 1: "Distrito Industrial Norte" (Área/Distrito de Lynch)
    if (selectedTypeFilter === 'ALL' || selectedTypeFilter === 'DISTRITO') {
      ctx.fillStyle = 'rgba(239, 68, 68, 0.08)'; // Terracota claro
      ctx.fillRect(0, 0, w, h * 0.28);
      // Borde del distrito
      ctx.strokeStyle = 'rgba(239, 68, 68, 0.3)';
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(0, h * 0.28);
      ctx.lineTo(w, h * 0.28);
      ctx.stroke();
      ctx.setLineDash([]);
      
      // Distrito 2: "Distrito Histórico Centro"
      ctx.fillStyle = 'rgba(14, 165, 233, 0.06)'; // Azul cielo claro
      ctx.fillRect(w * 0.2, h * 0.35, w * 0.6, h * 0.35);
      ctx.strokeRect(w * 0.2, h * 0.35, w * 0.6, h * 0.35);

      // Distrito 3: "Distrito Ecológico Bosque Metropolitano" (Sur)
      ctx.fillStyle = 'rgba(16, 185, 129, 0.06)'; // Emerald verde
      ctx.beginPath();
      ctx.arc(w * 0.8, h * 0.8, 110, 0, Math.PI * 2);
      ctx.fill();
    }

    // 3. Dibujar Bordes (Bordes de Lynch) - Río Urbano y Vía de Tren
    if (selectedTypeFilter === 'ALL' || selectedTypeFilter === 'BORDE') {
      ctx.strokeStyle = '#0284c7'; // Río color azul cianotipo
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.moveTo(0, h * 0.5);
      // Río sinuoso
      ctx.bezierCurveTo(w * 0.25, h * 0.45, w * 0.6, h * 0.65, w, h * 0.5);
      ctx.stroke();

      // Vía del Ferrocarril (Borde Limítrofe Industrial)
      ctx.strokeStyle = '#64748b';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(w * 0.15, 0);
      ctx.lineTo(w * 0.15, h);
      ctx.stroke();
      // Durmientes del tren
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([2, 8]);
      ctx.beginPath();
      ctx.moveTo(w * 0.15, 0);
      ctx.lineTo(w * 0.15, h);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // 4. Dibujar Sendas principales (Vías estructuradoras)
    if (selectedTypeFilter === 'ALL' || selectedTypeFilter === 'SENDA') {
      ctx.strokeStyle = '#f59e0b'; // Amarillo/Ambar vialidad
      ctx.lineWidth = 5;
      
      // Senda 1: "Avenida 16 de Septiembre"
      ctx.beginPath();
      ctx.moveTo(0, h * 0.4);
      ctx.lineTo(w, h * 0.4);
      ctx.stroke();

      // Senda 2: "Eje Central Lázaro Cárdenas"
      ctx.beginPath();
      ctx.moveTo(w * 0.5, 0);
      ctx.lineTo(w * 0.5, h);
      ctx.stroke();
    }

    // 5. Dibujar Elementos Registrados (Hitos, Nodos, etc.)
    elements.forEach((elem) => {
      if (selectedTypeFilter !== 'ALL' && elem.type !== selectedTypeFilter) return;

      const px = (elem.x / 100) * w;
      const py = (elem.y / 100) * h;

      // Estilo por tipo
      let markerColor = '#ef4444'; // Hito (Rojo)
      let markerLabel = 'H';

      if (elem.type === 'SENDA') {
        markerColor = '#f59e0b';
        markerLabel = 'S';
      } else if (elem.type === 'BORDE') {
        markerColor = '#06b6d4';
        markerLabel = 'B';
      } else if (elem.type === 'DISTRITO') {
        markerColor = '#10b981';
        markerLabel = 'D';
      } else if (elem.type === 'NODO') {
        markerColor = '#3b82f6';
        markerLabel = 'N';
      }

      const isHovered = hoveredElement?.id === elem.id;
      const isSelected = selectedElement?.id === elem.id;

      // Resaltado de selección o hover
      if (isSelected || isHovered) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
        ctx.beginPath();
        ctx.arc(px, py, 22, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }

      // Dibujar Pin/Hito físico
      ctx.fillStyle = markerColor;
      ctx.beginPath();
      ctx.arc(px, py, 11, 0, Math.PI * 2);
      ctx.fill();

      // Borde del pin
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Letra del elemento
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 9px system-ui';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(markerLabel, px, py);
    });

  }, [elements, hoveredElement, selectedElement, selectedTypeFilter]);

  // Manejar clics para ver o agregar pines
  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    const mapX = (clickX / rect.width) * 100;
    const mapY = (clickY / rect.height) * 100;

    // Si está en modo agregar, registrar las coordenadas y abrir formulario
    if (isAdding) {
      setClickPos({ x: mapX, y: mapY });
      return;
    }

    // Si no está agregando, buscar si hizo clic en un pin existente (umbral de 18px)
    const threshold = 18;
    const clickedExt = elements.find(elem => {
      if (selectedTypeFilter !== 'ALL' && elem.type !== selectedTypeFilter) return false;
      const px = (elem.x / 100) * rect.width;
      const py = (elem.y / 100) * rect.height;
      const dist = Math.hypot(clickX - px, clickY - py);
      return dist <= threshold;
    });

    if (clickedExt) {
      setSelectedElement(clickedExt);
    } else {
      setSelectedElement(null);
    }
  };

  // Manejar hover de cursor sobre el mapa
  const handleCanvasMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const threshold = 18;
    const hoverExt = elements.find(elem => {
      if (selectedTypeFilter !== 'ALL' && elem.type !== selectedTypeFilter) return false;
      const px = (elem.x / 100) * rect.width;
      const py = (elem.y / 100) * rect.height;
      const dist = Math.hypot(mouseX - px, mouseY - py);
      return dist <= threshold;
    });

    if (hoverExt) {
      setHoveredElement(hoverExt);
      canvas.style.cursor = 'pointer';
    } else {
      setHoveredElement(null);
      canvas.style.cursor = isAdding ? 'crosshair' : 'default';
    }
  };

  const handleSaveNewPin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clickPos || !newFormName) return;

    // Simular Latitud/Longitud basadas en coordenadas de píxeles alrededor de CDMX
    const lat = referenceCenter.lat + (50 - clickPos.y) * 0.002;
    const lng = referenceCenter.lng + (clickPos.x - 50) * 0.002;

    onAddElement({
      name: newFormName,
      description: newFormDesc,
      type: newFormType,
      x: clickPos.x,
      y: clickPos.y,
      lat,
      lng,
      userCreated: true,
    });

    // Resetear formulario
    setNewFormName('');
    setNewFormDesc('');
    setClickPos(null);
    setIsAdding(false);
  };

  return (
    <div ref={containerRef} className="flex flex-col h-full bg-slate-900 border border-slate-800 rounded-xl overflow-hidden self-stretch relative text-slate-200">
      
      {/* Botones de Acción Superpuestos en el Mapa */}
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-2">
        <button
          onClick={() => {
            setIsAdding(!isAdding);
            setSelectedElement(null);
            setClickPos(null);
          }}
          id="toggle-add-pin-btn"
          className={`flex items-center gap-1 px-3 py-2 rounded-lg text-xs font-semibold shadow-lg transition-all ${
            isAdding 
              ? 'bg-amber-600 hover:bg-amber-700 text-white animate-pulse'
              : 'bg-emerald-600 hover:bg-emerald-700 text-white'
          }`}
        >
          <Plus className="w-4 h-4" />
          <span>{isAdding ? 'Haga clic en mapa' : 'Agregar Pin Campo'}</span>
        </button>
      </div>

      <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5 px-2 py-1.5 rounded-lg bg-slate-950/80 border border-slate-800 text-[10px] font-mono text-emerald-400 font-semibold shadow-md">
        <Compass className="w-3.5 h-3.5 animate-spin-slow" />
        <span>MODO CAMPO ACTIVO</span>
      </div>

      {/* El Canvas de Interactividad */}
      <div className="relative flex-1 min-h-[220px]">
        <canvas
          ref={canvasRef}
          onClick={handleCanvasClick}
          onMouseMove={handleCanvasMouseMove}
          className="w-full h-full block"
        />

        {/* Info flotante rápida de Hover */}
        {hoveredElement && !clickPos && (
          <div className="absolute bottom-2 left-2 right-2 bg-slate-950/90 border border-slate-800 p-2 rounded-lg text-xs shadow-xl pointer-events-none transition-all">
            <p className="font-bold text-slate-100 flex items-center justify-between">
              <span>📍 {hoveredElement.name}</span>
              <span className="text-[9px] uppercase tracking-wider text-slate-400 font-semibold">{hoveredElement.type}</span>
            </p>
            <p className="text-slate-400 text-[11px] truncate">{hoveredElement.description}</p>
          </div>
        )}
      </div>

      {/* Formularios e Info Interactivas al Pie (Acordeón flexible) */}
      {clickPos && (
        <form onSubmit={handleSaveNewPin} className="p-3 bg-slate-950/90 border-t border-slate-800 flex flex-col gap-2">
          <div className="flex justify-between items-center bg-slate-900 px-2 py-1.5 rounded text-xs border border-slate-800">
            <span className="font-semibold text-amber-400">Coordenadas del Croquis:</span>
            <span className="font-mono text-[10px] text-slate-400">
              {(referenceCenter.lat + (50 - clickPos.y) * 0.002).toFixed(6)} N, {(referenceCenter.lng + (clickPos.x - 50) * 0.002).toFixed(6)} W
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-[10px] text-slate-400 mb-0.5">Nombre del Elemento</label>
              <input
                type="text"
                required
                value={newFormName}
                onChange={(e) => setNewFormName(e.target.value)}
                placeholder="Ej. Templo Central"
                className="w-full text-xs p-1.5 bg-slate-900 border border-slate-800 rounded focus:border-emerald-500 font-sans text-slate-100 placeholder:text-slate-600 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[10px] text-slate-400 mb-0.5">Elemento Lynch</label>
              <select
                value={newFormType}
                onChange={(e) => setNewFormType(e.target.value as any)}
                className="w-full text-xs p-1.5 bg-slate-900 border border-slate-800 rounded text-slate-200"
              >
                <option value="HITO">🚩 Hito (Referencia)</option>
                <option value="SENDA">🛣️ Senda (Vías)</option>
                <option value="NODO">🔵 Nodo (Cruce)</option>
                <option value="BORDE">🌊 Borde (Límite)</option>
                <option value="DISTRITO">🌳 Distrito (Barrio)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[10px] text-slate-400 mb-0.5">Observación / Justificación de campo</label>
            <input
              type="text"
              required
              value={newFormDesc}
              onChange={(e) => setNewFormDesc(e.target.value)}
              placeholder="¿Por qué es este elemento de Lynch?"
              className="w-full text-xs p-1.5 bg-slate-900 border border-slate-800 rounded focus:border-emerald-500 font-sans text-slate-100 placeholder:text-slate-600 focus:outline-none"
            />
          </div>

          <div className="flex gap-2 justify-end text-[11px] mt-1">
            <button
              type="button"
              onClick={() => setClickPos(null)}
              className="px-3 py-1.5 bg-slate-800 rounded hover:bg-slate-700 text-slate-300 transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 rounded text-white font-semibold transition-colors"
            >
              Registrar Elemento
            </button>
          </div>
        </form>
      )}

      {selectedElement && !clickPos && (
        <div className="p-3 bg-slate-950/95 border-t border-slate-800 flex flex-col gap-2">
          <div className="flex justify-between items-start">
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-sm font-bold text-slate-100">📍 {selectedElement.name}</span>
                <span className="text-[9px] px-1.5 py-0.2 rounded-full border border-slate-700 bg-slate-800 text-slate-300 font-mono">
                  {selectedElement.type}
                </span>
              </div>
              <p className="text-[11px] text-slate-400 font-mono mt-0.5">
                GPS: {selectedElement.lat.toFixed(6)} N, {selectedElement.lng.toFixed(6)} W
              </p>
            </div>
            {selectedElement.userCreated && onDeleteElement && (
              <button
                onClick={() => {
                  onDeleteElement(selectedElement.id);
                  setSelectedElement(null);
                }}
                className="p-1 text-red-400 hover:text-red-500 hover:bg-red-500/10 rounded transition-colors"
                title="Eliminar pin de campo"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
          </div>
          <p className="text-xs text-slate-300 bg-slate-900/50 p-2 rounded border border-slate-800 leading-relaxed">
            {selectedElement.description}
          </p>
          <div className="flex justify-end mt-1">
            <button
              onClick={() => setSelectedElement(null)}
              className="text-[10px] text-slate-400 hover:text-slate-100 px-2 py-1 rounded bg-slate-800"
            >
              Cerrar Detalle
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
