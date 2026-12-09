import React, { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  ZoomIn,
  ZoomOut,
  BookOpen,
  FileText,
  RotateCcw,
} from 'lucide-react';
import { MagazineIssue } from '../types/magazine';

interface SpreadViewerProps {
  magazine: MagazineIssue;
  pdfUrl: string | null;
  uploadedFileName: string | null;
  onOpenUpload: () => void;
}

export const SpreadViewer: React.FC<SpreadViewerProps> = ({
  magazine,
  pdfUrl,
  uploadedFileName,
  onOpenUpload,
}) => {
  const [currentSpreadIndex, setCurrentSpreadIndex] = useState(0);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [viewerTab, setViewerTab] = useState<'editorial' | 'pdf'>(pdfUrl ? 'pdf' : 'editorial');

  const spreads = [
    {
      title: 'Portada Principal',
      pages: 'Cubierta',
      category: 'Edición Otoño / Invierno',
      image: magazine.coverImage,
      description: 'Cubierta serigrafiada sobre Tintoretto Gesso 300g con tipografía serifa en alto contraste.',
    },
    {
      title: 'Pliego Central: Simplicidad Esculpida',
      pages: 'Págs. 48 – 49',
      category: 'Cultura Material & Artesanía',
      image: magazine.spreadImage,
      description: 'Doble página abierta que confronta el reportaje en texto corrido con el bodegón cerámico.',
    },
    {
      title: 'Monografía Fotográfica: Arquitectura Brutalista',
      pages: 'Págs. 74 – 75',
      category: 'Espacio & Terracota',
      image: magazine.featureImage,
      description: 'Despliegue a sangre completa celebrando las masas de hormigón y la sombra mediterránea.',
    },
  ];

  const currentSpread = spreads[currentSpreadIndex];

  const handleNext = () => {
    setCurrentSpreadIndex((prev) => (prev + 1) % spreads.length);
  };

  const handlePrev = () => {
    setCurrentSpreadIndex((prev) => (prev - 1 + spreads.length) % spreads.length);
  };

  const handleZoomIn = () => {
    setZoomLevel((prev) => Math.min(prev + 0.2, 1.6));
  };

  const handleZoomOut = () => {
    setZoomLevel((prev) => Math.max(prev - 0.2, 0.8));
  };

  const handleResetZoom = () => {
    setZoomLevel(1);
  };

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  return (
    <section id="visor" className="py-16 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 pb-4 border-b border-stone-200 dark:border-stone-800">
        <div>
          <div className="text-xs uppercase tracking-widest text-stone-500 dark:text-stone-400 mb-1">
            Experiencia de Lectura · Pliegos & Spreads
          </div>
          <h2 className="text-3xl lg:text-4xl font-editorial-serif font-medium text-stone-900 dark:text-stone-100">
            Visor Interactivo de Publicación
          </h2>
        </div>

        {/* Mode selector: Editorial spreads vs Direct PDF */}
        <div className="flex items-center gap-2">
          {pdfUrl && (
            <div className="flex items-center p-1 bg-stone-200/80 dark:bg-stone-800 rounded-sm text-xs font-medium">
              <button
                onClick={() => setViewerTab('editorial')}
                className={`px-3 py-1.5 rounded-sm transition-colors cursor-pointer ${
                  viewerTab === 'editorial'
                    ? 'bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-100 shadow-xs'
                    : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200'
                }`}
              >
                Maqueta Editorial
              </button>
              <button
                onClick={() => setViewerTab('pdf')}
                className={`px-3 py-1.5 rounded-sm transition-colors cursor-pointer flex items-center gap-1.5 ${
                  viewerTab === 'pdf'
                    ? 'bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-100 shadow-xs'
                    : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200'
                }`}
              >
                <FileText className="w-3.5 h-3.5 text-red-600 dark:text-red-400" />
                Tu PDF Cargado
              </button>
            </div>
          )}
        </div>
      </div>

      {viewerTab === 'pdf' && pdfUrl ? (
        /* PDF Reader Embed View */
        <div className="bg-stone-100 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-4 rounded-sm">
          <div className="flex items-center justify-between gap-4 mb-3 px-2">
            <div className="flex items-center gap-2 text-xs text-stone-700 dark:text-stone-300">
              <span className="font-semibold text-stone-900 dark:text-stone-100">{uploadedFileName}</span>
              <span aria-hidden="true">·</span>
              <span>Visor PDF Activo</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={onOpenUpload}
                className="text-xs text-amber-800 dark:text-amber-400 hover:underline cursor-pointer"
              >
                Subir otro archivo
              </button>
            </div>
          </div>
          <div className="w-full h-[750px] bg-stone-900 border border-stone-300 dark:border-stone-800 rounded-sm overflow-hidden shadow-inner">
            <iframe
              src={pdfUrl}
              title="Visor PDF de Revista"
              className="w-full h-full border-0"
            />
          </div>
        </div>
      ) : (
        /* Editorial Spreads Showcase */
        <div
          className={`relative bg-stone-100/70 dark:bg-stone-900/40 border border-stone-200 dark:border-stone-800 p-4 md:p-8 rounded-sm transition-all ${
            isFullscreen ? 'fixed inset-0 z-50 bg-[#FBF9F5] dark:bg-stone-950 p-6 flex flex-col justify-between' : ''
          }`}
        >
          {/* Top Bar Controls */}
          <div className="flex items-center justify-between gap-4 mb-6 pb-3 border-b border-stone-200 dark:border-stone-800">
            <div className="flex items-center gap-3 text-xs text-stone-600 dark:text-stone-400">
              <span className="font-semibold text-stone-900 dark:text-stone-100 font-editorial-serif text-sm">
                {currentSpread.pages}
              </span>
              <span aria-hidden="true">·</span>
              <span>{currentSpread.title}</span>
              <span aria-hidden="true">·</span>
              <span className="hidden sm:inline">{currentSpread.category}</span>
            </div>

            <div className="flex items-center gap-2">
              <div className="hidden sm:flex items-center gap-1 border border-stone-300 dark:border-stone-700 p-0.5 rounded-sm">
                <button
                  onClick={handleZoomOut}
                  aria-label="Reducir zoom"
                  className="p-1.5 text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 transition-colors"
                >
                  <ZoomOut className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={handleResetZoom}
                  aria-label="Restablecer zoom"
                  className="px-2 py-1 text-xs text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 font-mono"
                >
                  {Math.round(zoomLevel * 100)}%
                </button>
                <button
                  onClick={handleZoomIn}
                  aria-label="Aumentar zoom"
                  className="p-1.5 text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 transition-colors"
                >
                  <ZoomIn className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                onClick={toggleFullscreen}
                aria-label={isFullscreen ? 'Salir de pantalla completa' : 'Pantalla completa'}
                className="p-2 border border-stone-300 dark:border-stone-700 text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 transition-colors rounded-sm"
              >
                {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Central Spread Display Canvas */}
          <div className="relative overflow-hidden flex items-center justify-center min-h-[460px] md:min-h-[580px] bg-stone-200/50 dark:bg-stone-950/50 border border-stone-200/80 dark:border-stone-800/80 p-4 md:p-8 rounded-sm">
            <div
              style={{
                transform: `scale(${zoomLevel})`,
                transition: 'transform 200ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
              className="max-w-4xl w-full flex items-center justify-center"
            >
              <img
                src={currentSpread.image}
                alt={currentSpread.title}
                referrerPolicy="no-referrer"
                className="max-h-[540px] md:max-h-[620px] w-auto object-contain shadow-2xl rounded-xs border border-stone-300 dark:border-stone-800"
              />
            </div>

            {/* Prev / Next Spread Buttons */}
            <button
              onClick={handlePrev}
              aria-label="Pliego anterior"
              className="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 bg-white/90 dark:bg-stone-900/90 hover:bg-white dark:hover:bg-stone-800 text-stone-900 dark:text-stone-100 rounded-full shadow-lg border border-stone-200 dark:border-stone-700 flex items-center justify-center transition-all cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              onClick={handleNext}
              aria-label="Pliego siguiente"
              className="absolute right-3 md:right-6 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 bg-white/90 dark:bg-stone-900/90 hover:bg-white dark:hover:bg-stone-800 text-stone-900 dark:text-stone-100 rounded-full shadow-lg border border-stone-200 dark:border-stone-700 flex items-center justify-center transition-all cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Bottom Footnote & Spread Thumbnails */}
          <div className="mt-6 flex flex-col md:flex-row md:items-center justify-between gap-4 pt-4 border-t border-stone-200 dark:border-stone-800">
            <p className="text-xs font-serif italic text-stone-600 dark:text-stone-400 max-w-xl">
              {currentSpread.description}
            </p>

            <div className="flex items-center gap-2">
              {spreads.map((spread, index) => (
                <button
                  key={spread.title}
                  onClick={() => setCurrentSpreadIndex(index)}
                  className={`text-xs px-3 py-1.5 transition-all cursor-pointer rounded-xs ${
                    currentSpreadIndex === index
                      ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 font-semibold'
                      : 'bg-white dark:bg-stone-900 text-stone-600 dark:text-stone-400 border border-stone-200 dark:border-stone-800 hover:text-stone-900 dark:hover:text-white'
                  }`}
                >
                  {spread.pages}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
