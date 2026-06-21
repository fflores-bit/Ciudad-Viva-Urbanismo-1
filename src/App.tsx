import React, { useState, useEffect } from 'react';
import { 
  Home, BookOpen, Compass, Layers, FolderHeart, GraduationCap, 
  MapPin, Menu, Wifi, Battery, ChevronRight, Search, Landmark,
  Award, RefreshCw, Send, CheckCircle2, AlertCircle, FileSpreadsheet,
  Download, Image as ImageIcon, Camera, Calendar, Play, Moon, Sun, 
  ExternalLink, ChevronLeft, Trash2, Milestone, Footprints, Grid, Smartphone
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { jsPDF } from 'jspdf';

// Componentes Creados
import CodeExplorer from './components/CodeExplorer';
import InteractiveMap, { LynchElement } from './components/InteractiveMap';
import ModelVisualizer from './components/ModelVisualizer';
import SketchCanvas from './components/SketchCanvas';
import { CodeFile } from './types/codebase';
import { kotlinCodebase } from './data/kotlinCodebase';

// Tipos locales
interface GlossaryItem {
  term: string;
  definition: string;
  category: string;
}

interface PortfolioItem {
  id: string;
  type: 'sketch' | 'photo' | 'note';
  title: string;
  content: string; // Image DataUrl or custom note text
  timestamp: string;
  coordinates?: string;
}

export default function App() {
  // Configuración de visualización global
  const [activeTab, setActiveTab] = useState<'APP' | 'CODE'>('APP');
  const [focusedCodeFile, setFocusedCodeFile] = useState<string>('MainActivity.kt');
  const [systemClock, setSystemClock] = useState('12:00');
  const [isGuideOpen, setIsGuideOpen] = useState(true);
  
  // Estados de la simulación de la App Android
  const [showOnboarding, setShowOnboarding] = useState(true);
  const [onboardingStep, setOnboardingStep] = useState(0);
  const [currentScreen, setCurrentScreen] = useState<'home' | 'learning' | 'models' | 'intervention' | 'portfolio'>('home');
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [courseProgress, setCourseProgress] = useState(35); // Porcentaje de progreso
  
  // Estado del glosario
  const [glossarySearch, setGlossarySearch] = useState('');
  const [selectedLynchConcept, setSelectedLynchConcept] = useState<'ALL' | 'SENDA' | 'BORDE' | 'DISTRITO' | 'NODO' | 'HITO'>('ALL');

  // Elementos de la simulación Kevin Lynch
  const [lynchPins, setLynchPins] = useState<LynchElement[]>([
    { id: '1', name: 'Zócalo de la Ciudad', description: 'Plaza principal de la urbe, epicentro de flujos y asambleas cívicas. Funciona como un nodo neurálgico clave.', type: 'NODO', x: 50, y: 39, lat: 19.4326, lng: -99.1332 },
    { id: '2', name: 'Río de la Piedad (Kanal)', description: 'Límite lineal que fragmenta el tejido social norte y sur de la metrópoli.', type: 'BORDE', x: 58, y: 52, lat: 19.4005, lng: -99.1235 },
    { id: '3', name: 'Catedral Metropolitana', description: 'Hito visual de gran escala y torreón de referencia que se divisa desde cualquier punto del anillo comercial.', type: 'HITO', x: 49, y: 34, lat: 19.4343, lng: -99.1331 },
    { id: '4', name: 'Paseo de la Reforma', description: 'Senda emblemática con trazo arbolado diseñada para articular flujos peatonales y de transporte masivo.', type: 'SENDA', x: 30, y: 40, lat: 19.4260, lng: -99.1678 },
    { id: '5', name: 'Barrio Histórico San Ángel', description: 'Distrito con un carácter colonial definido y texturas singulares de adoquín e identidad local.', type: 'DISTRITO', x: 26, y: 75, lat: 19.3468, lng: -99.1915 }
  ]);

  // Estado del Portfolio de Asignatura
  const [portfolio, setPortfolio] = useState<PortfolioItem[]>([
    {
      id: 'p-1',
      type: 'note',
      title: 'Nota de Visita de Campo - Traza Central',
      content: 'Observé una traza urbana predominantemente ortogonal en el centro. Sin embargo, al aproximarse a las barreras naturales (río), el tejido se desarticula creando cuellos de botella.',
      timestamp: '2026-06-18 10:30 AM',
      coordinates: '19.4326° N, 99.1332° W'
    }
  ]);

  // Plantilla del Proyecto de Asignatura (Guía Paso a Paso)
  const [projectData, setProjectData] = useState({
    name: 'Plan de Revitalización del Corredor Estudiantil TecNM',
    fundamentacion: 'El entorno inmediato presenta una carencia severa de sendas peatonales seguras y nodos de integración social para los estudiantes, provocando dispersión urbana y riesgos de movilidad.',
    planeacion: 'Se propone rediseñar las sendas viales con enfoque de calles completas, integrando ciclovías, un cinturón verde biofílico y un hito escultórico central interactivo.',
    ejecucion: 'Etapa 1: Urbanismo táctico y pintura urbana. Etapa 2: Infraestructura fija y arborización. Etapa 3: Integración de comercios locales y quioscos.',
    evaluacion: 'Evaluación cualitativa mediante aforos de usuarios peatonales semanales y encuestas de percepción estudiantil utilizando bitácoras digitales.'
  });

  // Estado del Quiz Interactivo
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  const [currentQuizQuestion, setCurrentQuizQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState(false);

  const quizQuestions = [
    {
      q: "¿Cuáles son los 5 elementos del paisaje urbano propuestos por Kevin Lynch de acuerdo a su obra 'La Imagen de la Ciudad'?",
      options: [
        "Edificios, Calles, Semáforos, Parques y Alumbrado Público",
        "Sendas, Bordes, Distritos, Nodos e Hitos",
        "Traza Ortogonal, Densidad Vial, Infraestructura Verde, Catastro y Usos",
        "Radio-céntrico, Por sectores, Multimodal, Compacto y Difuso"
      ],
      correct: 1,
      explanation: "Lynch propone en 1960 que la representatividad mental de los ciudadanos se divide en cinco categorías: Sendas (vías), Bordes (límites), Distritos (barrios), Nodos (cruces neurálgicos) e Hitos (referencias visuales)."
    },
    {
      q: "¿Qué modelo de crecimiento urbano propone cuñas o sectores lineales estructurados a lo largo de autopistas o vías fluviales?",
      options: [
        "Modelo Radio-céntrico de Ernest Burgess",
        "Modelo de Ciudad Compacta del Nuevo Urbanismo",
        "Modelo por Sectores de Homer Hoyt (1939)",
        "Modelo Multimodal de Harris y Ullman"
      ],
      correct: 2,
      explanation: "Homer Hoyt propuso que las ciudades se expanden no en círculos simétricos, sino en forma radial de cuña (sectores) influenciados por los costos del transporte y la cercanía de infraestructuras lineales."
    },
    {
      q: "¿Qué instrumento de ordenación territorial define un área reservada para el desarrollo urbano de futuras ampliaciones?",
      options: [
        "Reserva Territorial",
        "Zonificación de Usos del suelo",
        "Garantías de Destino comercial",
        "Cinturón de Amortiguamiento ecológico"
      ],
      correct: 0,
      explanation: "Las Reservas Territoriales son áreas que la planificación prevé para el crecimiento ordenado a mediano y largo plazo, evitando la especulación del suelo y asentamientos irregulares desabastecidos."
    },
    {
      q: "En el Modo Campo, si un estudiante detecta una barrera física natural como un canal de agua o barranca, ¿con qué elemento de Lynch debe etiquetarlo?",
      options: [
        "Senda",
        "Borde",
        "Distrito",
        "Nodo"
      ],
      correct: 1,
      explanation: "Los Bordes son elementos lineales que el observador no usa ni considera sendas, sino rupturas en el paisaje (muros, barrancas, vías del tren, canales de agua)."
    },
    {
      q: "¿Cuál de las siguientes metodologías enfatiza el diseño urbano regenerativo, la biodiversidad local y la reducción drástica de la huella ecológica?",
      options: [
        "Metodología Tradicional Centralizada",
        "Planeación Participativa Social",
        "Metodología de Ecourbanismo",
        "Metodología Estratégica Inmobiliaria"
      ],
      correct: 2,
      explanation: "El Ecourbanismo aplica principios ecológicos al diseño de comunidades mixtas buscando la sostenibilidad del ciclo de agua, reciclaje y equilibrio biofílico con el paisaje."
    }
  ];

  // Glosario base
  const glossary: GlossaryItem[] = [
    { term: "Traza Urbana", definition: "El plano y ordenación vial de una ciudad. Determina la morfología y división catastral (ej. retícula ortogonal, radial, irregular).", category: "Morfología" },
    { term: "Equipamiento Urbano", definition: "Conjunto de inmuebles, instalaciones y construcciones destinadas a proveer servicios públicos a la población (parques, hospitales, escuelas).", category: "Infraestructura" },
    { term: "Zonificación", definition: "División del territorio del municipio en sectores homogéneos para regular los usos, destinos, alturas y coeficientes de ocupación (COS/CUS).", category: "Políticas" },
    { term: "Densidad de Población", definition: "Relación entre el número de habitantes de un sector urbano y la superficie que ocupan, medida típicamente en habitantes por hectárea.", category: "Demografía" },
    { term: "Usos de Suelo", definition: "Las actividades permitidas en un predio determinado. Se dividen en residenciales, comerciales, de servicios, industriales o conservación.", category: "Instrumentos" },
    { term: "Resiliencia Urbana", definition: "La capacidad de las comunidades sociales e infraestructuras de la ciudad para asimilar shocks o desastres y recuperarse plenamente.", category: "Sostenibilidad" },
    { term: "Límite Urbano", definition: "Línea político-administrativa o física que deslinda las áreas propiamente edificadas de las de uso forestal, agrícola o de conservación rural.", category: "Instrumentos" }
  ];

  // Simular la actualización del reloj
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const hours = now.getHours().toString().padStart(2, '0');
      const mins = now.getMinutes().toString().padStart(2, '0');
      setSystemClock(`${hours}:${mins}`);
    };
    updateTime();
    const interval = setInterval(updateTime, 10000);
    return () => clearInterval(interval);
  }, []);

  // Agregar elemento al mapa de Lynch
  const handleAddNewLynchPin = (newPin: Omit<LynchElement, 'id'>) => {
    const pin: LynchElement = {
      ...newPin,
      id: `std-${Date.now()}`
    };
    setLynchPins([...lynchPins, pin]);
    
    // Auto complementar progreso
    if (courseProgress < 85) {
      setCourseProgress(prev => Math.min(prev + 10, 100));
    }

    // Auto-enfocar el archivo de Compose correspondiente a Mapas en la barra derecha para propósitos educativos!
    setFocusedCodeFile('LynchScreen.kt');
  };

  const handleDeleteLynchPin = (id: string) => {
    setLynchPins(lynchPins.filter(p => p.id !== id));
  };

  // Guardar Croquis dibujado por el usuario
  const handleSaveSketchToPortfolio = (dataUrl: string, name: string) => {
    const newItem: PortfolioItem = {
      id: `p-${Date.now()}`,
      type: 'sketch',
      title: name,
      content: dataUrl,
      timestamp: new Date().toLocaleString(),
      coordinates: '19.4326° N, 99.1332° W' // GPS del campus por defecto
    };
    setPortfolio([newItem, ...portfolio]);
    
    // Auto complementar progreso
    setCourseProgress(prev => Math.min(prev + 15, 100));
    
    // Enfocar el archivo de Compose del Canvas
    setFocusedCodeFile('PortfolioScreen.kt');
  };

  const handleDeletePortfolioItem = (id: string) => {
    setPortfolio(portfolio.filter(p => p.id !== id));
  };

  // Generador de PDF usando jsPDF
  const handleExportPortfolioPdf = () => {
    const doc = new jsPDF();
    let y = 20;

    // Portada del Proyecto Final
    doc.setFont("helvetica", "bold");
    doc.setFontSize(22);
    doc.setTextColor(15, 71, 161); // BlueSlate Architectural Blue
    doc.text("CIUDAD VIVA - PORTAFOLIO URBANISMO I", 15, y);
    
    y += 10;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(100, 116, 139);
    doc.text(`Generado el: ${new Date().toLocaleString()} | TecNM - Cátedra de Urbanismo`, 15, y);
    
    y += 12;
    doc.setDrawColor(200, 200, 200);
    doc.line(15, y, 195, y);
    
    // Sección 1: Proyecto Guiado del Estudiante
    y += 15;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.setTextColor(33, 33, 33);
    doc.text("1. Proyecto de de la Asignatura", 15, y);

    y += 8;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.text("Título de la Propuesta:", 15, y);
    doc.setFont("helvetica", "normal");
    doc.text(projectData.name, 60, y);

    y += 8;
    doc.setFont("helvetica", "bold");
    doc.text("A) Fundamentación Urbana:", 15, y);
    y += 5;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    const wrapFund = doc.splitTextToSize(projectData.fundamentacion, 175);
    doc.text(wrapFund, 15, y);
    y += (wrapFund.length * 5) + 3;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.text("B) Propuesta & Planeación:", 15, y);
    y += 5;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    const wrapPlan = doc.splitTextToSize(projectData.planeacion, 175);
    doc.text(wrapPlan, 15, y);
    y += (wrapPlan.length * 5) + 3;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.text("C) Plan de Ejecución:", 15, y);
    y += 5;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    const wrapEjec = doc.splitTextToSize(projectData.ejecucion, 175);
    doc.text(wrapEjec, 15, y);
    y += (wrapEjec.length * 5) + 3;

    // Nueva Página para el mapa y bosquejos
    doc.addPage();
    y = 20;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.setTextColor(15, 71, 161);
    doc.text("2. Bitácora de Campo de Kevin Lynch", 15, y);
    
    y += 8;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(33, 33, 33);
    doc.text(`Total de elementos georreferenciados en Modo Campo: ${lynchPins.length}`, 15, y);

    lynchPins.forEach((pin, i) => {
      if (y > 250) { doc.addPage(); y = 20; }
      y += 10;
      doc.setFont("helvetica", "bold");
      doc.setFontSize(11);
      doc.text(`[${pin.type}] ${pin.name}`, 15, y);
      y += 5;
      doc.setFont("helvetica", "normal");
      doc.setFontSize(9.5);
      doc.setTextColor(100, 116, 139);
      doc.text(`GPS Coords: ${pin.lat.toFixed(5)} N, ${pin.lng.toFixed(5)} W`, 15, y);
      y += 4;
      doc.setTextColor(33, 33, 33);
      const wrapDesc = doc.splitTextToSize(pin.description, 170);
      doc.text(wrapDesc, 15, y);
      y += (wrapDesc.length * 4);
    });

    // Dibujar croquis o bosquejos si existen
    const sketchItems = portfolio.filter(item => item.type === 'sketch');
    if (sketchItems.length > 0) {
      doc.addPage();
      y = 20;
      doc.setFont("helvetica", "bold");
      doc.setFontSize(14);
      doc.setTextColor(15, 71, 161);
      doc.text("3. Croquis de Arquitectura y Urbanismo", 15, y);

      sketchItems.forEach((sketch, i) => {
        if (y > 220) { doc.addPage(); y = 20; }
        y += 8;
        doc.setFont("helvetica", "bold");
        doc.setFontSize(11);
        doc.setTextColor(33, 33, 33);
        doc.text(sketch.title, 15, y);
        y += 5;
        doc.setFont("helvetica", "normal");
        doc.setFontSize(9);
        doc.text(`Creado el: ${sketch.timestamp}`, 15, y);
        
        y += 6;
        try {
          doc.addImage(sketch.content, 'PNG', 15, y, 100, 60);
          y += 68;
        } catch (e) {
          doc.text("[Imagen no procesada por codificación]", 15, y);
          y += 10;
        }
      });
    }

    // Guardar archivo PDF con descarga nativa del navegador
    doc.save(`${projectData.name.replace(/\s+/g, '_')}_Portafolio.pdf`);
    
    // Notificación exitosa virtual en el drawer de la app
    const progressNew = Math.min(courseProgress + 20, 100);
    setCourseProgress(progressNew);
    
    // Enfocar el archivo de Android que genera PDFs nativos
    setFocusedCodeFile('PdfGenerator.kt');
  };

  // Manejar el Quiz
  const handleAnswerSelection = (index: number) => {
    if (isAnswerSubmitted) return;
    setSelectedAnswer(index);
  };

  const handleSubmitAnswer = () => {
    if (selectedAnswer === null) return;
    setIsAnswerSubmitted(true);
    if (selectedAnswer === quizQuestions[currentQuizQuestion].correct) {
      setQuizScore(prev => prev + 20); // 20 puntos por pregunta
    }
  };

  const handleNextQuestion = () => {
    setSelectedAnswer(null);
    setIsAnswerSubmitted(false);
    if (currentQuizQuestion < quizQuestions.length - 1) {
      setCurrentQuizQuestion(prev => prev + 1);
    } else {
      // Fin del Quiz
      setShowQuiz(false);
      // Auto complementar progreso de la materia
      if (quizScore >= 80) {
        setCourseProgress(prev => Math.min(prev + 15, 100));
      }
    }
  };

  const startNewQuiz = () => {
    setQuizScore(0);
    setCurrentQuizQuestion(0);
    setSelectedAnswer(null);
    setIsAnswerSubmitted(false);
    setShowQuiz(true);
  };

  const filteredGlossary = glossary.filter(g => 
    g.term.toLowerCase().includes(glossarySearch.toLowerCase()) || 
    g.definition.toLowerCase().includes(glossarySearch.toLowerCase()) ||
    g.category.toLowerCase().includes(glossarySearch.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#f4f7f6] text-slate-800 flex flex-col font-sans selection:bg-emerald-100 selection:text-emerald-850">
      
      {/* Navbar Superior del Entorno Educativo */}
      <header className="px-6 py-4 border-b border-[#e2eae6] bg-white/90 backdrop-blur-md flex flex-col md:flex-row md:items-center justify-between gap-4 sticky top-0 z-50 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#c6f6d5] to-[#b2f5ea] flex items-center justify-center font-extrabold text-[14px] text-emerald-800 shadow-sm border border-[#a7f3d0]">
            🌳 CV
          </div>
          <div>
            <h1 className="text-xl font-light tracking-tight text-emerald-800 flex items-center gap-2">
              Ciudad Viva <span className="font-bold text-slate-800">Urbanismo I</span>
              <span className="text-[9px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100/80">TecNM</span>
            </h1>
            <p className="text-[10px] text-slate-500 mt-0.5 uppercase tracking-[0.18em] font-semibold">Entorno de Simulación Integrado & Prácticas de Campo</p>
          </div>
        </div>

        {/* Selector de Pantallas Principal */}
        <div className="flex bg-[#e8edea] p-1 rounded-xl border border-[#d2dfd8]/80 self-start md:self-auto shadow-inner">
          <button
            onClick={() => setActiveTab('APP')}
            id="tab-simulador-btn"
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'APP' 
                ? 'bg-white text-emerald-850 shadow border border-emerald-100/60' 
                : 'text-slate-600 hover:text-slate-800'
            }`}
          >
            <Smartphone className="w-4 h-4 text-emerald-600" />
            <span>📱 Simulador de App</span>
          </button>
          <button
            onClick={() => setActiveTab('CODE')}
            id="tab-files-btn"
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'CODE' 
                ? 'bg-white text-blue-900 shadow border border-blue-100/60' 
                : 'text-slate-600 hover:text-slate-800'
            }`}
          >
            <Layers className="w-4 h-4 text-blue-600" />
            <span>💻 Código Kotlin (Compose)</span>
          </button>
        </div>
      </header>

      {/* Cuerpo principal de la vista */}
      <main className="flex-1 p-4 md:p-6 max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* GUÍA DE APRENDIZAJE: DESCRIPCIÓN LLAMATIVA Y EJEMPLOS */}
        <div className="lg:col-span-12 bg-gradient-to-br from-[#f0fdf4] via-[#f7fee7] to-[#ecfdf5] border border-emerald-150 p-5 md:p-6 rounded-3xl shadow-sm relative overflow-hidden transition-all duration-300">
          <div className="absolute -right-16 -top-16 w-48 h-48 bg-emerald-100/30 rounded-full blur-2xl pointer-events-none" />
          <div className="absolute -left-16 -bottom-16 w-48 h-48 bg-lime-150/30 rounded-full blur-2xl pointer-events-none" />
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
            <div className="flex items-start gap-3">
              <span className="text-3xl select-none mt-1">✨</span>
              <div>
                <h2 className="text-base md:text-lg font-extrabold text-emerald-950 flex flex-wrap items-center gap-2">
                  Guía de Campo & Entorno de Desarrollo
                  <span className="text-[9px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-600 text-white border border-emerald-500 shadow-sm">¿Cómo funciona?</span>
                </h2>
                <p className="text-xs text-slate-600 mt-1 max-w-3xl leading-relaxed">
                  Bienvenido a la plataforma interactiva de **Urbanismo I** (TecNM). Diseña simulaciones de la **Ciudad Viva**, observa cómo tus aportaciones actualizan la base de datos local y explora el código fuente simultáneamente.
                </p>
              </div>
            </div>
            
            <button 
              onClick={() => setIsGuideOpen(!isGuideOpen)}
              className="px-3.5 py-2 bg-white text-emerald-900 border border-emerald-200/60 hover:bg-emerald-50 text-xs font-bold rounded-xl transition-all shadow-xs flex items-center gap-1.5 self-start md:self-auto shrink-0"
            >
              {isGuideOpen ? 'Ocultar Explicación' : '¿Por qué hay códigos?'}
              <RefreshCw className={`w-3.5 h-3.5 text-emerald-600 transition-transform ${isGuideOpen ? 'rotate-180' : ''}`} />
            </button>
          </div>

          <AnimatePresence>
            {isGuideOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0, marginTop: 0 }}
                animate={{ opacity: 1, height: 'auto', marginTop: 16 }}
                exit={{ opacity: 0, height: 0, marginTop: 0 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden"
              >
                <div className="h-px bg-emerald-100/60 my-4" />

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs leading-relaxed text-slate-600">
                  {/* Carta 1: ¿Por qué hay códigos? */}
                  <div className="p-4 bg-white/80 backdrop-blur-md rounded-2xl border border-emerald-100/50 shadow-2xs flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-lg">💡</span>
                        <h4 className="font-extrabold text-emerald-950">¿Por qué hay código al lado?</h4>
                      </div>
                      <p className="text-[11px] text-slate-500 leading-normal mb-3">
                        ¡Este simulador es también un sandbox de desarrollo! Al dar clic o guardar datos en el celular simulator, la sección de la derecha **enfoca de inmediato el archivo fuente correspondiente en código Kotlin**. Así aprendes a programar aplicaciones móviles nativas de Urbanismo seguras.
                      </p>
                    </div>
                    <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] font-mono font-bold text-amber-700">
                      <span>🔗 Enfoque Automático</span>
                      <span className="bg-amber-100/80 px-2 py-0.5 rounded border border-amber-200 text-amber-800">Sincronizado</span>
                    </div>
                  </div>

                  {/* Carta 2: Ejemplo Práctico de Funcionamiento */}
                  <div className="p-4 bg-white/80 backdrop-blur-md rounded-2xl border border-emerald-100/50 shadow-2xs flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-lg">🛠️</span>
                        <h4 className="font-extrabold text-emerald-950">Ejemplo de Uso Rápido</h4>
                      </div>
                      <ul className="space-y-1.5 text-[11px] text-slate-500 mb-3 list-decimal list-inside pl-0.5">
                        <li>
                          Navega a <strong className="text-slate-700">"Kevin Lynch"</strong> y da clic en los elementos sobre el mapa para alterar flujos.
                        </li>
                        <li>
                          Agrega una observación o dibujo rápido en la pestaña de <strong className="text-slate-700">"Portafolio"</strong>.
                        </li>
                        <li>
                          Verás las tablas Room SQL actualizándose en tiempo real en los códigos.
                        </li>
                      </ul>
                    </div>
                    <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] font-mono font-bold text-blue-700">
                      <span>📱 Interactividad Activa</span>
                      <span className="bg-blue-100/80 px-2 py-0.5 rounded border border-blue-200 text-blue-800">Modo Local</span>
                    </div>
                  </div>

                  {/* Carta 3: Tu Portafolio Académico */}
                  <div className="p-4 bg-white/80 backdrop-blur-md rounded-2xl border border-emerald-100/50 shadow-2xs flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-lg">🎨</span>
                        <h4 className="font-extrabold text-emerald-950">Croquis & Reporterías</h4>
                      </div>
                      <p className="text-[11px] text-slate-500 leading-normal mb-3">
                        Dibuja directamente en el lienzo digital de la simulación sobre croquis arquitectónicos, redacta diagnósticos de asignatura y compila un **reporte PDF formal autogenerado** con calidad escolar para presentar como trabajo estudiantil.
                      </p>
                    </div>
                    <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] font-mono font-bold text-emerald-800">
                      <span>📄 Generador Integrado</span>
                      <span className="bg-emerald-100/80 px-2 py-0.5 rounded border border-emerald-200 text-emerald-900">Exportar PDF</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* LADO IZQUIERDO: El Simulador de la App (Ocupa 5 columnas en diseño doble, o vista completa si la pestaña activa lo indica) */}
        <div className={`flex flex-col items-center justify-center ${
          activeTab === 'APP' ? 'lg:col-span-6' : 'hidden lg:flex lg:col-span-5 opacity-40 hover:opacity-100 transition-opacity'
        }`}>
          {/* Carcasa del Smarphone */}
          <div className="w-full max-w-[390px] aspect-[9/19] min-h-[640px] bg-[#e1e9e5] rounded-[48px] p-3 border-4 border-[#b8c7c1] shadow-xl relative flex flex-col overflow-hidden ring-1 ring-white/60">
            {/* Notch superior del Pixel/Samsung */}
            <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-32 h-6 bg-[#b8c7c1]/50 rounded-full z-40 flex items-center justify-center">
              <div className="w-3 h-3 rounded-full bg-[#9dae07]/0 absolute left-4"></div>
              <div className="w-12 h-1 bg-[#a3b5af] rounded-full"></div>
            </div>

            {/* Barra de Estado Android M3 */}
            <div className="h-7 px-5 pt-1.5 flex items-center justify-between text-[11px] font-sans text-slate-600 font-semibold select-none z-30 bg-[#f0f4f2] relative border-b border-slate-200/50">
              <span id="system-time">{systemClock}</span>
              <div className="flex items-center gap-1.5">
                <span className="text-[8.5px] px-1.5 py-0.2 rounded-full bg-emerald-100 text-emerald-800 font-bold border border-emerald-250">GPS Campo</span>
                <Wifi className="w-3.5 h-3.5 text-slate-600" />
                <Battery className="w-4 h-4 text-slate-600" />
              </div>
            </div>

            {/* Pantalla del Celular */}
            <div className="flex-1 bg-white flex flex-col overflow-hidden relative select-none rounded-[36px] border border-slate-200">
              
              {/* Pantalla de Onboarding en la Simulación */}
              {showOnboarding ? (
                <div className="absolute inset-0 bg-white z-50 flex flex-col p-6 text-center justify-between">
                  <div></div>
                  <motion.div 
                    key={onboardingStep}
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    className="flex flex-col items-center gap-4"
                  >
                    <div className="w-16 h-16 rounded-3xl bg-[#d1fae5] border border-emerald-200 flex items-center justify-center text-4xl shadow-sm">
                      {onboardingStep === 0 ? '🗺️' : onboardingStep === 1 ? '📐' : '💼'}
                    </div>
                    <h3 className="text-lg font-bold text-slate-800 mt-2">
                      {onboardingStep === 0 ? 'La Imagen de la Ciudad' : onboardingStep === 1 ? 'Modelos de Crecimiento' : 'Portafolio Profesional'}
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed max-w-[250px]">
                      {onboardingStep === 0 
                        ? 'Explora de forma interactiva la teoría de Kevin Lynch. Registra en tiempo real hitos, nodos y sendas con tu simulador GPS de campo.' 
                        : onboardingStep === 1 
                        ? 'Visualiza modelos radio-céntricos, sectoriales y difusos con diagramas dinámicos de densidad y análisis demográfico.' 
                        : 'Dibuja croquis arquitectónicos en el lienzo digital, documenta visitas y genera un reporte PDF profesional listo para su entrega.'}
                    </p>
                  </motion.div>

                  <div className="flex flex-col gap-3">
                    {/* Indicadores de slides */}
                    <div className="flex justify-center gap-1.5">
                      {[0, 1, 2].map((s) => (
                        <div key={s} className={`w-1.5 h-1.5 rounded-full ${onboardingStep === s ? 'bg-emerald-500' : 'bg-slate-200'}`} />
                      ))}
                    </div>
                    
                    <button
                      onClick={() => {
                        if (onboardingStep < 2) {
                          setOnboardingStep(prev => prev + 1);
                        } else {
                          setShowOnboarding(false);
                          setFocusedCodeFile('MainActivity.kt');
                        }
                      }}
                      id="onboarding-next-btn"
                      className="w-full py-2.5 bg-emerald-100 hover:bg-emerald-200 text-emerald-900 rounded-xl text-xs font-bold transition-all shadow-sm border border-emerald-200/50"
                    >
                      {onboardingStep === 2 ? 'Comenzar Clases' : 'Siguiente'}
                    </button>
                  </div>
                </div>
              ) : null}

              {/* Botón de Menú del Cajón (Drawer Trigger) */}
              <div className="p-3 bg-slate-50 border-b border-slate-200/70 flex items-center justify-between relative z-20">
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => setIsDrawerOpen(true)}
                    id="sim-drawer-trigger-btn"
                    className="p-1 px-1.5 hover:bg-slate-100 rounded-lg text-slate-600"
                  >
                    <Menu className="w-5 h-5" />
                  </button>
                  <div>
                    <h4 className="text-xs font-extrabold text-slate-800 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                      Ciudad Viva
                    </h4>
                    <span className="text-[9px] text-slate-500 font-mono tracking-wide">Asignatura: Urbanismo I</span>
                  </div>
                </div>

                {/* Botón de Quiz Rápido */}
                <button
                  onClick={startNewQuiz}
                  id="start-quiz-btn"
                  className="px-2 py-1 rounded bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-bold flex items-center gap-1 hover:bg-emerald-100 transition-all"
                >
                  <GraduationCap className="w-3.5 h-3.5" />
                  <span>Examen</span>
                </button>
              </div>

               {/* Cajón Lateral (Navigation Drawer Compose) */}
              <AnimatePresence>
                {isDrawerOpen && (
                  <>
                    {/* Backdrop */}
                    <div 
                      onClick={() => setIsDrawerOpen(false)} 
                      className="absolute inset-0 bg-slate-900/30 backdrop-blur-xs z-30 transition-opacity" 
                    />
                    {/* Drawer Content */}
                    <motion.div
                      initial={{ x: '-100%' }}
                      animate={{ x: 0 }}
                      exit={{ x: '-100%' }}
                      transition={{ type: 'spring', damping: 25 }}
                      className="absolute inset-y-0 left-0 w-64 bg-white border-r border-slate-200/80 z-40 p-4 flex flex-col justify-between shadow-2xl"
                    >
                      <div className="flex flex-col gap-4">
                        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                          <div className="flex items-center gap-2">
                            <span className="text-xl">🏢</span>
                            <div>
                              <p className="text-xs font-bold text-slate-800">Urbanismo I - TecNM</p>
                              <p className="text-[10px] text-slate-500">v1.1.0 (Compose Beta)</p>
                            </div>
                          </div>
                        </div>
 
                        {/* Progreso del curso */}
                        <div className="bg-emerald-50/60 p-2.5 rounded-xl border border-emerald-100/80">
                          <div className="flex justify-between items-center text-[10px] text-slate-600 mb-1.5">
                            <span className="font-medium">Progreso de Portafolio:</span>
                            <span className="font-mono text-emerald-700 font-bold">{courseProgress}%</span>
                          </div>
                          <div className="w-full bg-slate-200/60 h-1.5 rounded">
                            <div className="bg-emerald-400 h-full rounded transition-all" style={{ width: `${courseProgress}%` }} />
                          </div>
                        </div>
 
                        {/* Enlaces Rápidos con Código */}
                        <div className="flex flex-col gap-1.5 text-xs text-slate-600">
                          <span className="text-[9px] uppercase tracking-widest text-slate-400 font-bold pl-1">Código de producción</span>
                          <button
                            id="drawer-link-hilt"
                            onClick={() => {
                              setFocusedCodeFile('build.gradle.kts');
                              setIsDrawerOpen(false);
                            }}
                            className="flex items-center gap-2 p-1.5 hover:bg-slate-50 rounded text-left text-[11px] text-slate-700"
                          >
                            <ChevronRight className="w-3.5 h-3.5 text-blue-500" />
                            <span>Inyección Hilt (build.gradle)</span>
                          </button>
                          <button
                            id="drawer-link-room"
                            onClick={() => {
                              setFocusedCodeFile('UrbanDatabase.kt');
                              setIsDrawerOpen(false);
                            }}
                            className="flex items-center gap-2 p-1.5 hover:bg-slate-50 rounded text-left text-[11px] text-slate-700"
                          >
                            <ChevronRight className="w-3.5 h-3.5 text-amber-500" />
                            <span>Base de datos (Room SQL)</span>
                          </button>
                        </div>
                      </div>
 
                      {/* Botón de PDF en el Drawer */}
                      <button
                        onClick={() => {
                          handleExportPortfolioPdf();
                          setIsDrawerOpen(false);
                        }}
                        id="drawer-export-pdf-btn"
                        className="w-full py-2 bg-emerald-100 hover:bg-emerald-200 text-emerald-900 border border-emerald-200/50 font-bold text-xs rounded-lg flex items-center justify-center gap-1.5 shadow-sm transition-colors"
                      >
                        <Download className="w-3.5 h-3.5 text-emerald-700" />
                        <span>Generar PDF Final</span>
                      </button>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>

              {/* El Simulador del Examen (Abierto en modal encima) */}
              <AnimatePresence>
                {showQuiz && (
                  <div className="absolute inset-0 bg-white z-40 p-4 flex flex-col justify-between overflow-y-auto">
                    <div>
                      <div className="flex justify-between items-center border-b border-slate-100 pb-2">
                        <span className="text-xs font-bold text-emerald-700 flex items-center gap-1 uppercase tracking-wider">
                          <GraduationCap className="w-4 h-4 text-emerald-600" />
                          Reactiva: Quiz de Urbanismo I
                        </span>
                        <button 
                          onClick={() => setShowQuiz(false)} 
                          id="close-quiz-btn"
                          className="text-slate-400 hover:text-slate-600 text-xs px-1 font-bold"
                        >
                          Cerrar
                        </button>
                      </div>

                      {/* Progreso de Preguntas */}
                      <div className="mt-3 flex gap-1 justify-stretch">
                        {quizQuestions.map((_, i) => (
                          <div 
                            key={i} 
                            className={`h-1.5 flex-1 rounded ${
                              i < currentQuizQuestion 
                                ? 'bg-emerald-400' 
                                : i === currentQuizQuestion 
                                ? 'bg-emerald-400 animate-pulse' 
                                : 'bg-slate-200'
                            }`} 
                          />
                        ))}
                      </div>

                      <div className="mt-4">
                        <span className="text-[10px] text-slate-400 font-bold uppercase">Pregunta {currentQuizQuestion + 1} de {quizQuestions.length}</span>
                        <h4 className="text-xs md:text-sm font-semibold text-slate-800 mt-1 leading-snug">
                          {quizQuestions[currentQuizQuestion].q}
                        </h4>
                      </div>

                      {/* Respuestas Opciones */}
                      <div className="flex flex-col gap-2 mt-4">
                        {quizQuestions[currentQuizQuestion].options.map((opt, oIdx) => {
                          const isSelected = selectedAnswer === oIdx;
                          const isCorrectOption = quizQuestions[currentQuizQuestion].correct === oIdx;
                          
                          let cardStyle = 'border-slate-200 bg-slate-50/55 hover:bg-slate-50 hover:border-slate-300 text-slate-700';
                          if (isSelected) {
                            cardStyle = 'border-emerald-300 bg-emerald-50 text-emerald-900 font-semibold';
                          }
                          if (isAnswerSubmitted) {
                            if (isCorrectOption) {
                              cardStyle = 'border-emerald-300 bg-emerald-50 text-emerald-900 font-bold ring-2 ring-emerald-200';
                            } else if (isSelected) {
                              cardStyle = 'border-red-300 bg-red-50 text-red-900 font-medium';
                            }
                          }

                          return (
                            <button
                              key={oIdx}
                              onClick={() => handleAnswerSelection(oIdx)}
                              className={`w-full p-2.5 border rounded-lg text-left text-[11px] leading-relaxed transition-all ${cardStyle}`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>

                      {/* Retroalimentación Interactiva */}
                      {isAnswerSubmitted && (
                        <div className="mt-4 p-2.5 rounded-lg border text-[10px] leading-relaxed flex gap-2 items-start bg-slate-50 border-slate-200/60">
                          {selectedAnswer === quizQuestions[currentQuizQuestion].correct ? (
                            <>
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                              <div>
                                <span className="font-bold text-emerald-700 block">¡RESPUESTA CORRECTA!</span>
                                <span className="text-slate-500 block mt-0.5">{quizQuestions[currentQuizQuestion].explanation}</span>
                              </div>
                            </>
                          ) : (
                            <>
                              <AlertCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                              <div>
                                <span className="font-bold text-red-700 block">RESPUESTA INCORRECTA</span>
                                <span className="text-slate-500 block mt-0.5">{quizQuestions[currentQuizQuestion].explanation}</span>
                              </div>
                            </>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="mt-4">
                      {!isAnswerSubmitted ? (
                        <button
                          onClick={handleSubmitAnswer}
                          disabled={selectedAnswer === null}
                          id="submit-quiz-answer-btn"
                          className="w-full py-2.5 bg-emerald-100 disabled:bg-slate-100 disabled:text-slate-400 hover:bg-emerald-200 text-emerald-900 border border-emerald-200/50 font-bold text-xs rounded-xl shadow-xs transition-colors"
                        >
                          Validar Respuesta
                        </button>
                      ) : (
                        <button
                          onClick={handleNextQuestion}
                          id="next-quiz-question-btn"
                          className="w-full py-2.5 bg-emerald-100 hover:bg-emerald-200 text-emerald-900 border border-emerald-200/50 font-bold text-xs rounded-xl shadow-xs transition-colors"
                        >
                          {currentQuizQuestion === quizQuestions.length - 1 ? 'Terminar Evaluación' : 'Siguiente Pregunta'}
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </AnimatePresence>

              {/* CONTENEDOR DE PANTALLAS (SWITCHER SEGÚN BOTTOM BAR) */}
              <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4 relative">
                
                {/* 1. SCREEN: INICIO (HOME) */}
                {currentScreen === 'home' && (
                  <div className="flex flex-col gap-3">
                    {/* Hero Ciudad */}
                    <div className="relative h-28 w-full rounded-2xl overflow-hidden bg-white border border-slate-250/50 shadow flex items-end p-3.5">
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent z-10" />
                      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1541872703-74c5e44368f9?q=80&w=600')] bg-cover bg-center brightness-105 saturate-95" />
                      
                      <div className="relative z-20">
                        <span className="text-[8px] bg-emerald-100 text-emerald-900 px-1.5 py-0.2 rounded font-extrabold uppercase tracking-widest font-mono">
                          Ciudad Viva
                        </span>
                        <h3 className="font-extrabold text-sm text-white drop-shadow flex items-center gap-1">
                          Urbanismo del Futuro
                        </h3>
                      </div>
                    </div>

                    {/* Progress Card Materia */}
                    <div className="p-3 bg-white border border-slate-200 rounded-2xl shadow-xs">
                      <div className="flex justify-between items-center">
                        <div>
                          <span className="text-[9px] uppercase tracking-wider text-slate-400 font-bold">Unidad Académica</span>
                          <h4 className="text-xs font-bold text-slate-800 mt-0.5">Avance de Prácticas</h4>
                        </div>
                        <span className="text-[13px] font-mono font-bold text-emerald-600">{courseProgress}%</span>
                      </div>
                      <div className="w-full bg-[#f1f5f9] h-1.5 rounded mt-2 overflow-hidden">
                        <div className="bg-emerald-400 h-full rounded transition-all duration-500" style={{ width: `${courseProgress}%` }} />
                      </div>
                      <p className="text-[9.5px] mt-2 text-slate-500 leading-normal">
                        Para aprobar debes registrar al menos 1 croquis y 4 elementos Kevin Lynch en Modo Campo.
                      </p>
                    </div>

                    {/* Quick Access Cards */}
                    <span className="text-[9px] tracking-wider uppercase text-slate-400 font-bold ml-1">Módulos de la Asignatura</span>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => {
                          setCurrentScreen('learning');
                          setFocusedCodeFile('LynchScreen.kt');
                        }}
                        className="p-2.5 bg-[#ecfdf5]/80 hover:bg-[#ecfdf5] border border-[#d1fae5] rounded-xl text-left flex flex-col gap-1 transition-all shadow-xs"
                      >
                        <span className="text-lg">🗺️</span>
                        <h4 className="text-[10.5px] font-bold text-slate-800">Kevin Lynch</h4>
                        <span className="text-[9px] text-slate-500 leading-tight">Mapa de Modo Campo acuable.</span>
                      </button>

                      <button
                        onClick={() => {
                          setCurrentScreen('models');
                          setFocusedCodeFile('LynchElementEntity.kt');
                        }}
                        className="p-2.5 bg-[#fef2f2]/80 hover:bg-[#fef2f2] border border-[#fecaca] rounded-xl text-left flex flex-col gap-1 transition-all shadow-xs"
                      >
                        <span className="text-lg">📈</span>
                        <h4 className="text-[10.5px] font-bold text-slate-800">Growth Models</h4>
                        <span className="text-[9px] text-slate-500 leading-tight">6 estructuras de densificación.</span>
                      </button>

                      <button
                        onClick={() => {
                          setCurrentScreen('intervention');
                          setFocusedCodeFile('MainActivity.kt');
                        }}
                        className="p-2.5 bg-[#fffbeb]/80 hover:bg-[#fffbeb] border border-[#fde68a] rounded-xl text-left flex flex-col gap-1 transition-all shadow-xs"
                      >
                        <span className="text-lg">📐</span>
                        <h4 className="text-[10.5px] font-bold text-slate-800">Intervención</h4>
                        <span className="text-[9px] text-slate-500 leading-tight">Proyecto estudiantil guiado.</span>
                      </button>

                      <button
                        onClick={() => {
                          setCurrentScreen('portfolio');
                          setFocusedCodeFile('PortfolioScreen.kt');
                        }}
                        className="p-2.5 bg-[#f5f3ff]/80 hover:bg-[#f5f3ff] border border-[#ddd6fe] rounded-xl text-left flex flex-col gap-1 transition-all shadow-xs"
                      >
                        <span className="text-lg">🎨</span>
                        <h4 className="text-[10.5px] font-bold text-slate-800">Portafolio</h4>
                        <span className="text-[9px] text-slate-500 leading-tight">Dibujos y exportador de PDFs.</span>
                      </button>
                    </div>

                    {/* Retroalimentación rápida */}
                    <div className="p-3 bg-[#f0fdf4] border border-[#bcf0da]/65 rounded-xl flex items-start gap-2 text-[9.5px] leading-relaxed text-slate-600 shadow-xs">
                      <Compass className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5 animate-pulse" />
                      <span>
                        <strong>Consejo de Campo:</strong> Al jugar con un módulo, mira el panel derecho para ver cómo este segmento se estructura de forma nativa en Kotlin Compose.
                      </span>
                    </div>
                  </div>
                )}

                {/* 2. SCREEN: APRENDIZAJE (LYNCH & GLOSARIO) */}
                {currentScreen === 'learning' && (
                  <div className="flex flex-col gap-3.5">
                    {/* Acordeón Temático Kevin Lynch */}
                    <div className="p-3 bg-white border border-slate-200 rounded-2xl flex flex-col gap-2.5 shadow-xs">
                      <div className="flex justify-between items-center">
                        <h4 className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-amber-400" />
                          Teoría de Kevin Lynch (1960)
                        </h4>
                        <span className="text-[9px] text-slate-400 font-mono italic">La Imagen de la Ciudad</span>
                      </div>
                      <p className="text-[10px] text-slate-500 leading-relaxed">
                        Explica los 5 pilares para estructurar mentalmente un entorno. Selecciona un elemento para activar su visualización en el mapa interactivo de abajo.
                      </p>

                      <div className="grid grid-cols-5 gap-1 text-[9px] font-bold text-center">
                        {[
                          { id: 'SENDA', icon: '🛣️', label: 'Senda', desc: 'Calles, avenidas, rieles' },
                          { id: 'BORDE', icon: '🌊', label: 'Borde', desc: 'Ríos, muros, límites distritales' },
                          { id: 'DISTRITO', icon: '🌳', label: 'Distrito', desc: 'Barrios, colonias temáticas' },
                          { id: 'NODO', icon: '🔵', label: 'Nodo', desc: 'Plazas, estaciones, cruces' },
                          { id: 'HITO', icon: '🚩', label: 'Hito', desc: 'Monumentos, torres singulares' },
                        ].map((item) => (
                          <button
                            key={item.id}
                            id={`tag-filter-${item.id.toLowerCase()}`}
                            onClick={() => setSelectedLynchConcept(selectedLynchConcept === item.id ? 'ALL' : item.id as any)}
                            className={`p-1 flex flex-col items-center gap-1 border rounded-lg transition-all ${
                              selectedLynchConcept === item.id 
                                ? 'bg-emerald-100 text-emerald-900 border-emerald-350 shadow-sm' 
                                : 'bg-slate-50 text-slate-500 border-slate-200 hover:border-slate-300'
                            }`}
                            title={item.desc}
                          >
                            <span className="text-sm">{item.icon}</span>
                            <span className="truncate w-full block text-[8px]">{item.label}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* El Mapa interactivo (Simula la geolocalización) */}
                    <div className="h-[280px]">
                      <InteractiveMap 
                        elements={lynchPins}
                        selectedTypeFilter={selectedLynchConcept}
                        onAddElement={handleAddNewLynchPin}
                        onDeleteElement={handleDeleteLynchPin}
                      />
                    </div>

                    {/* Glosario Interactivo con Búsqueda */}
                    <div className="p-3 bg-white border border-slate-200 rounded-2xl flex flex-col gap-2.5 shadow-xs">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold text-slate-500">Glosario Temático</span>
                        <div className="relative w-36">
                          <Search className="absolute left-1.5 top-2 w-3 h-3 text-slate-400" />
                          <input
                            type="text"
                            placeholder="Buscar término..."
                            value={glossarySearch}
                            onChange={(e) => setGlossarySearch(e.target.value)}
                            className="w-full bg-slate-50 pl-6 pr-2 py-0.8 text-[9px] rounded-md border border-slate-200 text-slate-700 focus:outline-none focus:border-emerald-300 focus:bg-white"
                          />
                        </div>
                      </div>

                      <div className="flex flex-col gap-2 max-h-[140px] overflow-y-auto">
                        {filteredGlossary.map((g, i) => (
                          <div key={i} className="p-2 bg-[#f8faf9] border border-slate-150 rounded-lg text-[9.5px]">
                            <div className="flex justify-between items-center">
                              <span className="font-extrabold text-slate-800">🧠 {g.term}</span>
                              <span className="text-[8px] px-1.5 bg-[#eef2f1] text-emerald-800 rounded uppercase font-mono font-bold border border-emerald-100/30">{g.category}</span>
                            </div>
                            <p className="text-slate-655 text-slate-500 mt-1 leading-normal">{g.definition}</p>
                          </div>
                        ))}
                        {filteredGlossary.length === 0 && (
                          <span className="text-[9px] text-slate-400 text-center py-2">Ningún término coincide con tu búsqueda.</span>
                        )}
                      </div>
                    </div>

                  </div>
                )}

                {/* 3. SCREEN: MODELOS Y POLÍTICAS DE CRECIMIENTO */}
                {currentScreen === 'models' && (
                  <div className="flex flex-col gap-4">
                    <ModelVisualizer />
                    
                    {/* Políticas instrumentales */}
                    <div className="p-3 bg-white border border-slate-200 rounded-2xl shadow-xs">
                      <h4 className="text-xs font-bold text-slate-800 mb-2 flex items-center gap-1">
                        <Landmark className="w-3.5 h-3.5 text-amber-500" />
                        Instrumentos de Ordenamiento Territorial
                      </h4>
                      <p className="text-[9.5px] text-slate-500 leading-relaxed mb-2.5">
                        Leyes y decretos que gobiernan y canalizan de forma jurídica el desarrollo urbano:
                      </p>
                      
                      <div className="grid grid-cols-2 gap-2 text-[9px] leading-relaxed">
                        <div className="p-2 bg-amber-50/40 border border-amber-100/75 rounded-lg text-slate-600">
                          <strong className="text-slate-800 block border-b border-amber-100 pb-0.5 mb-1 text-[9.5px]">Provisiones</strong>
                          Áreas asignadas de forma exclusiva para uso público como equipamientos vecinales, parques y zonas de recarga.
                        </div>
                        <div className="p-2 bg-emerald-50/40 border border-emerald-100/75 rounded-lg text-slate-600">
                          <strong className="text-slate-800 block border-b border-emerald-100 pb-0.5 mb-1 text-[9.5px]">Destinos</strong>
                          Fijan los usos específicos del suelo que obligatoriamente se deben impartir en un polígono determinado.
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* 4. SCREEN: INTERVENCIÓN Y PROYECTO */}
                {currentScreen === 'intervention' && (
                  <div className="flex flex-col gap-3.5">
                    {/* Historia rápido */}
                    <div className="p-3 bg-white border border-slate-200 rounded-2xl flex flex-col gap-1.5 shadow-xs">
                      <span className="text-[9px] uppercase tracking-wider text-slate-400 font-bold">Línea del Tiempo</span>
                      <h4 className="text-xs font-extrabold text-slate-800">Planeación Urbana en México</h4>
                      <p className="text-[9.5px] text-slate-500 leading-relaxed">
                        Desde el diseño del tablero ordenado por Leyes de Indias en el Porfiriato, pasando por el nacimiento formal de Infonavit en 1972, hasta las nuevas Metodologías de Ecourbanismo resilientes actuales.
                      </p>
                    </div>

                    {/* Formulario Asignatura Proyecto */}
                    <div className="p-3.5 bg-white border border-slate-200 rounded-2xl flex flex-col gap-3 shadow-xs">
                      <div className="flex items-center justify-between border-b border-slate-100 pb-1.5">
                        <h4 className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                          <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600" />
                          Proyecto de Asignatura (Guía)
                        </h4>
                        <span className="text-[8px] bg-emerald-50 text-emerald-700 border border-emerald-100 px-1.5 py-0.2 rounded font-mono font-bold">AutoGuardado</span>
                      </div>

                      <div className="space-y-2 text-[10.5px]">
                        <div>
                          <label className="block text-[9.5px] text-slate-500 mb-0.5 font-bold">Título de la Propuesta</label>
                          <input 
                            type="text"
                            value={projectData.name}
                            onChange={(e) => setProjectData({ ...projectData, name: e.target.value })}
                            className="w-full bg-slate-50 border border-slate-200 p-1.5 rounded focus:outline-none focus:border-emerald-350 focus:bg-white text-slate-800 font-sans shadow-inner"
                          />
                        </div>

                        <div>
                          <label className="block text-[9.5px] text-slate-500 mb-0.5 font-bold">1. Fundamentación (Diagnóstico)</label>
                          <textarea 
                            rows={3}
                            value={projectData.fundamentacion}
                            onChange={(e) => setProjectData({ ...projectData, fundamentacion: e.target.value })}
                            className="w-full bg-slate-50 border border-slate-200 p-1.5 rounded focus:outline-none focus:border-emerald-350 focus:bg-white text-slate-800 leading-normal font-sans text-[10px] shadow-inner"
                          />
                        </div>

                        <div>
                          <label className="block text-[9.5px] text-slate-500 mb-0.5 font-bold">2. Propuesta & Planeación</label>
                          <textarea 
                            rows={3}
                            value={projectData.planeacion}
                            onChange={(e) => setProjectData({ ...projectData, planeacion: e.target.value })}
                            className="w-full bg-slate-50 border border-slate-200 p-1.5 rounded focus:outline-none focus:border-emerald-350 focus:bg-white text-slate-800 leading-normal font-sans text-[10px] shadow-inner"
                          />
                        </div>
                      </div>

                      {/* Notificar al guardar */}
                      <button
                        onClick={handleExportPortfolioPdf}
                        id="interv-save-pdf-btn"
                        className="w-full py-2.5 bg-emerald-100 hover:bg-emerald-200 text-emerald-900 border border-emerald-200/50 font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 shadow-sm transition-colors"
                      >
                        <Download className="w-3.5 h-3.5 text-emerald-700" />
                        <span>Compilar & Generar Reporte PDF</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* 5. SCREEN: PORTAFOLIO Y CROQUIS */}
                {currentScreen === 'portfolio' && (
                  <div className="flex flex-col gap-3.5">
                    {/* Dibujo de Croquis con Canvas */}
                    <SketchCanvas onSaveSketch={handleSaveSketchToPortfolio} />

                    {/* Historico del Portafolio */}
                    <div className="p-3 bg-white border border-slate-200 rounded-2xl flex flex-col gap-2.5 shadow-xs">
                      <h4 className="text-xs font-bold text-slate-800 border-b border-slate-100 pb-1.5">
                        Bitácoras Guardadas ({portfolio.length})
                      </h4>

                      <div className="flex flex-col gap-2 max-h-[220px] overflow-y-auto">
                        {portfolio.map((item) => (
                          <div key={item.id} className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl relative flex flex-col gap-1.5">
                            <button
                              onClick={() => handleDeletePortfolioItem(item.id)}
                              className="absolute top-2 right-2 text-slate-400 hover:text-red-500 transition-colors"
                              title="Borrar bitácora"
                              id={`delete-port-${item.id}`}
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>

                            <div className="flex items-center gap-2">
                              <span className="text-base">{item.type === 'sketch' ? '📐' : '📝'}</span>
                              <div>
                                <h5 className="text-[10px] font-bold text-slate-800">{item.title}</h5>
                                <span className="text-[8px] text-slate-400 block font-mono">{item.timestamp}</span>
                              </div>
                            </div>

                            {item.type === 'sketch' ? (
                              <div className="bg-white border border-slate-200 rounded p-1 max-w-[120px] shadow-sm">
                                <img src={item.content} alt="Bosquejo del Estudiante" referrerPolicy="no-referrer" className="w-full max-h-[70px] object-contain" />
                              </div>
                            ) : (
                              <p className="text-[9.5px] text-slate-650 leading-normal bg-slate-100/50 p-2 border border-slate-150 rounded">{item.content}</p>
                            )}
                          </div>
                        ))}

                        {portfolio.length === 0 && (
                          <span className="text-[9px] text-slate-400 text-center py-4">Aún no has guardado observaciones ni croquis.</span>
                        )}
                      </div>
                    </div>
                  </div>
                )}

              </div>

              {/* BARRA DE NAVEGACIÓN BOTTOM (BottomNavigation) */}
              <div className="h-14 bg-white border-t border-slate-200 flex justify-stretch items-center relative z-20">
                {[
                  { id: 'home', label: 'Inicio', icon: Home, codeHint: 'MainActivity.kt' },
                  { id: 'learning', label: 'Kevin Lynch', icon: Compass, codeHint: 'LynchScreen.kt' },
                  { id: 'models', label: 'Crecimiento', icon: Layers, codeHint: 'LynchElementEntity.kt' },
                  { id: 'intervention', label: 'Propuesta', icon: FileSpreadsheet, codeHint: 'MainActivity.kt' },
                  { id: 'portfolio', label: 'Portafolio', icon: FolderHeart, codeHint: 'PortfolioScreen.kt' },
                ].map((item) => {
                  const isActive = currentScreen === item.id;
                  const IconComp = item.icon;
                  return (
                    <button
                      key={item.id}
                      id={`bottom-nav-${item.id}`}
                      onClick={() => {
                        setCurrentScreen(item.id as any);
                        setFocusedCodeFile(item.codeHint);
                      }}
                      className="flex-1 flex flex-col items-center justify-center gap-1 h-full select-none text-slate-450 hover:text-slate-700 transition-colors"
                    >
                      <div className={`p-1 px-3.5 rounded-full transition-all ${
                        isActive ? 'bg-emerald-50 text-emerald-800 border border-emerald-100/30 shadow-xs' : ''
                      }`}>
                        <IconComp className={`w-4 h-4 ${isActive ? 'text-emerald-700 scale-110' : 'text-slate-450'}`} />
                      </div>
                      <span className={`text-[8.5px] font-bold tracking-tight ${isActive ? 'text-slate-800' : 'text-slate-450'}`}>
                        {item.label}
                      </span>
                    </button>
                  );
                })}
              </div>

            </div>
          </div>
        </div>

        {/* LADO DERECHO: El Visualizador e IDE de Código Android (MVVM + Clean Architecture) */}
        <div className={`flex flex-col h-full ${
          activeTab === 'CODE' ? 'lg:col-span-12' : 'lg:col-span-6'
        }`}>
          <div className="flex-1 min-h-[580px] h-full flex flex-col relative">
            <CodeExplorer 
              activeFileFilter={focusedCodeFile} 
              onSelectFile={(f) => setFocusedCodeFile(f.name)}
            />
            
            {/* Guía Explicativa del Patrón Arquitectónico de Android */}
            <div className="mt-4 p-4 bg-white border border-slate-200 rounded-2xl flex flex-col gap-3 font-sans text-slate-600 shadow-sm">
              <div className="flex items-center gap-2">
                <Milestone className="w-5 h-5 text-emerald-600" />
                <h4 className="font-bold text-sm text-slate-800">Guía del Desarrollador Android Senior</h4>
              </div>
              <p className="text-xs leading-relaxed text-slate-500">
                La arquitectura implementada en este repositorio de Urbanismo I sigue la <strong className="text-slate-700">Clean Architecture de Google</strong> estructurada en capas desacopladas:
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-[11px] leading-relaxed">
                <div className="p-3 bg-amber-50/50 border border-amber-100/70 rounded-xl">
                  <span className="text-amber-850 font-bold font-mono block">📁 Capa de DATA</span>
                  <p className="text-slate-500 text-[10.5px] mt-1 leading-normal">
                    Administra el soporte offline con **Room Database** en local y la persistencia en la nube mediante **FirebaseManager**.
                  </p>
                </div>
                <div className="p-3 bg-emerald-50/50 border border-emerald-100/70 rounded-xl">
                  <span className="text-emerald-855 font-bold font-mono block">📁 Capa de DOMAIN</span>
                  <p className="text-slate-500 text-[10.5px] mt-1 leading-normal">
                    Contiene el modelo puro sin librerías externas o dependencias Android (**LynchType**) y el contrato del repositorio.
                  </p>
                </div>
                <div className="p-3 bg-purple-50/50 border border-purple-100/70 rounded-xl">
                  <span className="text-purple-855 font-bold font-mono block">📁 Capa Práctica UI</span>
                  <p className="text-slate-500 text-[10.5px] mt-1 leading-normal">
                    Formada por pantallas declarativas en **Jetpack Compose** (Material 3) y el **UrbanViewModel** inyectado por **Hilt**.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </main>

      {/* Footer del Entorno */}
      <footer className="py-5 text-center text-xs text-slate-500 border-t border-slate-200 mt-6 bg-white shadow-inner">
        <p className="text-slate-500 font-medium">© 2026 Ciudad Viva - Urbanismo I. Diseñado por el Área de Arquitectura y Urbanismo del TecNM.</p>
        <p className="text-[10px] text-slate-400 mt-1">Compatible con Android Studio Hedgehog +, Gradle 8.2 y Kotlin DSL.</p>
      </footer>
    </div>
  );
}
