import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { googleSitesPages, SitePage } from './data/pagesHtml';
import { Smartphone, Tablet, Monitor, Menu, X } from 'lucide-react';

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
  const [targetNotaId, setTargetNotaId] = useState<string | null>(null);
  const [navVersion, setNavVersion] = useState<number>(0);
  const [viewportWidth, setViewportWidth] = useState<'mobile' | 'tablet' | 'full'>('full');
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [iframeHeight, setIframeHeight] = useState<number>(900);

  const sortedPages = useMemo(
    () => [...googleSitesPages].sort((a, b) => a.number - b.number),
    []
  );

  const currentPage: SitePage =
    sortedPages.find((p) => p.id === selectedPageId) || sortedPages[0];

  const handleSelectPage = useCallback((pageId: string, notaId: string | null = null) => {
    setSelectedPageId(pageId);
    setTargetNotaId(notaId);
    setNavVersion((v) => v + 1);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      const data = event.data;
      if (!data || typeof data !== 'object') return;

      if (data.type === 'SCOUTEAR_NAVIGATE' && typeof data.pageId === 'string') {
        const exists = sortedPages.some((p) => p.id === data.pageId);
        if (exists) {
          handleSelectPage(
            data.pageId,
            typeof data.notaId === 'string' ? data.notaId : null
          );
        }
      } else if (data.type === 'SCOUTEAR_HEIGHT' && typeof data.height === 'number') {
        if (data.height > 200) {
          setIframeHeight(Math.ceil(data.height));
        }
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [sortedPages, handleSelectPage]);

  // Prepara el HTML con base URL local, apertura directa de nota (si corresponde) y puente de navegación/altura
  const previewHtml = useMemo(() => {
    const origin = typeof window !== 'undefined' ? window.location.origin : '';
    let html = currentPage.html;

    if (origin) {
      html = html.replace('<head>', `<head>\n  <base href="${origin}/">`);
    }

    const runtimeBridgeScript = `
  <script>
    (function () {
      var targetNota = ${JSON.stringify(targetNotaId)};
      if (targetNota && typeof abrirNota === 'function') {
        abrirNota(targetNota);
      }

      document.addEventListener('click', function (e) {
        var el = e.target && e.target.closest ? e.target.closest('[data-page]') : null;
        if (!el) return;
        var pageId = el.getAttribute('data-page');
        if (!pageId) return;
        e.preventDefault();
        var notaId = el.getAttribute('data-nota') || null;
        window.parent.postMessage({ type: 'SCOUTEAR_NAVIGATE', pageId: pageId, notaId: notaId }, '*');
      });

      function reportHeight() {
        var bodyHeight = document.body ? document.body.offsetHeight : 900;
        window.parent.postMessage({ type: 'SCOUTEAR_HEIGHT', height: bodyHeight + 12 }, '*');
      }

      window.addEventListener('load', reportHeight);
      window.addEventListener('resize', reportHeight);

      if (typeof ResizeObserver !== 'undefined' && document.body) {
        var ro = new ResizeObserver(reportHeight);
        ro.observe(document.body);
      }
      if (typeof MutationObserver !== 'undefined' && document.body) {
        var mo = new MutationObserver(reportHeight);
        mo.observe(document.body, { childList: true, subtree: true, attributes: true });
      }
      setTimeout(reportHeight, 60);
      setTimeout(reportHeight, 300);
    })();
  </script>`;

    return html.replace('</body>', `${runtimeBridgeScript}\n</body>`);
  }, [currentPage.html, targetNotaId]);

  const getViewportStyle = () => {
    switch (viewportWidth) {
      case 'mobile':
        return 'max-w-[360px] mx-auto my-4 shadow-2xl border-x-4 border-stone-800 rounded-lg overflow-hidden';
      case 'tablet':
        return 'max-w-[740px] mx-auto my-4 shadow-xl border border-[#C6D8EB] rounded-md overflow-hidden';
      case 'full':
      default:
        return 'w-full';
    }
  };

  return (
    <div className="min-h-screen bg-[#EEF3F9] text-[#101826] flex flex-col font-sans">
      {/* ÚNICA BARRA SUPERIOR: SELECTOR DE TIPO DE VISTA */}
      <div className="sticky top-0 z-50 bg-white/95 backdrop-blur-xs border-b border-[#D4E2F0] px-3 py-2 shadow-xs">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-3 text-xs">
          <span className="font-bold text-[#0F2D5C] uppercase tracking-wider hidden sm:inline">
            Tipo de vista:
          </span>
          <div
            role="group"
            aria-label="Elegir tipo de vista de página"
            className="inline-flex items-center bg-[#EEF3F9] p-0.5 rounded-sm border border-[#D4E2F0]"
          >
            <button
              type="button"
              onClick={() => setViewportWidth('mobile')}
              aria-pressed={viewportWidth === 'mobile'}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-xs transition-colors cursor-pointer font-semibold ${
                viewportWidth === 'mobile'
                  ? 'bg-[#0F2D5C] text-white shadow-xs'
                  : 'text-stone-600 hover:text-[#0F2D5C]'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>Smartphone</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setViewportWidth('tablet');
                setMobileMenuOpen(false);
              }}
              aria-pressed={viewportWidth === 'tablet'}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-xs transition-colors cursor-pointer font-semibold ${
                viewportWidth === 'tablet'
                  ? 'bg-[#0F2D5C] text-white shadow-xs'
                  : 'text-stone-600 hover:text-[#0F2D5C]'
              }`}
            >
              <Tablet className="w-3.5 h-3.5" />
              <span>Tablet</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setViewportWidth('full');
                setMobileMenuOpen(false);
              }}
              aria-pressed={viewportWidth === 'full'}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-xs transition-colors cursor-pointer font-semibold ${
                viewportWidth === 'full'
                  ? 'bg-[#0F2D5C] text-white shadow-xs'
                  : 'text-stone-600 hover:text-[#0F2D5C]'
              }`}
            >
              <Monitor className="w-3.5 h-3.5" />
              <span>PC</span>
            </button>
          </div>
        </div>
      </div>

      {/* PÁGINA WEB SCOUTEAR */}
      <div className="flex-1 w-full flex flex-col">
        <div className={`w-full transition-all duration-200 bg-[#EEF3F9] flex flex-col ${getViewportStyle()}`}>
          {/* BARRA DE NAVEGACIÓN DE LA PROPIA WEB */}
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

            {/* VERSIÓN PC Y TABLET (SECCIONES EN LÍNEA) */}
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
            key={`${selectedPageId}-${navVersion}`}
            srcDoc={previewHtml}
            title={`SCOUTEAR - ${currentPage.name}`}
            style={{ height: `${iframeHeight}px` }}
            className="block w-full min-h-[calc(100vh-96px)] border-0 bg-[#EEF3F9]"
            scrolling="no"
            sandbox="allow-scripts allow-same-origin allow-popups allow-downloads"
          />
        </div>
      </div>
    </div>
  );
}
