import React from 'react';
import { MagazineIssue } from '../types/magazine';
import { Book, Award, Layers, Printer, MapPin, Feather } from 'lucide-react';

interface ColophonSectionProps {
  magazine: MagazineIssue;
}

export const ColophonSection: React.FC<ColophonSectionProps> = ({ magazine }) => {
  return (
    <section id="colofon" className="py-20 px-6 max-w-7xl mx-auto border-t border-stone-200 dark:border-stone-800">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="text-xs uppercase tracking-widest text-stone-500 dark:text-stone-400 mb-2">
            Créditos Editoriales & Especificaciones
          </div>
          <h2 className="text-3xl lg:text-4xl font-editorial-serif font-medium text-stone-900 dark:text-stone-100">
            Ficha Técnica & Colofón
          </h2>
          <p className="mt-3 text-stone-600 dark:text-stone-400 text-sm font-serif italic max-w-xl mx-auto">
            {magazine.curatorialStatement}
          </p>
        </div>

        {/* Technical Data List */}
        <div className="bg-stone-100/60 dark:bg-stone-900/40 border border-stone-200 dark:border-stone-800 p-8 md:p-10 rounded-sm mb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-12 text-sm">
            <div className="border-b border-stone-200 dark:border-stone-800 pb-4">
              <span className="text-xs uppercase tracking-widest text-stone-500 dark:text-stone-400 block mb-1">
                Publicación
              </span>
              <div className="font-editorial-serif text-lg font-semibold text-stone-900 dark:text-stone-100">
                {magazine.title} · {magazine.issueNumber}
              </div>
              <div className="text-xs text-stone-600 dark:text-stone-400 mt-0.5">
                {magazine.seasonYear}
              </div>
            </div>

            <div className="border-b border-stone-200 dark:border-stone-800 pb-4">
              <span className="text-xs uppercase tracking-widest text-stone-500 dark:text-stone-400 block mb-1">
                Formato y Páginas
              </span>
              <div className="font-medium text-stone-900 dark:text-stone-100">
                {magazine.dimensions}
              </div>
              <div className="text-xs text-stone-600 dark:text-stone-400 mt-0.5">
                {magazine.pagesCount} páginas numeradas
              </div>
            </div>

            <div className="border-b border-stone-200 dark:border-stone-800 pb-4">
              <span className="text-xs uppercase tracking-widest text-stone-500 dark:text-stone-400 block mb-1">
                Papeles y Soportes
              </span>
              <div className="font-medium text-stone-900 dark:text-stone-100">
                {magazine.paperStock}
              </div>
            </div>

            <div className="border-b border-stone-200 dark:border-stone-800 pb-4">
              <span className="text-xs uppercase tracking-widest text-stone-500 dark:text-stone-400 block mb-1">
                Tiraje
              </span>
              <div className="font-medium text-stone-900 dark:text-stone-100">
                {magazine.circulation}
              </div>
            </div>

            <div className="border-b border-stone-200 dark:border-stone-800 pb-4">
              <span className="text-xs uppercase tracking-widest text-stone-500 dark:text-stone-400 block mb-1">
                Tipografía Principal
              </span>
              <div className="font-medium text-stone-900 dark:text-stone-100">
                {magazine.colophon.typography}
              </div>
            </div>

            <div className="border-b border-stone-200 dark:border-stone-800 pb-4">
              <span className="text-xs uppercase tracking-widest text-stone-500 dark:text-stone-400 block mb-1">
                Taller de Impresión & Encuadernación
              </span>
              <div className="font-medium text-stone-900 dark:text-stone-100">
                {magazine.colophon.press}
              </div>
              <div className="text-xs text-stone-600 dark:text-stone-400 mt-0.5">
                {magazine.colophon.location}
              </div>
            </div>
          </div>
        </div>

        {/* Editorial Board Colophon */}
        <div className="border-t border-stone-200 dark:border-stone-800 pt-8 text-center text-xs text-stone-500 dark:text-stone-400 space-y-2">
          <div className="uppercase tracking-widest font-semibold text-stone-800 dark:text-stone-200">
            Créditos del Proyecto
          </div>
          <p>
            Edición General: {magazine.colophon.editorInChief} · Dirección de Arte: {magazine.colophon.artDirection}
          </p>
          <p>
            Diseño Editorial: {magazine.colophon.editorialDesign} · Fotografía: {magazine.colophon.photography}
          </p>
          <p className="pt-4 text-stone-400 text-[11px]">
            © {new Date().getFullYear()} {magazine.title} Magazine. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </section>
  );
};
