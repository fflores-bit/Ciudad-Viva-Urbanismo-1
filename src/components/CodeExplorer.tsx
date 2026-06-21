import React, { useState } from 'react';
import { Folder, File, Code, Copy, Check, Search, Smartphone, Award, Terminal } from 'lucide-react';
import { kotlinCodebase } from '../data/kotlinCodebase';
import { CodeFile } from '../types/codebase';

interface CodeExplorerProps {
  activeFileFilter?: string; // Optional keyword to auto-locate a file
  onSelectFile?: (file: CodeFile) => void;
}

export default function CodeExplorer({ activeFileFilter, onSelectFile }: CodeExplorerProps) {
  const [selectedFile, setSelectedFile] = useState<CodeFile>(kotlinCodebase.find(f => f.name === 'MainActivity.kt') || kotlinCodebase[0]);
  const [copied, setCopied] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Sincronizar archivo activo si cambia desde el exterior (ej. el simulador enfoca un módulo local)
  React.useEffect(() => {
    if (activeFileFilter) {
      const match = kotlinCodebase.find(f => f.name.toLowerCase().includes(activeFileFilter.toLowerCase()) || f.path.toLowerCase().includes(activeFileFilter.toLowerCase()));
      if (match) {
        setSelectedFile(match);
      }
    }
  }, [activeFileFilter]);

  const filteredFiles = kotlinCodebase.filter(file => 
    file.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    file.path.toLowerCase().includes(searchQuery.toLowerCase()) ||
    file.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Error al copiar el texto', err);
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'core': return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      case 'data': return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
      case 'domain': return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      case 'ui': return 'bg-purple-500/10 text-purple-400 border-purple-500/20';
      case 'utils': return 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20';
      case 'config': return 'bg-rose-500/10 text-rose-400 border-rose-500/20';
      default: return 'bg-gray-500/10 text-gray-400 border-gray-500/20';
    }
  };

  return (
    <div className="flex flex-col h-full bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden font-sans text-slate-300 shadow-xl">
      {/* Header del Explorador */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 p-4 bg-slate-950/80 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <Terminal className="w-5 h-5 text-emerald-400" />
          <div>
            <h3 className="font-bold text-slate-100 flex items-center gap-1">
              Código Fuente Android <span className="text-xs font-normal text-slate-400 px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700">Jetpack Compose</span>
            </h3>
            <p className="text-xs text-slate-400">Estructura limpia siguiendo MVVM y Clean Architecture</p>
          </div>
        </div>
        
        {/* Input de Buscador */}
        <div className="relative w-full md:w-64">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder="Buscar archivos (ej. ViewModel, Room)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-1.5 bg-slate-900 text-sm rounded-lg border border-slate-800 focus:outline-none focus:border-emerald-500 text-slate-200"
          />
        </div>
      </div>

      {/* Contenido Principal: Lateral y Editor */}
      <div className="flex flex-1 flex-col lg:flex-row overflow-hidden">
        {/* Sidebar de Archivos */}
        <div className="w-full lg:w-72 border-r border-slate-800 bg-slate-950/40 flex flex-col overflow-y-auto max-h-[220px] lg:max-h-none">
          <div className="p-3 text-xs uppercase font-semibold text-slate-500 tracking-wider">
            Estructura del Proyecto
          </div>
          <div className="flex-1 p-2 space-y-1">
            {filteredFiles.map((file) => {
              const isActive = selectedFile.path === file.path;
              return (
                <button
                  key={file.path}
                  id={`file-btn-${file.name.replace('.', '-')}`}
                  onFocus={() => {
                    setSelectedFile(file);
                    if (onSelectFile) onSelectFile(file);
                  }}
                  onClick={() => {
                    setSelectedFile(file);
                    if (onSelectFile) onSelectFile(file);
                  }}
                  className={`w-full flex items-center justify-between gap-2 p-2.5 rounded-lg text-left text-xs transition-all ${
                    isActive
                      ? 'bg-slate-800 text-emerald-400 border-l-2 border-emerald-400 font-medium'
                      : 'hover:bg-slate-800/40 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-2 truncate">
                    {file.language === 'kotlin' ? (
                      <Code className={`w-3.5 h-3.5 ${isActive ? 'text-emerald-400' : 'text-blue-400'}`} />
                    ) : (
                      <File className={`w-3.5 h-3.5 ${isActive ? 'text-emerald-400' : 'text-slate-500'}`} />
                    )}
                    <span className="truncate">{file.name}</span>
                  </div>
                  <span className={`text-[10px] px-1.5 py-0.2 rounded border font-mono ${getCategoryColor(file.category)}`}>
                    {file.category}
                  </span>
                </button>
              );
            })}
            {filteredFiles.length === 0 && (
              <div className="p-4 text-center text-xs text-slate-500">
                No se encontraron archivos con ese nombre.
              </div>
            )}
          </div>
        </div>

        {/* Panel de Visualización del Código */}
        <div className="flex-1 flex flex-col bg-slate-900/40 overflow-hidden">
          {/* Cabecera del Editor */}
          <div className="flex items-center justify-between px-4 py-2 bg-slate-950/60 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs text-slate-400 truncate">{selectedFile.path}</span>
            </div>
            
            <button
              onClick={() => handleCopy(selectedFile.content)}
              id="copy-code-btn"
              className="flex items-center gap-1.5 px-3 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white rounded text-xs transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400 font-medium">¡Copiado!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copiar Código</span>
                </>
              )}
            </button>
          </div>

          {/* Código Fuente con scroll */}
          <div className="flex-1 overflow-auto p-4 font-mono text-[11px] md:text-xs leading-relaxed text-slate-300 bg-slate-950 select-text">
            <pre className="whitespace-pre">
              <code>{selectedFile.content}</code>
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
