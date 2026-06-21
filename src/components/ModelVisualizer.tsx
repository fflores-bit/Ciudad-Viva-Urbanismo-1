import React, { useState } from 'react';
import { ArrowLeftRight, HelpCircle, CheckCircle, XCircle, TrendingUp, Landmark } from 'lucide-react';

interface GrowthModel {
  id: string;
  name: string;
  description: string;
  ventajas: string[];
  desventajas: string[];
  ordenacionText: string;
  demographics: { label: string; val: number }[];
}

export default function ModelVisualizer() {
  const [activeModelIndex, setActiveModelIndex] = useState(0);
  const [cardSwipeIndex, setCardSwipeIndex] = useState(0); // 0 = Ventajas, 1 = Desventajas

  const models: GrowthModel[] = [
    {
      id: "radiocentrico",
      name: "Modelo Radio-céntrico (Concéntrico)",
      description: "Desarrollo expansivo circular en anillos concéntricos en torno a un único núcleo o Distrito Central de Negocios (CBD). Idealizado originalmente por Ernest Burgess en 1925.",
      ventajas: [
        "Fácil accesibilidad radial hacia el centro de la ciudad.",
        "Mantiene una jerarquía clara de servicios urbanos.",
        "Optimiza el valor del suelo comercial del núcleo."
      ],
      desventajas: [
        "Saturación de tráfico severo en el punto de convergencia central.",
        "Segregación drástica por anillos socioeconómicos.",
        "Altos costos del suelo que expulsan la vivienda social."
      ],
      ordenacionText: "Uso del suelo altamente comercial en el núcleo del anillo 1, evolucionando a residencial multifamiliar de alta densidad en el anillo 2, e industrial periférico en niveles exteriores.",
      demographics: [
        { label: "Anillo 1 (CBD)", val: 95 },
        { label: "Anillo 2 (Transición)", val: 65 },
        { label: "Anillo 3 (Residencial)", val: 40 },
        { label: "Anillo 4 (Suburban)", val: 15 }
      ]
    },
    {
      id: "sectores",
      name: "Modelo por Sectores",
      description: "Iniciado por Homer Hoyt en 1939. El crecimiento no ocurre en anillos simétricos, sino en cuñas o sectores lineales estructurados a lo largo de autopistas o vías fluviales.",
      ventajas: [
        "Alineación natural con las principales infraestructuras viales.",
        "Zonificación industrial apartada del viento residencial.",
        "Movilidad de alta velocidad por carriles arteriales."
      ],
      desventajas: [
        "Incentiva la segregación extrema a lo largo de corredores enteros.",
        "Problemas graves de conectividad transversal entre sectores.",
        "Dependencia masiva de ejes lineales saturables."
      ],
      ordenacionText: "Zonificación industrial estricta concentrada en cuñas definidas alrededor de vías ferroviarias o marítimas, protegiendo las cuñas de vivienda residencial de vientos y contaminación.",
      demographics: [
        { label: "Sector Comercial", val: 80 },
        { label: "Sector Industrial", val: 20 },
        { label: "Sector Residencial Alto", val: 55 },
        { label: "Sector Residencial Bajo", val: 30 }
      ]
    },
    {
      id: "multimodal",
      name: "Modelo Multimodal (Núcleos Múltiples)",
      description: "Propuesto por Harris y Ullman en 1945. La ciudad se compone de varios núcleos de actividad especializados e independientes en lugar de un único centro dominante.",
      ventajas: [
        "Reduce de manera exponencial el congestionamiento en un único centro.",
        "Crea subcentros de empleo accesibles y equipamiento equilibrado.",
        "Adaptable a la escala de metrópolis modernas."
      ],
      desventajas: [
        "Proliferación de zonas muertas industriales o logísticas entre núcleos.",
        "Mayor consumo de suelo agrícola circundante.",
        "Dificultad en coordinar el transporte público masivo entre subcentros."
      ],
      ordenacionText: "Reserva territorial de subcentros comerciales emergentes y provisiones de espacio para conectar distritos de negocios alternos sin atravesar el casco viejo central.",
      demographics: [
        { label: "Núcleo CBD Viejo", val: 70 },
        { label: "Subcentro Tecnológico", val: 85 },
        { label: "Parque Logístico", val: 35 },
        { label: "Suburbio de Empleo", val: 50 }
      ]
    },
    {
      id: "compacto",
      name: "Modelo de Ciudad Compacta",
      description: "Propugnado por el Nuevo Urbanismo. Promueve altas densidades, usos de suelo mixtos integrados, y límites estrictos al crecimiento de la mancha periférica.",
      ventajas: [
        "Altamente caminable, favoreciendo la salud peatonal y ciclista.",
        "Uso eficiente de servicios públicos (agua, luz, drenaje centralizado).",
        "Preservación de cinturones verdes y áreas naturales."
      ],
      desventajas: [
        "Altas concentraciones de islas de calor urbanas si no hay infraestructura verde.",
        "Sensación de hacinamiento y congestión espacial.",
        "Costos inmobiliarios elevados por escasez de suelo expansivo."
      ],
      ordenacionText: "Zonificación de usos de suelo combinados (vertical mixto) con decretos de destino protegidos alrededor de hubs de tránsito masivo (TOD).",
      demographics: [
        { label: "Centro Densificado", val: 98 },
        { label: "Barrio Mixto", val: 90 },
        { label: "Área de Transición", val: 75 },
        { label: "Cinturón Verde", val: 5 }
      ]
    },
    {
      id: "difuso",
      name: "Modelo de Ciudad Difusa (Sprawl)",
      description: "Modelo fragmentado de baja densidad. Consiste en amplias subdivisiones de viviendas horizontales monofuncionales separadas por distancias significativas del trabajo.",
      ventajas: [
        "Vivienda unifamiliar con amplios jardines y alta privacidad.",
        "Menor concentración de ruido y contaminación atmosférica central.",
        "Tierra periférica barata y facilidades de construcción rápida."
      ],
      desventajas: [
        "Ineficiencia económica en el suministro de servicios públicos.",
        "Dependencia patológica del automóvil particular.",
        "Destrucción masiva de hábitats rurales y fragmentación ecológica."
      ],
      ordenacionText: "Provisiones excesivas de vialidades y reservas territoriales fragmentadas, requiriendo extensos instrumentos de infraestructura que elevan el gasto público municipal.",
      demographics: [
        { label: "Centralidad Débil", val: 40 },
        { label: "Suburbios 1", val: 25 },
        { label: "Suburbios 2", val: 20 },
        { label: "Área Conurbada", val: 12 }
      ]
    },
    {
      id: "gravitacional",
      name: "Modelo Gravitacional",
      description: "Concepto de atracción e interacción de masa urbana derivado de la ley de Newton. Entre más grande sea un nodo central, mayor magnetismo demográfico y laboral ejerce sobre áreas secundarias.",
      ventajas: [
        "Agrupación centralizada que potencia la innovación y economías de escala.",
        "Especialización regional de las poblaciones satélite circundantes.",
        "Facilidad para trazar infraestructuras de intercambio masivo."
      ],
      desventajas: [
        "Efecto de succión de talento y capital que empobrece a ciudades pequeñas.",
        "Saturación demográfica descontrolada en los polos del imán.",
        "Surgimiento de cinturones de asentamientos irregulares desabastecidos."
      ],
      ordenacionText: "Sistemas metropolitanos coordinados mediante comisiones de conurbación para mitigar el crecimiento desordenado inducido por la atracción del polo central.",
      demographics: [
        { label: "Polo Metropolitano", val: 95 },
        { label: "Ciudad Satélite", val: 60 },
        { label: "Zona de Atracción 1", val: 45 },
        { label: "Zona de Atracción 2", val: 25 }
      ]
    }
  ];

  const activeModel = models[activeModelIndex];

  // Renderizar diagramas vectoriales interactivos para cada modelo urbano
  const renderSvgDiagram = (modelId: string) => {
    switch (modelId) {
      case "radiocentrico":
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full text-slate-100">
            {/* Anillos concéntricos */}
            <circle cx="100" cy="100" r="85" className="fill-slate-800 stroke-slate-600 stroke-1" />
            <circle cx="100" cy="100" r="65" className="fill-slate-850 stroke-slate-600 stroke-1" />
            <circle cx="100" cy="100" r="45" className="fill-slate-900 stroke-slate-500 stroke-1" />
            <circle cx="100" cy="100" r="20" className="fill-amber-500/85 stroke-amber-400 stroke-1.5 animate-pulse" />
            
            {/* Radios de vialidad */}
            <line x1="100" y1="15" x2="100" y2="185" className="stroke-slate-500 stroke-2 stroke-dasharray-[4,4]" />
            <line x1="15" y1="100" x2="185" y2="100" className="stroke-slate-500 stroke-2 stroke-dasharray-[4,4]" />
            
            {/* Texto */}
            <text x="100" y="103" className="fill-white font-mono font-bold text-[8px] text-center" textAnchor="middle">CBD</text>
            <text x="100" y="52" className="fill-slate-400 font-sans text-[7px]" textAnchor="middle">ZONA 2</text>
            <text x="100" y="28" className="fill-slate-500 font-sans text-[7px]" textAnchor="middle">ZONA 3</text>
          </svg>
        );
      case "sectores":
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full text-slate-100">
            <rect width="200" height="200" className="fill-slate-800" />
            {/* Núcleo */}
            <circle cx="100" cy="100" r="18" className="fill-amber-500/85 stroke-white stroke-1" />
            
            {/* Sector Industrial a lo largo de vía */}
            <path d="M 100 100 L 40 40 L 0 70 L 60 115 Z" className="fill-rose-500/30 stroke-rose-400 stroke-1" />
            
            {/* Sector Residencial Alto */}
            <path d="M 100 100 L 160 30 L 190 80 L 130 130 Z" className="fill-emerald-500/30 stroke-emerald-400 stroke-1" />
            
            {/* Sector Residencial Bajo */}
            <path d="M 100 100 L 100 200 L 30 180 L 40 120 Z" className="fill-blue-500/30 stroke-blue-400 stroke-1" />
            
            {/* Eje Vial del Sector */}
            <line x1="100" y1="100" x2="10" y2="10" className="stroke-amber-400 stroke-3" />
            
            <text x="100" y="103" className="fill-white font-mono font-bold text-[8px]" textAnchor="middle">CBD</text>
            <text x="35" y="80" className="fill-rose-300 font-sans text-[7px] font-semibold">IND</text>
            <text x="150" y="70" className="fill-emerald-300 font-sans text-[7px] font-semibold">RES ALTO</text>
            <text x="60" y="160" className="fill-blue-300 font-sans text-[7px] font-semibold">RES BAJO</text>
          </svg>
        );
      case "multimodal":
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full">
            <rect width="200" height="200" className="fill-slate-800" />
            
            {/* Núcleo Central CBD */}
            <circle cx="70" cy="80" r="22" className="fill-amber-500/80 stroke-white stroke-1" />
            <text x="70" y="83" className="fill-white font-mono font-bold text-[8px]" textAnchor="middle">CBD</text>
            
            {/* Subcentro Tecnológico */}
            <circle cx="140" cy="65" r="15" className="fill-blue-500/80 stroke-white stroke-1" />
            <text x="140" y="68" className="fill-white font-mono font-semibold text-[7px]" textAnchor="middle">TECH</text>
            
            {/* Núcleo Industrial */}
            <rect x="25" y="120" width="35" height="30" className="fill-rose-500/80 stroke-white stroke-1" />
            <text x="42.5" y="138" className="fill-white font-mono font-semibold text-[7px]" textAnchor="middle">IND</text>
            
            {/* Parque Residencial Metropolitano */}
            <circle cx="150" cy="140" r="18" className="fill-emerald-500/70 stroke-white stroke-1" />
            <text x="150" y="143" className="fill-white font-mono font-semibold text-[7px]" textAnchor="middle">SUB</text>
            
            {/* Caminos de interconexión */}
            <line x1="70" y1="80" x2="140" y2="65" className="stroke-slate-500 stroke-1.5 stroke-dasharray-[2,4]" />
            <line x1="70" y1="80" x2="42.5" y2="120" className="stroke-slate-500 stroke-1.5 stroke-dasharray-[2,4]" />
            <line x1="140" y1="65" x2="150" y2="140" className="stroke-slate-500 stroke-1.5 stroke-dasharray-[2,4]" />
          </svg>
        );
      case "compacto":
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full">
            <rect width="200" height="200" className="fill-slate-800" />
            
            {/* Cinturón Verde Exterior */}
            <circle cx="100" cy="100" r="85" className="fill-none stroke-emerald-500/60 stroke-8" />
            <text x="100" y="27" className="fill-emerald-400 font-sans text-[7px] font-bold" textAnchor="middle">CINTURÓN VERDE DE PRESERVACIÓN</text>
            
            {/* Núcleo Altamente Denso */}
            <circle cx="100" cy="100" r="60" className="fill-emerald-900/10 stroke-slate-500 stroke-1" />
            
            {/* Edificios abstractos */}
            <rect x="75" y="80" width="10" height="35" className="fill-slate-300 stroke-slate-650" />
            <rect x="90" y="70" width="12" height="48" className="fill-emerald-500/90 stroke-slate-650" />
            <rect x="106" y="85" width="10" height="30" className="fill-slate-400 stroke-slate-650" />
            <rect x="120" y="90" width="14" height="22" className="fill-slate-300 stroke-slate-650" />
            
            {/* Plaza Central */}
            <circle cx="100" cy="140" r="10" className="fill-amber-400/80" />
            <text x="100" y="143" className="fill-white font-mono font-bold text-[6px]" textAnchor="middle">PLAZA</text>
          </svg>
        );
      case "difuso":
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full">
            <rect width="200" height="200" className="fill-slate-800" />
            
            {/* Carreteras extensas */}
            <line x1="0" y1="50" x2="200" y2="150" className="stroke-slate-500 stroke-1.5" />
            <line x1="50" y1="0" x2="150" y2="200" className="stroke-slate-500 stroke-1.5" />
            
            {/* Burbujitas fragmentadas de vivienda (Monofuncional) */}
            <circle cx="35" cy="40" r="12" className="fill-rose-500/40 stroke-rose-400 stroke-1" />
            <circle cx="170" cy="150" r="16" className="fill-rose-500/40 stroke-rose-400 stroke-1" />
            <circle cx="120" cy="60" r="10" className="fill-rose-500/40 stroke-rose-400 stroke-1" />
            <circle cx="65" cy="160" r="14" className="fill-rose-500/40 stroke-rose-400 stroke-1" />
            
            {/* Centro desconectado */}
            <circle cx="100" cy="100" r="15" className="fill-slate-600/30 stroke-slate-500 stroke-1" />
            <text x="100" y="103" className="fill-slate-400 font-sans text-[6px]" textAnchor="middle">VACÍO</text>
            
            {/* Comentarios */}
            <text x="170" y="128" className="fill-slate-400 font-sans text-[6px] font-semibold" textAnchor="middle">SUBURBIO</text>
            <text x="35" y="22" className="fill-slate-400 font-sans text-[6px] font-semibold" textAnchor="middle">FRACC.</text>
          </svg>
        );
      case "gravitacional":
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full">
            <rect width="200" height="200" className="fill-slate-800" />
            
            {/* Polo Principal Central (Elevada Masa) */}
            <circle cx="100" cy="100" r="30" className="fill-teal-600/90 stroke-white stroke-1.5 animate-pulse" />
            <text x="100" y="103" className="fill-white font-mono font-bold text-[8px]" textAnchor="middle">POLO CENTRAL</text>
            
            {/* Ciudades secundarias atraídas */}
            <circle cx="35" cy="45" r="12" className="fill-slate-600 stroke-slate-500" />
            <text x="35" y="48" className="fill-slate-300 font-sans text-[6px]" textAnchor="middle">SATÉLITE A</text>
            
            <circle cx="165" cy="150" r="10" className="fill-slate-600 stroke-slate-500" />
            <text x="165" y="153" className="fill-slate-300 font-sans text-[6px]" textAnchor="middle">SATÉLITE B</text>
            
            {/* Flechas vectoriales de atracción */}
            <path d="M 50 60 Q 75 75 80 80" className="fill-none stroke-amber-400 stroke-1.5 marker-end" />
            <path d="M 145 130 Q 120 115 115 112" className="fill-none stroke-amber-400 stroke-1.5 marker-end" />
            
            <text x="100" y="165" className="fill-amber-300 font-sans text-[7px]" textAnchor="middle">FUERZA DE ATRACCIÓN GM = M1*M2 / d²</text>
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col gap-4 font-sans text-slate-300 bg-slate-900 border border-slate-850 p-3.5 rounded-xl self-stretch relative">
      
      {/* Botones selectores de Modelos */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-1 bg-slate-950 p-1 rounded-lg border border-slate-850">
        {models.map((m, idx) => (
          <button
            key={m.id}
            type="button"
            id={`model-tab-${m.id}`}
            onClick={() => {
              setActiveModelIndex(idx);
              setCardSwipeIndex(0); // Resetear a Ventajas
            }}
            className={`px-2 py-2 text-[10px] sm:text-xs font-semibold rounded text-center transition-all ${
              activeModelIndex === idx
                ? 'bg-emerald-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
            }`}
          >
            {m.name.split(' (')[0]}
          </button>
        ))}
      </div>

      {/* Grid del Visualizador Activo */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        {/* Diagrama SVG interactivo */}
        <div className="md:col-span-5 flex justify-center bg-slate-950/60 border border-slate-800 rounded-xl p-3 aspect-square max-w-[220px] mx-auto w-full shadow-inner relative">
          {renderSvgDiagram(activeModel.id)}
          <span className="absolute bottom-1 bg-slate-900/90 text-slate-400 border border-slate-800 border-none font-mono text-[8px] px-1 py-0.2 rounded font-semibold text-[10px]">
            ESQUEMA VECTORIAL ASIGNATURA
          </span>
        </div>

        {/* Descripción general */}
        <div className="md:col-span-7 flex flex-col gap-2.5">
          <h4 className="text-sm font-bold text-slate-100 flex items-center gap-1.5 leading-snug">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
            {activeModel.name}
          </h4>
          <p className="text-[11px] text-slate-400 leading-relaxed bg-slate-950/30 p-2 border border-slate-800 rounded">
            {activeModel.description}
          </p>

          {/* Instrumento de Ordenación e Impacto */}
          <div className="flex gap-2 items-start bg-slate-950/70 border-l-2 border-amber-500 p-2 rounded-r">
            <Landmark className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
            <div>
              <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wide block">Instrumento Planificador Asociado</span>
              <span className="text-[10.5px] mt-0.5 text-slate-300 leading-normal block">{activeModel.ordenacionText}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Swipeable de Ventajas o Desventajas - Material 3 Tarjetas de Arrastre */}
      <div className="flex flex-col gap-2 mt-1">
        <div className="flex items-center justify-between border-b border-slate-800 pb-1.5">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1">
            <ArrowLeftRight className="w-3 px-0 h-3 text-emerald-400" />
            Análisis de Impacto Territorial
          </span>
          <div className="flex bg-slate-950 p-0.5 rounded border border-slate-850">
            <button
              onClick={() => setCardSwipeIndex(0)}
              id="impact-advantage-btn"
              className={`px-2.5 py-1 text-[10px] font-bold rounded ${
                cardSwipeIndex === 0 ? 'bg-emerald-600/30 text-emerald-400 border border-emerald-500/20' : 'text-slate-500'
              }`}
            >
              Ventajas (Pro)
            </button>
            <button
              onClick={() => setCardSwipeIndex(1)}
              id="impact-disadvantage-btn"
              className={`px-2.5 py-1 text-[10px] font-bold rounded ${
                cardSwipeIndex === 1 ? 'bg-red-600/30 text-red-400 border border-red-500/20' : 'text-slate-500'
              }`}
            >
              Desventajas (Contras)
            </button>
          </div>
        </div>

        {cardSwipeIndex === 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {activeModel.ventajas.map((vent, i) => (
              <div key={i} className="flex gap-2 p-2.5 bg-emerald-950/15 border border-emerald-850/40 rounded-lg text-xs">
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span className="text-slate-300 leading-relaxed text-[11px]">{vent}</span>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {activeModel.desventajas.map((desv, i) => (
              <div key={i} className="flex gap-2 p-2.5 bg-red-950/15 border border-red-850/40 rounded-lg text-xs">
                <XCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                <span className="text-slate-300 leading-relaxed text-[11px]">{desv}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Gráficos Demográficos Simples */}
      <div className="bg-slate-950/40 border border-slate-850 p-2.5 rounded-lg flex flex-col gap-2 mt-1">
        <span className="text-[11.5px] font-semibold text-slate-200 flex items-center gap-1.5">
          <TrendingUp className="w-4 h-4 text-teal-400" />
          Análisis del Densidad Demográfica de Referencia (Urbanismo I)
        </span>
        <div className="space-y-1.5 mt-1">
          {activeModel.demographics.map((demo, idx) => (
            <div key={idx} className="flex items-center gap-3">
              <span className="text-[10px] text-slate-400 font-mono w-28 truncate">{demo.label}</span>
              <div className="flex-1 bg-slate-800 h-2 rounded overflow-hidden">
                <div
                  className="bg-teal-500 h-full rounded transition-all duration-500"
                  style={{ width: `${demo.val}%` }}
                />
              </div>
              <span className="text-[10px] font-mono text-teal-400 font-bold w-8 text-right">{demo.val} hab/hectárea</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
