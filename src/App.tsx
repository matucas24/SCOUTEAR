import React, { useState, useMemo } from 'react';
import { googleSitesPages, SitePage } from './data/pagesHtml';
import {
  Copy,
  Check,
  Smartphone,
  Tablet,
  Monitor,
  Code2,
  Eye,
  Download,
  Type,
  Menu,
  X,
} from 'lucide-react';

interface NavSection {
  id: string;
  label: string;
  pageId: string;
}

const SITE_SECTIONS: NavSection[] = [
  { id: 'notas-de-tapa', label: 'NOTAS DE TAPA', pageId: 'notas-de-tapa' },
  { id: 'entrevistas', label: 'ENTREVISTAS', pageId: 'entrevistas' },
  { id: 'cronicas', label: 'CRÓNICAS', pageId: 'cronicas' },
  { id: 'columnas-de-opinion', label: 'COLUMNAS DE OPINIÓN', pageId: 'columnas-de-opinion' },
  { id: 'la-historia-detras-de', label: 'LA HISTORIA DETRÁS DE', pageId: 'la-historia-detras-de' },
  { id: 'mercado-de-pases', label: 'MERCADO DE PASES', pageId: 'mercado-de-pases' },
  { id: 'como-scoutea', label: 'CÓMO SCOUTEA', pageId: 'como-scoutea' },
  { id: 'sobre-nosotros', label: 'SOBRE NOSOTROS', pageId: 'sobre-nosotros' },
];

export default function App() {
  const [selectedPageId, setSelectedPageId] = useState<string>('inicio');
  const [viewMode, setViewMode] = useState<'preview' | 'code'>('preview');
  const [viewportWidth, setViewportWidth] = useState<'mobile' | 'tablet' | 'full'>('full');
  const [adobeKitInput, setAdobeKitInput] = useState<string>('csp6lok');
  const [copied, setCopied] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  const sortedPages = useMemo(
    () => [...googleSitesPages].sort((a, b) => a.number - b.number),
    []
  );

  const currentPage: SitePage =
    sortedPages.find((p) => p.id === selectedPageId) || sortedPages[0];

  const handleSelectPage = (pageId: string) => {
    setSelectedPageId(pageId);
    setCopied(false);
    setMobileMenuOpen(false);
  };

  // Extract clean Kit ID whether the user pastes just "csp6lok" or the full URL/tag
  const normalizedKitId = useMemo(() => {
    const trimmed = adobeKitInput.trim();
    if (!trimmed) return 'csp6lok';
    const match = trimmed.match(/use\.typekit\.net\/([a-zA-Z0-9]+)\.css/);
    if (match && match[1]) return match[1];
    return trimmed.replace(/[^a-zA-Z0-9]/g, '') || 'csp6lok';
  }, [adobeKitInput]);

  // Final exportable HTML (updates Kit ID if customized)
  const finalHtml = useMemo(() => {
    if (normalizedKitId === 'csp6lok') return currentPage.html;
    return currentPage.html.replace(
      'https://use.typekit.net/csp6lok.css',
      `https://use.typekit.net/${normalizedKitId}.css`
    );
  }, [currentPage.html, normalizedKitId]);

  // Preview HTML adds <base> so relative local assets (/assets/...) resolve inside srcDoc
  const previewHtml = useMemo(() => {
    const origin = typeof window !== 'undefined' ? window.location.origin : '';
    if (!origin) return finalHtml;
    return finalHtml.replace('<head>', `<head>\n  <base href="${origin}/">`);
  }, [finalHtml]);

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(finalHtml);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      const textArea = document.createElement('textarea');
      textArea.value = finalHtml;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleDownloadHtml = () => {
    const blob = new Blob([finalHtml], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${currentPage.number}_${currentPage.name.toLowerCase().replace(/\s+/g, '_')}.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const getViewportStyle = () => {
    switch (viewportWidth) {
      case 'mobile':
        return 'max-w-[360px] shadow-2xl border-x-4 border-stone-800 rounded-lg';
      case 'tablet':
        return 'max-w-[740px] shadow-xl border-x-2 border-stone-400 rounded-md';
      case 'full':
      default:
        return 'max-w-full';
    }
  };

  return (
    <div className="min-h-screen bg-[#F0F4F8] text-[#101826] flex flex-col font-sans">
      {/* BARRA SUPERIOR DE CONTROL */}
      <header className="sticky top-0 z-50 bg-[#0F2D5C] text-white border-b-2 border-[#2B6CB0] shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-2.5 flex flex-wrap items-center justify-between gap-3">
          {/* Marca / Identidad (clic vuelve a Inicio) */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => handleSelectPage('inicio')}
              title="Volver a Inicio"
              className="bg-[#2B6CB0] hover:bg-[#357bc4] px-2.5 py-1 rounded-xs flex items-center transition-colors cursor-pointer"
            >
              <img
                src="/assets/aistudio/LOGO_SCOUTEAR_6219de23.png"
                alt="SCOUTEAR"
                className="h-4 sm:h-5 w-auto block"
              />
            </button>
            <span className="hidden sm:inline text-xs uppercase tracking-widest px-2 py-0.5 bg-[#2B6CB0] text-[#EEF3F9] rounded-xs font-semibold">
              Generador Google Sites
            </span>
          </div>

          {/* Acciones principales: Copiar y Descargar */}
          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyCode}
              className={`flex items-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-sm transition-all cursor-pointer ${
                copied
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'bg-[#2B6CB0] hover:bg-[#20548d] text-white shadow-xs'
              }`}
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>¡Código Copiado!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Copiar HTML para Google Sites</span>
                </>
              )}
            </button>

            <button
              onClick={handleDownloadHtml}
              title="Descargar archivo HTML"
              className="p-2 bg-[#081B38] hover:bg-[#143d7a] text-white rounded-sm text-xs transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* BARRA DE HERRAMIENTAS SECUNDARIA: PÁGINA, MODOS, VIEWPORTS Y ADOBE FONTS */}
      <div className="bg-white border-b border-[#D4E2F0] px-4 py-2 shadow-xs">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 text-xs">
          {/* Selector compacto de página HTML */}
          <div className="flex items-center gap-2">
            <label className="flex items-center gap-2">
              <span className="font-bold text-stone-500 uppercase tracking-wider hidden sm:inline">
                Página:
              </span>
              <select
                value={selectedPageId}
                onChange={(e) => handleSelectPage(e.target.value)}
                aria-label="Seleccionar página HTML"
                className="bg-[#EEF3F9] border border-[#C6D8EB] rounded-xs px-2.5 py-1 font-extrabold text-[#0F2D5C] uppercase text-xs focus:outline-none focus:border-[#2B6CB0] cursor-pointer"
              >
                {sortedPages.map((page) => (
                  <option key={page.id} value={page.id}>
                    {page.number}. {page.name}
                  </option>
                ))}
              </select>
            </label>
            <span className="text-stone-400 hidden lg:inline">·</span>
            <span className="text-stone-600 hidden lg:inline">{currentPage.description}</span>
          </div>

          {/* Controles: Adobe Fonts ID + Viewport + Preview/Code */}
          <div className="flex flex-wrap items-center gap-2.5">
            {/* Adobe Fonts Purista Kit ID */}
            <label className="flex items-center gap-1.5 bg-[#EEF3F9] px-2.5 py-1 rounded-sm border border-[#D4E2F0]">
              <Type className="w-3.5 h-3.5 text-[#0F2D5C]" />
              <span className="font-semibold text-[#0F2D5C] hidden sm:inline">Purista ID:</span>
              <input
                type="text"
                value={adobeKitInput}
                onChange={(e) => setAdobeKitInput(e.target.value)}
                placeholder="ID Adobe Fonts"
                title="Pegá tu ID de proyecto web de Adobe Fonts (ej: abc1def) para activar la fuente Purista"
                className="w-28 bg-white border border-[#C6D8EB] rounded-xs px-1.5 py-0.5 text-xs text-[#101826] placeholder:text-stone-400 focus:outline-none focus:border-[#2B6CB0]"
              />
            </label>

            {/* Viewport switch */}
            {viewMode === 'preview' && (
              <div className="flex items-center bg-[#EEF3F9] p-0.5 rounded-sm border border-[#D4E2F0]">
                <button
                  onClick={() => setViewportWidth('mobile')}
                  title="Vista Celular (360px)"
                  className={`flex items-center gap-1 px-2.5 py-1 rounded-xs transition-colors cursor-pointer font-semibold ${
                    viewportWidth === 'mobile'
                      ? 'bg-white text-[#0F2D5C] shadow-xs'
                      : 'text-stone-600 hover:text-[#0F2D5C]'
                  }`}
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  <span>360px</span>
                </button>
                <button
                  onClick={() => {
                    setViewportWidth('tablet');
                    setMobileMenuOpen(false);
                  }}
                  title="Vista Tablet (740px)"
                  className={`flex items-center gap-1 px-2.5 py-1 rounded-xs transition-colors cursor-pointer font-semibold ${
                    viewportWidth === 'tablet'
                      ? 'bg-white text-[#0F2D5C] shadow-xs'
                      : 'text-stone-600 hover:text-[#0F2D5C]'
                  }`}
                >
                  <Tablet className="w-3.5 h-3.5" />
                  <span>Tablet</span>
                </button>
                <button
                  onClick={() => {
                    setViewportWidth('full');
                    setMobileMenuOpen(false);
                  }}
                  title="Vista Escritorio (100% Ancho)"
                  className={`flex items-center gap-1 px-2.5 py-1 rounded-xs transition-colors cursor-pointer font-semibold ${
                    viewportWidth === 'full'
                      ? 'bg-white text-[#0F2D5C] shadow-xs'
                      : 'text-stone-600 hover:text-[#0F2D5C]'
                  }`}
                >
                  <Monitor className="w-3.5 h-3.5" />
                  <span>Completo</span>
                </button>
              </div>
            )}

            {/* Selector de modo: Preview vs Código */}
            <div className="flex items-center bg-[#EEF3F9] p-0.5 rounded-sm border border-[#D4E2F0]">
              <button
                onClick={() => setViewMode('preview')}
                className={`flex items-center gap-1 px-3 py-1 rounded-xs transition-colors cursor-pointer font-bold uppercase tracking-wider ${
                  viewMode === 'preview'
                    ? 'bg-[#0F2D5C] text-white shadow-xs'
                    : 'text-stone-600 hover:text-[#0F2D5C]'
                }`}
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Vista Previa</span>
              </button>
              <button
                onClick={() => setViewMode('code')}
                className={`flex items-center gap-1 px-3 py-1 rounded-xs transition-colors cursor-pointer font-bold uppercase tracking-wider ${
                  viewMode === 'code'
                    ? 'bg-[#0F2D5C] text-white shadow-xs'
                    : 'text-stone-600 hover:text-[#0F2D5C]'
                }`}
              >
                <Code2 className="w-3.5 h-3.5" />
                <span>Código HTML</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ÁREA CENTRAL: VISTA PREVIA O CÓDIGO FUENTE */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 flex flex-col">
        {/* Banner de instrucciones para Google Sites */}
        <div className="mb-4 bg-white border-l-4 border-[#2B6CB0] p-3.5 rounded-r-sm shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div>
            <strong className="text-[#0F2D5C]">Cómo pegar este código en Google Sites:</strong> En tu editor de Google Sites, hacé clic en el panel derecho en <strong>Insertar &gt; Insertar código</strong>, pegá el contenido de esta página y guardá.
          </div>
          <button
            onClick={handleCopyCode}
            className="shrink-0 font-bold text-[#2B6CB0] hover:text-[#0F2D5C] uppercase tracking-wider underline cursor-pointer"
          >
            {copied ? '¡Copiado con éxito!' : 'Copiar código ahora'}
          </button>
        </div>

        {viewMode === 'preview' ? (
          /* VISTA PREVIA CON BARRA DE SECCIONES PEGADA A LA PÁGINA */
          <div className="flex-1 flex flex-col items-center justify-start py-2">
            <div className={`w-full transition-all duration-200 bg-[#EEF3F9] border border-[#D4E2F0] overflow-hidden flex flex-col ${getViewportStyle()}`}>
              {viewportWidth === 'mobile' && (
                <div className="bg-stone-800 text-stone-300 text-[11px] py-1 px-3 text-center font-mono">
                  Vista Celular: 360 px de ancho
                </div>
              )}

              {/* BARRA DE SECCIONES PEGADA A LA PÁGINA */}
              <nav
                aria-label="Barra de secciones"
                className="bg-[#0F2D5C] text-white border-b-[3px] border-[#8CC4EA] font-purista relative"
              >
                {/* VERSIÓN SMARTPHONE (MENÚ HAMBURGUESA) */}
                <div className={viewportWidth === 'mobile' ? 'block' : 'block md:hidden'}>
                  <div className="flex items-center justify-between gap-2 px-2.5 py-1.5">
                    <div className="flex items-center gap-2 min-w-0">
                      <button
                        type="button"
                        onClick={() => handleSelectPage('inicio')}
                        title="Volver al inicio"
                        aria-label="SCOUTEAR - Volver al inicio"
                        className={`shrink-0 bg-[#2B6CB0] hover:bg-[#357bc4] px-2.5 py-1 rounded-xs flex items-center transition-colors cursor-pointer ${
                          selectedPageId === 'inicio' ? 'ring-1 ring-[#8CC4EA]' : ''
                        }`}
                      >
                        <img
                          src="/assets/aistudio/LOGO_SCOUTEAR_6219de23.png"
                          alt="SCOUTEAR"
                          className="h-3.5 w-auto block"
                        />
                      </button>
                      <span className="truncate text-[11px] font-bold italic uppercase tracking-wider text-[#8CC4EA]">
                        {selectedPageId === 'inicio' ? 'INICIO' : currentPage.name}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setMobileMenuOpen((prev) => !prev)}
                      aria-expanded={mobileMenuOpen}
                      aria-label={mobileMenuOpen ? 'Cerrar menú de secciones' : 'Abrir menú de secciones'}
                      className="shrink-0 flex items-center gap-1.5 px-2.5 py-1 bg-[#163C78] hover:bg-[#2B6CB0] text-white rounded-xs text-[11px] font-bold italic uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      {mobileMenuOpen ? (
                        <X className="w-4 h-4" />
                      ) : (
                        <Menu className="w-4 h-4" />
                      )}
                      <span>Secciones</span>
                    </button>
                  </div>

                  {mobileMenuOpen && (
                    <div className="border-t border-[#1E4785] bg-[#0B234A] px-2 py-1.5 flex flex-col gap-1">
                      <button
                        type="button"
                        onClick={() => handleSelectPage('inicio')}
                        className={`w-full text-left px-3 py-2 text-xs font-bold italic uppercase tracking-wider rounded-xs transition-colors cursor-pointer ${
                          selectedPageId === 'inicio'
                            ? 'bg-[#2B6CB0] text-white'
                            : 'text-[#DCEAF7] hover:text-white hover:bg-white/10'
                        }`}
                      >
                        INICIO
                      </button>
                      {SITE_SECTIONS.map((section) => {
                        const isActive = selectedPageId === section.pageId;
                        return (
                          <button
                            key={section.id}
                            type="button"
                            onClick={() => handleSelectPage(section.pageId)}
                            className={`w-full text-left px-3 py-2 text-xs font-bold italic uppercase tracking-wider rounded-xs transition-colors cursor-pointer ${
                              isActive
                                ? 'bg-[#2B6CB0] text-white'
                                : 'text-[#DCEAF7] hover:text-white hover:bg-white/10'
                            }`}
                          >
                            {section.label}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* VERSIÓN ESCRITORIO Y TABLET (SECCIONES EN LÍNEA) */}
                <div
                  className={
                    viewportWidth === 'mobile'
                      ? 'hidden'
                      : 'hidden md:flex flex-wrap items-center justify-center gap-1.5 px-2.5 py-1.5'
                  }
                >
                  <button
                    type="button"
                    onClick={() => handleSelectPage('inicio')}
                    title="Volver al inicio"
                    aria-label="SCOUTEAR - Volver al inicio"
                    className={`shrink-0 bg-[#2B6CB0] hover:bg-[#357bc4] px-2.5 py-1 rounded-xs flex items-center transition-colors cursor-pointer mr-1 ${
                      selectedPageId === 'inicio' ? 'ring-1 ring-[#8CC4EA]' : ''
                    }`}
                  >
                    <img
                      src="/assets/aistudio/LOGO_SCOUTEAR_6219de23.png"
                      alt="SCOUTEAR"
                      className="h-3.5 w-auto block"
                    />
                  </button>

                  {SITE_SECTIONS.map((section) => {
                    const isActive = selectedPageId === section.pageId;
                    return (
                      <button
                        key={section.id}
                        type="button"
                        onClick={() => handleSelectPage(section.pageId)}
                        className={`shrink-0 whitespace-nowrap px-2 py-1.5 text-[11px] font-bold italic uppercase tracking-wider rounded-xs transition-colors cursor-pointer ${
                          isActive
                            ? 'bg-[#2B6CB0] text-white shadow-xs'
                            : 'text-[#DCEAF7] hover:text-white hover:bg-white/10'
                        }`}
                      >
                        {section.label}
                      </button>
                    );
                  })}
                </div>
              </nav>

              <iframe
                srcDoc={previewHtml}
                title={`Vista previa - ${currentPage.name}`}
                className="block w-full min-h-[780px] h-[calc(100vh-250px)] border-0 bg-[#EEF3F9]"
                sandbox="allow-scripts allow-same-origin"
              />
            </div>
          </div>
        ) : (
          /* VISTA DE CÓDIGO FUENTE LISTO PARA COPIAR */
          <div className="flex-1 flex flex-col bg-white border border-[#D4E2F0] rounded-sm shadow-xs overflow-hidden">
            <div className="bg-[#081B38] text-white px-4 py-2.5 flex items-center justify-between text-xs">
              <span className="font-mono text-[#ADC8E6]">
                {currentPage.number}_{currentPage.name.toLowerCase().replace(/\s+/g, '_')}.html
              </span>
              <button
                onClick={handleCopyCode}
                className="flex items-center gap-1.5 px-3 py-1 bg-[#2B6CB0] hover:bg-[#3b80cb] text-white rounded-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? '¡Copiado!' : 'Copiar todo'}</span>
              </button>
            </div>
            <pre className="flex-1 p-4 bg-[#0a1424] text-[#E2EAF4] font-mono text-xs overflow-auto leading-relaxed select-all">
              <code>{finalHtml}</code>
            </pre>
          </div>
        )}
      </main>
    </div>
  );
}
