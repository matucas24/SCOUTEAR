import React from 'react';
import { Upload, BookOpen, Sun, Moon } from 'lucide-react';

interface HeaderProps {
  onOpenUpload: () => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  activeSection: string;
  hasUploadedPdf: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenUpload,
  darkMode,
  onToggleDarkMode,
  hasUploadedPdf,
}) => {
  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-[#FBF9F5]/90 dark:bg-stone-950/90 border-b border-stone-200 dark:border-stone-800 transition-colors">
      <div className="max-w-7xl mx-auto px-6 h-18 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#portada"
          className="text-xl lg:text-2xl font-editorial-serif tracking-wider font-semibold text-stone-900 dark:text-stone-100 whitespace-nowrap shrink-0 hover:opacity-80 transition-opacity"
        >
          ÉPOQUE <span className="font-sans text-xs tracking-widest font-normal text-stone-500 uppercase ml-2">/ Revista</span>
        </a>

        {/* Zone 2: 4–5 clean single-line text navigation links */}
        <nav className="hidden md:flex items-center gap-7 text-xs uppercase tracking-widest font-medium text-stone-600 dark:text-stone-400">
          <a
            href="#portada"
            className="hover:text-stone-950 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            Portada
          </a>
          <a
            href="#visor"
            className="hover:text-stone-950 dark:hover:text-white transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5"
          >
            <BookOpen className="w-3.5 h-3.5" />
            Visor de Pliegos
          </a>
          <a
            href="#articulos"
            className="hover:text-stone-950 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            Artículos
          </a>
          <a
            href="#colofon"
            className="hover:text-stone-950 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            Ficha Técnica
          </a>
          <a
            href="#instrucciones-pdf"
            className="hover:text-stone-950 dark:hover:text-white transition-colors whitespace-nowrap shrink-0 text-amber-800 dark:text-amber-400 font-semibold"
          >
            Subir PDF
          </a>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={onToggleDarkMode}
            aria-label={darkMode ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
            className="p-2 text-stone-600 dark:text-stone-300 hover:text-stone-900 dark:hover:text-white transition-colors rounded-md"
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            onClick={onOpenUpload}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs uppercase tracking-wider font-semibold text-stone-50 bg-stone-900 dark:bg-stone-100 dark:text-stone-900 rounded-sm hover:bg-stone-800 dark:hover:bg-stone-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-sm"
          >
            <Upload className="w-3.5 h-3.5" />
            {hasUploadedPdf ? 'Cambiar PDF' : 'Subir Revista PDF'}
          </button>
        </div>
      </div>
    </header>
  );
};
