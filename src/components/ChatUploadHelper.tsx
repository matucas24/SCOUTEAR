import React, { useRef, useState } from 'react';
import { UploadCloud, MessageSquareText, FileCheck, ArrowRight, Eye, Sparkles } from 'lucide-react';

interface ChatUploadHelperProps {
  onFileSelect: (file: File) => void;
  uploadedFileName: string | null;
  uploadedFileSize: string | null;
  onOpenViewer: () => void;
}

export const ChatUploadHelper: React.FC<ChatUploadHelperProps> = ({
  onFileSelect,
  uploadedFileName,
  uploadedFileSize,
  onOpenViewer,
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      if (file.type === 'application/pdf' || file.name.endsWith('.pdf')) {
        onFileSelect(file);
      }
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onFileSelect(e.target.files[0]);
    }
  };

  return (
    <section id="instrucciones-pdf" className="py-12 px-6 bg-stone-100 dark:bg-stone-900/60 border-y border-stone-200 dark:border-stone-800 transition-colors">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 pb-6 border-b border-stone-200 dark:border-stone-800">
          <div>
            <div className="text-xs uppercase tracking-widest text-amber-800 dark:text-amber-400 font-semibold mb-1">
              Guía de Carga · Proyecto Editorial
            </div>
            <h2 className="text-2xl lg:text-3xl font-editorial-serif font-medium text-stone-900 dark:text-stone-100">
              ¿Cómo cargar y presentar el PDF de tu revista?
            </h2>
          </div>
          <div className="text-xs text-stone-500 dark:text-stone-400 max-w-sm">
            Puedes facilitarme tu archivo mediante dos canales complementarios para preparar la web a tu medida.
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card 1: Chat Upload (Recomendado para estructurar la web) */}
          <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-6 md:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="w-8 h-8 rounded-full bg-stone-100 dark:bg-stone-800 text-stone-900 dark:text-stone-100 flex items-center justify-center font-editorial-serif font-semibold text-lg">
                  1
                </span>
                <span className="text-xs uppercase tracking-widest font-semibold text-stone-800 dark:text-stone-200">
                  En este chat de AI Studio (Recomendado)
                </span>
              </div>

              <h3 className="text-lg font-editorial-serif font-semibold text-stone-900 dark:text-stone-100 mb-2">
                Adjunta tu PDF directamente en el mensaje
              </h3>

              <p className="text-sm text-stone-600 dark:text-stone-300 leading-relaxed mb-4">
                Haz clic en el botón <strong>&apos;+&apos;</strong> o el ícono de clip situado junto a la caja donde me escribes, o simplemente <strong>arrastra el archivo PDF dentro de la ventana de chat</strong>.
              </p>

              <div className="p-4 bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 text-xs text-stone-600 dark:text-stone-400 space-y-2">
                <div className="font-medium text-stone-900 dark:text-stone-200 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-700 dark:text-amber-400" />
                  Al enviármelo por chat podré:
                </div>
                <ul className="list-disc pl-4 space-y-1">
                  <li>Leer y transcribir los artículos, títulos y subtítulos reales.</li>
                  <li>Extraer la ficha técnica (autores, fotógrafos, fechas, colofón).</li>
                  <li>Adecuar los colores y la tipografía exacta de tu publicación.</li>
                </ul>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-stone-100 dark:border-stone-800 text-xs text-stone-500">
              <span className="font-medium text-stone-700 dark:text-stone-300">Estado:</span> Esperando que adjuntes tu PDF en tu próximo mensaje.
            </div>
          </div>

          {/* Card 2: Interactive Web Dropzone */}
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`bg-white dark:bg-stone-900 border p-6 md:p-8 flex flex-col justify-between transition-all ${
              isDragging
                ? 'border-amber-700 dark:border-amber-400 bg-amber-50/50 dark:bg-amber-950/20'
                : 'border-stone-200 dark:border-stone-800'
            }`}
          >
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="w-8 h-8 rounded-full bg-stone-100 dark:bg-stone-800 text-stone-900 dark:text-stone-100 flex items-center justify-center font-editorial-serif font-semibold text-lg">
                  2
                </span>
                <span className="text-xs uppercase tracking-widest font-semibold text-stone-800 dark:text-stone-200">
                  Carga local en esta web
                </span>
              </div>

              <h3 className="text-lg font-editorial-serif font-semibold text-stone-900 dark:text-stone-100 mb-2">
                Previsualiza tu PDF en el visor interactivo
              </h3>

              <p className="text-sm text-stone-600 dark:text-stone-300 leading-relaxed mb-4">
                Puedes soltar aquí el archivo PDF de la revista para abrirlo al instante en el lector integrado de la página web.
              </p>

              <input
                ref={fileInputRef}
                type="file"
                accept="application/pdf,.pdf"
                onChange={handleFileChange}
                className="hidden"
              />

              {uploadedFileName ? (
                <div className="p-4 bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/50 rounded-sm">
                  <div className="flex items-center gap-2 text-stone-900 dark:text-stone-100 font-medium text-sm mb-1">
                    <FileCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <span className="truncate">{uploadedFileName}</span>
                  </div>
                  <div className="text-xs text-stone-500 dark:text-stone-400">
                    Tamaño: {uploadedFileSize} · Cargado en navegador
                  </div>
                  <div className="mt-3 flex items-center gap-2">
                    <button
                      onClick={onOpenViewer}
                      className="px-3 py-1.5 text-xs font-semibold bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 rounded-sm hover:opacity-90 transition-opacity flex items-center gap-1.5 cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      Abrir en Visor
                    </button>
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="px-3 py-1.5 text-xs font-medium text-stone-700 dark:text-stone-300 hover:text-stone-900 dark:hover:text-white transition-colors cursor-pointer"
                    >
                      Reemplazar archivo
                    </button>
                  </div>
                </div>
              ) : (
                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="cursor-pointer border-2 border-dashed border-stone-300 dark:border-stone-700 p-6 text-center hover:border-stone-500 dark:hover:border-stone-500 transition-colors"
                >
                  <UploadCloud className="w-8 h-8 mx-auto text-stone-400 dark:text-stone-500 mb-2" />
                  <div className="text-sm font-medium text-stone-800 dark:text-stone-200">
                    Arrastra aquí tu PDF o haz clic para seleccionarlo
                  </div>
                  <div className="text-xs text-stone-500 dark:text-stone-400 mt-1">
                    Soporta archivos .pdf de cualquier cantidad de páginas
                  </div>
                </div>
              )}
            </div>

            <div className="mt-6 pt-4 border-t border-stone-100 dark:border-stone-800 flex items-center justify-between text-xs text-stone-500">
              <span>Procesado de forma segura en tu navegador</span>
              <button
                onClick={() => fileInputRef.current?.click()}
                className="font-medium text-stone-900 dark:text-stone-200 hover:underline flex items-center gap-1 cursor-pointer"
              >
                Explorar archivos <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
