import React, { useRef, useState } from 'react';
import { X, UploadCloud, FileText, CheckCircle2, AlertCircle, MessageSquare } from 'lucide-react';

interface UploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onFileSelect: (file: File) => void;
  uploadedFileName: string | null;
  uploadedFileSize: string | null;
}

export const UploadModal: React.FC<UploadModalProps> = ({
  isOpen,
  onClose,
  onFileSelect,
  uploadedFileName,
  uploadedFileSize,
}) => {
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
      <div className="bg-[#FBF9F5] dark:bg-stone-900 border border-stone-300 dark:border-stone-700 w-full max-w-xl p-6 md:p-8 shadow-2xl relative">
        <button
          onClick={onClose}
          aria-label="Cerrar modal"
          className="absolute top-4 right-4 p-2 text-stone-500 hover:text-stone-900 dark:hover:text-stone-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="mb-6">
          <div className="text-xs uppercase tracking-widest text-stone-500 dark:text-stone-400 mb-1">
            Gestión de Archivos · Publicación
          </div>
          <h3 className="text-2xl font-editorial-serif font-medium text-stone-900 dark:text-stone-100">
            Subir Archivo PDF de la Revista
          </h3>
          <p className="text-xs text-stone-600 dark:text-stone-400 mt-1">
            Puedes cargar tu PDF para visualizarlo en el lector o adjuntarlo en el chat de IA.
          </p>
        </div>

        {/* Drop area */}
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`border-2 border-dashed p-8 text-center cursor-pointer transition-colors ${
            dragOver
              ? 'border-amber-700 dark:border-amber-400 bg-amber-50/50 dark:bg-amber-950/20'
              : 'border-stone-300 dark:border-stone-700 hover:border-stone-500 dark:hover:border-stone-500 bg-white dark:bg-stone-950'
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="application/pdf,.pdf"
            onChange={handleFileChange}
            className="hidden"
          />

          <UploadCloud className="w-10 h-10 mx-auto text-stone-400 dark:text-stone-500 mb-3" />

          <p className="text-sm font-medium text-stone-800 dark:text-stone-200">
            Haz clic para buscar tu archivo o arrástralo aquí
          </p>
          <p className="text-xs text-stone-500 dark:text-stone-400 mt-1">
            Formato soportado: .pdf (hasta 100 MB)
          </p>
        </div>

        {/* Current status */}
        {uploadedFileName && (
          <div className="mt-4 p-3 bg-stone-100 dark:bg-stone-800/80 border border-stone-200 dark:border-stone-700 flex items-center justify-between">
            <div className="flex items-center gap-2 overflow-hidden">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <div className="truncate text-xs">
                <span className="font-semibold text-stone-900 dark:text-stone-100 block truncate">
                  {uploadedFileName}
                </span>
                <span className="text-stone-500 dark:text-stone-400">{uploadedFileSize}</span>
              </div>
            </div>
            <span className="text-[11px] uppercase tracking-wider text-emerald-700 dark:text-emerald-400 font-semibold px-2 py-0.5">
              Cargado
            </span>
          </div>
        )}

        {/* Tip for the AI Chat */}
        <div className="mt-6 p-4 bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/60 text-xs space-y-1.5">
          <div className="flex items-center gap-1.5 font-semibold text-stone-900 dark:text-stone-100">
            <MessageSquare className="w-4 h-4 text-amber-800 dark:text-amber-400" />
            ¿Quieres que la web use los textos y fotos de tu revista?
          </div>
          <p className="text-stone-600 dark:text-stone-400 leading-relaxed">
            Recuerda que también puedes <strong>adjuntar el PDF directamente en este chat</strong> (botón &apos;+&apos; o arrastrando el archivo al mensaje). Con ello podré leer todo el contenido y armar cada sección con tus textos reales.
          </p>
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs uppercase tracking-wider font-semibold text-stone-700 dark:text-stone-300 hover:text-stone-950 dark:hover:text-white transition-colors cursor-pointer"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
};
