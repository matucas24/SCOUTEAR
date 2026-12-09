// Generador de código HTML autocontenido para Google Sites

export interface SitePage {
  id: string;
  name: string;
  number: number;
  description: string;
  html: string;
}

const SITE_FOOTER_CSS = `
    .footer-scoutear {
      background: linear-gradient(135deg, var(--azul-marino) 0%, #081B38 100%);
      color: var(--blanco);
      border-radius: 4px;
      border-top: 4px solid var(--azul-medio);
      padding: 24px 18px 18px;
      margin-top: 28px;
      box-shadow: 0 4px 14px rgba(15, 45, 92, 0.1);
    }

    .footer-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 20px;
      align-items: start;
    }

    .footer-logo-badge {
      display: inline-block;
      background-color: var(--azul-medio);
      padding: 5px 10px;
      border-radius: 3px;
      margin-bottom: 10px;
    }

    .footer-logo-img {
      display: block;
      height: 18px;
      width: auto;
    }

    .footer-desc {
      font-size: 0.92rem;
      line-height: 1.5;
      color: #E2EAF4;
      margin-bottom: 8px;
    }

    .footer-meta {
      font-size: 0.84rem;
      line-height: 1.45;
      color: #ADC8E6;
    }

    .footer-meta strong {
      color: var(--blanco);
    }

    .footer-redes-titulo {
      font-family: var(--fuente-titulo);
      font-size: 0.85rem;
      font-weight: 700;
      font-style: italic;
      text-transform: uppercase;
      letter-spacing: 1.4px;
      color: var(--celeste);
      margin-bottom: 10px;
    }

    .footer-social-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 8px;
    }

    .footer-social-link {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 9px 11px;
      background-color: rgba(255, 255, 255, 0.07);
      border: 1px solid rgba(140, 196, 234, 0.25);
      border-radius: 3px;
      color: var(--blanco);
      text-decoration: none;
      font-family: var(--fuente-titulo);
      font-size: 0.84rem;
      font-weight: 700;
      font-style: italic;
      text-transform: uppercase;
      letter-spacing: 0.4px;
      transition: background-color 0.15s ease, border-color 0.15s ease;
    }

    .footer-social-link:hover {
      background-color: var(--azul-medio);
      border-color: var(--celeste);
    }

    .footer-social-link svg {
      width: 16px;
      height: 16px;
      flex-shrink: 0;
      color: var(--celeste);
    }

    .footer-bottom {
      margin-top: 18px;
      padding-top: 12px;
      border-top: 1px solid rgba(140, 196, 234, 0.22);
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      font-size: 0.78rem;
      color: #ADC8E6;
    }

    @media (min-width: 680px) {
      .footer-scoutear {
        padding: 26px 24px 20px;
      }

      .footer-grid {
        grid-template-columns: 1.35fr 1fr;
        gap: 28px;
      }
    }`;

const SITE_FOOTER_HTML = `    <footer class="footer-scoutear" aria-label="Información del proyecto y redes sociales">
      <div class="footer-grid">
        <div>
          <div class="footer-logo-badge">
            <!-- TODO: al pegar en Google Sites, si el logo no carga con ruta relativa, reemplazá src por la URL pública de tu archivo LOGO_SCOUTEAR.png -->
            <img src="/assets/aistudio/LOGO_SCOUTEAR_6219de23.png" alt="SCOUTEAR" class="footer-logo-img">
          </div>
          <p class="footer-desc">
            Publicación periodística especializada en la industria del scouting y la gestión deportiva. Edición trimestral.
          </p>
          <p class="footer-meta">
            <strong>Dirección, Redacción, Edición y Diseño:</strong> Matías Bocchicchio<br>
            Proyecto de Habilitación Profesional I · Universidad de Belgrano · Buenos Aires, Argentina
          </p>
        </div>

        <div>
          <div class="footer-redes-titulo">Seguinos fuera de la web y la revista</div>
          <div class="footer-social-grid">
            <!-- TODO: reemplazar [COMPLETAR] por la URL de Instagram de SCOUTEAR -->
            <a href="[COMPLETAR]" target="_blank" rel="noopener" class="footer-social-link">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
              <span>Instagram</span>
            </a>

            <!-- TODO: reemplazar [COMPLETAR] por la URL de Spotify de SCOUTEAR -->
            <a href="[COMPLETAR]" target="_blank" rel="noopener" class="footer-social-link">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="10"></circle>
                <path d="M7.5 9.8c3.2-1 6.8-.8 9.6.7"></path>
                <path d="M8.3 13c2.6-.7 5.5-.5 7.8.6"></path>
                <path d="M9.2 16c1.9-.5 4-.3 5.7.5"></path>
              </svg>
              <span>Spotify</span>
            </a>

            <!-- TODO: reemplazar [COMPLETAR] por la URL de TikTok de SCOUTEAR -->
            <a href="[COMPLETAR]" target="_blank" rel="noopener" class="footer-social-link">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"></path>
              </svg>
              <span>TikTok</span>
            </a>

            <!-- TODO: reemplazar [COMPLETAR] por la URL de YouTube de SCOUTEAR -->
            <a href="[COMPLETAR]" target="_blank" rel="noopener" class="footer-social-link">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
                <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="currentColor" stroke="none"></polygon>
              </svg>
              <span>YouTube</span>
            </a>
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        <span>© 2026 SCOUTEAR · Edición Noviembre 2026</span>
        <span>Contacto editorial y comercial: [COMPLETAR]</span>
      </div>
    </footer>`;

interface SectionPublication {
  id: string;
  pageTag?: string;
  kicker: string;
  cardTitle: string;
  cardImageSrc?: string;
  cardImageAlt?: string;
  cardImagePosition?: string;
  cardImageAfterText?: boolean;
  cardImageNoBox?: boolean;
  cardSummary: string;
  ctaLabel: string;
  articleHtml: string;
  isUpcoming?: boolean;
}

function buildSectionPageHtml(options: {
  pageTitle: string;
  sectionName: string;
  publications: SectionPublication[];
  prevLabel?: string;
  prevTodo?: string;
  nextLabel?: string;
  nextTodo?: string;
}): string {
  const prevLabel = options.prevLabel || '&larr; Volver a Inicio';
  const prevTodo = options.prevTodo || '<!-- TODO: reemplazar por la URL de la página «Inicio» en Google Sites -->';
  const nextLabel = options.nextLabel || 'Ir a La edición &rarr;';
  const nextTodo = options.nextTodo || '<!-- TODO: reemplazar por la URL de la página «La edición» en Google Sites -->';

  const cardsMarkup = options.publications
    .map((pub) => {
      const imageMarkup = pub.cardImageSrc
        ? `
          <div class="card-nota-media${pub.cardImageAfterText ? ' card-nota-media-bottom' : ''}${pub.cardImageNoBox ? ' card-nota-media-plain' : ''}">
            <!-- TODO: al pegar en Google Sites, si la foto no carga con ruta relativa, reemplazá src por la URL pública de la imagen -->
            <img src="${pub.cardImageSrc}" alt="${pub.cardImageAlt || pub.cardTitle}" class="card-nota-img"${
              pub.cardImagePosition ? ` style="object-position: ${pub.cardImagePosition};"` : ''
            }>
          </div>`
        : '';

      const mediaBefore = pub.cardImageAfterText ? '' : imageMarkup;
      const mediaAfter = pub.cardImageAfterText ? imageMarkup : '';
      const summaryClass = pub.cardImageAfterText && pub.cardImageSrc ? ' class="card-nota-bajada-con-foto"' : '';

      return `        <!-- TODO: Para sumar una nueva publicación en futuras ediciones, duplicá esta tarjeta .card-nota y su bloque .vista-articulo debajo -->
        <article class="card-nota" onclick="abrirNota('${pub.id}')">
          <div>
            <div class="page-kicker">
              <span class="section-kicker">${pub.kicker}</span>
            </div>
            <h3>${pub.cardTitle}</h3>${mediaBefore}
            <p${summaryClass}>${pub.cardSummary}</p>${mediaAfter}
          </div>
          <div class="card-footer">
            <button type="button" class="btn-leer-nota" onclick="event.stopPropagation(); abrirNota('${pub.id}')">
              ${pub.ctaLabel}
            </button>
          </div>
        </article>`;
    })
    .join('\n\n');

  const articlesMarkup = options.publications
    .map(
      (pub) => `    <section id="${pub.id}" class="vista-articulo" aria-label="${pub.cardTitle}">
      <div class="volver-barra">
        <button type="button" class="btn-volver-listado" onclick="volverListado()">
          &larr; Volver a ${options.sectionName}
        </button>
      </div>

${pub.articleHtml}

      <div class="volver-barra volver-barra-bottom">
        <button type="button" class="btn-volver-listado" onclick="volverListado()">
          &larr; Volver a ${options.sectionName}
        </button>
      </div>
    </section>`
    )
    .join('\n\n');

  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${options.pageTitle}</title>
  <!-- Adobe Fonts: Purista (purista-web) -->
  <link rel="stylesheet" href="https://use.typekit.net/csp6lok.css">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Exo+2:ital,wght@0,700;0,800;1,700;1,800;1,900&family=Mukta:wght@400;500;600;700&display=swap" rel="stylesheet">

  <style>
    *, *::before, *::after {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    :root {
      --azul-marino: #0F2D5C;
      --azul-medio: #2B6CB0;
      --celeste: #8CC4EA;
      --fondo-claro: #EEF3F9;
      --texto-oscuro: #101826;
      --blanco: #FFFFFF;
      --borde-suave: #D4E2F0;
      --fuente-titulo: 'purista-web', 'Exo 2', -apple-system, BlinkMacSystemFont, sans-serif;
      --fuente-cuerpo: 'purista-web', 'Mukta', -apple-system, BlinkMacSystemFont, sans-serif;
    }

    body {
      background-color: var(--fondo-claro);
      color: var(--texto-oscuro);
      font-family: var(--fuente-cuerpo);
      font-size: 17px;
      line-height: 1.6;
      padding: 20px 12px 36px;
      -webkit-font-smoothing: antialiased;
    }

    .container {
      max-width: 980px;
      margin: 0 auto;
    }

    /* VISTA LISTADO DE PUBLICACIONES (TARJETAS IGUALES AL HOME) */
    .vista-listado {
      display: none;
      margin-bottom: 24px;
    }

    .vista-listado.active {
      display: block;
    }

    .grid-cards {
      display: grid;
      grid-template-columns: 1fr;
      gap: 16px;
    }

    .card-nota {
      background-color: var(--blanco);
      border: 1px solid var(--borde-suave);
      border-radius: 4px;
      padding: 18px 16px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      box-shadow: 0 2px 6px rgba(15, 45, 92, 0.04);
      cursor: pointer;
      transition: border-color 0.18s ease, box-shadow 0.18s ease, transform 0.18s ease;
    }

    .card-nota:hover {
      border-color: var(--azul-medio);
      box-shadow: 0 6px 16px rgba(15, 45, 92, 0.09);
      transform: translateY(-2px);
    }

    .page-kicker {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
      margin-bottom: 8px;
    }

    .card-nota h3 {
      font-family: var(--fuente-titulo);
      font-size: 1.2rem;
      font-weight: 700;
      font-style: italic;
      color: var(--azul-marino);
      line-height: 1.25;
      margin-bottom: 12px;
      text-wrap: balance;
    }

    .card-nota-media {
      margin-bottom: 12px;
      border-radius: 3px;
      overflow: hidden;
      border: 1px solid var(--borde-suave);
      background-color: #F4F7FB;
    }

    .card-nota-media-bottom {
      margin-top: 0;
      margin-bottom: 16px;
    }

    .card-nota-media-plain {
      border: 0;
      background-color: transparent;
    }

    .card-nota-img {
      display: block;
      width: 100%;
      aspect-ratio: 16 / 10;
      object-fit: cover;
    }

    .card-nota p {
      font-size: 0.95rem;
      color: #314258;
      line-height: 1.5;
      margin-bottom: 16px;
      flex-grow: 1;
      text-wrap: balance;
    }

    .card-nota p.card-nota-bajada-con-foto {
      flex-grow: 0;
      margin-bottom: 12px;
    }

    .card-footer {
      border-top: 1px solid #EAEFF5;
      padding-top: 12px;
      margin-top: auto;
    }

    .btn-leer-nota {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      background: transparent;
      border: 0;
      border-bottom: 2px solid var(--azul-medio);
      padding: 0 0 2px 0;
      font-family: var(--fuente-titulo);
      font-weight: 700;
      font-style: italic;
      text-transform: uppercase;
      font-size: 0.9rem;
      color: var(--azul-medio);
      cursor: pointer;
    }

    /* VISTA ARTÍCULO COMPLETO */
    .vista-articulo {
      display: none;
    }

    .vista-articulo.active {
      display: block;
    }

    .volver-barra {
      margin-bottom: 14px;
    }

    .volver-barra-bottom {
      margin-top: -8px;
      margin-bottom: 24px;
    }

    .btn-volver-listado {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      background-color: var(--blanco);
      border: 1.5px solid var(--azul-medio);
      color: var(--azul-medio);
      font-family: var(--fuente-titulo);
      font-size: 0.85rem;
      font-weight: 700;
      font-style: italic;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      padding: 8px 14px;
      border-radius: 3px;
      cursor: pointer;
      transition: background-color 0.15s ease, color 0.15s ease;
    }

    .btn-volver-listado:hover {
      background-color: var(--azul-medio);
      color: var(--blanco);
    }

    .articulo-panel {
      background-color: var(--blanco);
      border: 1px solid var(--borde-suave);
      border-radius: 4px;
      padding: 24px 18px;
      box-shadow: 0 2px 8px rgba(15, 45, 92, 0.05);
      margin-bottom: 24px;
    }

    .meta-nota {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
      margin-bottom: 12px;
    }

    .page-tag {
      background-color: var(--azul-marino);
      color: var(--blanco);
      font-family: var(--fuente-titulo);
      font-weight: 700;
      font-size: 0.7rem;
      padding: 2px 6px;
      border-radius: 2px;
      text-transform: uppercase;
      white-space: nowrap;
      flex-shrink: 0;
    }

    .badge-proximo {
      background-color: #EDF3FA;
      color: #4A6E94;
      border: 1px solid #C8DBEE;
      font-family: var(--fuente-titulo);
      font-size: 0.72rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.8px;
      padding: 2px 7px;
      border-radius: 2px;
    }

    .section-kicker {
      font-family: var(--fuente-titulo);
      font-weight: 700;
      font-size: 0.85rem;
      color: var(--azul-medio);
      letter-spacing: 1.5px;
      text-transform: uppercase;
      font-style: italic;
    }

    .titulo-nota {
      font-family: var(--fuente-titulo);
      font-size: clamp(1.65rem, 4.5vw, 2.4rem);
      font-weight: 700;
      font-style: italic;
      color: var(--azul-marino);
      line-height: 1.15;
      margin-bottom: 12px;
      text-wrap: balance;
    }

    .bajada-nota {
      font-size: 1.08rem;
      font-weight: 700;
      color: var(--texto-oscuro);
      line-height: 1.5;
      padding-bottom: 16px;
      border-bottom: 2px solid var(--borde-suave);
      margin-bottom: 20px;
      text-wrap: pretty;
    }

    .cuerpo-texto p {
      margin-bottom: 16px;
      color: #212E3F;
      text-wrap: pretty;
    }

    .cuerpo-texto h3 {
      font-family: var(--fuente-titulo);
      font-size: 1.24rem;
      font-weight: 700;
      font-style: italic;
      color: var(--azul-marino);
      line-height: 1.25;
      margin-top: 26px;
      margin-bottom: 10px;
      text-wrap: balance;
    }

    .cuerpo-texto ul {
      margin: 0 0 18px 22px;
      padding: 0;
      color: #212E3F;
    }

    .cuerpo-texto li {
      margin-bottom: 10px;
      line-height: 1.55;
      text-wrap: pretty;
    }

    .cuerpo-texto li strong {
      color: var(--azul-marino);
    }

    .qa-pregunta {
      font-weight: 700;
      color: var(--azul-marino);
      margin-top: 20px;
      margin-bottom: 8px;
    }

    .qa-respuesta {
      margin-bottom: 16px;
      color: #212E3F;
    }

    .recuadro-azul {
      background-color: var(--azul-marino);
      color: var(--blanco);
      border-radius: 4px;
      padding: 22px 20px;
      margin: 24px 0;
      box-shadow: 0 4px 12px rgba(15, 45, 92, 0.12);
    }

    .recuadro-azul .recuadro-titulo,
    .recuadro-titulo {
      font-family: var(--fuente-titulo);
      font-size: 1.25rem;
      font-weight: 700;
      font-style: italic;
      color: var(--celeste);
      line-height: 1.25;
      margin-top: 0;
      margin-bottom: 14px;
      padding-bottom: 8px;
      border-bottom: 1px solid rgba(140, 196, 234, 0.35);
    }

    .recuadro-azul p {
      color: #F0F4FA;
      font-size: 0.96rem;
      line-height: 1.55;
      margin-bottom: 12px;
    }

    .recuadro-azul p:last-child {
      margin-bottom: 0;
    }

    .recuadro-azul ul {
      margin: 10px 0 12px 20px;
      padding: 0;
      color: #F0F4FA;
    }

    .recuadro-azul ul:last-child {
      margin-bottom: 0;
    }

    .recuadro-azul li {
      font-size: 0.94rem;
      line-height: 1.52;
      margin-bottom: 8px;
      color: #F0F4FA;
    }

    .recuadro-azul li strong,
    .recuadro-azul p strong {
      color: var(--celeste);
    }

    .recuadro-azul ul ul {
      margin-top: 6px;
      margin-bottom: 6px;
    }

    .photo-figure {
      background-color: #F4F7FB;
      border: 1px solid var(--borde-suave);
      border-radius: 3px;
      padding: 10px;
      margin: 20px 0;
      text-align: center;
    }

    .photo-figure-plain {
      background-color: transparent;
      border: 0;
      padding: 0;
      margin: 20px 0;
      text-align: center;
    }

    .photo-img {
      display: block;
      width: 100%;
      max-width: 100%;
      height: auto;
      margin: 0 auto;
      border-radius: 2px;
    }

    .photo-figure-plain .photo-img {
      max-width: 100%;
      border-radius: 3px;
    }

    .photo-img-portrait {
      max-width: 340px;
    }

    .photo-box {
      background-color: #D9E5F2;
      border: 2px dashed #9DBBD9;
      border-radius: 3px;
      padding: 24px 14px;
      text-align: center;
      margin: 20px 0;
    }

    .photo-tag {
      font-family: var(--fuente-titulo);
      font-weight: 700;
      font-size: 0.8rem;
      text-transform: uppercase;
      letter-spacing: 1px;
      color: var(--azul-marino);
      margin-bottom: 6px;
    }

    .epigrafe {
      font-size: 0.83rem;
      color: #4A5B70;
      line-height: 1.4;
      margin-top: 8px;
    }

    .epigrafe strong {
      color: var(--azul-marino);
      text-transform: uppercase;
      font-weight: 700;
    }

    .recuadro-completar {
      background-color: #F0F4FA;
      border: 1px dashed #A6C3E2;
      border-radius: 3px;
      padding: 18px 16px;
      font-size: 0.96rem;
      color: #385375;
      margin-top: 8px;
    }

    .grafico-castillo {
      background-color: var(--azul-marino);
      color: var(--blanco);
      border-radius: 4px;
      padding: 20px 16px 24px;
      margin: 24px 0;
    }

    .grafico-titulo {
      font-family: var(--fuente-titulo);
      font-size: 1.2rem;
      font-weight: 700;
      font-style: italic;
      color: var(--blanco);
      text-align: center;
      margin-bottom: 20px;
      line-height: 1.25;
    }

    .grafico-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 18px;
    }

    .club-col {
      background-color: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(140, 196, 234, 0.25);
      border-radius: 3px;
      padding: 14px 12px;
      text-align: center;
    }

    .club-stats-head {
      font-size: 0.85rem;
      line-height: 1.35;
      color: #CADAEB;
      margin-bottom: 12px;
      padding-bottom: 8px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    }

    .club-stats-head strong {
      color: var(--blanco);
      display: block;
      font-size: 0.95rem;
    }

    .bars-container {
      display: flex;
      justify-content: center;
      align-items: flex-end;
      gap: 20px;
      height: 180px;
      padding-bottom: 6px;
    }

    .bar-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: flex-end;
      width: 60px;
      height: 100%;
    }

    .bar-value {
      font-family: var(--fuente-titulo);
      font-weight: 700;
      font-size: 0.85rem;
      margin-bottom: 6px;
      color: var(--blanco);
    }

    .bar-fill {
      width: 100%;
      border-radius: 2px 2px 0 0;
      transition: height 0.3s ease;
    }

    .bar-goles {
      background-color: var(--azul-medio);
      border: 1px solid var(--celeste);
    }

    .bar-valor {
      background-color: var(--celeste);
      border: 1px solid var(--blanco);
    }

    .bar-label {
      font-size: 0.72rem;
      line-height: 1.2;
      color: #ADC8E6;
      margin-top: 6px;
      text-align: center;
    }

    .nav-acciones {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      justify-content: space-between;
      align-items: center;
      padding-top: 20px;
      border-top: 2px solid var(--borde-suave);
    }

    .btn-nav {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-family: var(--fuente-titulo);
      font-size: 0.9rem;
      font-weight: 700;
      font-style: italic;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      padding: 10px 18px;
      border-radius: 3px;
      text-decoration: none;
      cursor: pointer;
    }

    .btn-nav-outline {
      border: 1.5px solid var(--azul-medio);
      color: var(--azul-medio);
      background-color: transparent;
    }

    .btn-nav-solid {
      background-color: var(--azul-marino);
      color: var(--blanco);
      border: 1.5px solid var(--azul-marino);
    }

    @media (min-width: 640px) {
      .grid-cards {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    @media (min-width: 680px) {
      body {
        padding: 24px 20px 48px;
      }
      .articulo-panel {
        padding: 28px 26px;
      }
      .grafico-grid {
        grid-template-columns: repeat(3, 1fr);
      }
    }

    @media (min-width: 900px) {
      .grid-cards {
        grid-template-columns: repeat(3, 1fr);
      }
    }
${SITE_FOOTER_CSS}
  </style>
</head>
<body>

  <div class="container">

    <main>
      <section id="vista-listado" class="vista-listado active" aria-label="Publicaciones de ${options.sectionName}">
        <div class="grid-cards">
${cardsMarkup}
        </div>
      </section>

${articlesMarkup}
    </main>

    <nav class="nav-acciones" aria-label="Navegación de página">
      ${prevTodo}
      <a href="#" target="_top" class="btn-nav btn-nav-outline">
        ${prevLabel}
      </a>

      ${nextTodo}
      <a href="#" target="_top" class="btn-nav btn-nav-solid">
        ${nextLabel}
      </a>
    </nav>

${SITE_FOOTER_HTML}

  </div>

  <script>
    function abrirNota(id) {
      var listado = document.getElementById('vista-listado');
      if (listado) listado.classList.remove('active');

      var articulos = document.querySelectorAll('.vista-articulo');
      for (var i = 0; i < articulos.length; i++) {
        articulos[i].classList.remove('active');
      }

      var objetivo = document.getElementById(id);
      if (objetivo) objetivo.classList.add('active');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function volverListado() {
      var articulos = document.querySelectorAll('.vista-articulo');
      for (var i = 0; i < articulos.length; i++) {
        articulos[i].classList.remove('active');
      }

      var listado = document.getElementById('vista-listado');
      if (listado) listado.classList.add('active');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  </script>

</body>
</html>`;
}

export const googleSitesPages: SitePage[] = [
  {
    id: 'inicio',
    number: 1,
    name: 'Inicio',
    description: 'Encabezado con logo oficial, nota de tapa destacada y 3 tarjetas de notas.',
    html: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>SCOUTEAR - Inicio</title>
  <!-- Adobe Fonts: Purista (purista-web) -->
  <link rel="stylesheet" href="https://use.typekit.net/csp6lok.css">
  <!-- Google Fonts: Exo 2 (respaldo de títulos) y Mukta (textos) -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Exo+2:ital,wght@0,700;0,800;1,700;1,800;1,900&family=Mukta:wght@400;500;600;700&display=swap" rel="stylesheet">

  <style>
    *, *::before, *::after {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    :root {
      --azul-marino: #0F2D5C;
      --azul-medio: #2B6CB0;
      --celeste: #8CC4EA;
      --fondo-claro: #EEF3F9;
      --texto-oscuro: #101826;
      --blanco: #FFFFFF;
      --borde-suave: #D4E2F0;
      --fuente-titulo: 'purista-web', 'Exo 2', -apple-system, BlinkMacSystemFont, sans-serif;
      --fuente-cuerpo: 'purista-web', 'Mukta', -apple-system, BlinkMacSystemFont, sans-serif;
    }

    body {
      background-color: var(--fondo-claro);
      color: var(--texto-oscuro);
      font-family: var(--fuente-cuerpo);
      font-size: 17px;
      line-height: 1.55;
      padding: 16px 12px 36px;
      -webkit-font-smoothing: antialiased;
    }

    .container {
      max-width: 980px;
      margin: 0 auto;
    }

    .header-portada {
      background-color: var(--azul-medio);
      background-image:
        radial-gradient(rgba(255, 255, 255, 0.14) 1px, transparent 1px),
        linear-gradient(135deg, rgba(255, 255, 255, 0.06) 0%, rgba(15, 45, 92, 0.16) 100%);
      background-size: 16px 16px, 100% 100%;
      color: var(--blanco);
      padding: 22px 14px 20px;
      text-align: center;
      border-radius: 4px;
      border: 1px solid var(--azul-marino);
      border-top: 6px solid var(--azul-marino);
      border-bottom: 6px solid var(--azul-marino);
      box-shadow: 0 4px 14px rgba(15, 45, 92, 0.12);
    }

    .brand-logo-wrap {
      width: 100%;
      max-width: 460px;
      margin: 0 auto 10px;
    }

    .brand-logo {
      display: block;
      width: 100%;
      height: auto;
    }

    .bajada-editorial {
      font-size: 0.74rem;
      font-weight: 400;
      line-height: 1.35;
      letter-spacing: 0.15px;
      max-width: 640px;
      margin: 0 auto 16px;
      color: var(--blanco);
    }

    .cta-group {
      display: flex;
      justify-content: center;
      margin-top: 4px;
    }

    .btn-descarga {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 7px;
      font-family: var(--fuente-titulo);
      font-size: 0.76rem;
      font-weight: 700;
      font-style: italic;
      text-transform: uppercase;
      letter-spacing: 0.4px;
      padding: 9px 14px;
      border-radius: 2px;
      text-decoration: none;
      cursor: pointer;
      background-color: var(--azul-marino);
      color: var(--blanco);
      border: 2px solid var(--azul-marino);
      transition: background-color 0.15s ease, border-color 0.15s ease, transform 0.15s ease;
      max-width: 100%;
      white-space: nowrap;
      text-align: center;
    }

    .btn-descarga:hover {
      background-color: #081B38;
      border-color: var(--celeste);
    }

    .btn-descarga:active {
      transform: translateY(1px);
    }

    .btn-descarga svg {
      width: 15px;
      height: 15px;
      flex-shrink: 0;
    }

    .page-kicker {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 7px;
      margin-bottom: 10px;
      max-width: 100%;
    }

    .page-tag {
      background-color: var(--azul-marino);
      color: var(--blanco);
      font-family: var(--fuente-titulo);
      font-weight: 700;
      font-size: 0.68rem;
      letter-spacing: 0.4px;
      padding: 2px 6px;
      border-radius: 2px;
      line-height: 1.2;
      text-transform: uppercase;
      white-space: nowrap;
      flex-shrink: 0;
    }

    .section-kicker {
      font-family: var(--fuente-titulo);
      font-weight: 700;
      font-size: 0.75rem;
      color: var(--azul-medio);
      letter-spacing: 1px;
      text-transform: uppercase;
      font-style: italic;
      line-height: 1.2;
    }

    .nota-tapa {
      background-color: var(--blanco);
      border: 1px solid var(--borde-suave);
      border-left: 6px solid var(--azul-marino);
      border-radius: 4px;
      margin-top: 0;
      padding: 22px 18px;
      box-shadow: 0 2px 8px rgba(15, 45, 92, 0.05);
    }

    .nota-tapa-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 18px;
      align-items: start;
    }

    .nota-tapa-text {
      display: flex;
      flex-direction: column;
      justify-content: flex-start;
    }

    .nota-tapa h2 {
      font-family: var(--fuente-titulo);
      font-size: clamp(1.42rem, 3.6vw, 1.72rem);
      font-weight: 700;
      font-style: italic;
      color: var(--azul-marino);
      line-height: 1.15;
      margin-bottom: 12px;
    }

    .nota-tapa-cuerpo {
      font-size: 1rem;
      color: #314258;
      line-height: 1.56;
      margin-bottom: 16px;
    }

    .nota-tapa-media-wrap {
      width: 100%;
    }

    .nota-tapa-media-track {
      display: flex;
      flex-direction: row;
      overflow-x: auto;
      scroll-snap-type: x mandatory;
      scroll-behavior: smooth;
      gap: 12px;
      -webkit-overflow-scrolling: touch;
      scrollbar-width: none;
      cursor: grab;
    }

    .nota-tapa-media-track::-webkit-scrollbar {
      display: none;
    }

    .nota-tapa-media-track.is-dragging {
      cursor: grabbing;
      scroll-snap-type: none;
      scroll-behavior: auto;
    }

    .nota-tapa-figure {
      flex: 0 0 100%;
      scroll-snap-align: start;
      background-color: #F4F7FB;
      border: 1px solid var(--borde-suave);
      border-radius: 3px;
      padding: 8px;
      margin: 0;
      text-align: center;
      display: flex;
      flex-direction: column;
      user-select: none;
    }

    .nota-tapa-img {
      display: block;
      width: 100%;
      max-width: 300px;
      aspect-ratio: 4 / 5;
      object-fit: cover;
      object-position: center 18%;
      border-radius: 2px;
      margin: 0 auto;
      pointer-events: none;
    }

    .epigrafe {
      font-size: 0.78rem;
      color: #4A5B70;
      line-height: 1.32;
      margin: 7px auto 0;
      max-width: 320px;
      text-align: center;
    }

    .carousel-controls {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      margin-top: 10px;
      padding: 6px 8px;
      background-color: #F4F7FB;
      border: 1px solid var(--borde-suave);
      border-radius: 3px;
    }

    .carousel-btn {
      background-color: var(--blanco);
      border: 1px solid var(--borde-suave);
      color: var(--azul-marino);
      font-family: var(--fuente-titulo);
      font-weight: 700;
      font-size: 0.9rem;
      width: 28px;
      height: 28px;
      border-radius: 2px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }

    .carousel-dots {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .carousel-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      border: 0;
      padding: 0;
      background-color: #B6CCE2;
      cursor: pointer;
      transition: background-color 0.15s ease, transform 0.15s ease;
    }

    .carousel-dot.active {
      background-color: var(--azul-marino);
      transform: scale(1.2);
    }

    .carousel-hint {
      font-size: 0.72rem;
      color: #4A5B70;
      font-weight: 700;
      letter-spacing: 0.2px;
    }

    .btn-leer-nota {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-family: var(--fuente-titulo);
      font-weight: 700;
      font-style: italic;
      text-transform: uppercase;
      font-size: 0.9rem;
      color: var(--azul-medio);
      text-decoration: none;
      border-bottom: 2px solid var(--azul-medio);
      padding-bottom: 2px;
    }

    .nota-reciente {
      background-color: var(--blanco);
      border: 1px solid var(--borde-suave);
      border-left: 6px solid var(--azul-marino);
      border-radius: 4px;
      padding: 22px 18px;
      box-shadow: 0 2px 8px rgba(15, 45, 92, 0.05);
      margin-bottom: 26px;
    }

    .nota-reciente h2 {
      font-family: var(--fuente-titulo);
      font-size: clamp(1.48rem, 3.8vw, 2.2rem);
      font-weight: 700;
      font-style: italic;
      color: var(--azul-marino);
      line-height: 1.15;
      margin-bottom: 12px;
      text-wrap: balance;
    }

    .nota-reciente-bajada {
      font-size: 1.03rem;
      color: #314258;
      line-height: 1.56;
      margin-bottom: 16px;
      text-wrap: pretty;
    }

    .nota-reciente-media {
      width: 100%;
      margin-bottom: 16px;
      border-radius: 3px;
      overflow: hidden;
    }

    .nota-reciente-img {
      display: block;
      width: 100%;
      height: auto;
    }

    .seccion-otras-notas {
      margin-top: 20px;
    }

    .seccion-mas-notas {
      margin-top: 28px;
    }

    .titulo-seccion-secundaria {
      font-family: var(--fuente-titulo);
      font-size: 1.25rem;
      font-weight: 700;
      font-style: italic;
      text-transform: uppercase;
      letter-spacing: 1px;
      color: var(--azul-marino);
      margin-top: 24px;
      margin-bottom: 14px;
      padding-bottom: 6px;
      border-bottom: 2px solid var(--borde-suave);
    }

    .grid-cards {
      display: grid;
      grid-template-columns: 1fr;
      gap: 16px;
    }

    .card-nota {
      background-color: var(--blanco);
      border: 1px solid var(--borde-suave);
      border-radius: 4px;
      padding: 18px 16px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      box-shadow: 0 2px 6px rgba(15, 45, 92, 0.04);
    }

    .card-nota h3 {
      font-family: var(--fuente-titulo);
      font-size: 1.2rem;
      font-weight: 700;
      font-style: italic;
      color: var(--azul-marino);
      line-height: 1.25;
      margin-bottom: 12px;
      text-wrap: balance;
    }

    .card-nota-media {
      margin-bottom: 12px;
      border-radius: 3px;
      overflow: hidden;
      border: 1px solid var(--borde-suave);
      background-color: #F4F7FB;
    }

    .card-nota-media-bottom {
      margin-top: 0;
      margin-bottom: 16px;
    }

    .card-nota-media-plain {
      border: 0;
      background-color: transparent;
    }

    .card-nota-img {
      display: block;
      width: 100%;
      aspect-ratio: 16 / 10;
      object-fit: cover;
    }

    .card-nota p {
      font-size: 0.95rem;
      color: #314258;
      line-height: 1.5;
      margin-bottom: 16px;
      flex-grow: 1;
      text-wrap: balance;
    }

    .card-nota p.card-nota-bajada-con-foto {
      flex-grow: 0;
      margin-bottom: 12px;
    }

    .card-footer {
      border-top: 1px solid #EAEFF5;
      padding-top: 12px;
      margin-top: auto;
    }

    @media (min-width: 680px) {
      body {
        padding: 24px 20px 48px;
      }

      .header-portada {
        padding: 30px 24px 26px;
      }

      .bajada-editorial {
        font-size: 1.05rem;
        margin-bottom: 20px;
      }

      .btn-descarga {
        font-size: 0.9rem;
        padding: 11px 22px;
        gap: 9px;
      }

      .btn-descarga svg {
        width: 17px;
        height: 17px;
      }

      .page-tag {
        font-size: 0.76rem;
        padding: 3px 7px;
      }

      .section-kicker {
        font-size: 0.84rem;
        letter-spacing: 1.4px;
      }

      .nota-tapa-grid {
        grid-template-columns: 0.78fr 1.22fr;
        gap: 18px;
        align-items: stretch;
      }

      .nota-tapa-text {
        justify-content: space-between;
      }

      .nota-tapa h2 {
        font-size: 1.68rem;
        line-height: 1.14;
      }

      .nota-tapa-cuerpo {
        font-size: 0.96rem;
        line-height: 1.52;
        margin-bottom: 14px;
      }

      .nota-tapa-media-track {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 10px;
        overflow: visible;
        cursor: default;
        height: 100%;
      }

      .nota-tapa-figure {
        padding: 6px 6px 8px;
        height: 100%;
      }

      .nota-tapa-img {
        max-width: 100%;
      }

      .carousel-controls {
        display: none;
      }

      .grid-cards {
        grid-template-columns: repeat(3, 1fr);
      }
    }

    @media (min-width: 880px) {
      .nota-tapa-grid {
        grid-template-columns: 0.58fr 1.42fr;
        gap: 20px;
      }

      .nota-tapa h2 {
        font-size: 2.22rem;
        line-height: 1.14;
        margin-bottom: 16px;
      }

      .nota-tapa-cuerpo {
        font-size: 1.06rem;
        line-height: 1.62;
        margin-bottom: 16px;
      }
    }
${SITE_FOOTER_CSS}
  </style>
</head>
<body>

  <div class="container">

    <header class="header-portada">
      <div class="brand-logo-wrap">
        <!-- TODO: al pegar en Google Sites, si el logo no carga con ruta relativa, reemplazá src por la URL pública de tu archivo LOGO_SCOUTEAR.png -->
        <img src="/assets/aistudio/LOGO_SCOUTEAR_6219de23.png" alt="SCOUTEAR" class="brand-logo">
      </div>
      <p class="bajada-editorial">
        Un lugar para conocer sobre scouting en el fútbol
      </p>

      <div class="cta-group">
        <!-- TODO: reemplazar por la URL de descarga del PDF de la revista (por ej. Google Drive) -->
        <a href="#" target="_top" class="btn-descarga">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
            <path d="M12 3v12"></path>
            <path d="M7 11l5 5 5-5"></path>
            <path d="M4 20h16"></path>
          </svg>
          <span>Descargar PDF de la revista</span>
        </a>
      </div>
    </header>

    <main>
      <h2 class="titulo-seccion-secundaria">Más reciente</h2>

      <article class="nota-reciente">
        <div class="page-kicker">
          <span class="section-kicker">MERCADO DE PASES</span>
        </div>
        <h2>Matías Sarué sería el reemplazo de Javier Wainer como Secretario Técnico de&nbsp;Racing</h2>
        <p class="nota-reciente-bajada">
          Tras un 2026 marcado por la crisis deportiva, la dirigencia de Diego Milito busca acompañar la llegada de Guillermo Barros Schelotto con más cambios en el área de&nbsp;fútbol.
        </p>
        <div class="nota-reciente-media">
          <!-- TODO: al pegar en Google Sites, si la foto no carga con ruta relativa, reemplazá src por la URL pública de la imagen -->
          <img src="/assets/aistudio/2HZD3PUMXMAAg3ZV_60e499a7.jpeg" alt="Matías Sarué con la Copa Sudamericana y la Recopa Sudamericana en el estadio de Lanús" class="nota-reciente-img">
        </div>
        <div>
          <!-- TODO: reemplazar por la URL de la página «Mercado de pases» en Google Sites -->
          <a href="#" target="_top" class="btn-leer-nota">
            Leer nota completa &rarr;
          </a>
        </div>
      </article>

      <h2 class="titulo-seccion-secundaria">Edición noviembre 2026</h2>

      <article class="nota-tapa">
        <div class="nota-tapa-grid">
          <div class="nota-tapa-text">
            <div>
              <div class="page-kicker">
                <span class="section-kicker">NOTA DE TAPA</span>
              </div>
              <h2>Cómo trabaja un scout argentino en&nbsp;Malmö</h2>
              <p class="nota-tapa-cuerpo">
                Gabriel Chaves decidió mudarse a Europa hace tres años y hoy trabaja para uno de los clubes más grandes de Suecia. Su camino es tan solo una muestra de las muchas maneras en que se puede entrar a esta industria.
              </p>
            </div>
            <div>
              <!-- TODO: reemplazar por la URL de la página «Notas de tapa» en Google Sites -->
              <a href="#" target="_top" class="btn-leer-nota">
                Leer nota completa &rarr;
              </a>
            </div>
          </div>

          <div class="nota-tapa-media-wrap">
            <div id="tapa-carousel" class="nota-tapa-media-track" aria-label="Galería de Nota de Tapa">
              <figure class="nota-tapa-figure">
                <!-- TODO: al pegar en Google Sites, si la foto no carga con ruta relativa, reemplazá src por la URL pública de la imagen -->
                <img src="/assets/aistudio/763700824_17922671835404659_2138207371386784223_n_cbc83e5a.jpg" alt="Gabriel Chaves, scout de Malmö FF" class="nota-tapa-img">
                <figcaption class="epigrafe">
                  Gabriel Chaves, scout de Malmö FF.
                </figcaption>
              </figure>

              <figure class="nota-tapa-figure">
                <!-- TODO: al pegar en Google Sites, si la foto no carga con ruta relativa, reemplazá src por la URL pública de la imagen -->
                <img src="/assets/aistudio/Jaime-Segura_78ea35a8.webp" alt="Jaime Segura, ex-Technical Director y ex-Coordinador de Scouting de Malmö FF" class="nota-tapa-img" style="object-position: center 14%;">
                <figcaption class="epigrafe">
                  Jaime Segura, ex-Technical Director<br>
                  y ex-Coordinador de Scouting.
                </figcaption>
              </figure>
            </div>

            <div class="carousel-controls" aria-label="Controles del carrusel">
              <button type="button" class="carousel-btn" id="tapa-prev" aria-label="Imagen anterior">&lsaquo;</button>
              <div class="carousel-dots">
                <button type="button" class="carousel-dot active" data-slide="0" aria-label="Ver foto de Gabriel Chaves"></button>
                <button type="button" class="carousel-dot" data-slide="1" aria-label="Ver foto de Jaime Segura"></button>
              </div>
              <span class="carousel-hint" id="tapa-hint">Deslizá &rarr; (1/2)</span>
              <button type="button" class="carousel-btn" id="tapa-next" aria-label="Imagen siguiente">&rsaquo;</button>
            </div>
          </div>
        </div>
      </article>

      <section class="seccion-otras-notas" aria-label="Notas de la edición noviembre 2026">
        <div class="grid-cards">

          <!-- Tarjeta 1: Francisco Lorenzo -->
          <article class="card-nota">
            <div>
              <div class="page-kicker">
                <span class="section-kicker">ENTREVISTA</span>
              </div>
              <h3>De Montevideo a Bournemouth: el camino de Francisco Lorenzo para ser scout en la Premier League</h3>
              <div class="card-nota-media">
                <!-- TODO: al pegar en Google Sites, si la foto no carga con ruta relativa, reemplazá src por la URL pública de la imagen -->
                <img src="/assets/aistudio/Gemini_Generated_Image_b82vj1b82vj1b82v_3ea360d1.jpeg" alt="Francisco Lorenzo, ex-scout de AFC Bournemouth en Sudamérica" class="card-nota-img" style="object-position: center 14%;">
              </div>
              <p>
                El ex-scout de Bournemouth en Sudamérica habla sobre su trayectoria, sus casos de éxito como el fichaje de Rayan en su etapa de trabajo con el club de Premier League, que comparó con su experiencia en Peñarol.
              </p>
            </div>
            <div class="card-footer">
              <!-- TODO: reemplazar por la URL de la página «Entrevistas» en Google Sites -->
              <a href="#" target="_top" class="btn-leer-nota">Leer entrevista &rarr;</a>
            </div>
          </article>

          <!-- Tarjeta 2: Vélez Sarsfield -->
          <article class="card-nota">
            <div>
              <div class="page-kicker">
                <span class="section-kicker">CRÓNICA</span>
              </div>
              <h3>La fábrica de futbolistas de Vélez compensa con sus ventas el déficit operativo del&nbsp;club</h3>
              <div class="card-nota-media">
                <!-- TODO: al pegar en Google Sites, si la foto no carga con ruta relativa, reemplazá src por la URL pública de la imagen -->
                <img src="/assets/aistudio/CR_NICA_-_FOTO_PRINCIPAL_f02c48e4.jpg" alt="Juveniles de Vélez Sarsfield en Puerta 11 del Estadio José Amalfitani" class="card-nota-img" style="object-position: center 25%;">
              </div>
              <p>
                Una jornada de visita al Estadio José Amalfitani, donde las autoridades del club (Sebastián Pait y Ricky Álvarez, entre otros) abrieron las puertas del Fortín para dar a conocer el proceso formativo de los&nbsp;juveniles.
              </p>
            </div>
            <div class="card-footer">
              <!-- TODO: reemplazar por la URL de la página «Crónicas» en Google Sites -->
              <a href="#" target="_top" class="btn-leer-nota">Leer crónica &rarr;</a>
            </div>
          </article>

          <!-- Tarjeta 3: Scouting en el fútbol argentino -->
          <article class="card-nota">
            <div>
              <div class="page-kicker">
                <span class="section-kicker">COLUMNA DE OPINIÓN</span>
              </div>
              <h3>Los clubes argentinos deberían invertir en scouting para tener éxito en los mercados de&nbsp;pases</h3>
              <p class="card-nota-bajada-con-foto">
                Demostración mediante casos concretos de por qué invertir en scouting tiene un impacto positivo en los resultados deportivos y aumenta los&nbsp;ingresos de&nbsp;instituciones gestionadas&nbsp;profesionalmente.
              </p>
              <div class="card-nota-media card-nota-media-bottom">
                <!-- TODO: al pegar en Google Sites, si la foto no carga con ruta relativa, reemplazá src por la URL pública de la imagen -->
                <img src="/assets/aistudio/FIRMA_COLUMNA_DE_OPINION_3b23875e.jpg" alt="Matías Bocchicchio, autor de la columna de opinión" class="card-nota-img" style="object-position: center 12%;">
              </div>
            </div>
            <div class="card-footer">
              <!-- TODO: reemplazar por la URL de la página «Columnas de opinión» en Google Sites -->
              <a href="#" target="_top" class="btn-leer-nota">Leer columna de opinión &rarr;</a>
            </div>
          </article>

        </div>
      </section>

      <section class="seccion-otras-notas seccion-mas-notas" aria-label="Otras secciones">
        <h2 class="titulo-seccion-secundaria">Otras secciones</h2>
        <div class="grid-cards">

          <!-- Tarjeta 4: La historia detrás de (Rayan) -->
          <article class="card-nota">
            <div>
              <div class="page-kicker">
                <span class="section-kicker">LA HISTORIA DETRÁS DE</span>
              </div>
              <h3>El fichaje de Rayan: cómo llegó a Bournemouth uno de los mejores futbolistas jóvenes de la Premier&nbsp;League</h3>
              <div class="card-nota-media card-nota-media-plain">
                <!-- TODO: al pegar en Google Sites, si la foto no carga con ruta relativa, reemplazá src por la URL pública de la imagen -->
                <img src="/assets/aistudio/https___media.trivela.com.br_main_2026_02_rayan-bournemouth-everton-scaled-e1772217538381_a8382988.webp" alt="Rayan festejando con la camiseta de AFC Bournemouth" class="card-nota-img" style="object-position: center 15%;">
              </div>
              <p>
                Un seguimiento iniciado en el Sudamericano Sub-17 de 2023, el trabajo coordinado de dos scouts regionales y una propuesta deportiva a seis meses del Mundial convirtieron a la joya de Vasco da Gama en figura inmediata del fútbol&nbsp;inglés.
              </p>
            </div>
            <div class="card-footer">
              <!-- TODO: reemplazar por la URL de la página «La historia detrás de» en Google Sites -->
              <a href="#" target="_top" class="btn-leer-nota">Leer nota completa &rarr;</a>
            </div>
          </article>

          <!-- Tarjeta 5: Mercado de pases (Matías Sarué / Racing) -->
          <article class="card-nota">
            <div>
              <div class="page-kicker">
                <span class="section-kicker">MERCADO DE PASES</span>
              </div>
              <h3>Matías Sarué sería el reemplazo de Javier Wainer como Secretario Técnico de&nbsp;Racing</h3>
              <div class="card-nota-media card-nota-media-plain">
                <!-- TODO: al pegar en Google Sites, si la foto no carga con ruta relativa, reemplazá src por la URL pública de la imagen -->
                <img src="/assets/aistudio/2HZD3PUMXMAAg3ZV_60e499a7.jpeg" alt="Matías Sarué con la Copa Sudamericana y la Recopa Sudamericana en el estadio de Lanús" class="card-nota-img" style="object-position: center 22%;">
              </div>
              <p>
                Tras un 2026 marcado por la crisis deportiva, la dirigencia de Diego Milito busca acompañar la llegada de Guillermo Barros Schelotto con más cambios en el área de&nbsp;fútbol.
              </p>
            </div>
            <div class="card-footer">
              <!-- TODO: reemplazar por la URL de la página «Mercado de pases» en Google Sites -->
              <a href="#" target="_top" class="btn-leer-nota">Leer nota completa &rarr;</a>
            </div>
          </article>

          <!-- Tarjeta 6: Cómo scoutea (Independiente del Valle) -->
          <article class="card-nota">
            <div>
              <div class="page-kicker">
                <span class="section-kicker">CÓMO SCOUTEA</span>
              </div>
              <h3>Independiente del Valle: una gestión de excelencia en el fútbol&nbsp;sudamericano</h3>
              <div class="card-nota-media card-nota-media-plain">
                <!-- TODO: al pegar en Google Sites, si la foto no carga con ruta relativa, reemplazá src por la URL pública de la imagen -->
                <img src="/assets/aistudio/1778742814620_12b29d0a.jpeg" alt="Plantel de Independiente del Valle celebrando un título" class="card-nota-img" style="object-position: center 40%;">
              </div>
              <p>
                La institución de Sangolquí profesionalizó su dirección deportiva con perfiles académicos, referentes históricos y especialistas internacionales para sostener un modelo que forma, compite y&nbsp;exporta.
              </p>
            </div>
            <div class="card-footer">
              <!-- TODO: reemplazar por la URL de la página «Cómo scoutea» en Google Sites -->
              <a href="#" target="_top" class="btn-leer-nota">Leer nota completa &rarr;</a>
            </div>
          </article>

        </div>
      </section>
    </main>

${SITE_FOOTER_HTML}

  </div>

  <script>
    (function () {
      var track = document.getElementById('tapa-carousel');
      var prevBtn = document.getElementById('tapa-prev');
      var nextBtn = document.getElementById('tapa-next');
      var hint = document.getElementById('tapa-hint');
      var dots = document.querySelectorAll('.carousel-dot');
      if (!track) return;

      function getSlideWidth() {
        return track.clientWidth || 1;
      }

      function goToSlide(index) {
        var step = getSlideWidth() + 12;
        track.scrollTo({ left: index * step, behavior: 'smooth' });
      }

      function updateIndicators() {
        var step = getSlideWidth() + 12;
        var activeIdx = Math.round(track.scrollLeft / step);
        if (activeIdx < 0) activeIdx = 0;
        if (activeIdx > 1) activeIdx = 1;

        for (var i = 0; i < dots.length; i++) {
          dots[i].classList.toggle('active', i === activeIdx);
        }
        if (hint) {
          hint.innerHTML = activeIdx === 0 ? 'Deslizá &rarr; (1/2)' : '&larr; Volver (2/2)';
        }
      }

      track.addEventListener('scroll', updateIndicators);

      for (var i = 0; i < dots.length; i++) {
        dots[i].addEventListener('click', function () {
          var idx = parseInt(this.getAttribute('data-slide'), 10) || 0;
          goToSlide(idx);
        });
      }

      if (prevBtn) {
        prevBtn.addEventListener('click', function () {
          goToSlide(0);
        });
      }
      if (nextBtn) {
        nextBtn.addEventListener('click', function () {
          goToSlide(1);
        });
      }

      // Soporte para arrastrar con el mouse además de deslizar con el dedo
      var isDown = false;
      var startX = 0;
      var scrollStart = 0;

      track.addEventListener('mousedown', function (e) {
        if (window.innerWidth >= 680) return;
        isDown = true;
        track.classList.add('is-dragging');
        startX = e.pageX - track.offsetLeft;
        scrollStart = track.scrollLeft;
      });

      window.addEventListener('mouseup', function () {
        if (!isDown) return;
        isDown = false;
        track.classList.remove('is-dragging');
        var step = getSlideWidth() + 12;
        var target = Math.round(track.scrollLeft / step);
        goToSlide(target);
      });

      track.addEventListener('mousemove', function (e) {
        if (!isDown) return;
        e.preventDefault();
        var x = e.pageX - track.offsetLeft;
        var walk = (x - startX) * 1.2;
        track.scrollLeft = scrollStart - walk;
      });
    })();
  </script>

</body>
</html>`,
  },
  {
    id: 'la-edicion',
    number: 10,
    name: 'La edición',
    description: 'Sumario completo con secciones, títulos y páginas, visor de Google Drive para PDF y staff.',
    html: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>SCOUTEAR - La edición</title>
  <!-- Adobe Fonts: Purista (purista-web) -->
  <link rel="stylesheet" href="https://use.typekit.net/csp6lok.css">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Exo+2:ital,wght@0,700;0,800;1,700;1,800;1,900&family=Mukta:wght@400;500;600;700&display=swap" rel="stylesheet">

  <style>
    *, *::before, *::after {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    :root {
      --azul-marino: #0F2D5C;
      --azul-medio: #2B6CB0;
      --celeste: #8CC4EA;
      --fondo-claro: #EEF3F9;
      --texto-oscuro: #101826;
      --blanco: #FFFFFF;
      --borde-suave: #D4E2F0;
      --fuente-titulo: 'purista-web', 'Exo 2', -apple-system, BlinkMacSystemFont, sans-serif;
      --fuente-cuerpo: 'purista-web', 'Mukta', -apple-system, BlinkMacSystemFont, sans-serif;
    }

    body {
      background-color: var(--fondo-claro);
      color: var(--texto-oscuro);
      font-family: var(--fuente-cuerpo);
      font-size: 17px;
      line-height: 1.55;
      padding: 16px 12px 36px;
      -webkit-font-smoothing: antialiased;
    }

    .container {
      max-width: 980px;
      margin: 0 auto;
    }

    .header-seccion {
      background: linear-gradient(135deg, var(--azul-marino) 0%, #081B38 100%);
      color: var(--blanco);
      padding: 24px 20px;
      border-radius: 4px;
      border-bottom: 4px solid var(--azul-medio);
      box-shadow: 0 4px 14px rgba(15, 45, 92, 0.1);
      margin-bottom: 24px;
    }

    .header-kicker {
      font-family: var(--fuente-titulo);
      font-size: 0.85rem;
      font-weight: 700;
      font-style: italic;
      letter-spacing: 2px;
      text-transform: uppercase;
      color: var(--celeste);
      margin-bottom: 4px;
    }

    .header-titulo {
      font-family: var(--fuente-titulo);
      font-size: clamp(2rem, 5vw, 3rem);
      font-weight: 700;
      font-style: italic;
      line-height: 1.1;
      text-transform: uppercase;
      letter-spacing: 1px;
    }

    .header-subtitulo {
      font-size: 1.05rem;
      color: #E2EAF4;
      margin-top: 6px;
    }

    .layout-edicion {
      display: grid;
      grid-template-columns: 1fr;
      gap: 24px;
      margin-bottom: 30px;
    }

    .bloque-sumario {
      background-color: var(--blanco);
      border: 1px solid var(--borde-suave);
      border-radius: 4px;
      padding: 22px 20px;
      box-shadow: 0 2px 8px rgba(15, 45, 92, 0.04);
    }

    .titulo-bloque {
      font-family: var(--fuente-titulo);
      font-size: 1.45rem;
      font-weight: 700;
      font-style: italic;
      color: var(--azul-marino);
      text-transform: uppercase;
      letter-spacing: 1px;
      margin-bottom: 18px;
      padding-bottom: 8px;
      border-bottom: 2px solid var(--borde-suave);
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .lista-sumario {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .item-sumario {
      border: 1px solid var(--borde-suave);
      border-radius: 3px;
      padding: 16px;
      background-color: #FAFCFE;
    }

    .item-kicker {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 8px;
    }

    .page-tag {
      background-color: var(--azul-marino);
      color: var(--blanco);
      font-family: var(--fuente-titulo);
      font-weight: 700;
      font-size: 0.7rem;
      padding: 2px 6px;
      border-radius: 2px;
      line-height: 1.2;
      text-transform: uppercase;
      white-space: nowrap;
      flex-shrink: 0;
    }

    .section-kicker {
      font-family: var(--fuente-titulo);
      font-weight: 700;
      font-size: 0.85rem;
      color: var(--azul-medio);
      letter-spacing: 1.2px;
      text-transform: uppercase;
      font-style: italic;
    }

    .item-titulo {
      font-family: var(--fuente-titulo);
      font-size: 1.2rem;
      font-weight: 700;
      font-style: italic;
      color: var(--azul-marino);
      line-height: 1.25;
      margin-bottom: 8px;
    }

    .btn-ver-nota {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-family: var(--fuente-titulo);
      font-size: 0.85rem;
      font-weight: 700;
      font-style: italic;
      text-transform: uppercase;
      color: var(--azul-medio);
      text-decoration: none;
      margin-top: 6px;
      border-bottom: 1px solid var(--azul-medio);
      padding-bottom: 1px;
    }

    .bloque-staff {
      background-color: var(--azul-marino);
      color: var(--blanco);
      border-radius: 4px;
      padding: 22px 20px;
      box-shadow: 0 4px 12px rgba(15, 45, 92, 0.1);
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }

    .staff-titulo {
      font-family: var(--fuente-titulo);
      font-size: 1.35rem;
      font-weight: 700;
      font-style: italic;
      letter-spacing: 1.5px;
      text-transform: uppercase;
      color: var(--celeste);
      margin-bottom: 16px;
      padding-bottom: 8px;
      border-bottom: 1px solid rgba(140, 196, 234, 0.3);
    }

    .staff-lista {
      display: flex;
      flex-direction: column;
      gap: 14px;
    }

    .staff-rol {
      font-family: var(--fuente-titulo);
      font-size: 0.85rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 1px;
      color: var(--celeste);
      margin-bottom: 2px;
    }

    .staff-nombre {
      font-size: 1.05rem;
      font-weight: 700;
      color: var(--blanco);
    }

    .staff-pie {
      margin-top: 24px;
      padding-top: 14px;
      border-top: 1px solid rgba(255, 255, 255, 0.12);
      font-size: 0.85rem;
      color: #CADAEB;
      line-height: 1.4;
    }

    .seccion-visor-pdf {
      background-color: var(--blanco);
      border: 1px solid var(--borde-suave);
      border-radius: 4px;
      padding: 22px 20px;
      box-shadow: 0 2px 8px rgba(15, 45, 92, 0.04);
      margin-bottom: 28px;
    }

    .visor-indicaciones {
      font-size: 0.95rem;
      color: #314258;
      margin-bottom: 16px;
    }

    .iframe-container {
      width: 100%;
      height: 580px;
      background-color: #081B38;
      border: 1px solid var(--azul-marino);
      border-radius: 3px;
      overflow: hidden;
    }

    .iframe-pdf {
      width: 100%;
      height: 100%;
      border: 0;
    }

    .nav-acciones {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      justify-content: space-between;
      align-items: center;
      padding-top: 20px;
      border-top: 2px solid var(--borde-suave);
    }

    .btn-nav {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-family: var(--fuente-titulo);
      font-size: 0.9rem;
      font-weight: 700;
      font-style: italic;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      padding: 10px 18px;
      border-radius: 3px;
      text-decoration: none;
      cursor: pointer;
    }

    .btn-nav-outline {
      border: 1.5px solid var(--azul-medio);
      color: var(--azul-medio);
      background-color: transparent;
    }

    .btn-nav-solid {
      background-color: var(--azul-marino);
      color: var(--blanco);
      border: 1.5px solid var(--azul-marino);
    }

    @media (min-width: 760px) {
      .layout-edicion {
        grid-template-columns: 2fr 1fr;
        align-items: start;
      }

      .iframe-container {
        height: 720px;
      }
    }
${SITE_FOOTER_CSS}
  </style>
</head>
<body>

  <div class="container">

    <header class="header-seccion">
      <div class="header-kicker">SCOUTEAR · NOVIEMBRE 2026</div>
      <h1 class="header-titulo">La edición</h1>
      <p class="header-subtitulo">
        Sumario oficial, visor digital del ejemplar y staff editorial.
      </p>
    </header>

    <main>
      <div class="layout-edicion">

        <section class="bloque-sumario">
          <div class="titulo-bloque">
            <span>Sumario</span>
            <span style="font-size: 0.85rem; color: var(--azul-medio); font-family: var(--fuente-cuerpo); font-style: normal; font-weight: 700;">
              Edición Noviembre 2026
            </span>
          </div>

          <div class="lista-sumario">

            <!-- 1. NOTA DE TAPA -->
            <article class="item-sumario">
              <div class="item-kicker">
                <span class="section-kicker">NOTA DE TAPA</span>
              </div>
              <h2 class="item-titulo">Cómo trabaja un scout argentino en Malmö</h2>
              <!-- TODO: reemplazar por la URL de la página en Google Sites (pestaña Nota de Tapa en «Notas») -->
              <a href="#" target="_top" class="btn-ver-nota">Leer nota en la web &rarr;</a>
            </article>

            <!-- 2. ENTREVISTA -->
            <article class="item-sumario">
              <div class="item-kicker">
                <span class="section-kicker">ENTREVISTA</span>
              </div>
              <h2 class="item-titulo">
                De Montevideo a Bournemouth: el camino de Francisco Lorenzo para ser scout en la Premier League
              </h2>
              <!-- TODO: reemplazar por la URL de la página en Google Sites (pestaña Entrevista en «Notas») -->
              <a href="#" target="_top" class="btn-ver-nota">Leer entrevista en la web &rarr;</a>
            </article>

            <!-- 3. CRÓNICA -->
            <article class="item-sumario">
              <div class="item-kicker">
                <span class="section-kicker">CRÓNICA</span>
              </div>
              <h2 class="item-titulo">
                La fábrica de futbolistas de Vélez compensa con sus ventas el déficit operativo del club
              </h2>
              <!-- TODO: reemplazar por la URL de la página en Google Sites (pestaña Crónica en «Notas») -->
              <a href="#" target="_top" class="btn-ver-nota">Leer crónica en la web &rarr;</a>
            </article>

            <!-- 4. COLUMNA DE OPINIÓN -->
            <article class="item-sumario">
              <div class="item-kicker">
                <span class="section-kicker">COLUMNA DE OPINIÓN</span>
              </div>
              <h2 class="item-titulo">
                Los clubes argentinos deberían invertir en scouting para tener éxito en los mercados de pases
              </h2>
              <!-- TODO: reemplazar por la URL de la página en Google Sites (pestaña Columna en «Notas») -->
              <a href="#" target="_top" class="btn-ver-nota">Leer columna en la web &rarr;</a>
            </article>

          </div>
        </section>

        <aside class="bloque-staff">
          <div>
            <div class="staff-titulo">Staff</div>
            <div class="staff-lista">
              <div>
                <div class="staff-rol">Dirección</div>
                <div class="staff-nombre">Matías Bocchicchio</div>
              </div>

              <div>
                <div class="staff-rol">Redacción</div>
                <div class="staff-nombre">Matías Bocchicchio</div>
              </div>

              <div>
                <div class="staff-rol">Edición y Diseño</div>
                <div class="staff-nombre">Matías Bocchicchio</div>
              </div>
            </div>
          </div>

          <div class="staff-pie">
            <strong>SCOUTEAR</strong> · Edición Noviembre 2026.<br>
            Publicación monográfica sobre la industria del scouting y gestión deportiva.
          </div>
        </aside>

      </div>

      <section class="seccion-visor-pdf">
        <div class="titulo-bloque">
          <span>Revista Completa en PDF</span>
          <span style="font-size: 0.85rem; color: var(--azul-medio); font-family: var(--fuente-cuerpo); font-style: normal; font-weight: 700;">
            16 páginas
          </span>
        </div>

        <p class="visor-indicaciones">
          Visualizá el ejemplar impreso completo con su maquetación original de 16 páginas, gráficos y fotografías:
        </p>

        <div class="iframe-container">
          <!-- TODO: reemplazar [COMPLETAR] por el ID real del archivo PDF en Google Drive -->
          <iframe 
            src="https://drive.google.com/file/[COMPLETAR]/preview" 
            class="iframe-pdf" 
            title="Visor PDF Revista SCOUTEAR - Edición Noviembre 2026"
            allow="autoplay">
          </iframe>
        </div>
      </section>

      <nav class="nav-acciones" aria-label="Navegación de página">
        <!-- TODO: reemplazar por la URL de la página «Inicio» en Google Sites -->
        <a href="#" target="_top" class="btn-nav btn-nav-outline">
          &larr; Volver a Inicio
        </a>

        <!-- TODO: reemplazar por la URL de la página «Notas» en Google Sites -->
        <a href="#" target="_top" class="btn-nav btn-nav-solid">
          Ir a las Notas Completas &rarr;
        </a>
      </nav>
    </main>

${SITE_FOOTER_HTML}

  </div>

</body>
</html>`,
  },
  {
    id: 'notas-de-tapa',
    number: 2,
    name: 'Notas de tapa',
    description: 'Listado de publicaciones en Notas de tapa con tarjeta clicable para abrir la nota completa.',
    html: buildSectionPageHtml({
      pageTitle: 'SCOUTEAR - Notas de tapa',
      sectionName: 'Notas de tapa',
      nextLabel: 'Ir a Entrevistas &rarr;',
      nextTodo: '<!-- TODO: reemplazar por la URL de la página «Entrevistas» en Google Sites -->',
      publications: [
        {
          id: 'nota-1',
          pageTag: 'Pág. 4',
          kicker: 'NOVIEMBRE 2026',
          cardTitle: 'Cómo trabaja un scout argentino en Malmö',
          cardImageSrc: '/assets/aistudio/expandida_2Gemini_Generated_Image_wzd6jbwzd6jbwzd6_6d00ad68.jpg',
          cardImageAlt: 'Gabriel Chaves y Jaime Segura junto al escudo de Malmö FF',
          cardImagePosition: 'center 20%',
          cardImageNoBox: true,
          cardSummary:
            'Gabriel Chaves decidió mudarse a Europa hace tres años y hoy trabaja para uno de los clubes más grandes de Suecia. Su camino es tan solo una muestra de las muchas maneras en que se puede entrar a esta industria.',
          ctaLabel: 'Leer nota completa &rarr;',
          articleHtml: `      <article class="articulo-panel">
        <div class="meta-nota">
          <span class="section-kicker">NOTA DE TAPA</span>
        </div>

        <h2 class="titulo-nota">Cómo trabaja un scout argentino en Malmö</h2>

        <div class="bajada-nota">
          Gabriel Chaves decidió mudarse a Europa hace tres años y hoy trabaja para uno de los clubes más grandes de Suecia. Su camino es tan solo una muestra de las muchas maneras en que se puede entrar a esta industria.
        </div>

        <div class="cuerpo-texto">
          <figure class="photo-figure-plain">
            <!-- TODO: al pegar en Google Sites, si la foto no carga con ruta relativa, reemplazá src por la URL pública de la imagen -->
            <img src="/assets/aistudio/expandida_2Gemini_Generated_Image_wzd6jbwzd6jbwzd6_6d00ad68.jpg" alt="Gabriel Chaves y Jaime Segura junto al escudo de Malmö FF" class="photo-img">
            <figcaption class="epigrafe">
              Gabriel Chaves, scout de Malmö FF, junto a Jaime Segura, ex-Technical Director de Malmö FF.
            </figcaption>
          </figure>

          <p>
            La historia de Chaves comenzó en abril de 2023 cuando llegó a Dinamarca con una visa Working Holiday, una amiga de hace años como único contacto y ganas de vivir una experiencia diferente. Trabajó en un hotel, conoció gente y, cuando la visa terminó, pasó cuatro meses en Italia tramitando su ciudadanía. Apenas pudo, volvió a la capital danesa ya que le había gustado la ciudad.
          </p>

          <p>
            En Argentina se formó mediante cursos de videoanálisis y scouting, solo por un interés personal. Pero, según cuenta, "lejos de casa, uno se desinhibe". Entonces, quiso hacer el curso de entrenador de la UEFA, pero el trámite dependía de la federación local y era únicamente en danés, así que realizó el de CONMEBOL y, tras un año de estudio, sumó pasantías en un club danés.
          </p>

          <p>
            Mientras tanto, ayudaba desde la distancia al club de su pueblo, que jugaba el Torneo Federal Amateur con un cuerpo técnico desbordado. Chaves conseguía videos de rivales, los analizaba y armaba compilados de jugadores, sin pedir nada a cambio. El equipo perdió la final por el ascenso, pero al día siguiente lo llamó un miembro del cuerpo técnico de un Gimnasia de Chivilcoy, que había ascendido por otra zona a la tercera división, para pedirle referencias de algunos futbolistas. Ficharon a dos de ellos y uno fue posteriormente vendido a Güemes, de la segunda categoría.
          </p>

          <p>
            Ese gesto desinteresado dio inicio a la cadena que terminó con Chaves como scout del Malmö. El primer paso fue ese contacto con el integrante del cuerpo técnico del equipo del interior de la Provincia de Buenos Aires. Al haber coincidido en distintos cursos previamente, ya se conocían. Además, Gabriel había trabajado en Copenhague con su tío, en un hotel. Conforme con el resultado, ese contacto le propuso devolverle el favor al ayudarlo a pactar una reunión con Jaime Segura, un nombre al que Gabriel había intentado contactar, sin éxito, mediante LinkedIn.
          </p>

          <p>
            La reunión duró media hora. Segura, Technical Director de Malmö en aquel momento, le preguntó por qué vivía en Dinamarca y qué estaba haciendo. Lamentablemente, le informó que no tenía nada para ofrecerle, pero que estaba bueno saber de él. Le dijo que le escribiera en caso de necesitarlo, incluso para ir a un partido, y que le avisaría cuando se abriera un puesto en el club. Más de un año después, un correo de Jeffrey Aubynn, quien es hoy su jefe, lo invitaba a aplicar.
          </p>

          <figure class="photo-figure">
            <!-- TODO: al pegar en Google Sites, si la foto no carga con ruta relativa, reemplazá src por la URL pública de la imagen -->
            <img src="/assets/aistudio/Jaime-Segura_78ea35a8.webp" alt="Jaime Segura, ex-Technical Director y ex-Coordinador de Scouting de Malmö FF" class="photo-img photo-img-portrait">
            <figcaption class="epigrafe">
              Jaime Segura fue coordinador de scouting y director deportivo en el club sueco.<br>
              <strong>MALMÖ FF</strong>
            </figcaption>
          </figure>

          <!-- RECUADRO AZUL MARINO: Los cuatro meses de pruebas -->
          <div class="recuadro-azul">
            <h3 class="recuadro-titulo">Los cuatro meses de pruebas en el proceso de selección como scout en Malmö</h3>
            <p>
              El proceso se extendió de marzo a julio e incluyó tres tests y reuniones por videollamada.
            </p>
            <p>
              El primero consistió en ver un partido de la primera división de Noruega y elegir un jugador para fichar, uno para seguir observando y uno para descartar. Cada postulante debía imaginar un escenario donde Malmö tuviera una necesidad específica para justificar sus decisiones. Chaves logró prepararlo en dos o tres días, pero la incertidumbre por la espera de una respuesta se extendió durante dos semanas.
            </p>
            <p>
              Para la siguiente prueba, la consigna fue la misma, pero en este caso el club les compartió tres fragmentos de 40 minutos de partidos de la segunda división sueca, la segunda danesa y la primera de Países Bajos.
            </p>
            <p>
              En la reunión, quien hoy es su jefe, preguntó por sus elecciones y le explicó en detalle el funcionamiento de la estructura interna del club. Gabriel se entusiasmó ya que vio ese acercamiento como una señal de que estaba cerca de ganarse su lugar. Pero faltaba un último test.
            </p>
            <p>
              La última evaluación consistió en encontrar un delantero de hasta €2.000.000 en Transfermarkt y argumentar por qué el Malmö debería ficharlo. Chaves consiguió los clips del futbolista por medio de un amigo con acceso a la plataforma Wyscout.
            </p>
            <p>
              Finalmente, con la temporada por empezar, el scout argentino tenía otra oferta sobre la mesa y seguía esperando una respuesta. Por lo que envió un correo exigiendo que le informen si iba a ser contratado o no. Uno o dos días después le confirmaron la contratación. El cordobés admite que el proceso fue lento y por momentos desmotivante, pero Malmö era su objetivo desde el principio.
            </p>
          </div>

          <p>
            En su trabajo actual, Chaves cubre el fútbol danés y, una vez por semana, se reúnen por videollamada con un compañero chileno que vive en Malmö, un ojeador egipcio de más experiencia y su jefe, que coordina los distintos departamentos.
          </p>

          <p>
            El club descarga los partidos de primera, segunda y sub-19 danesa cada lunes y los sube a una nube. Los scouts se reparten qué ver para no repetir equipos ni sesgarse. Gabriel sintoniza el partido en una pantalla y en la otra rellena un documento estructurado donde anota sus observaciones. Luego lo pasa en limpio en español y lo traduce al inglés con sus propias palabras para finalmente exponerlo frente a su jefe.
          </p>

          <p>
            No tiene acceso a Wyscout, por lo que usa FotMob para analizar resultados o estadísticas y Transfermarkt para consultar edad, trayectoria y datos generales. En resumen, describe a su trabajo como una tarea donde el análisis es subjetivo y cree que lo que el club espera de su rol no son métodos complejos ni conclusiones grandilocuentes.
          </p>

          <!-- TODO: reemplazar por foto de Jeffrey Aubynn -->
          <div class="photo-box" role="img" aria-label="Foto de Jeffrey Aubynn">
            <span class="photo-tag">[ FOTO ]</span>
            <p class="epigrafe">
              El actual jefe de scouting del club es el exfutbolista sueco Jeffrey Aubynn.<br>
              <strong>MALMÖ FF</strong>
            </p>
          </div>

          <p>
            La guía con la que trabajan es un PDF que indica el perfil que el Malmö busca por cada posición. Esto contempla tanto las condiciones indispensables como los valores agregados. En su primera semana, Chaves presentó un informe de jugadores del Midtjylland y, luego de 20 minutos de exposición, su jefe lo frenó, para explicarle que el club nunca podría fichar a esos futbolistas. Entonces entendió que hay que cruzar el perfil con edad, contrato y precio, ya que Malmö apunta a jugadores de equipos medianos o chicos de las primeras divisiones del fútbol nórdico.
          </p>

          <p>
            Además, por iniciativa propia, conoció el scouting presencial al asistir a dos partidos en Copenhague, con acreditación de Malmö. No solo pudo conocer colegas, sino que también pudo profundizar en su trabajo al observar cómo reacciona un jugador cuando un compañero no le da un pase, cómo entra en calor y cómo se relaciona con la gente.
          </p>

          <p>
            En cambio, la ventaja que identifica de sus jornadas como scout desde su casa es que tiene la facilidad de pausar, volver atrás y ver hasta tres partidos en una noche.
          </p>

          <p>
            Un caso concreto de la producción de Chaves en el club sueco surgió cuando estaba mirando un partido del Brøndby e identificó a un extremo del Silkeborg que llamó su atención. Tras elevar el reporte inicial, su jefe le asignó la revisión a su compañero con mayor antigüedad para obtener un segundo filtro. Luego de validar el perfil, el responsable de scouting decidió avanzar con el seguimiento presencial y viajó hasta la ciudad de Aarhus para observar al futbolista, que ese día marcó un gol.
          </p>

          <!-- TODO: reemplazar por foto de Eleda Stadion -->
          <div class="photo-box" role="img" aria-label="Foto de Eleda Stadion">
            <span class="photo-tag">[ FOTO ]</span>
            <p class="epigrafe">
              El scout cordobés visitó el Eleda Stadion en la derrota por 2-1 ante Elfsborg.<br>
              <strong>GABRIEL CHAVES</strong>
            </p>
          </div>

          <p>
            En cuanto a los efectos de las múltiples diferencias culturales que trabajar para un club escandinavo, Chaves admitió que habla poco con su jefe, a quien imagina saturado por la cantidad de ligas a cargo. A diferencia de otros países, en Suecia no responden inmediatamente por WhatsApp ya que ese lugar lo ocupan los mensajes de texto y las llamadas. Con su compañero chileno la relación es más cercana y comparten partidos de Copa Libertadores y Sudamericana. En caso de tener una duda, primero consulta con él por la comodidad de hablar el mismo idioma y la interacción sin demoras.
          </p>

          <p>
            A la hora de representar a un escandinavo, Gabriel lo describe como alguien reservado que establece barreras. Tanto en Malmö como en su anterior paso por la academia FA2000, notó que los clubes valoran la diversidad cultural, pero eso no cambia su forma de ser. Le sucedió en ambas instituciones que información importante para su trabajo no llegaba si él no iba a buscarla. En consecuencia, plantea que la clave es preguntar, repreguntar y estar seguro de no perderte de nada. Aunque dice que no influye en su trabajo, Chaves todavía no conoce a otros hispanohablantes que trabajen en el club y admite que le gustaría que hubiera más integración.
          </p>

          <p>
            Alrededor de este tipo de profesiones hay una pregunta muy repetida en la industria del fútbol: ¿Es posible vivir de esto? Gabriel complementa el scouting con su trabajo en un hotel de Copenhague, al igual que su compañero chileno que combina con estudios y otro trabajo, y el ojeador egipcio, que tiene experiencia con agencias de representantes. Tal como es el caso de los scouts de Malmö, muchos de sus colegas suman trabajos freelance o para agencias. También, hay otros rubros profesionales que están ganando terreno en el deporte, como los analistas de datos.
          </p>

          <p>
            En concreto, Rodrigo Cumbraos es un joven gallego que trabaja desde 2024 en Driblab, una empresa de big data aplicada al fútbol, y conoce muy bien al ojeador argentino desde una oportunidad cuando coincidieron en Cracovia, Polonia. Cumbraos aporta que el cordobés es una persona simpática y amena.
          </p>

          <p>
            Chaves explica que quienes entraron cuando el campo recién se abría pudieron conseguir puestos de tiempo completo. Hoy, en cambio, hay un embudo de gente intentando entrar y conseguir un lugar no es sencillo, sobre todo para quienes no hablan el idioma del país ni el del club para el que trabajan.
          </p>

          <p>
            A su vez, se percibe un ecosistema que invierte. En Dinamarca, hasta en clubes de barrio tienen cámaras que siguen automáticamente la pelota durante el partido. La sofisticación del fútbol amateur y formativo en Escandinavia colaboró con el crecimiento de las principales ligas de la región.
          </p>

          <p>
            Tommy Söderström, jefe de la academia del club sueco Brommapojkarna, dijo que los mejores equipos de Suecia tienen un nivel similar al de la segunda división inglesa. Cuando Jaime Segura fue consultado sobre esta comparación, la consideró justa y atinada. El ex-scout de Häcken cree que hay ciertos equipos y temporadas de la liga sueca con un nivel competitivo comparable al de ese torneo o incluso al de los equipos que se ubican en la parte baja de la tabla de la Premier League.
          </p>

          <p>
            Según Segura, ese nivel no pasa inadvertido. Comentó que cuando trabajaba en Malmö, recibían a muchos scouts ya que los clubes de las grandes ligas europeas ponen cada vez más atención en sus jugadores. La razón es que el futbolista de la región suele tener una mentalidad apta para el alto rendimiento y capacidad para adaptarse a contextos muy diversos.
          </p>

          <!-- TODO: reemplazar por foto de Trofeo Malmö FF -->
          <div class="photo-box" role="img" aria-label="Foto de trofeos de Malmö FF">
            <span class="photo-tag">[ FOTO ]</span>
            <p class="epigrafe">
              Malmö obtuvo el doblete en 2024, al consagrarse campeón de la copa (Svenska Cupen) y la liga (Allsvenskan).<br>
              <strong>JAIME SEGURA</strong>
            </p>
          </div>

          <p>
            En definitiva, el fútbol sueco exige a los scouts, al igual que a los jugadores, un nivel acorde al de la 19ª mejor liga de Europa según la UEFA y una familiarización con la cultura del país. Para aquel que pueda habituarse a se formas y costumbres, Suecia es una gran oportunidad para trabajar en instituciones con muchas áreas profesionales y espacios para que los extranjeros aporten su conocimiento y pasión por el fútbol.
          </p>
        </div>
      </article>`,
        },
      ],
    }),
  },
  {
    id: 'entrevistas',
    number: 3,
    name: 'Entrevistas',
    description: 'Listado de publicaciones en Entrevistas con tarjeta clicable para abrir la nota completa.',
    html: buildSectionPageHtml({
      pageTitle: 'SCOUTEAR - Entrevistas',
      sectionName: 'Entrevistas',
      nextLabel: 'Ir a Crónicas &rarr;',
      nextTodo: '<!-- TODO: reemplazar por la URL de la página «Crónicas» en Google Sites -->',
      publications: [
        {
          id: 'nota-1',
          pageTag: 'Pág. 8',
          kicker: 'NOVIEMBRE 2026',
          cardTitle: 'De Montevideo a Bournemouth: el camino de Francisco Lorenzo para ser scout en la Premier League',
          cardImageSrc: '/assets/aistudio/Gemini_Generated_Image_b82vj1b82vj1b82v_3ea360d1.jpeg',
          cardImageAlt: 'Francisco Lorenzo, ex-scout de AFC Bournemouth en Sudamérica',
          cardImagePosition: 'center 14%',
          cardImageNoBox: true,
          cardSummary:
            'El ex-scout de Bournemouth en Sudamérica habla sobre su trayectoria, sus casos de éxito como el fichaje de Rayan en su etapa de trabajo con el club de Premier League, que comparó con su experiencia en Peñarol.',
          ctaLabel: 'Leer entrevista &rarr;',
          articleHtml: `      <article class="articulo-panel">
        <div class="meta-nota">
          <span class="section-kicker">ENTREVISTA</span>
        </div>

        <h2 class="titulo-nota">De Montevideo a Bournemouth: el camino de Francisco Lorenzo para ser scout en la Premier League</h2>

        <div class="bajada-nota">
          Durante su estadía en el club inglés, los 'Cherries' pagaron €35 millones por Rayan al Vasco da Gama y ficharon a Julio Soler, proveniente de Lanús.
        </div>

        <div class="cuerpo-texto">
          <figure class="photo-figure-plain">
            <!-- TODO: al pegar en Google Sites, si la foto no carga con ruta relativa, reemplazá src por la URL pública de la imagen -->
            <img src="/assets/aistudio/Gemini_Generated_Image_b82vj1b82vj1b82v_3ea360d1.jpeg" alt="Francisco Lorenzo, ex-scout de AFC Bournemouth en Sudamérica" class="photo-img">
            <figcaption class="epigrafe">
              El ojeador uruguayo cubrió la región de Sudamérica entre 2023 y 2026.
            </figcaption>
          </figure>

          <p>
            Francisco Lorenzo siempre quiso trabajar en el fútbol, pero a los 18 años las opciones parecían reducirse a ser futbolista o entrenador. El scouting y el análisis de datos todavía no eran una salida laboral visible. Con formación en ingeniería, conocimientos estadísticos por encima del promedio y buen nivel de inglés, vio en una vacante de Opta Sports en Montevideo una puerta de entrada posible. Era 2014 y la empresa de origen inglés empezaba a crecer. No tenía la certeza de que iba a poder hacer todo lo que vino después, pero sí la confianza de que por ahí podía generar su propio camino.
          </p>

          <p>
            En Opta pasó muchos años etiquetando partidos en vivo y elaborando informes, una tarea que le permitió entender qué estadísticas eran útiles y cuáles podían confundir. Después llegaron los cursos de scouting y la certeza de que ese era su lugar, tras sus años adolescentes y horas de juego invertidas en el Football Manager.
          </p>

          <p>
            En 2021 se sumó a Peñarol, donde la estructura deportiva era casi nula. El desafío fue ofrecer un servicio, presentar una propuesta y encontrar dónde ser útil. Dos años más tarde dio el salto al Bournemouth, donde fue scout de Sudamérica entre 2023 y 2026. Cuando llegó, el club peleaba por no descender y vivió un crecimiento gradual año tras año: del 15° puesto al 12°, luego al 9° y finalmente al 6°, que le dio un lugar en la Europa League 2026/27.
          </p>

          <div class="qa-pregunta">¿Fue un atajo ingresar a la industria del fútbol, donde hay mucha competencia, como analista de datos?</div>
          <div class="qa-respuesta">
            Más que un atajo, lo veo como un camino alternativo, porque me llevó unos años. Si hacía el curso de entrenador era entrar en una fila larguísima, y acá vi una puerta distinta que iba a crecer con el tiempo. Cuando empecé a hacer scouting no era simplemente un scout, era un scout con conocimiento de datos, y eso me daba un distintivo y un plus. A los scouts les recomiendo especializarse en una región. En lugar de decir 'soy scout', podés decir que sos scout de Argentina, de Argentina, Chile y Uruguay o de Sudamérica. Si el perfil es demasiado ambiguo, al otro le cuesta entender para qué podés servir. Si alguien me dice que es especialista en Colombia, tenés claro cuál es su valor.
          </div>

          <div class="qa-pregunta">¿Cuál fue la mayor diferencia entre trabajar en el fútbol uruguayo y en la Premier League?</div>
          <div class="qa-respuesta">
            La estructura, sin dudas. Cuando entramos en Peñarol en 2021, había un director deportivo, un secretario técnico y un videoanalista que estaba más vinculado al cuerpo técnico que al club. Nosotros ofrecimos un servicio, hicimos una presentación y después tuvimos que encontrar dónde éramos útiles, con informes previos y posteriores a los partidos para el entrenador. Además, se siente la presión. No es solo Sudamérica contra Europa, sino un club enorme contra otro de otra dimensión. Peñarol tiene una repercusión gigante y si pierde cinco partidos seguidos es un caos. Son dos extremos opuestos. En Bournemouth, trabajaba con la tranquilidad de una estructura ya armada, con tres coordinadores de scouting y scouts por regiones. En Peñarol disfrutaba del cara a cara diario con jugadores y staff, y en Bournemouth iba solo dos veces al año y después el contacto era poco. Es algo muy prolijo y profesional, frente a algo más casero, pero también más cercano.
          </div>

          <!-- TODO: reemplazar por foto de Peñarol Campeón -->
          <div class="photo-box" role="img" aria-label="Foto de Peñarol Campeón">
            <span class="photo-tag">[ FOTO ]</span>
            <p class="epigrafe">
              En 2021, Peñarol se consagró campeón del Torneo Clausura y del Campeonato Uruguayo.<br>
              <strong>FRANCISCO LORENZO</strong>
            </p>
          </div>

          <div class="qa-pregunta">¿Cómo cambia el uso de los datos y el presupuesto en scouting entre un contexto y otro?</div>
          <div class="qa-respuesta">
            En Bournemouth los datos ya estaban integrados y mi rol era exclusivamente de scouting. En Peñarol sí los usábamos, pero como un complemento, algo que va de la mano y suma una opinión más. El presupuesto es muy distinto y el objetivo también. En Inglaterra buscás a largo plazo y en general hay dinero para comprar. En Peñarol el plazo era más corto y en ese momento no había dinero, así que había que buscar jugadores libres o a préstamo. En un lugar tenés que encontrar oportunidades de negocio y en el otro valor a futuro. Aprendí mucho de los dos.
          </div>

          <!-- RECUADRO AZUL MARINO: Dos fichajes con el sello de Francisco Lorenzo -->
          <div class="recuadro-azul">
            <h3 class="recuadro-titulo">Dos fichajes con el sello de Francisco Lorenzo</h3>
            <p>
              Durante su etapa en el AFC Bournemouth llegaron de manera directa dos futbolistas sudamericanos: Julio Soler, el lateral izquierdo de Lanús, y Rayan, un extremo derecho por el que el club inglés pagó 35 millones de euros al Vasco da Gama. Lorenzo aclara que su participación estuvo en la evaluación del nivel del futbolista para la Premier League, el reporte en video y el contacto con el agente, pero no en la negociación.
            </p>
            <p>
              El seguimiento de Rayan lo hizo un scout portugués y fue en el Sudamericano Sub 20 cuando Lorenzo lo vio en vivo. Lo define como un jugador con un estilo "muy Premier" y destaca su zancada. Según cuenta, Bournemouth convenció al brasileño mostrándole que conocía su perfil y que tendría lugar en el equipo, algo clave a seis meses del Mundial.
            </p>
            <p>
              Por otro lado, Soler llegó con 19 años y encontró en Kerkez y luego en Truffert a dos titulares que jugaron los 38 partidos de liga. Aún así, confía en su proyección tras haber llegado a la final del Mundial Sub 20.
            </p>
          </div>

          <!-- TODO: reemplazar por foto de Julio Soler -->
          <div class="photo-box" role="img" aria-label="Foto de Julio Soler en Bournemouth">
            <span class="photo-tag">[ FOTO ]</span>
            <p class="epigrafe">
              Soler firmó su contrato con Bournemouth en enero de 2025.<br>
              <strong>AFC BOURNEMOUTH</strong>
            </p>
          </div>

          <div class="qa-pregunta">¿Es mejor el scouting regional o por posición?</div>
          <div class="qa-respuesta">
            En Bournemouth la división era por regiones. Yo tenía Sudamérica y trabajaba desde acá, viajando y cubriendo lo que podía porque el continente es muy grande. Para los clubes con estructuras enormes, como los Top 6, lo ideal sería tener las dos cosas y cruzar referencias. Quien es experto en una posición la conoce muy bien, pero no necesariamente el contexto de cada liga. Si me mandan a ver un jugador de Polonia lo voy a entender, pero no conozco su cultura, el nivel de la liga o la presión de ese club. Por eso lo mejor es complementar un método de scouting con el otro.
          </div>

          <div class="qa-pregunta">¿Puede el trabajo del scouting cambiar la realidad de los clubes o de los futbolistas?</div>
          <div class="qa-respuesta">
            Sí, sin duda, y Rayan es un caso clarísimo. Era imposible que un entrenador lo siguiera de la manera más tradicional. En cambio hay gente que está todo el día monitoreando una liga, yendo a ver al jugador en vivo, averiguando referencias e investigándolo personalmente. Algo similar ocurre hoy en Peñarol con Cristian Jaime, a quien entiendo que el club le hizo un seguimiento antes de ir por él, y el impacto fue casi inmediato. Dicho esto, los que están en la cancha son los jugadores. Son once los que juegan y tienen que improvisar muchísimo, así que la incidencia de las individualidades es altísima. La táctica es muy importante, pero en mi opinión la jerarquía individual va por encima.
          </div>

          <!-- TODO: reemplazar por foto de Rayan -->
          <div class="photo-box" role="img" aria-label="Foto de Rayan festejando gol">
            <span class="photo-tag">[ FOTO ]</span>
            <p class="epigrafe">
              En sus primeros cuatro meses en el fútbol inglés, Rayan marcó cinco goles.<br>
              <strong>PREMIER LEAGUE</strong>
            </p>
          </div>

          <div class="qa-pregunta">¿Alguna vez sentiste que una recomendación tuya no fue escuchada?</div>
          <div class="qa-respuesta">
            Es una sensación constante y parte del trabajo, ya que quien decide no puede estar al tanto de todo. Seguramente hice alguna recomendación que no me escucharon y por suerte no lo hicieron. Pero cuando un jugador que recomendé rinde bien, me da confianza para el próximo período de pases. Puedo volver sobre esos nombres y mostrar dónde y cómo juegan, no como recriminación sino para mostrar que el rumbo era correcto.
          </div>

          <div class="qa-respuesta">
            También hay jugadores que no explotaron su potencial y ahí hay que entender por qué. Con el tiempo me di cuenta de que con algunos erré en la proyección porque no eran tan competitivos y empecé a buscar futbolistas con esa mentalidad.
          </div>

          <p>
            Lorenzo dejó Bournemouth tras una reestructuración del club y su puesto lo ocupó el argentino Camilo Francka, a quien conoce muy bien. Hoy se dedica a la formación de nuevos scouts a través de Academia Scouting, un curso online donde pone a disposición sus conocimientos en las áreas de data scouting, secretarías técnicas y reclutamiento. Mientras tanto, busca oportunidades en otros clubes.
          </p>
        </div>
      </article>`,
        },
      ],
    }),
  },
  {
    id: 'cronicas',
    number: 4,
    name: 'Crónicas',
    description: 'Listado de publicaciones en Crónicas con tarjeta clicable para abrir la nota completa.',
    html: buildSectionPageHtml({
      pageTitle: 'SCOUTEAR - Crónicas',
      sectionName: 'Crónicas',
      nextLabel: 'Ir a Columnas de opinión &rarr;',
      nextTodo: '<!-- TODO: reemplazar por la URL de la página «Columnas de opinión» en Google Sites -->',
      publications: [
        {
          id: 'nota-1',
          pageTag: 'Pág. 11',
          kicker: 'NOVIEMBRE 2026',
          cardTitle: 'La fábrica de futbolistas de Vélez compensa con sus ventas el déficit operativo del&nbsp;club',
          cardImageSrc: '/assets/aistudio/CR_NICA_-_FOTO_PRINCIPAL_f02c48e4.jpg',
          cardImageAlt: 'Juveniles de Vélez Sarsfield en Puerta 11 del Estadio José Amalfitani',
          cardImagePosition: 'center 25%',
          cardImageNoBox: true,
          cardSummary:
            'Una jornada de visita al Estadio José Amalfitani, donde las autoridades del club (Sebastián Pait y Ricky Álvarez, entre otros) abrieron las puertas del Fortín para dar a conocer el proceso formativo de los&nbsp;juveniles.',
          ctaLabel: 'Leer crónica &rarr;',
          articleHtml: `      <article class="articulo-panel">
        <div class="meta-nota">
          <span class="section-kicker">CRÓNICA</span>
        </div>

        <h2 class="titulo-nota">La fábrica de futbolistas de Vélez compensa con sus ventas el déficit operativo del&nbsp;club</h2>

        <div class="bajada-nota">
          La entidad velezana abrió las puertas del Fortín y reveló cómo trabaja en la formación de los chicos de las inferiores para producir jugadores profesionales.
        </div>

        <div class="cuerpo-texto">
          <figure class="photo-figure-plain">
            <!-- TODO: al pegar en Google Sites, si la foto no carga con ruta relativa, reemplazá src por la URL pública de la imagen -->
            <img src="/assets/aistudio/CR_NICA_-_FOTO_PRINCIPAL_f02c48e4.jpg" alt="Juveniles de Vélez Sarsfield en Puerta 11 del Estadio José Amalfitani" class="photo-img">
            <figcaption class="epigrafe">
              Los juveniles se reúnen en el estadio antes de viajar a jugar su partido.
            </figcaption>
          </figure>

          <p>
            Temprano por la mañana de un viernes en Liniers, nos adentramos en cómo es un día cualquiera en el Club Atlético Vélez Sarsfield. Nos recibió el personal de la institución y avanzamos por el acceso principal, rumbo a la sala de&nbsp;prensa.
          </p>

          <p>
            En ese pasillo, se combinan dos elementos que componen la cultura del club. En este espacio no solo se encuentran las típicas estatuas de sus ídolos, exposición de títulos y piezas de museo que ponen en valor el éxito deportivo, sino que también se observa en una de sus paredes la frase de José Amalfitani, que presidió la institución durante más de 30 años y resumió en pocas palabras los valores de&nbsp;Vélez.
          </p>

          <!-- TODO: reemplazar por foto de estatua de Don Pepe Amalfitani -->
          <div class="photo-box" role="img" aria-label="Foto de estatua de Don Pepe Amalfitani">
            <span class="photo-tag">[ FOTO ]</span>
            <p class="epigrafe">
              'Don Pepe' Amalfitani fue Presidente por primera vez con 27 años.<br>
              <strong>MATÍAS BOCCHICCHIO</strong>
            </p>
          </div>

          <p>
            Ya ubicados en nuestros asientos, como periodistas en la conferencia de prensa del entrenador, recibimos a los responsables de distintas áreas del club que explicaron el andamiaje administrativo que sostiene al deporte profesional.
          </p>

          <p>
            Fernando Banchero, gerente de Operaciones, detalló la complejidad de mantener las sedes donde conviven a diario miles de socios y deportistas y Karina Linares, al frente de Capital Humano, habló de la digitalización de procesos, la comunicación interna y la cultura organizacional. Más adelante, Gustavo García, vicepresidente segundo, planteó la responsabilidad política de conducir una Asociación Civil sin fines de lucro y Francisco Llorente, gerente de Marketing, expuso las estrategias de patrocinio para generar ingresos y el desarrollo de la&nbsp;marca.
          </p>

          <p>
            Cada orador aportó su visión sobre la gestión del club, que se vio condensada en el diálogo con Sebastián Pait, director de fútbol, y 'Ricky' Álvarez, director deportivo. Su planteo siguió la línea institucional de Vélez, donde el fútbol es el motor económico del club y no un gasto. Explicitaron que las ventas de los futbolistas generan el superávit con el que se cubren las pérdidas de las distintas disciplinas, actividades e infraestructura.
          </p>

          <p>
            Para sostener ese equilibrio, la institución necesita proyectar varias salidas de jugadores valiosos cada año. Es por eso que la dirección deportiva desea que en el futuro esas bajas signifiquen un ingreso extraordinario para el club y no uno necesario como se lo exige actualmente su balance económico.
          </p>

          <p>
            Esa formación de jóvenes talentos construyó un sello con reconocimiento internacional, que el club busca ubicar junto a escuelas como Ajax o Barcelona. Asimismo, la exitosa producción de "La Fábrica", como Vélez hace conocer a sus inferiores, tiene como amenaza la fuga prematura de jugadores que los scouts europeos detectan antes de la firma de su primer contrato profesional.
          </p>

          <!-- TODO: reemplazar por foto de Ricky Álvarez -->
          <div class="photo-box" role="img" aria-label="Foto de Ricky Álvarez">
            <span class="photo-tag">[ FOTO ]</span>
            <p class="epigrafe">
              Álvarez se incorporó al Fortín en 2023.<br>
              <strong>VÉLEZ SARSFIELD</strong>
            </p>
          </div>

          <p>
            Pait y Álvarez explicaron la rigurosa metodología bajo la que se rige la captación de chicos de entre 12 y 15 años. Se evalúan tres dimensiones: una es la técnico-táctica, otra es el perfil biológico-médico, y la tercera es la personalidad, es decir, cómo maneja cada uno la frustración y el estrés en los momentos decisivos.
          </p>

          <p>
            El modelo evita descartar talentos por cuestiones puramente físicas y respeta los procesos de maduración tardía. A eso se suma una contención social y educativa, ya que hay 31 chicos que viven en la pensión y asisten obligatoriamente al Instituto Vélez Sarsfield. Álvarez sostuvo que uno de los objetivos fundamentales de su trabajo es formar personas con herramientas para desenvolverse en la sociedad, incluso si el fútbol no termina siendo su&nbsp;carrera.
          </p>

          <!-- TODO: reemplazar por foto de Sebastián Pait -->
          <div class="photo-box" role="img" aria-label="Foto de Sebastián Pait">
            <span class="photo-tag">[ FOTO ]</span>
            <p class="epigrafe">
              Pait comenzó a trabajar en el club de Liniers como director de scouting en enero de 2005.<br>
              <strong>VÉLEZ SARSFIELD</strong>
            </p>
          </div>

          <p>
            Al proyectar la promoción a primera, Pait evalúa las líneas de sucesión en cada puesto del plantel. Por otra parte, cuando un jugador necesita rodaje, se gestionan préstamos estratégicos en otros clubes. En estas resoluciones, la dirección deportiva no tiene garantías, ya que aun el juvenil más destacado puede necesitar un extenso proceso antes de ganarse un&nbsp;lugar.
          </p>

          <p>
            A la hora de tomar decisiones, es obligatorio el consenso entre Álvarez, Pait, el cuerpo técnico y la dirigencia. Incluso, áreas de trabajo específicas como la del análisis de datos tienen un lugar importante en la dirección del fútbol, ya que el club tiene una plataforma y desarrolla herramientas propias que funcionan como complemento al ojo&nbsp;humano.
          </p>

          <p>
            Terminadas las exposiciones, la jornada siguió con una recorrida guiada por los espacios más reservados del&nbsp;estadio.
          </p>

          <!-- RECUADRO AZUL MARINO: Un paseo exclusivo por el Amalfitani -->
          <div class="recuadro-azul">
            <h3 class="recuadro-titulo">Un paseo exclusivo por el Amalfitani</h3>
            <p>
              Un guía nos acompañó desde la sala de prensa por el pasillo principal y tomamos una salida que conecta con la zona mixta y, finalmente, con los vestuarios.
            </p>
            <p>
              Entramos al visitante, de dimensiones muy parecidas a las del local, pero de un pulcro color blanco y sin grandes identificaciones con la institución, algo que el otro vestuario sí tiene. Al terminar el recorrido, el guía nos explicó que no pasamos por el vestuario local ya que es un espacio que los jugadores prefieren mantener privado a las visitas externas.
            </p>
            <p>
              Hace años que el club realiza este tipo de recorridos y esa postura de los protagonistas es habitual. Algo parecido ocurrió con los cancheros, que en un principio no les permitían acercarse al césped del estadio por el mismo&nbsp;motivo.
            </p>
            <p>
              Directamente desde el vestuario, ingresamos por un túnel al campo de juego. No pudimos pisar el campo de juego, que requiere un cuidado particular, pero sí movernos por la zona de los bancos de suplentes.
            </p>
          </div>

          <!-- TODO: reemplazar por foto del recorrido por el vestuario y campo -->
          <div class="photo-box" role="img" aria-label="Foto de la recorrida guiada por el estadio">
            <span class="photo-tag">[ FOTO ]</span>
            <p class="epigrafe">
              La recorrida duró 20 minutos.<br>
              <strong>VÉLEZ SARSFIELD</strong>
            </p>
          </div>

          <p>
            Al salir del Fortín, la mañana todavía tenía una escena para mostrar. Los chicos de las categorías juveniles de Vélez esperaban para subir a los micros que, seguramente, los llevarían a jugar su partido de ese fin de semana. Estaban con ellos sus padres, sus profesores y se sacaban fotos grupales antes de&nbsp;salir.
          </p>

          <p>
            Para los chicos era un viernes más, pero esa imagen fue fundamental para darle sentido a todo lo que intentaron explicarnos esa mañana. No conocemos la historia detrás de cada uno de ellos, pero sabemos muy bien cómo trabaja el club para darle las mejores oportunidades y cumplir su&nbsp;sueño.
          </p>

          <p>
            Podrían ser los que van todos los días al instituto del club y también los que serán evaluados por su técnica, su físico y su carácter. Ninguno tiene el camino garantizado, porque los propios dirigentes admitieron que ni el juvenil más destacado tiene garantizado un camino sencillo hacia el fútbol profesional.
          </p>

          <!-- TODO: reemplazar por foto de categoría 2016 -->
          <div class="photo-box" role="img" aria-label="Foto de la categoría 2016 preparándose">
            <span class="photo-tag">[ FOTO ]</span>
            <p class="epigrafe">
              La categoría 2016 se prepara para su partido del fin de semana.<br>
              <strong>MATÍAS BOCCHICCHIO</strong>
            </p>
          </div>

          <p>
            Los millones de dólares que el club necesita ingresar por año, las líneas de sucesión y el sello de "La fábrica" tenían ahí su versión más concreta. En definitiva, no había manera más gráfica de demostrar la cultura del Club Atlético Vélez Sarsfield que en esos chicos esperando el micro para ir a jugar su&nbsp;partido.
          </p>
        </div>
      </article>`,
        },
      ],
    }),
  },
  {
    id: 'columnas-de-opinion',
    number: 5,
    name: 'Columnas de opinión',
    description: 'Listado de publicaciones en Columnas de opinión con tarjeta clicable para abrir la nota completa.',
    html: buildSectionPageHtml({
      pageTitle: 'SCOUTEAR - Columnas de opinión',
      sectionName: 'Columnas de opinión',
      nextLabel: 'Ir a La historia detrás de &rarr;',
      nextTodo: '<!-- TODO: reemplazar por la URL de la página «La historia detrás de» en Google Sites -->',
      publications: [
        {
          id: 'nota-1',
          pageTag: 'Pág. 14',
          kicker: 'NOVIEMBRE 2026',
          cardTitle: 'Los clubes argentinos deberían invertir en scouting para tener éxito en los mercados de&nbsp;pases',
          cardImageSrc: '/assets/aistudio/FIRMA_COLUMNA_DE_OPINION_3b23875e.jpg',
          cardImageAlt: 'Matías Bocchicchio, autor de la columna de opinión',
          cardImagePosition: 'center 12%',
          cardImageAfterText: true,
          cardImageNoBox: true,
          cardSummary:
            'Demostración mediante casos concretos de por qué invertir en scouting tiene un impacto positivo en los resultados deportivos y aumenta los&nbsp;ingresos de&nbsp;instituciones gestionadas&nbsp;profesionalmente.',
          ctaLabel: 'Leer columna de opinión &rarr;',
          articleHtml: `      <article class="articulo-panel">
        <div class="meta-nota">
          <span class="section-kicker">COLUMNA DE OPINIÓN</span>
        </div>

        <h2 class="titulo-nota">Los clubes argentinos deberían invertir en scouting para tener éxito en los mercados de&nbsp;pases</h2>

        <div class="bajada-nota">
          Por Matías&nbsp;Bocchicchio.
        </div>

        <div class="cuerpo-texto">
          <p>
            En el fútbol local todavía hay dirigentes que ven al scouting como un gasto aunque los números digan otra cosa. Anualmente, Lanús paga un aproximado de 25.000 dólares en la suscripción de TransferRoom, pero, por el hecho de tener a Matías Esquivel cargado en esa plataforma, el Mamelodi Sundowns de Sudáfrica lo siguió durante meses y pagó casi tres millones de dólares por su&nbsp;pase.
          </p>

          <p>
            Matías Sarue, Chief Scout del club argentino, atribuye el 70% de la operación a esta herramienta ya que considera que ningún representante tradicional hubiera llegado a ese mercado. Este caso expone cómo una inversión mínima para la institución puede suponer un retorno enorme en&nbsp;ingresos.
          </p>

          <p>
            A su vez, el scouting también trata de saber ver lo que otros no ven. En su paso por Gimnasia y Esgrima La Plata, el delantero Rodrigo Castillo no tuvo una producción goleadora deslumbrante. Pero el Granate fue más allá del dato y detectó que sus apoyos de espalda, sus diagonales y su velocidad eran grandes atributos que iba a poder explotar en un mejor contexto, tal como sucedió cuando se convirtió en una pieza fundamental del equipo campeón de la Copa Sudamericana&nbsp;2025.
          </p>

          <!-- GRÁFICO EN CSS: Rodrigo Castillo (Corregido 'Transfermarkt') -->
          <div class="grafico-castillo">
            <h3 class="grafico-titulo">Cómo un año en Lanús le transformó la carrera a Rodrigo Castillo</h3>

            <div class="grafico-grid">

              <!-- Gimnasia LP -->
              <div class="club-col">
                <div class="club-stats-head">
                  <strong>Gimnasia LP</strong>
                  67 partidos jugados<br>
                  12 goles · 5 asistencias
                </div>
                <div class="bars-container">
                  <div class="bar-item">
                    <span class="bar-value">0,22</span>
                    <div class="bar-fill bar-goles" style="height: 39%;"></div>
                    <span class="bar-label">Goles c/ 90m</span>
                  </div>
                  <div class="bar-item">
                    <span class="bar-value">€2 mill.</span>
                    <div class="bar-fill bar-valor" style="height: 33%;"></div>
                    <span class="bar-label">Valor Transfermarkt</span>
                  </div>
                </div>
              </div>

              <!-- Lanús -->
              <div class="club-col">
                <div class="club-stats-head">
                  <strong>Lanús</strong>
                  33 partidos jugados<br>
                  14 goles · 4 asistencias
                </div>
                <div class="bars-container">
                  <div class="bar-item">
                    <span class="bar-value">0,56</span>
                    <div class="bar-fill bar-goles" style="height: 100%;"></div>
                    <span class="bar-label">Goles c/ 90m</span>
                  </div>
                  <div class="bar-item">
                    <span class="bar-value">€4 mill.</span>
                    <div class="bar-fill bar-valor" style="height: 66%;"></div>
                    <span class="bar-label">Valor Transfermarkt</span>
                  </div>
                </div>
              </div>

              <!-- Actual / Mamelodi -->
              <div class="club-col">
                <div class="club-stats-head">
                  <strong>Actual</strong>
                  30 partidos jugados<br>
                  5 goles · 1 asistencia
                </div>
                <div class="bars-container">
                  <div class="bar-item">
                    <span class="bar-value">0,36</span>
                    <div class="bar-fill bar-goles" style="height: 64%;"></div>
                    <span class="bar-label">Goles c/ 90m</span>
                  </div>
                  <div class="bar-item">
                    <span class="bar-value">€6 mill.</span>
                    <div class="bar-fill bar-valor" style="height: 100%;"></div>
                    <span class="bar-label">Valor Transfermarkt</span>
                  </div>
                </div>
              </div>

            </div>
          </div>

          <p>
            Una secretaría técnica también debe anticiparse para reducir los daños de perder futbolistas. En invierno de 2024, Vélez sabía que uno de sus mejores defensores, Valentín Gómez, podía irse y no tenía un reemplazante zurdo en las inferiores. Por lo tanto, el Fortín contrató a Aaron Quirós antes de vender a Gómez y evitó la compra desesperada de último momento.
          </p>

          <p>
            Además, no solo se analizan jugadores. Cuando Sebastián Méndez dejó al equipo en zona de riesgo, Vélez no eligió a su sucesor por contactos, sino que perfiló entrenadores según sus métricas y trayectoria. El resultado de esta búsqueda fue la contratación de Gustavo Quinteros, el técnico que lo sacó campeón del Torneo de la Liga Profesional de Fútbol en diciembre de&nbsp;2024.
          </p>

          <p>
            Tampoco es cuestión de buscar únicamente jóvenes talentos. En 2014, Pablo Budna detectó que en el plantel de Boca había un bache entre los pibes y los veteranos. Es por eso que el Xeneize salió a buscar jugadores de entre 26 y 28 años con un recorrido probado en el fútbol argentino. Los elegidos para achicar la brecha fueron Marcelo Meli y Andrés Chávez.
          </p>

          <p>
            En conclusión, los clubes argentinos son asociaciones civiles y no pueden permitirse comprar al jugador de moda o improvisar sobre el cierre del mercado. Es despilfarrar un dinero que no&nbsp;sobra.
          </p>

          <p>
            Por ende, invertir en scouting es la decisión más rentable que puede tomar un club con recursos limitados. Mientras tanto, los arcaicos y austeros seguirán vendiendo barato y comprando caro.
          </p>
        </div>
      </article>`,
        },
      ],
    }),
  },
  {
    id: 'la-historia-detras-de',
    number: 6,
    name: 'La historia detrás de',
    description: 'Listado de publicaciones en La historia detrás de con tarjeta clicable.',
    html: buildSectionPageHtml({
      pageTitle: 'SCOUTEAR - La historia detrás de',
      sectionName: 'La historia detrás de',
      nextLabel: 'Ir a Mercado de pases &rarr;',
      nextTodo: '<!-- TODO: reemplazar por la URL de la página «Mercado de pases» en Google Sites -->',
      publications: [
        {
          id: 'nota-1',
          kicker: 'NOVIEMBRE 2026',
          cardTitle: 'El fichaje de Rayan: cómo llegó a Bournemouth uno de los mejores futbolistas jóvenes de la Premier&nbsp;League',
          cardImageSrc: '/assets/aistudio/https___media.trivela.com.br_main_2026_02_rayan-bournemouth-everton-scaled-e1772217538381_a8382988.webp',
          cardImageAlt: 'Rayan festejando con la camiseta de AFC Bournemouth',
          cardImagePosition: 'center 15%',
          cardImageNoBox: true,
          cardSummary:
            'Un seguimiento iniciado en el Sudamericano Sub-17 de 2023, el trabajo coordinado de dos scouts regionales y una propuesta deportiva a seis meses del Mundial convirtieron a la joya de Vasco da Gama en figura inmediata del fútbol&nbsp;inglés.',
          ctaLabel: 'Leer nota completa &rarr;',
          articleHtml: `      <article class="articulo-panel">
        <div class="meta-nota">
          <span class="section-kicker">LA HISTORIA DETRÁS DE</span>
        </div>

        <h2 class="titulo-nota">El fichaje de Rayan: cómo llegó a Bournemouth uno de los mejores futbolistas jóvenes de la Premier&nbsp;League</h2>

        <div class="bajada-nota">
          Un seguimiento iniciado en el Sudamericano Sub-17 de 2023, el trabajo coordinado de dos scouts regionales y una propuesta deportiva a seis meses del Mundial convirtieron a la joya de Vasco da Gama en figura inmediata del fútbol&nbsp;inglés.
        </div>

        <div class="cuerpo-texto">
          <figure class="photo-figure-plain">
            <!-- TODO: al pegar en Google Sites, si la foto no carga con ruta relativa, reemplazá src por la URL pública de la imagen -->
            <img src="/assets/aistudio/https___media.trivela.com.br_main_2026_02_rayan-bournemouth-everton-scaled-e1772217538381_a8382988.webp" alt="Rayan festejando con la camiseta de AFC Bournemouth" class="photo-img">
            <figcaption class="epigrafe">
              Rayan durante su etapa inicial en AFC Bournemouth.
            </figcaption>
          </figure>
          <p>
            Cuando en enero Rayan irrumpió en los 'Cherries' y marcó cinco goles en sus primeros cuatro meses en Inglaterra, el impacto pareció instantáneo. Sin embargo, detrás de esa adaptación relámpago hubo casi tres años de observación silenciosa, informes de video, análisis de contexto y una lectura estratégica de mercado. Para Francisco Lorenzo, ex-scout del club inglés en Sudamérica, se trata de un caso clarísimo de cómo el trabajo de detección puede cambiar la realidad tanto de una institución como de un futbolista, ya que resultaba imposible que un entrenador lo detectara o le hiciera un seguimiento de la manera&nbsp;tradicional.
          </p>

          <h3>El primer filtro y el trabajo en equipo</h3>

          <p>
            La historia comenzó frente a una pantalla. Lorenzo vio a Rayan por primera vez por televisión desde su casa durante el Sudamericano Sub-17 de 2023, certamen en el que Brasil se consagró campeón y el atacante convirtió cinco goles. Como la estructura de scouting del Bournemouth se organizaba por regiones, Lorenzo tenía a su cargo la cobertura de las otras nueve ligas sudamericanas, mientras que Brasil correspondía a otro scout de nacionalidad&nbsp;portuguesa.
          </p>

          <p>
            Aun así, Lorenzo seguía siempre a la selección brasileña en los torneos continentales, los cuales funcionan como un primer filtrado gigantesco para los clubes de la Premier League. En el Sudamericano Sub-20 de 2025 volvió a verlo en vivo: el jugador gustó, quedó marcado y pasó a recibir un monitoreo continuo durante todo el año. Lorenzo definió aquella coordinación entre ambos observadores como un excelente trabajo en equipo que terminó dando frutos. Dentro de esa cadena, su aporte consistió en la identificación, la elaboración de los informes técnicos y de video, la evaluación sobre si el futbolista tenía nivel para la liga inglesa y el contacto inicial con su agente, manteniéndose al margen de las negociaciones&nbsp;contractuales.
          </p>

          <h3>Un perfil "Premier" y la ecuación entre precio y certeza</h3>

          <p>
            En los reportes previos, Lorenzo destacó que Rayan reunía condiciones muy "Premier": más allá de ser un delantero técnico y rápido, sobresalía especialmente por su zancada. Su consolidación en el Brasileirão con apenas 19 años y en un club de alta exigencia como Vasco da Gama terminó de validar la&nbsp;apuesta.
          </p>

          <p>
            Ese año de explosión elevó su cotización de unos supuestos 10 millones a cerca de 30 millones. Lejos de ser un freno, el salto económico ilustró una lógica habitual en Inglaterra y Europa: muchos clubes prefieren esperar un poco más y pagar una cifra superior con tal de minimizar el riesgo, ya que contar con mayor volumen de información en una liga competitiva otorga más certeza sobre el rendimiento&nbsp;futuro.
          </p>

          <h3>Cómo seducir frente a los gigantes y el valor del vestuario</h3>

          <p>
            Rayan despertaba el interés de instituciones de mayor peso, pero el Bournemouth logró convencerlo presentándole un proyecto deportivo concreto, demostrándole que conocían en detalle su perfil y asegurándole un lugar dentro de la plantilla. La posibilidad de que se produjera una salida en el plantel abría un hueco clave: a seis meses del Mundial, la perspectiva de sumar minutos reales en la Premier League representaba una oportunidad estratégica tanto para el futbolista como para el&nbsp;club.
          </p>

          <p>
            A ese factor deportivo se sumó el entorno. Al igual que el Brighton —un antecedente que el Bournemouth siguió de manera similar—, su condición de club costero del sur de Inglaterra resultaba especialmente atractiva para jugadores sudamericanos. Además, la presencia de compatriotas y otros referentes de la región en el vestuario —como Evanilson, otros futbolistas brasileños, Marcos Senesi (con un rol importante dentro del grupo) y Julio Soler— conformaba un soporte fundamental para acelerar la adaptación cultural y&nbsp;cotidiana.
          </p>

          <h3>Impacto inmediato y el radar del <em>Top Six</em></h3>

          <p>
            Los resultados validaron el proceso en cuestión de semanas. Ni bien aterrizó en Inglaterra, Rayan se ganó la titularidad, rindió de forma inmediata con esos cinco goles en cuatro meses, recibió el llamado de la selección de Brasil y terminó jugando como titular en el&nbsp;Mundial.
          </p>

          <p>
            Hoy, el impacto de aquella operación proyecta un nuevo capítulo en el mercado: según señaló Lorenzo, actualmente podría activarse una cláusula de 100 millones de libras por su pase y los clubes del denominado <em>top six</em> ya deben estar siguiéndolo de&nbsp;cerca.
          </p>
        </div>
      </article>`,
        },
      ],
    }),
  },
  {
    id: 'mercado-de-pases',
    number: 7,
    name: 'Mercado de pases',
    description: 'Listado de publicaciones en Mercado de pases con tarjeta clicable.',
    html: buildSectionPageHtml({
      pageTitle: 'SCOUTEAR - Mercado de pases',
      sectionName: 'Mercado de pases',
      nextLabel: 'Ir a Cómo scoutea &rarr;',
      nextTodo: '<!-- TODO: reemplazar por la URL de la página «Cómo scoutea» en Google Sites -->',
      publications: [
        {
          id: 'nota-1',
          kicker: 'NOVIEMBRE 2026',
          cardTitle: 'Matías Sarué sería el reemplazo de Javier Wainer como Secretario Técnico de&nbsp;Racing',
          cardImageSrc: '/assets/aistudio/2HZD3PUMXMAAg3ZV_60e499a7.jpeg',
          cardImageAlt: 'Matías Sarué con la Copa Sudamericana y la Recopa Sudamericana en el estadio de Lanús',
          cardImagePosition: 'center 22%',
          cardImageNoBox: true,
          cardSummary:
            'Tras un 2026 marcado por la crisis deportiva, la dirigencia de Diego Milito busca acompañar la llegada de Guillermo Barros Schelotto con más cambios en el área de&nbsp;fútbol.',
          ctaLabel: 'Leer nota completa &rarr;',
          articleHtml: `      <article class="articulo-panel">
        <div class="meta-nota">
          <span class="section-kicker">MERCADO DE PASES</span>
        </div>

        <h2 class="titulo-nota">Matías Sarué sería el reemplazo de Javier Wainer como Secretario Técnico de&nbsp;Racing</h2>

        <div class="bajada-nota">
          Tras un 2026 marcado por la crisis deportiva, la dirigencia de Diego Milito busca acompañar la llegada de Guillermo Barros Schelotto con más cambios en el área de&nbsp;fútbol.
        </div>

        <div class="cuerpo-texto">
          <figure class="photo-figure-plain">
            <!-- TODO: al pegar en Google Sites, si la foto no carga con ruta relativa, reemplazá src por la URL pública de la imagen -->
            <img src="/assets/aistudio/2HZD3PUMXMAAg3ZV_60e499a7.jpeg" alt="Matías Sarué con la Copa Sudamericana y la Recopa Sudamericana en el estadio de Lanús" class="photo-img">
            <figcaption class="epigrafe">
              Matías Sarué en Lanús, donde integró la estructura deportiva campeona de la Copa Sudamericana y la Recopa.
            </figcaption>
          </figure>

          <p>
            La industria del scouting y las secretarías técnicas del fútbol argentino registró uno de los movimientos más resonantes de este cierre de año en Avellaneda. Con el objetivo de dejar atrás una temporada adversa y reordenar la estructura deportiva de cara a 2027, <strong>Racing Club</strong> resolvió la salida inmediata de <strong>Javier Wainer</strong> como Secretario Técnico y abrió negociaciones avanzadas para incorporar a <strong>Matías Sarué</strong>, quien acaba de desvincularse de FBC Melgar de Perú tras apenas dos meses en el&nbsp;cargo.
          </p>

          <h3>De Wainer a Sarué: un cambio con peso deportivo y político</h3>

          <p>
            El 12 de noviembre de 2026 se oficializó que <strong>Javier Wainer</strong> dejaba de ser el secretario técnico de la institución con efecto inmediato, luego de poner su renuncia a disposición. Wainer —con trayectoria previa en Bayer Leverkusen y Roma, y artífice del proyecto inicial de scouting en su primer ciclo en el club— había asumido bajo la gestión de Diego Milito para conformar un doble comando junto al director deportivo <strong>Sebastián Saja</strong>, combinando el conocimiento de vestuario del exarquero con la metodología de&nbsp;captación.
          </p>

          <p>
            Sin embargo, el funcionamiento interno no alcanzó las expectativas proyectadas. En una decisión tanto deportiva como política, Wainer dejó su puesto en medio de fuertes cuestionamientos al rendimiento de los refuerzos incorporados durante el ciclo —de los cuales apenas un puñado logró consolidarse— y con Saja concentrando el mayor peso en las decisiones y negociaciones. Pese a la salida del secretario técnico, el "Chino" continuará como Director Deportivo al menos durante este mercado de&nbsp;pases.
          </p>

          <p>
            Para ocupar ese espacio y trabajar en conjunto con Saja —no en su reemplazo—, el apuntado es <strong>Matías Sarué</strong>. El dirigente viene de forjar una sólida reputación en <strong>Lanús</strong>, club al que arribó a fines de 2022 y donde pasó de scout a jefe del área en 2024. Durante sus cuatro años en el Granate, integró la estructura deportiva de una etapa internacional exitosa que incluyó las semifinales de la Copa Sudamericana 2024, el título de la Copa Sudamericana 2025 y la Recopa Sudamericana&nbsp;2026.
          </p>

          <p>
            Tras despedirse de Lanús en octubre para asumir como Director Deportivo de <strong>Melgar</strong>, el conjunto peruano anunció oficialmente su salida el 8 de diciembre ante una "importante oportunidad profesional". Un detalle clave explica la velocidad de las charlas con Avellaneda: Sarué mantiene un vínculo personal con <strong>Kevin Feldman</strong>, secretario general de Racing, y ya había sido consultado por él en mercados anteriores incluso mientras Saja y Wainer integraban la&nbsp;estructura.
          </p>

          <h3>El contexto de la decisión: crisis de resultados y nuevo entrenador</h3>

          <p>
            El recambio en la Secretaría Técnica no es un hecho aislado, sino la consecuencia directa de un <strong>2026 crítico</strong> para La Academia, considerado uno de los peores años deportivos del club desde 2013-2014. La eliminación en fase de grupos de la Copa Sudamericana (en una zona compartida con Caracas, Botafogo e Independiente Petrolero), la conflictiva salida de Gustavo Costas, el breve y fallido ciclo de Juan Pablo Vojvoda (apenas 13 partidos) y un cierre de torneo en el vigésimo puesto sobre 30 equipos dejaron a Racing fuera de las competencias internacionales de&nbsp;2027.
          </p>

          <p>
            Ante ese escenario, la conducción de Diego Milito apostó por una reestructuración profunda que incluye la llegada de <strong>Guillermo Barros Schelotto</strong> como nuevo entrenador. El "Mellizo", quien trabajó con directores deportivos en sus clubes anteriores —factor que también respalda la continuidad de Saja—, firmará por dos años una vez que se desvincule formalmente de Vélez Sarsfield a partir del 15 de diciembre, con la meta de iniciar la pretemporada el 14 de&nbsp;diciembre.
          </p>

          <p>
            Con el cuerpo técnico ya dialogando sobre el armado del plantel —con nombres en carpeta como <strong>Cristian Pavón</strong> (libre de Gremio el 31 de diciembre) y <strong>Matías Pellegrini</strong>, además de charlas exploratorias por <strong>Carlos Alcaraz</strong> y sondeos complejos por <strong>Rodrigo De Paul</strong>—, la eventual llegada de Sarué apunta a profesionalizar la toma de decisiones en un mercado que estará fuertemente condicionado por las ventas que pueda concretar el&nbsp;club.
          </p>

          <!-- RECUADRO AZUL MARINO: El saldo reciente de Racing en el mercado -->
          <div class="recuadro-azul">
            <h3 class="recuadro-titulo">El saldo reciente de Racing en el mercado (2025/26 – 2026/27)</h3>
            <p>
              Los últimos dos períodos de transferencias reflejan una alta rotación de plantel, con inversiones relevantes y salidas millonarias que no evitaron el desplome&nbsp;deportivo:
            </p>
            <ul>
              <li>
                <strong>Temporada 2025/26:</strong>
                <ul>
                  <li>
                    <strong>Altas destacadas:</strong> Tomás Conechny (3,00 M€), Matko Miljevic (2,60 M€), Elías Torres (2,60 M€), Alan Forneris (1,05 M€), Duván Vergara (850 mil €), Adrián Fernández (678 mil €), Franco Pardo (640 mil €), Valentín Carboni (cesión desde Inter) y Marcos Rojo (libre desde&nbsp;Boca).
                  </li>
                  <li>
                    <strong>Bajas destacadas:</strong> Maximiliano Salas a River (8,00 M€), Juan Nardoni a Grêmio (6,75 M€), Johan Carbonero a Internacional (3,41 M€), Agustín Almendra a Necaxa (2,15 M€), Adrián Balboa a Pari NN (840 mil €), más las cesiones de Richard Sánchez y Ramiro&nbsp;Degregorio.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Temporada 2026/27:</strong>
                <ul>
                  <li>
                    <strong>Altas destacadas:</strong> Matías Pérez (Cerro Porteño, 2,35 M€), Gastón Lodico (Instituto, 1,75 M€), Ulises Ortegoza (Talleres, 1,30 M€), Leandro Córdoba (Racing de Córdoba, 560 mil €), Alfonso Espino y Matías Kranevitter (libres), y las cesiones de Juan Barinaga (Boca), Leonel Pérez (Grêmio) y Lautaro Díaz&nbsp;(Cruzeiro).
                  </li>
                  <li>
                    <strong>Bajas destacadas:</strong> Santiago Sosa a Vasco da Gama (6,05 M€), Gabriel Rojas a Cruzeiro (5,25 M€), Franco Pardo a Santos Laguna (1,75 M€), Baltasar Rodríguez a Estudiantes LP (1,75 M€), Bruno Zuculini (314 mil €) y Gastón Martirena (cesión) a Nacional, Agustín García Basso y Marcos Rojo (libres), y múltiples préstamos (Tomás Pérez, Santiago Solari, Tobías Rubio, Gonzalo Reyna y Gonzalo&nbsp;Sosa).
                  </li>
                </ul>
              </li>
            </ul>
          </div>
        </div>
      </article>`,
        },
      ],
    }),
  },
  {
    id: 'como-scoutea',
    number: 8,
    name: 'Cómo scoutea',
    description: 'Listado de publicaciones en Cómo scoutea con tarjeta clicable.',
    html: buildSectionPageHtml({
      pageTitle: 'SCOUTEAR - Cómo scoutea',
      sectionName: 'Cómo scoutea',
      nextLabel: 'Ir a Sobre nosotros &rarr;',
      nextTodo: '<!-- TODO: reemplazar por la URL de la página «Sobre nosotros» en Google Sites -->',
      publications: [
        {
          id: 'nota-1',
          kicker: 'NOVIEMBRE 2026',
          cardTitle: 'Independiente del Valle: una gestión de excelencia en el fútbol&nbsp;sudamericano',
          cardImageSrc: '/assets/aistudio/1778742814620_12b29d0a.jpeg',
          cardImageAlt: 'Plantel de Independiente del Valle celebrando un título',
          cardImagePosition: 'center 40%',
          cardImageNoBox: true,
          cardSummary:
            'La institución de Sangolquí profesionalizó su dirección deportiva con perfiles académicos, referentes históricos y especialistas internacionales para sostener un modelo que forma, compite y&nbsp;exporta.',
          ctaLabel: 'Leer nota completa &rarr;',
          articleHtml: `      <article class="articulo-panel">
        <div class="meta-nota">
          <span class="section-kicker">CÓMO SCOUTEA</span>
        </div>

        <h2 class="titulo-nota">Independiente del Valle: una gestión de excelencia en el fútbol&nbsp;sudamericano</h2>

        <div class="bajada-nota">
          La institución de Sangolquí profesionalizó su dirección deportiva con perfiles académicos, referentes históricos y especialistas internacionales para sostener un modelo que forma, compite y&nbsp;exporta.
        </div>

        <div class="cuerpo-texto">
          <figure class="photo-figure-plain">
            <!-- TODO: al pegar en Google Sites, si la foto no carga con ruta relativa, reemplazá src por la URL pública de la imagen -->
            <img src="/assets/aistudio/1778742814620_12b29d0a.jpeg" alt="Plantel de Independiente del Valle celebrando un título" class="photo-img">
            <figcaption class="epigrafe">
              El plantel de Independiente del Valle celebrando la obtención de la Supercopa Ecuador 2026.
            </figcaption>
          </figure>
          <p>
            Cuando Independiente del Valle aparece en la conversación del fútbol sudamericano, el foco suele posarse en sus ventas millonarias o en la precocidad con la que sus juveniles dan el salto a Europa. Sin embargo, detrás de esa vidriera existe un andamiaje institucional pensado para que ningún área dependa de la improvisación ni del nombre propio de turno. Según detalló Patrick Smith, secretario técnico del primer equipo, en el podcast <em>Fútbol Neto</em>, el club nacido en 2007 como un proyecto social se apoya hoy sobre cuatro pilares: el scouting, la formación futbolística, académica y humana, la infraestructura de primer nivel y la solidez&nbsp;económica.
          </p>

          <p>
            En ese esquema, el scouting y la dirección deportiva no funcionan como compartimentos aislados ni como oficinas decorativas, sino como el eje que ordena el presente competitivo y el futuro patrimonial de la&nbsp;institución.
          </p>

          <h3>La cúpula política y el doble comando deportivo</h3>

          <p>
            La estabilidad del proyecto parte desde arriba. La conducción institucional se mantiene desde los orígenes del club con un directorio encabezado por Michel Deller, Santiago Morales —director general— y Franklin Tello, acompañados por la Comisión de Fútbol, lo que garantiza una visión compartida a largo plazo. Ese respaldo político es el que habilita la inversión en áreas técnicas y le otorga peso real a la estructura&nbsp;deportiva.
          </p>

          <p>
            Por debajo de la dirigencia, la gestión del fútbol está dividida entre formativas y primera división, con dos directores deportivos. En el plantel profesional, ese rol lo ocupa Luis Fernando Saritama, exfutbolista y gloria de la institución. A su lado trabaja Patrick Smith como secretario técnico del primer equipo, quien llegó al club como licenciado en Economía y dio sus primeros seis meses dentro de la estructura como asistente del gerente de formativas antes de pasar a ser la mano derecha de&nbsp;Saritama.
          </p>

          <p>
            La combinación no es casual: mientras Saritama aporta la lectura de vestuario y la experiencia de haber jugado, Smith se enfoca en la creación de procesos, protocolos internos, seguimiento del plan de sucesión de juveniles y articulación cotidiana con el cuerpo técnico y el plantel. Para Smith, Independiente del Valle es un club particular en el fútbol sudamericano porque promueve el crecimiento interno de profesionales que no provienen necesariamente del campo de juego y les da un lugar concreto en la mesa de&nbsp;decisiones.
          </p>

          <h3>El mapa de scouting y la experiencia de Arkaitz Mota</h3>

          <p>
            El área de captación y análisis de futbolistas está liderada por el español Arkaitz Mota, quien se desempeña como <em>Chief Scout</em> de la institución desde agosto de 2021, abarcando tanto el fútbol profesional como las divisiones formativas. Mota llegó a Ecuador con un recorrido de peso en la élite europea y formativa: trabajó en el departamento de scouting del FC Barcelona entre junio de 2002 y junio de 2007, pasó luego por el departamento de captación nacional e internacional del Real Madrid CF entre 2008 y junio de 2014, y sumó experiencia en la academia Aspire antes de desembarcar en&nbsp;Sangolquí.
          </p>

          <p>
            Bajo su conducción, el club sostiene un trabajo en dos frentes. En el plano local, Mota fue pieza clave en el diseño de una red territorial que cubre todo Ecuador —con especial foco en zonas vulnerables de la costa como Esmeraldas, Valle del Chota y Guayaquil, de donde proviene el 80% de los chicos de formativas— mediante más de 800 escuelas entre franquiciadas y convenidas, además de cuatro centros de alto rendimiento propios distribuidos en el país. Esa estructura busca anticiparse hasta tres años al ingreso a la categoría Sub-12, la más chica del&nbsp;club.
          </p>

          <p>
            En paralelo, el departamento de scouting trabaja junto a Smith en el plan de sucesión del primer equipo. La premisa es intentar contar con tres futbolistas por posición —siendo el tercero y muchas veces el segundo surgidos de la cantera— y monitorear de forma proactiva distintas ligas sudamericanas durante todo el año. Dada la frecuencia con la que Independiente del Valle transfiere talentos incluso antes de los 18 años, el club necesita tener siempre dos o tres alternativas ya evaluadas por puesto para no quedar desprotegido ante una venta. Además, esa estrategia de captación comienza a replicarse en el esquema multiclub de la institución en Colombia, Panamá y Brasil (donde Mota también participa en el armado de la estrategia en Curitiba junto a su director deportivo, William&nbsp;Thomas).
          </p>

          <h3>El salto tras visitar Vigo: el nacimiento de <em>Fútbol Intelligence</em></h3>

          <p>
            Uno de los rasgos más distintivos de la gestión deportiva de Independiente del Valle es su política de puertas abiertas. Así como recibe constantemente a directivos y técnicos de otros países, el club envía a sus profesionales a nutrirse al exterior. En ese marco, Smith viajó tres semanas al Celta de Vigo y mantuvo reuniones con Marco Garcés sobre transformación digital y toma de decisiones basadas en&nbsp;datos.
          </p>

          <p>
            De aquel intercambio surgió la creación del área de <strong>Fútbol Intelligence</strong>, integrada por dos analistas que trabajan de manera remota: uno desde España y un argentino. En diálogo con <em>Scoutear</em>, el protagonista argentino de esa incorporación reveló que se trata de <strong>Roberto Aboian</strong>, quien fue confirmado oficialmente en el cargo el 7 de agosto de 2026. Antes de sumarse a la estructura ecuatoriana, Aboian se desempeñó como analista de datos del Departamento de Scouting en la Secretaría Técnica de Argentinos Juniors (entre abril de 2025 y febrero de 2026) y como analista de video del primer equipo en Liverpool FC de Uruguay (entre enero y mayo de&nbsp;2026).
          </p>

          <p>
            Consultado sobre su labor diaria dentro del club, Aboian resumió de manera coloquial el alcance de su función: <em>"Es bastante de proyectos, darle orden a scouting (desde la data) y los reportes pre y post partido y un poco ponerme a disposición en el mediano plazo con el cuerpo&nbsp;técnico"</em>.
          </p>

          <p>
            Su testimonio coincide con la estructura que describió Smith en <em>Fútbol Neto</em>. Por un lado, el área de <em>Fútbol Intelligence</em> elabora informes prepartido y, fundamentalmente, reportes postpartido que sirven para que Saritama, Smith y el entrenador —actualmente Joaquín Papa— evalúen al día siguiente si el equipo cumplió con el modelo de juego institucional más allá del resultado. Por el otro, traduce a métricas específicas el perfil de jugador que el club busca por cada posición —definido en conjunto entre Mota, el entrenador y la secretaría técnica— para filtrar futbolistas en ligas donde los scouts no alcanzan a cubrir la totalidad de los&nbsp;partidos.
          </p>

          <h3>Blindar el método más allá de los nombres</h3>

          <p>
            La incorporación de un área de datos responde a la misma lógica que atraviesa a toda la organización: evitar que las decisiones queden atadas únicamente a la intuición, al estado emocional del momento o al paso transitorio de un cuerpo técnico. Como los entrenadores que triunfan en Independiente del Valle suelen dar el salto al exterior en plazos de entre un año y medio y dos años, la dirección deportiva creó departamentos estandarizados para que el conocimiento permanezca en la&nbsp;institución.
          </p>

          <p>
            Con ese mismo objetivo funcionan otras piezas clave del&nbsp;organigrama:
          </p>

          <ul>
            <li>
              <strong>Departamento de Rendimiento Deportivo:</strong> Creado junto al readaptador Alberto Ciegata, nuclea nutrición, preparación física, área médica, recuperación de lesiones y análisis de cargas por GPS para que la metodología física pertenezca al club y no al preparador físico de&nbsp;turno.
            </li>
            <li>
              <strong>Área de Metodología y Balón Parado:</strong> Vigente desde 2016 bajo una línea unificada, sumó recientemente una columna específica de pelota parada mediante una consultoría en cuatro etapas con el especialista portugués Rui Sousa. Allí trabajan de forma articulada el departamento de scouting, el de datos, el asistente institucional Jairo Campos —encargado de retener ese conocimiento dentro del club— y Nacho Rizo, integrante del cuerpo técnico de&nbsp;Papa.
            </li>
            <li>
              <strong>Evaluación psicológica y contención humana:</strong> En el primer equipo, Smith trabajó junto al psicólogo del club para documentar un protocolo de entrevistas personales previas al fichaje, validando el entorno familiar y la personalidad del jugador. En formativas, el área <strong>IDV Raíces</strong> asiste el desarraigo de los 220 jugadores y 80 jugadoras que viven, estudian y se alimentan todo el año dentro del&nbsp;predio.
            </li>
          </ul>

          <h3>El valor real dentro del modelo de club</h3>

          <p>
            En Independiente del Valle, el scouting y el análisis no compiten con el ojo futbolero ni con el vestuario: conviven como herramientas obligatorias dentro de un mismo sistema. La evaluación en video y la entrevista personal siguen teniendo un peso determinante para cerrar una contratación, pero los datos ordenan la búsqueda, amplían el radar y permiten evaluar objetivamente el propio modelo de&nbsp;juego.
          </p>

          <p>
            La confirmación de perfiles jóvenes y especializados como el de Roberto Aboian, sumada a la continuidad de referentes de trayectoria internacional como Arkaitz Mota y al doble comando de Saritama y Smith, deja en claro por qué el club se consolidó como referencia continental: en Sangolquí, la secretaría técnica no es un accesorio de mercado, sino la garantía de que el proyecto siga produciendo y compitiendo sin perder su&nbsp;identidad.
          </p>
        </div>
      </article>`,
        },
      ],
    }),
  },
  {
    id: 'multimedia',
    number: 11,
    name: 'Multimedia',
    description: 'Grilla de 2 columnas con videos de YouTube ([COMPLETAR]), redes sociales y espacio para sumar más.',
    html: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>SCOUTEAR - Multimedia</title>
  <!-- Adobe Fonts: Purista (purista-web) -->
  <link rel="stylesheet" href="https://use.typekit.net/csp6lok.css">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Exo+2:ital,wght@0,700;0,800;1,700;1,800;1,900&family=Mukta:wght@400;500;600;700&display=swap" rel="stylesheet">

  <style>
    *, *::before, *::after {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    :root {
      --azul-marino: #0F2D5C;
      --azul-medio: #2B6CB0;
      --celeste: #8CC4EA;
      --fondo-claro: #EEF3F9;
      --texto-oscuro: #101826;
      --blanco: #FFFFFF;
      --borde-suave: #D4E2F0;
      --fuente-titulo: 'purista-web', 'Exo 2', -apple-system, BlinkMacSystemFont, sans-serif;
      --fuente-cuerpo: 'purista-web', 'Mukta', -apple-system, BlinkMacSystemFont, sans-serif;
    }

    body {
      background-color: var(--fondo-claro);
      color: var(--texto-oscuro);
      font-family: var(--fuente-cuerpo);
      font-size: 17px;
      line-height: 1.55;
      padding: 16px 12px 36px;
      -webkit-font-smoothing: antialiased;
    }

    .container {
      max-width: 980px;
      margin: 0 auto;
    }

    .header-seccion {
      background: linear-gradient(135deg, var(--azul-marino) 0%, #081B38 100%);
      color: var(--blanco);
      padding: 24px 20px;
      border-radius: 4px;
      border-bottom: 4px solid var(--azul-medio);
      box-shadow: 0 4px 14px rgba(15, 45, 92, 0.1);
      margin-bottom: 24px;
    }

    .header-kicker {
      font-family: var(--fuente-titulo);
      font-size: 0.85rem;
      font-weight: 700;
      font-style: italic;
      letter-spacing: 2px;
      text-transform: uppercase;
      color: var(--celeste);
      margin-bottom: 4px;
    }

    .header-titulo {
      font-family: var(--fuente-titulo);
      font-size: clamp(2rem, 5vw, 2.8rem);
      font-weight: 700;
      font-style: italic;
      line-height: 1.1;
      text-transform: uppercase;
    }

    .header-subtitulo {
      font-size: 1.05rem;
      color: #E2EAF4;
      margin-top: 6px;
    }

    /* Redes sociales */
    .bloque-redes {
      background-color: var(--blanco);
      border: 1px solid var(--borde-suave);
      border-radius: 4px;
      padding: 20px;
      margin-bottom: 28px;
      box-shadow: 0 2px 6px rgba(15, 45, 92, 0.04);
      display: flex;
      flex-direction: column;
      gap: 14px;
    }

    .titulo-redes {
      font-family: var(--fuente-titulo);
      font-size: 1.15rem;
      font-weight: 700;
      font-style: italic;
      color: var(--azul-marino);
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .grid-redes {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
    }

    .btn-social {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-family: var(--fuente-titulo);
      font-size: 0.85rem;
      font-weight: 700;
      font-style: italic;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      padding: 10px 16px;
      background-color: var(--fondo-claro);
      color: var(--azul-marino);
      border: 1px solid var(--borde-suave);
      border-radius: 3px;
      text-decoration: none;
      transition: background-color 0.15s ease, border-color 0.15s ease;
    }

    .btn-social:hover {
      background-color: var(--azul-marino);
      color: var(--blanco);
      border-color: var(--azul-marino);
    }

    /* Grilla de videos */
    .seccion-videos {
      margin-bottom: 28px;
    }

    .titulo-bloque {
      font-family: var(--fuente-titulo);
      font-size: 1.35rem;
      font-weight: 700;
      font-style: italic;
      color: var(--azul-marino);
      text-transform: uppercase;
      letter-spacing: 1px;
      margin-bottom: 16px;
      padding-bottom: 6px;
      border-bottom: 2px solid var(--borde-suave);
    }

    .grid-videos {
      display: grid;
      grid-template-columns: 1fr;
      gap: 20px;
    }

    .card-video {
      background-color: var(--blanco);
      border: 1px solid var(--borde-suave);
      border-radius: 4px;
      overflow: hidden;
      box-shadow: 0 2px 6px rgba(15, 45, 92, 0.04);
      display: flex;
      flex-direction: column;
    }

    .video-wrapper {
      position: relative;
      width: 100%;
      padding-top: 56.25%; /* 16:9 Aspect Ratio */
      background-color: #081B38;
    }

    .video-wrapper iframe {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      border: 0;
    }

    .video-info {
      padding: 16px;
      display: flex;
      flex-direction: column;
      flex-grow: 1;
    }

    .video-titulo {
      font-family: var(--fuente-titulo);
      font-size: 1.15rem;
      font-weight: 700;
      font-style: italic;
      color: var(--azul-marino);
      line-height: 1.25;
      margin-bottom: 6px;
    }

    .video-desc {
      font-size: 0.92rem;
      color: #314258;
      line-height: 1.45;
    }

    /* Espacio para sumar más videos */
    .bloque-mas-videos {
      background-color: #F0F4FA;
      border: 2px dashed #A6C3E2;
      border-radius: 4px;
      padding: 24px 18px;
      text-align: center;
      margin-bottom: 28px;
    }

    .bloque-mas-videos h3 {
      font-family: var(--fuente-titulo);
      font-size: 1.2rem;
      font-weight: 700;
      font-style: italic;
      color: var(--azul-marino);
      text-transform: uppercase;
      margin-bottom: 6px;
    }

    .bloque-mas-videos p {
      font-size: 0.95rem;
      color: #385375;
      max-width: 580px;
      margin: 0 auto;
    }

    .nav-acciones {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      justify-content: space-between;
      align-items: center;
      padding-top: 20px;
      border-top: 2px solid var(--borde-suave);
    }

    .btn-nav {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-family: var(--fuente-titulo);
      font-size: 0.9rem;
      font-weight: 700;
      font-style: italic;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      padding: 10px 18px;
      border-radius: 3px;
      text-decoration: none;
      cursor: pointer;
    }

    .btn-nav-outline {
      border: 1.5px solid var(--azul-medio);
      color: var(--azul-medio);
      background-color: transparent;
    }

    .btn-nav-solid {
      background-color: var(--azul-marino);
      color: var(--blanco);
      border: 1.5px solid var(--azul-marino);
    }

    @media (min-width: 680px) {
      .bloque-redes {
        flex-direction: row;
        align-items: center;
        justify-content: space-between;
      }
      .grid-videos {
        grid-template-columns: repeat(2, 1fr);
      }
    }
${SITE_FOOTER_CSS}
  </style>
</head>
<body>

  <div class="container">

    <header class="header-seccion">
      <div class="header-kicker">SCOUTEAR · CONTENIDOS AUDIOVISUALES</div>
      <h1 class="header-titulo">Multimedia</h1>
      <p class="header-subtitulo">
        Entrevistas en video, análisis tácticos y contenidos de nuestras redes sociales.
      </p>
    </header>

    <main>
      <!-- BLOQUE DE REDES SOCIALES -->
      <section class="bloque-redes">
        <h2 class="titulo-redes">Seguinos en redes sociales</h2>
        <div class="grid-redes">
          <!-- TODO: reemplazar [COMPLETAR] por la URL de Instagram de SCOUTEAR -->
          <a href="[COMPLETAR]" target="_blank" rel="noopener" class="btn-social">
            Instagram
          </a>
          <!-- TODO: reemplazar [COMPLETAR] por la URL de Spotify de SCOUTEAR -->
          <a href="[COMPLETAR]" target="_blank" rel="noopener" class="btn-social">
            Spotify
          </a>
          <!-- TODO: reemplazar [COMPLETAR] por la URL de TikTok de SCOUTEAR -->
          <a href="[COMPLETAR]" target="_blank" rel="noopener" class="btn-social">
            TikTok
          </a>
          <!-- TODO: reemplazar [COMPLETAR] por la URL de YouTube de SCOUTEAR -->
          <a href="[COMPLETAR]" target="_blank" rel="noopener" class="btn-social">
            YouTube
          </a>
        </div>
      </section>

      <!-- GRILLA DE DOS COLUMNAS CON IFRAMES DE YOUTUBE -->
      <section class="seccion-videos">
        <h2 class="titulo-bloque">Videos destacados</h2>

        <div class="grid-videos">

          <!-- Video 1 -->
          <article class="card-video">
            <div class="video-wrapper">
              <!-- TODO: reemplazar [COMPLETAR] por el ID del video de YouTube -->
              <iframe 
                src="https://www.youtube.com/embed/[COMPLETAR]" 
                title="Video SCOUTEAR 1"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowfullscreen>
              </iframe>
            </div>
            <div class="video-info">
              <h3 class="video-titulo">Entrevista / Cobertura audiovisual #1</h3>
              <p class="video-desc">
                [COMPLETAR]: Descripción del contenido audiovisual complementario de la edición noviembre 2026.
              </p>
            </div>
          </article>

          <!-- Video 2 -->
          <article class="card-video">
            <div class="video-wrapper">
              <!-- TODO: reemplazar [COMPLETAR] por el ID del video de YouTube -->
              <iframe 
                src="https://www.youtube.com/embed/[COMPLETAR]" 
                title="Video SCOUTEAR 2"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowfullscreen>
              </iframe>
            </div>
            <div class="video-info">
              <h3 class="video-titulo">Entrevista / Cobertura audiovisual #2</h3>
              <p class="video-desc">
                [COMPLETAR]: Descripción del contenido audiovisual complementario de la edición noviembre 2026.
              </p>
            </div>
          </article>

        </div>
      </section>

      <!-- ESPACIO PARA SUMAR MÁS VIDEOS -->
      <section class="bloque-mas-videos">
        <h3>Espacio para nuevos videos</h3>
        <p>
          [COMPLETAR]: Próximos registros en video de charlas con scouts, conferencias de captación y visitas a centros de entrenamiento.
        </p>
      </section>

      <nav class="nav-acciones" aria-label="Navegación de página">
        <!-- TODO: reemplazar por la URL de la página «Secciones» en Google Sites -->
        <a href="#" target="_top" class="btn-nav btn-nav-outline">
          &larr; Volver a Secciones
        </a>

        <!-- TODO: reemplazar por la URL de la página «Sobre nosotros» en Google Sites -->
        <a href="#" target="_top" class="btn-nav btn-nav-solid">
          Conocer Sobre Nosotros &rarr;
        </a>
      </nav>
    </main>

${SITE_FOOTER_HTML}

  </div>

</body>
</html>`,
  },
  {
    id: 'sobre-nosotros',
    number: 9,
    name: 'Sobre nosotros',
    description: 'Qué es SCOUTEAR, qué encuentra y qué no, público, periodicidad, voces y pie institucional UB.',
    html: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>SCOUTEAR - Sobre nosotros</title>
  <!-- Adobe Fonts: Purista (purista-web) -->
  <link rel="stylesheet" href="https://use.typekit.net/csp6lok.css">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Exo+2:ital,wght@0,700;0,800;1,700;1,800;1,900&family=Mukta:wght@400;500;600;700&display=swap" rel="stylesheet">

  <style>
    *, *::before, *::after {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    :root {
      --azul-marino: #0F2D5C;
      --azul-medio: #2B6CB0;
      --celeste: #8CC4EA;
      --fondo-claro: #EEF3F9;
      --texto-oscuro: #101826;
      --blanco: #FFFFFF;
      --borde-suave: #D4E2F0;
      --fuente-titulo: 'purista-web', 'Exo 2', -apple-system, BlinkMacSystemFont, sans-serif;
      --fuente-cuerpo: 'purista-web', 'Mukta', -apple-system, BlinkMacSystemFont, sans-serif;
    }

    body {
      background-color: var(--fondo-claro);
      color: var(--texto-oscuro);
      font-family: var(--fuente-cuerpo);
      font-size: 17px;
      line-height: 1.55;
      padding: 16px 12px 36px;
      -webkit-font-smoothing: antialiased;
    }

    .container {
      max-width: 980px;
      margin: 0 auto;
    }

    .header-seccion {
      background: linear-gradient(135deg, var(--azul-marino) 0%, #081B38 100%);
      color: var(--blanco);
      padding: 24px 20px;
      border-radius: 4px;
      border-bottom: 4px solid var(--azul-medio);
      box-shadow: 0 4px 14px rgba(15, 45, 92, 0.1);
      margin-bottom: 24px;
    }

    .header-kicker {
      font-family: var(--fuente-titulo);
      font-size: 0.85rem;
      font-weight: 700;
      font-style: italic;
      letter-spacing: 2px;
      text-transform: uppercase;
      color: var(--celeste);
      margin-bottom: 4px;
    }

    .header-titulo {
      font-family: var(--fuente-titulo);
      font-size: clamp(2rem, 5vw, 2.8rem);
      font-weight: 700;
      font-style: italic;
      line-height: 1.1;
      text-transform: uppercase;
    }

    .header-subtitulo {
      font-size: 1.05rem;
      color: #E2EAF4;
      margin-top: 6px;
    }

    .seccion-card {
      background-color: var(--blanco);
      border: 1px solid var(--borde-suave);
      border-radius: 4px;
      padding: 24px 20px;
      margin-bottom: 24px;
      box-shadow: 0 2px 6px rgba(15, 45, 92, 0.04);
    }

    .titulo-card {
      font-family: var(--fuente-titulo);
      font-size: 1.35rem;
      font-weight: 700;
      font-style: italic;
      color: var(--azul-marino);
      text-transform: uppercase;
      letter-spacing: 0.5px;
      margin-bottom: 14px;
      padding-bottom: 6px;
      border-bottom: 2px solid var(--borde-suave);
    }

    .parrafo {
      color: #2D3E52;
      line-height: 1.6;
      margin-bottom: 14px;
    }

    /* Grilla de Qué es y Qué no es */
    .grid-alcance {
      display: grid;
      grid-template-columns: 1fr;
      gap: 16px;
      margin: 18px 0;
    }

    .box-alcance {
      border-radius: 4px;
      padding: 16px;
    }

    .box-si {
      background-color: #F0F7F2;
      border-left: 4px solid #2E8540;
    }

    .box-no {
      background-color: #FDF3F3;
      border-left: 4px solid #C53030;
    }

    .box-alcance h3 {
      font-family: var(--fuente-titulo);
      font-size: 1rem;
      font-weight: 700;
      font-style: italic;
      text-transform: uppercase;
      margin-bottom: 8px;
    }

    .box-si h3 {
      color: #1A5328;
    }

    .box-no h3 {
      color: #9B2C2C;
    }

    .box-alcance ul {
      padding-left: 20px;
      font-size: 0.95rem;
      color: #2D3E52;
    }

    .box-alcance li {
      margin-bottom: 6px;
    }

    /* Ficha de identidad y formato */
    .grid-datos {
      display: grid;
      grid-template-columns: 1fr;
      gap: 14px;
      margin-top: 16px;
    }

    .item-dato {
      background-color: #FAFCFE;
      border: 1px solid var(--borde-suave);
      border-radius: 3px;
      padding: 14px;
    }

    .dato-etiqueta {
      font-family: var(--fuente-titulo);
      font-size: 0.8rem;
      font-weight: 700;
      text-transform: uppercase;
      color: var(--azul-medio);
      letter-spacing: 1px;
      margin-bottom: 4px;
    }

    .dato-valor {
      font-weight: 700;
      color: var(--texto-oscuro);
      font-size: 1rem;
    }

    /* Voces de la edición */
    .grid-voces {
      display: grid;
      grid-template-columns: 1fr;
      gap: 12px;
      margin-top: 14px;
    }

    .card-voz {
      background-color: #FAFCFE;
      border: 1px solid var(--borde-suave);
      border-radius: 3px;
      padding: 14px 16px;
    }

    .voz-nombre {
      font-family: var(--fuente-titulo);
      font-size: 1.05rem;
      font-weight: 700;
      font-style: italic;
      color: var(--azul-marino);
      margin-bottom: 2px;
    }

    .voz-rol {
      font-size: 0.9rem;
      color: #4A5B70;
    }

    /* Pie institucional Universidad de Belgrano */
    .pie-universidad {
      background-color: var(--azul-marino);
      color: var(--blanco);
      border-radius: 4px;
      padding: 20px;
      text-align: center;
      margin-bottom: 26px;
    }

    .pie-universidad p {
      font-family: var(--fuente-titulo);
      font-size: 0.95rem;
      font-weight: 700;
      font-style: italic;
      letter-spacing: 1px;
      color: var(--celeste);
      text-transform: uppercase;
    }

    .pie-universidad span {
      display: block;
      font-family: var(--fuente-cuerpo);
      font-size: 0.9rem;
      color: #E2EAF4;
      font-style: normal;
      margin-top: 4px;
    }

    .nav-acciones {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      justify-content: space-between;
      align-items: center;
      padding-top: 20px;
      border-top: 2px solid var(--borde-suave);
    }

    .btn-nav {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-family: var(--fuente-titulo);
      font-size: 0.9rem;
      font-weight: 700;
      font-style: italic;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      padding: 10px 18px;
      border-radius: 3px;
      text-decoration: none;
      cursor: pointer;
    }

    .btn-nav-outline {
      border: 1.5px solid var(--azul-medio);
      color: var(--azul-medio);
      background-color: transparent;
    }

    .btn-nav-solid {
      background-color: var(--azul-marino);
      color: var(--blanco);
      border: 1.5px solid var(--azul-marino);
    }

    @media (min-width: 680px) {
      .grid-alcance {
        grid-template-columns: 1fr 1fr;
      }
      .grid-datos {
        grid-template-columns: repeat(3, 1fr);
      }
      .grid-voces {
        grid-template-columns: repeat(2, 1fr);
      }
    }
${SITE_FOOTER_CSS}
  </style>
</head>
<body>

  <div class="container">

    <main>
      <!-- ¿QUÉ ES SCOUTEAR? -->
      <section class="seccion-card">
        <h2 class="titulo-card">¿Qué es SCOUTEAR?</h2>
        <p class="parrafo">
          <strong>SCOUTEAR</strong> es una publicación periodística especializada dedicada a visibilizar y analizar el trabajo de los scouts (ojeadores) y su interacción con los distintos estamentos de la industria del fútbol: secretarías técnicas, cuerpos técnicos, analistas de datos, directivos y empresas de tecnología aplicada al deporte.
        </p>

        <!-- QUÉ ENCUENTRA Y QUÉ NO EL LECTOR -->
        <div class="grid-alcance">
          <div class="box-alcance box-si">
            <h3>Qué vas a encontrar</h3>
            <ul>
              <li>Procesos de selección y trabajo de scouts en clubes del exterior.</li>
              <li>Entrevistas a profesionales sobre metodologías de captación y mercados.</li>
              <li>Crónicas sobre la gestión formativa en clubes profesionales.</li>
              <li>Análisis económico y rentabilidad de la inversión en scouting.</li>
            </ul>
          </div>

          <div class="box-alcance box-no">
            <h3>Qué NO vas a encontrar</h3>
            <ul>
              <li>No se publican evaluaciones individuales de futbolistas ni informes de scouts.</li>
              <li>No se publica la actualidad futbolística de jugadores ni el día a día de equipos.</li>
              <li>No es una plataforma de representación ni intermediación de fichajes.</li>
            </ul>
          </div>
        </div>
      </section>

      <!-- PÚBLICO Y PERIODICIDAD -->
      <section class="seccion-card">
        <h2 class="titulo-card">Perfil de la publicación</h2>
        <div class="grid-datos">
          <div class="item-dato">
            <div class="dato-etiqueta">A quién está dirigida</div>
            <div class="dato-valor">
              Profesionales e interesados en el scouting, hispanohablantes, principalmente argentinos.
            </div>
          </div>

          <div class="item-dato">
            <div class="dato-etiqueta">Periodicidad</div>
            <div class="dato-valor">
              Trimestral.
            </div>
          </div>

          <div class="item-dato">
            <div class="dato-etiqueta">Tono editorial</div>
            <div class="dato-valor">
              Periodístico, formal, riguroso y especializado.
            </div>
          </div>
        </div>
      </section>

      <!-- LAS VOCES DE ESTA EDICIÓN -->
      <section class="seccion-card">
        <h2 class="titulo-card">Las voces de esta edición (Noviembre 2026)</h2>
        <p class="parrafo">
          Los testimonios y fuentes directas que hicieron posible las investigaciones de este número:
        </p>

        <div class="grid-voces">
          <div class="card-voz">
            <div class="voz-nombre">Gabriel Chaves</div>
            <div class="voz-rol">Scout de Malmö FF (cubre Dinamarca desde Copenhague)</div>
          </div>

          <div class="card-voz">
            <div class="voz-nombre">Jaime Segura</div>
            <div class="voz-rol">Ex-Technical Director y ex-Coordinador de Scouting de Malmö FF</div>
          </div>

          <div class="card-voz">
            <div class="voz-nombre">Francisco Lorenzo</div>
            <div class="voz-rol">Ex-Scout de Sudamérica en AFC Bournemouth (Premier League) y Peñarol</div>
          </div>

          <div class="card-voz">
            <div class="voz-nombre">Sebastián Pait</div>
            <div class="voz-rol">Director de Fútbol de Vélez Sarsfield</div>
          </div>

          <div class="card-voz">
            <div class="voz-nombre">Ricardo 'Ricky' Álvarez</div>
            <div class="voz-rol">Director Deportivo de Vélez Sarsfield</div>
          </div>
        </div>
      </section>

      <!-- EL EQUIPO -->
      <section class="seccion-card">
        <h2 class="titulo-card">Equipo</h2>
        <div class="parrafo">
          <strong>Dirección, Redacción, Edición y Diseño:</strong> Matías Bocchicchio.
        </div>
      </section>

      <!-- PIE INSTITUCIONAL UNIVERSIDAD DE BELGRANO -->
      <div class="pie-universidad">
        <p>Proyecto de Habilitación Profesional I</p>
        <span>Universidad de Belgrano · Buenos Aires, Argentina</span>
      </div>

      <nav class="nav-acciones" aria-label="Navegación de página">
        <!-- TODO: reemplazar por la URL de la página «Multimedia» en Google Sites -->
        <a href="#" target="_top" class="btn-nav btn-nav-outline">
          &larr; Volver a Multimedia
        </a>

        <!-- TODO: reemplazar por la URL de la página «Contacto» en Google Sites -->
        <a href="#" target="_top" class="btn-nav btn-nav-solid">
          Ir a Contacto &rarr;
        </a>
      </nav>
    </main>

${SITE_FOOTER_HTML}

  </div>

</body>
</html>`,
  },
  {
    id: 'contacto',
    number: 12,
    name: 'Contacto',
    description: 'Botón de mail ([COMPLETAR]), formulario mailto sin servidor, redes y bloque Anunciá con nosotros.',
    html: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>SCOUTEAR - Contacto</title>
  <!-- Adobe Fonts: Purista (purista-web) -->
  <link rel="stylesheet" href="https://use.typekit.net/csp6lok.css">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Exo+2:ital,wght@0,700;0,800;1,700;1,800;1,900&family=Mukta:wght@400;500;600;700&display=swap" rel="stylesheet">

  <style>
    *, *::before, *::after {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    :root {
      --azul-marino: #0F2D5C;
      --azul-medio: #2B6CB0;
      --celeste: #8CC4EA;
      --fondo-claro: #EEF3F9;
      --texto-oscuro: #101826;
      --blanco: #FFFFFF;
      --borde-suave: #D4E2F0;
      --fuente-titulo: 'purista-web', 'Exo 2', -apple-system, BlinkMacSystemFont, sans-serif;
      --fuente-cuerpo: 'purista-web', 'Mukta', -apple-system, BlinkMacSystemFont, sans-serif;
    }

    body {
      background-color: var(--fondo-claro);
      color: var(--texto-oscuro);
      font-family: var(--fuente-cuerpo);
      font-size: 17px;
      line-height: 1.55;
      padding: 16px 12px 36px;
      -webkit-font-smoothing: antialiased;
    }

    .container {
      max-width: 980px;
      margin: 0 auto;
    }

    .header-seccion {
      background: linear-gradient(135deg, var(--azul-marino) 0%, #081B38 100%);
      color: var(--blanco);
      padding: 24px 20px;
      border-radius: 4px;
      border-bottom: 4px solid var(--azul-medio);
      box-shadow: 0 4px 14px rgba(15, 45, 92, 0.1);
      margin-bottom: 24px;
    }

    .header-kicker {
      font-family: var(--fuente-titulo);
      font-size: 0.85rem;
      font-weight: 700;
      font-style: italic;
      letter-spacing: 2px;
      text-transform: uppercase;
      color: var(--celeste);
      margin-bottom: 4px;
    }

    .header-titulo {
      font-family: var(--fuente-titulo);
      font-size: clamp(2rem, 5vw, 2.8rem);
      font-weight: 700;
      font-style: italic;
      line-height: 1.1;
      text-transform: uppercase;
    }

    .header-subtitulo {
      font-size: 1.05rem;
      color: #E2EAF4;
      margin-top: 6px;
    }

    .layout-contacto {
      display: grid;
      grid-template-columns: 1fr;
      gap: 24px;
      margin-bottom: 28px;
    }

    .card-formulario {
      background-color: var(--blanco);
      border: 1px solid var(--borde-suave);
      border-radius: 4px;
      padding: 24px 20px;
      box-shadow: 0 2px 6px rgba(15, 45, 92, 0.04);
    }

    .titulo-card {
      font-family: var(--fuente-titulo);
      font-size: 1.35rem;
      font-weight: 700;
      font-style: italic;
      color: var(--azul-marino);
      text-transform: uppercase;
      letter-spacing: 0.5px;
      margin-bottom: 14px;
      padding-bottom: 6px;
      border-bottom: 2px solid var(--borde-suave);
    }

    .form-group {
      margin-bottom: 16px;
    }

    .form-label {
      display: block;
      font-family: var(--fuente-titulo);
      font-size: 0.85rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      color: var(--azul-marino);
      margin-bottom: 6px;
    }

    .form-input, .form-textarea {
      width: 100%;
      padding: 10px 12px;
      font-family: var(--fuente-cuerpo);
      font-size: 1rem;
      color: var(--texto-oscuro);
      background-color: #FAFCFE;
      border: 1.5px solid var(--borde-suave);
      border-radius: 3px;
      transition: border-color 0.15s ease;
    }

    .form-input:focus, .form-textarea:focus {
      outline: none;
      border-color: var(--azul-medio);
      background-color: var(--blanco);
    }

    .form-textarea {
      resize: vertical;
      min-height: 110px;
    }

    .btn-submit {
      width: 100%;
      font-family: var(--fuente-titulo);
      font-size: 0.95rem;
      font-weight: 700;
      font-style: italic;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      padding: 12px 20px;
      background-color: var(--azul-marino);
      color: var(--blanco);
      border: 1px solid var(--azul-marino);
      border-radius: 3px;
      cursor: pointer;
      transition: background-color 0.15s ease;
    }

    .btn-submit:hover {
      background-color: var(--azul-medio);
      border-color: var(--azul-medio);
    }

    .bloque-directo {
      background-color: #FAFCFE;
      border: 1px solid var(--borde-suave);
      border-radius: 4px;
      padding: 22px 20px;
      box-shadow: 0 2px 6px rgba(15, 45, 92, 0.04);
      display: flex;
      flex-direction: column;
      gap: 20px;
    }

    .btn-direct-mail {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      width: 100%;
      font-family: var(--fuente-titulo);
      font-size: 0.95rem;
      font-weight: 700;
      font-style: italic;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      padding: 12px 20px;
      background-color: var(--azul-medio);
      color: var(--blanco);
      border: 1px solid var(--celeste);
      border-radius: 3px;
      text-decoration: none;
      text-align: center;
    }

    .btn-direct-mail:hover {
      background-color: #235891;
    }

    .grid-redes {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-top: 8px;
    }

    .btn-social {
      font-family: var(--fuente-titulo);
      font-size: 0.82rem;
      font-weight: 700;
      font-style: italic;
      text-transform: uppercase;
      padding: 8px 14px;
      background-color: var(--blanco);
      color: var(--azul-marino);
      border: 1px solid var(--borde-suave);
      border-radius: 3px;
      text-decoration: none;
    }

    .btn-social:hover {
      background-color: var(--azul-marino);
      color: var(--blanco);
    }

    /* Bloque Anunciá con nosotros */
    .card-anunciantes {
      background: linear-gradient(135deg, var(--azul-marino) 0%, #081B38 100%);
      color: var(--blanco);
      border-radius: 4px;
      padding: 24px 20px;
      box-shadow: 0 4px 12px rgba(15, 45, 92, 0.1);
      margin-bottom: 28px;
    }

    .titulo-anunciantes {
      font-family: var(--fuente-titulo);
      font-size: 1.4rem;
      font-weight: 700;
      font-style: italic;
      color: var(--celeste);
      text-transform: uppercase;
      letter-spacing: 0.5px;
      margin-bottom: 10px;
    }

    .anunciantes-desc {
      color: #E2EAF4;
      font-size: 1rem;
      line-height: 1.5;
      margin-bottom: 18px;
    }

    .grid-categorias {
      display: grid;
      grid-template-columns: 1fr;
      gap: 12px;
    }

    .card-categoria {
      background-color: rgba(255, 255, 255, 0.08);
      border: 1px solid rgba(140, 196, 234, 0.25);
      border-radius: 3px;
      padding: 14px 16px;
    }

    .cat-titulo {
      font-family: var(--fuente-titulo);
      font-size: 1.05rem;
      font-weight: 700;
      font-style: italic;
      color: var(--blanco);
      margin-bottom: 4px;
    }

    .cat-desc {
      font-size: 0.88rem;
      color: #CADAEB;
      line-height: 1.4;
    }

    .nav-acciones {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      justify-content: space-between;
      align-items: center;
      padding-top: 20px;
      border-top: 2px solid var(--borde-suave);
    }

    .btn-nav {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-family: var(--fuente-titulo);
      font-size: 0.9rem;
      font-weight: 700;
      font-style: italic;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      padding: 10px 18px;
      border-radius: 3px;
      text-decoration: none;
      cursor: pointer;
    }

    .btn-nav-outline {
      border: 1.5px solid var(--azul-medio);
      color: var(--azul-medio);
      background-color: transparent;
    }

    .btn-nav-solid {
      background-color: var(--azul-marino);
      color: var(--blanco);
      border: 1.5px solid var(--azul-marino);
    }

    @media (min-width: 740px) {
      .layout-contacto {
        grid-template-columns: 1.2fr 0.8fr;
      }
      .grid-categorias {
        grid-template-columns: repeat(3, 1fr);
      }
    }
${SITE_FOOTER_CSS}
  </style>
</head>
<body>

  <div class="container">

    <header class="header-seccion">
      <div class="header-kicker">SCOUTEAR · CONTACTO & PUBLICIDAD</div>
      <h1 class="header-titulo">Contacto</h1>
      <p class="header-subtitulo">
        Escribinos para consultas editoriales, colaboraciones o propuestas comerciales.
      </p>
    </header>

    <main>
      <div class="layout-contacto">

        <!-- FORMULARIO SIMPLE MAILTO (SIN SERVIDOR) -->
        <section class="card-formulario">
          <h2 class="titulo-card">Envianos un mensaje</h2>

          <form onsubmit="enviarMensajeMailto(event)">
            <div class="form-group">
              <label for="nombre" class="form-label">Nombre y apellido</label>
              <input type="text" id="nombre" class="form-input" placeholder="Tu nombre" required>
            </div>

            <div class="form-group">
              <label for="asunto" class="form-label">Asunto</label>
              <input type="text" id="asunto" class="form-input" placeholder="Motivo de tu mensaje" required>
            </div>

            <div class="form-group">
              <label for="mensaje" class="form-label">Mensaje</label>
              <textarea id="mensaje" class="form-textarea" placeholder="Escribí aquí tu mensaje o consulta..." required></textarea>
            </div>

            <button type="submit" class="btn-submit">
              Enviar mensaje por correo &rarr;
            </button>
          </form>
        </section>

        <!-- INFORMACIÓN DE CONTACTO DIRECTO -->
        <aside class="bloque-directo">
          <div>
            <h2 class="titulo-card">Contacto directo</h2>
            <p style="font-size: 0.95rem; color: #2D3E52; margin-bottom: 12px;">
              También podés escribirnos directamente a nuestra casilla editorial:
            </p>
            <!-- TODO: reemplazar [COMPLETAR] por la dirección de email oficial -->
            <a href="mailto:[COMPLETAR]?subject=Consulta%20SCOUTEAR" class="btn-direct-mail">
              Escribir a [COMPLETAR]
            </a>
          </div>

          <div>
            <h3 style="font-family: var(--fuente-titulo); font-size: 1.05rem; font-weight: 700; font-style: italic; color: var(--azul-marino); text-transform: uppercase; margin-bottom: 6px;">
              Redes sociales
            </h3>
            <div class="grid-redes">
              <!-- TODO: reemplazar [COMPLETAR] por la URL de Instagram de SCOUTEAR -->
              <a href="[COMPLETAR]" target="_blank" rel="noopener" class="btn-social">Instagram</a>
              <!-- TODO: reemplazar [COMPLETAR] por la URL de Spotify de SCOUTEAR -->
              <a href="[COMPLETAR]" target="_blank" rel="noopener" class="btn-social">Spotify</a>
              <!-- TODO: reemplazar [COMPLETAR] por la URL de TikTok de SCOUTEAR -->
              <a href="[COMPLETAR]" target="_blank" rel="noopener" class="btn-social">TikTok</a>
              <!-- TODO: reemplazar [COMPLETAR] por la URL de YouTube de SCOUTEAR -->
              <a href="[COMPLETAR]" target="_blank" rel="noopener" class="btn-social">YouTube</a>
            </div>
          </div>
        </aside>

      </div>

      <!-- BLOQUE ANUNCIÁ CON NOSOTROS -->
      <section class="card-anunciantes">
        <h2 class="titulo-anunciantes">Anunciá con nosotros</h2>
        <p class="anunciantes-desc">
          SCOUTEAR conecta de forma directa con tomadores de decisión, ojeadores, analistas y directores deportivos del fútbol hispanohablante. La revista cuenta con espacios publicitarios destinados a las siguientes categorías:
        </p>

        <div class="grid-categorias">
          <!-- Categoría 1: Formación de profesionales -->
          <div class="card-categoria">
            <h3 class="cat-titulo">1. Formación de profesionales</h3>
            <p class="cat-desc">
              Academias, institutos y cursos de scouting, videoanálisis, dirección deportiva y gestión en el fútbol (ej: La Pizarra del DT, Academia Scouting).
            </p>
          </div>

          <!-- Categoría 2: Plataformas de video y datos -->
          <div class="card-categoria">
            <h3 class="cat-titulo">2. Plataformas de video y datos</h3>
            <p class="cat-desc">
              Software de scouting, bases de datos estadísticas y plataformas de mercado internacional (ej: Wyscout / Hudl, Sofascore, TransferRoom, Driblab).
            </p>
          </div>

          <!-- Categoría 3: Asociaciones de fútbol -->
          <div class="card-categoria">
            <h3 class="cat-titulo">3. Asociaciones de fútbol</h3>
            <p class="cat-desc">
              Federaciones, asociaciones civiles, ligas regionales y organismos de acreditación deportiva interesadas en difundir sus programas de capacitación.
            </p>
          </div>
        </div>
      </section>

      <nav class="nav-acciones" aria-label="Navegación de página">
        <!-- TODO: reemplazar por la URL de la página «Sobre nosotros» en Google Sites -->
        <a href="#" target="_top" class="btn-nav btn-nav-outline">
          &larr; Volver a Sobre nosotros
        </a>

        <!-- TODO: reemplazar por la URL de la página «Inicio» en Google Sites -->
        <a href="#" target="_top" class="btn-nav btn-nav-solid">
          Volver a Inicio &rarr;
        </a>
      </nav>
    </main>

${SITE_FOOTER_HTML}

  </div>

  <script>
    function enviarMensajeMailto(event) {
      event.preventDefault();
      var nombre = document.getElementById('nombre').value;
      var asunto = document.getElementById('asunto').value;
      var mensaje = document.getElementById('mensaje').value;

      // TODO: reemplazar [COMPLETAR] por la dirección de email oficial
      var emailDestino = "[COMPLETAR]";

      var subjectEncoded = encodeURIComponent("[" + asunto + "] Contacto de " + nombre);
      var bodyEncoded = encodeURIComponent("Nombre: " + nombre + "\\n\\nMensaje:\\n" + mensaje);

      window.location.href = "mailto:" + emailDestino + "?subject=" + subjectEncoded + "&body=" + bodyEncoded;
    }
  </script>

</body>
</html>`,
  },
];
