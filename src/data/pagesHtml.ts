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

    .footer-bottom a {
      color: var(--celeste);
      text-decoration: none;
      font-weight: 600;
    }

    .footer-bottom a:hover {
      text-decoration: underline;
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
            Buenos Aires, Argentina
          </p>
        </div>

        <div>
          <div class="footer-redes-titulo">Seguinos fuera de la web y la revista</div>
          <div class="footer-social-grid">
            <a href="https://www.instagram.com/scoutear_revista/" target="_blank" rel="noopener" class="footer-social-link">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
              <span>Instagram</span>
            </a>

            <a href="https://www.youtube.com/channel/UCysdUHHjwsV3RuZhrVO3-cA" target="_blank" rel="noopener" class="footer-social-link">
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
        <span>Contacto editorial y comercial: <a href="mailto:revistascoutear@gmail.com">revistascoutear@gmail.com</a></span>
      </div>
    </footer>`;

interface SectionPublication {
  id: string;
  pageTag?: string;
  kicker?: string;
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
  prevPageId?: string;
  nextLabel?: string;
  nextTodo?: string;
  nextPageId?: string;
}): string {
  const prevLabel = options.prevLabel || '&larr; Volver a Inicio';
  const prevTodo = options.prevTodo || '<!-- TODO: reemplazar por la URL de la página «Inicio» en Google Sites -->';
  const prevPageId = options.prevPageId || 'inicio';
  const nextLabel = options.nextLabel || 'Ir a La edición &rarr;';
  const nextTodo = options.nextTodo || '<!-- TODO: reemplazar por la URL de la página «La edición» en Google Sites -->';
  const nextPageId = options.nextPageId || 'la-edicion';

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

      const kickerMarkup = pub.kicker
        ? `
            <div class="page-kicker">
              <span class="section-kicker">${pub.kicker}</span>
            </div>`
        : '';

      return `        <!-- TODO: Para sumar una nueva publicación en futuras ediciones, duplicá esta tarjeta .card-nota y su bloque .vista-articulo debajo -->
        <article class="card-nota" onclick="abrirNota('${pub.id}')">
          <div>${kickerMarkup}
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

    .cuerpo-texto p strong,
    .qa-respuesta strong {
      font-weight: 700;
      color: var(--azul-marino);
    }

    .recuadro-azul p strong {
      font-weight: 700;
      color: var(--blanco);
    }

    .inline-nota-link {
      color: var(--azul-medio);
      font-weight: 600;
      text-decoration: underline;
      text-underline-offset: 2px;
      text-decoration-thickness: 1.5px;
      transition: color 0.15s ease;
    }

    .inline-nota-link:hover {
      color: var(--azul-marino);
    }

    .recuadro-azul .inline-nota-link {
      color: var(--celeste);
    }

    .recuadro-azul .inline-nota-link:hover {
      color: var(--blanco);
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

    .recuadro-photo {
      width: 100%;
      margin: 0 0 16px 0;
    }

    .recuadro-photo-img {
      display: block;
      width: 100%;
      height: auto;
      border-radius: 3px;
    }

    .recuadro-bio {
      display: grid;
      grid-template-columns: 1fr;
      gap: 18px;
      align-items: start;
    }

    .recuadro-bio-media {
      margin: 0;
      width: 100%;
      border-radius: 3px;
      overflow: hidden;
    }

    .recuadro-bio-img {
      display: block;
      width: 100%;
      height: auto;
      border-radius: 3px;
    }

    .recuadro-bio-body {
      min-width: 0;
    }

    .prueba-num-badge {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 22px;
      height: 22px;
      margin-right: 8px;
      background-color: var(--celeste);
      color: var(--azul-marino);
      font-family: var(--fuente-titulo);
      font-size: 0.85rem;
      font-weight: 800;
      font-style: italic;
      line-height: 1;
      border-radius: 2px;
      vertical-align: 1px;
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

    .autor-nota {
      font-family: var(--fuente-titulo);
      font-size: 0.9rem;
      font-weight: 700;
      font-style: italic;
      text-transform: uppercase;
      letter-spacing: 0.6px;
      color: var(--azul-medio);
      margin-bottom: 18px;
    }

    .tabla-wrap {
      width: 100%;
      overflow-x: auto;
      margin: 20px 0 22px;
      border: 1px solid var(--borde-suave);
      border-radius: 4px;
    }

    .tabla-datos {
      width: 100%;
      border-collapse: collapse;
      font-size: 0.92rem;
      background-color: var(--blanco);
    }

    .tabla-datos th {
      background-color: var(--azul-marino);
      color: var(--blanco);
      font-family: var(--fuente-titulo);
      font-weight: 700;
      font-style: italic;
      text-transform: uppercase;
      letter-spacing: 0.4px;
      font-size: 0.8rem;
      text-align: left;
      padding: 10px 12px;
      white-space: nowrap;
    }

    .tabla-datos td {
      padding: 10px 12px;
      border-top: 1px solid var(--borde-suave);
      color: #212E3F;
      vertical-align: top;
    }

    .tabla-datos tbody tr:nth-child(even) td {
      background-color: #F7FAFD;
    }

    .tabla-datos tbody tr.fila-total td {
      background-color: #EBF2FA;
      font-weight: 700;
      color: var(--azul-marino);
    }

    .tabla-datos th.num,
    .tabla-datos td.num {
      text-align: center;
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
    }

    .nota-relacionada {
      display: flex;
      align-items: stretch;
      background-color: #F4F7FB;
      border: 1px solid var(--borde-suave);
      border-left: 4px solid var(--azul-medio);
      border-radius: 4px;
      overflow: hidden;
      margin: 22px 0;
      text-decoration: none;
      color: inherit;
      transition: border-color 0.15s ease, background-color 0.15s ease, box-shadow 0.15s ease;
    }

    .nota-relacionada:hover {
      border-color: var(--azul-medio);
      border-left-color: var(--azul-marino);
      background-color: #EDF3FA;
      box-shadow: 0 4px 12px rgba(15, 45, 92, 0.08);
    }

    .nota-relacionada-media {
      flex: 0 0 104px;
      display: block;
      overflow: hidden;
      background-color: #D9E5F2;
    }

    .nota-relacionada-img {
      width: 100%;
      height: 100%;
      min-height: 96px;
      object-fit: cover;
      display: block;
    }

    .nota-relacionada-body {
      flex: 1;
      min-width: 0;
      padding: 10px 12px;
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 4px;
    }

    .nota-relacionada-kicker {
      display: block;
      font-family: var(--fuente-titulo);
      font-size: 0.68rem;
      font-weight: 700;
      font-style: italic;
      text-transform: uppercase;
      letter-spacing: 0.6px;
      color: var(--azul-medio);
      line-height: 1.15;
    }

    .nota-relacionada-titulo {
      display: block;
      font-family: var(--fuente-titulo);
      font-size: 0.94rem;
      font-weight: 700;
      font-style: italic;
      color: var(--azul-marino);
      line-height: 1.18;
    }

    .nota-relacionada:hover .nota-relacionada-titulo {
      color: var(--azul-medio);
      text-decoration: underline;
    }

    .nota-relacionada-bajada {
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
      font-size: 0.82rem;
      line-height: 1.35;
      color: #4A5A70;
      margin-top: 2px;
    }

    .balance-mercado {
      background-color: #F8FAFD;
      border: 1px solid var(--borde-suave);
      border-radius: 4px;
      padding: 18px 16px;
      margin: 22px 0;
    }

    .balance-resumen {
      display: grid;
      grid-template-columns: 1fr;
      gap: 10px;
      margin-bottom: 18px;
    }

    .balance-kpi {
      background-color: var(--blanco);
      border: 1px solid var(--borde-suave);
      border-radius: 3px;
      padding: 10px 12px;
    }

    .balance-kpi.ventas {
      border-left: 4px solid var(--azul-marino);
    }

    .balance-kpi.fichajes {
      border-left: 4px solid var(--celeste);
    }

    .balance-kpi-label {
      font-family: var(--fuente-titulo);
      font-size: 0.78rem;
      font-weight: 700;
      font-style: italic;
      text-transform: uppercase;
      letter-spacing: 0.6px;
      color: var(--azul-medio);
    }

    .balance-kpi-val {
      font-family: var(--fuente-titulo);
      font-size: 1.32rem;
      font-weight: 700;
      font-style: italic;
      color: var(--azul-marino);
      line-height: 1.2;
      margin-top: 2px;
    }

    .balance-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 20px;
    }

    .balance-col-titulo {
      font-family: var(--fuente-titulo);
      font-size: 1.02rem;
      font-weight: 700;
      font-style: italic;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      color: var(--azul-marino);
      padding-bottom: 6px;
      margin-top: 0 !important;
      margin-bottom: 12px !important;
      border-bottom: 2px solid var(--borde-suave);
    }

    .balance-lista {
      display: flex;
      flex-direction: column;
      gap: 9px;
    }

    .balance-fila {
      font-size: 0.88rem;
    }

    .balance-fila-top {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 8px;
      margin-bottom: 3px;
    }

    .balance-jugador {
      font-weight: 700;
      color: var(--texto-oscuro);
    }

    .balance-detalle {
      font-weight: 400;
      font-size: 0.8rem;
      color: #53657B;
    }

    .balance-monto {
      font-family: var(--fuente-titulo);
      font-weight: 700;
      font-size: 0.88rem;
      color: var(--azul-marino);
      white-space: nowrap;
      font-variant-numeric: tabular-nums;
    }

    .balance-track {
      width: 100%;
      height: 7px;
      background-color: #E2ECF6;
      border-radius: 2px;
      overflow: hidden;
    }

    .balance-bar-ventas {
      height: 100%;
      background-color: var(--azul-marino);
      border-radius: 2px;
    }

    .balance-bar-fichajes {
      height: 100%;
      background-color: var(--azul-medio);
      border-radius: 2px;
    }

    .reel-embed-card {
      max-width: 380px;
      margin: 24px auto;
      background-color: #F4F7FB;
      border: 1px solid var(--borde-suave);
      border-top: 3px solid var(--azul-medio);
      border-radius: 4px;
      overflow: hidden;
      box-shadow: 0 4px 12px rgba(15, 45, 92, 0.08);
    }

    .reel-embed-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 10px 14px;
      background-color: var(--azul-marino);
      color: var(--blanco);
    }

    .reel-embed-kicker {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-family: var(--fuente-titulo);
      font-size: 0.78rem;
      font-weight: 700;
      font-style: italic;
      text-transform: uppercase;
      letter-spacing: 1px;
      color: var(--celeste);
    }

    .reel-embed-account {
      font-size: 0.78rem;
      font-weight: 600;
      color: #DCEAF7;
    }

    .reel-embed-frame-wrap {
      width: 100%;
      background-color: var(--blanco);
    }

    .reel-embed-iframe {
      display: block;
      width: 100%;
      height: 540px;
      border: 0;
      background-color: var(--blanco);
    }

    .reel-embed-footer {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 10px 14px;
      background-color: #F4F7FB;
      border-top: 1px solid var(--borde-suave);
    }

    .reel-embed-link {
      font-family: var(--fuente-titulo);
      font-size: 0.84rem;
      font-weight: 700;
      font-style: italic;
      text-transform: uppercase;
      letter-spacing: 0.6px;
      color: var(--azul-marino);
      text-decoration: none;
    }

    .reel-embed-link:hover {
      color: var(--azul-medio);
      text-decoration: underline;
    }

    .video-embed-card {
      max-width: 100%;
      margin: 24px 0;
      background-color: #F4F7FB;
      border: 1px solid var(--borde-suave);
      border-top: 3px solid var(--azul-medio);
      border-radius: 4px;
      overflow: hidden;
      box-shadow: 0 4px 12px rgba(15, 45, 92, 0.08);
    }

    .video-embed-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 10px 14px;
      background-color: var(--azul-marino);
      color: var(--blanco);
    }

    .video-embed-kicker {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-family: var(--fuente-titulo);
      font-size: 0.78rem;
      font-weight: 700;
      font-style: italic;
      text-transform: uppercase;
      letter-spacing: 1px;
      color: var(--celeste);
    }

    .video-embed-tag {
      font-size: 0.78rem;
      font-weight: 600;
      color: #DCEAF7;
    }

    .video-embed-ratio {
      position: relative;
      width: 100%;
      aspect-ratio: 16 / 9;
      background-color: #081B38;
    }

    .video-embed-iframe {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      border: 0;
      display: block;
    }

    .video-embed-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 8px;
      padding: 10px 14px;
      background-color: #F4F7FB;
      border-top: 1px solid var(--borde-suave);
    }

    .video-embed-caption {
      font-size: 0.84rem;
      color: #4A5B70;
      line-height: 1.35;
    }

    .video-embed-link {
      font-family: var(--fuente-titulo);
      font-size: 0.84rem;
      font-weight: 700;
      font-style: italic;
      text-transform: uppercase;
      letter-spacing: 0.6px;
      color: var(--azul-marino);
      text-decoration: none;
      white-space: nowrap;
    }

    .video-embed-link:hover {
      color: var(--azul-medio);
      text-decoration: underline;
    }

    .tweet-embed-card {
      max-width: 550px;
      margin: 24px auto;
      background-color: #F4F7FB;
      border: 1px solid var(--borde-suave);
      border-top: 3px solid var(--azul-medio);
      border-radius: 4px;
      overflow: hidden;
      box-shadow: 0 4px 12px rgba(15, 45, 92, 0.08);
    }

    .tweet-embed-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 10px 14px;
      background-color: var(--azul-marino);
      color: var(--blanco);
    }

    .tweet-embed-kicker {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-family: var(--fuente-titulo);
      font-size: 0.78rem;
      font-weight: 700;
      font-style: italic;
      text-transform: uppercase;
      letter-spacing: 1px;
      color: var(--celeste);
    }

    .tweet-embed-account {
      font-size: 0.78rem;
      font-weight: 600;
      color: #DCEAF7;
    }

    .tweet-embed-frame-wrap {
      width: 100%;
      background-color: var(--blanco);
    }

    .tweet-embed-iframe {
      display: block;
      width: 100%;
      height: 500px;
      border: 0;
      background-color: var(--blanco);
    }

    .tweet-embed-footer {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 10px 14px;
      background-color: #F4F7FB;
      border-top: 1px solid var(--borde-suave);
    }

    .tweet-embed-link {
      font-family: var(--fuente-titulo);
      font-size: 0.84rem;
      font-weight: 700;
      font-style: italic;
      text-transform: uppercase;
      letter-spacing: 0.6px;
      color: var(--azul-marino);
      text-decoration: none;
    }

    .tweet-embed-link:hover {
      color: var(--azul-medio);
      text-decoration: underline;
    }

    .tweet-embed-grid {
      display: flex;
      gap: 14px;
      margin: 24px 0;
      overflow-x: auto;
      scroll-snap-type: x mandatory;
      -webkit-overflow-scrolling: touch;
      padding-bottom: 10px;
      scrollbar-width: thin;
      scrollbar-color: var(--azul-medio) #E2ECF6;
    }

    .tweet-embed-grid::-webkit-scrollbar {
      height: 6px;
    }

    .tweet-embed-grid::-webkit-scrollbar-track {
      background: #E2ECF6;
      border-radius: 3px;
    }

    .tweet-embed-grid::-webkit-scrollbar-thumb {
      background: var(--azul-medio);
      border-radius: 3px;
    }

    .tweet-embed-grid .tweet-embed-card {
      flex: 0 0 86%;
      min-width: 260px;
      max-width: 100%;
      width: auto;
      margin: 0;
      scroll-snap-align: start;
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
      .balance-resumen {
        grid-template-columns: repeat(2, 1fr);
      }
      .balance-grid {
        grid-template-columns: repeat(2, 1fr);
      }
      .nota-relacionada-media {
        flex: 0 0 184px;
      }
      .nota-relacionada-img {
        min-height: 118px;
      }
      .nota-relacionada-body {
        padding: 12px 16px;
        gap: 5px;
      }
      .nota-relacionada-kicker {
        font-size: 0.72rem;
      }
      .nota-relacionada-titulo {
        font-size: 1.08rem;
      }
      .nota-relacionada-bajada {
        -webkit-line-clamp: 3;
        font-size: 0.88rem;
        line-height: 1.4;
      }
      .reel-embed-iframe {
        height: 600px;
      }
      .recuadro-bio {
        grid-template-columns: 270px 1fr;
        gap: 20px;
        align-items: stretch;
      }
      .recuadro-bio-media {
        position: relative;
        height: 100%;
        min-height: 410px;
      }
      .recuadro-bio-img {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: center;
      }
      .tweet-embed-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 16px;
        align-items: stretch;
        overflow-x: visible;
        scroll-snap-type: none;
        padding-bottom: 0;
      }
      .tweet-embed-grid .tweet-embed-card {
        flex: initial;
        min-width: 0;
        width: 100%;
      }
    }

    @media (min-width: 900px) {
      .grid-cards {
        grid-template-columns: repeat(3, 1fr);
      }
      .titulo-nota-full {
        width: 100%;
        max-width: none;
        text-wrap: pretty;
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
      <a href="#" class="btn-nav btn-nav-outline" data-page="${prevPageId}">
        ${prevLabel}
      </a>

      ${nextTodo}
      <a href="#" class="btn-nav btn-nav-solid" data-page="${nextPageId}">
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
      font-size: clamp(0.68rem, 3.1vw, 0.74rem);
      font-weight: 400;
      line-height: 1.35;
      letter-spacing: 0.1px;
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
        <a href="/assets/aistudio/BOCCHICCHIO_-_REVISTA_20261105_084940_0000_eee5918c.pdf" download="SCOUTEAR-Edicion-Noviembre-2026.pdf" target="_blank" rel="noopener" class="btn-descarga">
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
        <h2>Matías Sarue sería el reemplazo de Javier Wainer como Secretario Técnico de&nbsp;Racing</h2>
        <p class="nota-reciente-bajada">
          Tras un 2026 marcado por la crisis deportiva, la dirigencia de Diego Milito busca acompañar la llegada de Guillermo Barros Schelotto con más cambios en el área de&nbsp;fútbol.
        </p>
        <div class="nota-reciente-media">
          <!-- TODO: al pegar en Google Sites, si la foto no carga con ruta relativa, reemplazá src por la URL pública de la imagen -->
          <img src="/assets/aistudio/2HZD3PUMXMAAg3ZV_60e499a7.jpeg" alt="Matías Sarue con la Copa Sudamericana y la Recopa Sudamericana en el estadio de Lanús" class="nota-reciente-img">
        </div>
        <div>
          <a href="#" class="btn-leer-nota" data-page="mercado-de-pases" data-nota="nota-1">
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
              <a href="#" class="btn-leer-nota" data-page="notas-de-tapa" data-nota="nota-1">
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
              <a href="#" class="btn-leer-nota" data-page="entrevistas" data-nota="nota-1">Leer entrevista &rarr;</a>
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
              <a href="#" class="btn-leer-nota" data-page="cronicas" data-nota="nota-1">Leer crónica &rarr;</a>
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
              <a href="#" class="btn-leer-nota" data-page="columnas-de-opinion" data-nota="nota-1">Leer columna de opinión &rarr;</a>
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
              <a href="#" class="btn-leer-nota" data-page="la-historia-detras-de" data-nota="nota-1">Leer nota completa &rarr;</a>
            </div>
          </article>

          <!-- Tarjeta 5: Mercado de pases (Matías Sarue / Racing) -->
          <article class="card-nota">
            <div>
              <div class="page-kicker">
                <span class="section-kicker">MERCADO DE PASES</span>
              </div>
              <h3>Matías Sarue sería el reemplazo de Javier Wainer como Secretario Técnico de&nbsp;Racing</h3>
              <div class="card-nota-media card-nota-media-plain">
                <!-- TODO: al pegar en Google Sites, si la foto no carga con ruta relativa, reemplazá src por la URL pública de la imagen -->
                <img src="/assets/aistudio/2HZD3PUMXMAAg3ZV_60e499a7.jpeg" alt="Matías Sarue con la Copa Sudamericana y la Recopa Sudamericana en el estadio de Lanús" class="card-nota-img" style="object-position: center 22%;">
              </div>
              <p>
                Tras un 2026 marcado por la crisis deportiva, la dirigencia de Diego Milito busca acompañar la llegada de Guillermo Barros Schelotto con más cambios en el área de&nbsp;fútbol.
              </p>
            </div>
            <div class="card-footer">
              <a href="#" class="btn-leer-nota" data-page="mercado-de-pases" data-nota="nota-1">Leer nota completa &rarr;</a>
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
              <a href="#" class="btn-leer-nota" data-page="como-scoutea" data-nota="nota-1">Leer nota completa &rarr;</a>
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
              <a href="#" class="btn-ver-nota" data-page="notas-de-tapa" data-nota="nota-1">Leer nota en la web &rarr;</a>
            </article>

            <!-- 2. ENTREVISTA -->
            <article class="item-sumario">
              <div class="item-kicker">
                <span class="section-kicker">ENTREVISTA</span>
              </div>
              <h2 class="item-titulo">
                De Montevideo a Bournemouth: el camino de Francisco Lorenzo para ser scout en la Premier League
              </h2>
              <a href="#" class="btn-ver-nota" data-page="entrevistas" data-nota="nota-1">Leer entrevista en la web &rarr;</a>
            </article>

            <!-- 3. CRÓNICA -->
            <article class="item-sumario">
              <div class="item-kicker">
                <span class="section-kicker">CRÓNICA</span>
              </div>
              <h2 class="item-titulo">
                La fábrica de futbolistas de Vélez compensa con sus ventas el déficit operativo del club
              </h2>
              <a href="#" class="btn-ver-nota" data-page="cronicas" data-nota="nota-1">Leer crónica en la web &rarr;</a>
            </article>

            <!-- 4. COLUMNA DE OPINIÓN -->
            <article class="item-sumario">
              <div class="item-kicker">
                <span class="section-kicker">COLUMNA DE OPINIÓN</span>
              </div>
              <h2 class="item-titulo">
                Los clubes argentinos deberían invertir en scouting para tener éxito en los mercados de pases
              </h2>
              <a href="#" class="btn-ver-nota" data-page="columnas-de-opinion" data-nota="nota-1">Leer columna en la web &rarr;</a>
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
        <a href="#" class="btn-nav btn-nav-outline" data-page="inicio">
          &larr; Volver a Inicio
        </a>

        <a href="#" class="btn-nav btn-nav-solid" data-page="notas-de-tapa">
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
      prevPageId: 'inicio',
      nextLabel: 'Ir a Entrevistas &rarr;',
      nextPageId: 'entrevistas',
      publications: [
        {
          id: 'nota-1',
          pageTag: 'Pág. 4',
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
              Gabriel Chaves, <em>scout</em> de Malmö FF, junto a Jaime Segura, ex-<em>Technical Director</em> de Malmö FF.
            </figcaption>
          </figure>

          <p>
            La historia de Chaves comenzó en <strong>abril de 2023</strong> cuando llegó a Dinamarca con una visa <em>Working Holiday</em>, una amiga de hace años como único contacto y ganas de vivir una experiencia diferente. Trabajó en un hotel, conoció gente y, cuando la visa terminó, pasó cuatro meses en Italia tramitando su ciudadanía. Apenas pudo, volvió a la capital danesa ya que le había gustado la ciudad.
          </p>

          <p>
            En Argentina se formó mediante cursos de videoanálisis y <em>scouting</em>, solo por un interés personal. Pero, según cuenta, <strong>"lejos de casa, uno se desinhibe"</strong>. Entonces, quiso hacer el curso de entrenador de la UEFA, pero el trámite dependía de la federación local y era únicamente en danés, así que realizó el de CONMEBOL y, tras un año de estudio, sumó pasantías en un club danés.
          </p>

          <figure class="reel-embed-card" aria-label="Reel de Instagram de SCOUTEAR">
            <div class="reel-embed-header">
              <span class="reel-embed-kicker">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
                REEL DE INSTAGRAM
              </span>
              <span class="reel-embed-account">@scoutear_revista</span>
            </div>
            <div class="reel-embed-frame-wrap">
              <iframe
                src="https://www.instagram.com/reel/DgwICqjgShy/embed/"
                title="Reel de Instagram de SCOUTEAR - Nota de tapa"
                class="reel-embed-iframe"
                loading="lazy"
                allowfullscreen
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
              ></iframe>
            </div>
            <figcaption class="reel-embed-footer">
              <a
                href="https://www.instagram.com/reel/DgwICqjgShy/?utm_source=ig_web_button_share_sheet&fqnt=MzRlODBiNWFlZA=="
                target="_blank"
                rel="noopener noreferrer"
                class="reel-embed-link"
              >
                Abrir Reel en Instagram &rarr;
              </a>
            </figcaption>
          </figure>

          <p>
            Mientras tanto, ayudaba desde la distancia al club de su pueblo, que jugaba el Torneo Federal Amateur con un cuerpo técnico desbordado. Chaves conseguía videos de rivales, los analizaba y armaba compilados de jugadores, <strong>sin pedir nada a cambio</strong>. El equipo perdió la final por el ascenso, pero al día siguiente lo llamó un miembro del cuerpo técnico de un Gimnasia de Chivilcoy, que había ascendido por otra zona a la tercera división, para pedirle referencias de algunos futbolistas. Ficharon a dos de ellos y uno fue posteriormente vendido a Güemes, de la segunda categoría.
          </p>

          <p>
            Ese gesto desinteresado dio inicio a la cadena que terminó con Chaves como <em>scout</em> del Malmö. El primer paso fue ese contacto con el integrante del cuerpo técnico del equipo del interior de la Provincia de Buenos Aires. Al haber coincidido en distintos cursos previamente, ya se conocían. Además, Gabriel había trabajado en Copenhague con su tío, en un hotel. Conforme con el resultado, ese contacto le propuso devolverle el favor al ayudarlo a <strong>pactar una reunión con Jaime Segura</strong>, un nombre al que Gabriel había intentado contactar, sin éxito, mediante LinkedIn.
          </p>

          <figure class="photo-figure-plain">
            <img src="/assets/aistudio/BB240206MA158_531be213.jpg" alt="Jaime Segura, ex-coordinador de scouting y director deportivo de Malmö FF" class="photo-img">
            <figcaption class="epigrafe">
              Jaime Segura fue coordinador de <em>scouting</em> y director deportivo en el club sueco.
            </figcaption>
          </figure>

          <p>
            La reunión duró media hora. Segura, <em>Technical Director</em> de Malmö en aquel momento, le preguntó por qué vivía en Dinamarca y qué estaba haciendo. Lamentablemente, le informó que no tenía nada para ofrecerle, pero que estaba bueno saber de él. Le dijo que le escribiera en caso de necesitarlo, incluso para ir a un partido, y que le avisaría cuando se abriera un puesto en el club. Más de un año después, un correo de <strong>Jeffrey Aubynn</strong>, quien es hoy su jefe, lo invitaba a aplicar.
          </p>

          <!-- RECUADRO AZUL MARINO: Los cuatro meses de pruebas -->
          <div class="recuadro-azul">
            <h3 class="recuadro-titulo">Los cuatro meses de pruebas en el proceso de selección como <em>scout</em> en Malmö</h3>
            <p>
              El proceso se extendió de <strong>marzo a julio</strong> e incluyó tres <em>tests</em> y reuniones por videollamada.
            </p>
            <p>
              <span class="prueba-num-badge" aria-label="Prueba 1">1</span>El primero consistió en ver un partido de la primera división de Noruega y <strong>elegir un jugador para fichar, uno para seguir observando y uno para descartar</strong>. Cada postulante debía imaginar un escenario donde Malmö tuviera una necesidad específica para justificar sus decisiones. Chaves logró prepararlo en dos o tres días, pero la incertidumbre por la espera de una respuesta se extendió durante dos semanas.
            </p>
            <p>
              <span class="prueba-num-badge" aria-label="Prueba 2">2</span>Para la siguiente prueba, la consigna fue la misma, pero en este caso el club les compartió <strong>tres fragmentos de 40 minutos</strong> de partidos de la segunda división sueca, la segunda danesa y la primera de Países Bajos.
            </p>
            <p>
              En la reunión, quien hoy es su jefe, preguntó por sus elecciones y le explicó en detalle el funcionamiento de la <strong>estructura interna del club</strong>. Gabriel se entusiasmó ya que vio ese acercamiento como una señal de que estaba cerca de ganarse su lugar. Pero faltaba un último <em>test</em>.
            </p>
            <p>
              <span class="prueba-num-badge" aria-label="Prueba 3">3</span>La última evaluación consistió en encontrar un <strong>delantero de hasta €2.000.000</strong> en Transfermarkt y argumentar por qué el Malmö debería ficharlo. Chaves consiguió los clips del futbolista por medio de un amigo con acceso a la plataforma Wyscout.
            </p>
            <p>
              Finalmente, con la temporada por empezar, el <em>scout</em> argentino tenía otra oferta sobre la mesa y seguía esperando una respuesta. Por lo que envió un correo exigiendo que le informen si iba a ser contratado o no. Uno o dos días después <strong>le confirmaron la contratación</strong>. El cordobés admite que el proceso fue lento y por momentos desmotivante, pero Malmö era su objetivo desde el principio.
            </p>
          </div>

          <p>
            En su trabajo actual, Chaves cubre el <strong>fútbol danés</strong> y, una vez por semana, se reúnen por videollamada con un compañero chileno que vive en Malmö, un ojeador egipcio de más experiencia y su jefe, que coordina los distintos departamentos.
          </p>

          <p>
            El club descarga los partidos de primera, segunda y sub-19 danesa cada lunes y los sube a una nube. Los <em>scouts</em> se reparten qué ver para <strong>no repetir equipos ni sesgarse</strong>. Gabriel sintoniza el partido en una pantalla y en la otra rellena un documento estructurado donde anota sus observaciones. Luego lo pasa en limpio en español y lo traduce al inglés con sus propias palabras para finalmente exponerlo frente a su jefe.
          </p>

          <p>
            No tiene acceso a Wyscout, por lo que usa FotMob para analizar resultados o estadísticas y Transfermarkt para consultar edad, trayectoria y datos generales. En resumen, describe a su trabajo como una tarea donde <strong>el análisis es subjetivo</strong> y cree que lo que el club espera de su rol no son métodos complejos ni conclusiones grandilocuentes.
          </p>

          <figure class="photo-figure-plain">
            <img src="/assets/aistudio/1392_90_de05decb.webp" alt="Jeffrey Aubynn, jefe de scouting de Malmö FF" class="photo-img">
            <figcaption class="epigrafe">
              El actual jefe de <em>scouting</em> del club es el exfutbolista sueco Jeffrey Aubynn.
            </figcaption>
          </figure>

          <p>
            La guía con la que trabajan es un PDF que indica el perfil que el Malmö busca por cada posición. Esto contempla tanto las condiciones indispensables como los valores agregados. En su primera semana, Chaves presentó un informe de jugadores del Midtjylland y, luego de 20 minutos de exposición, su jefe lo frenó, para explicarle que el club nunca podría fichar a esos futbolistas. Entonces entendió que hay que <strong>cruzar el perfil con edad, contrato y precio</strong>, ya que Malmö apunta a jugadores de equipos medianos o chicos de las primeras divisiones del fútbol nórdico.
          </p>

          <p>
            Además, por iniciativa propia, conoció el <strong><em>scouting</em> presencial</strong> al asistir a dos partidos en Copenhague, con acreditación de Malmö. No solo pudo conocer colegas, sino que también pudo profundizar en su trabajo al observar cómo reacciona un jugador cuando un compañero no le da un pase, cómo entra en calor y cómo se relaciona con la gente.
          </p>

          <figure class="reel-embed-card" aria-label="Reel de Instagram de Gabriel Chaves sobre scouting presencial">
            <div class="reel-embed-header">
              <span class="reel-embed-kicker">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
                REEL DE INSTAGRAM
              </span>
              <span class="reel-embed-account">Gabriel Chaves</span>
            </div>
            <div class="reel-embed-frame-wrap">
              <iframe
                src="https://www.instagram.com/reel/DdUU4X7qERk/embed/"
                title="Reel de Instagram de Gabriel Chaves - Scouting presencial"
                class="reel-embed-iframe"
                loading="lazy"
                allowfullscreen
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
              ></iframe>
            </div>
            <figcaption class="reel-embed-footer">
              <a
                href="https://www.instagram.com/reel/DdUU4X7qERk/?utm_source=ig_web_button_share_sheet&dmpr=MzRlODBiNWFlZA=="
                target="_blank"
                rel="noopener noreferrer"
                class="reel-embed-link"
              >
                Abrir Reel en Instagram &rarr;
              </a>
            </figcaption>
          </figure>

          <p>
            En cambio, la ventaja que identifica de sus jornadas como <em>scout</em> desde su casa es que tiene la facilidad de <strong>pausar, volver atrás y ver hasta tres partidos en una noche</strong>.
          </p>

          <p>
            Un caso concreto de la producción de Chaves en el club sueco surgió cuando estaba mirando un partido del Brøndby e identificó a un extremo del Silkeborg que llamó su atención. Tras elevar el reporte inicial, su jefe le asignó la revisión a su compañero con mayor antigüedad para obtener un segundo filtro. Luego de validar el perfil, el responsable de <em>scouting</em> decidió avanzar con el seguimiento presencial y viajó hasta la ciudad de Aarhus para observar al futbolista, <strong>que ese día marcó un gol</strong>.
          </p>

          <figure class="video-embed-card" aria-label="Entrevista completa en YouTube con Gabriel Chaves">
            <div class="video-embed-header">
              <span class="video-embed-kicker">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
                YOUTUBE · ENTREVISTA COMPLETA
              </span>
              <span class="video-embed-tag">Gabriel Chaves</span>
            </div>
            <div class="video-embed-ratio">
              <iframe
                src="https://www.youtube.com/embed/1ynooufsLr8?rel=0"
                title="Entrevista completa con Gabriel Chaves - SCOUTEAR"
                class="video-embed-iframe"
                loading="lazy"
                referrerpolicy="strict-origin-when-cross-origin"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowfullscreen
              ></iframe>
            </div>
            <figcaption class="video-embed-footer">
              <span class="video-embed-caption">Entrevista completa con Gabriel Chaves, scout de Malmö FF.</span>
              <a
                href="https://youtu.be/1ynooufsLr8?si=XJ46sovlG1APt6Lq"
                target="_blank"
                rel="noopener noreferrer"
                class="video-embed-link"
              >
                Ver en YouTube &rarr;
              </a>
            </figcaption>
          </figure>

          <p>
            En cuanto a los efectos de las múltiples <strong>diferencias culturales</strong> que trabajar para un club escandinavo, Chaves admitió que habla poco con su jefe, a quien imagina saturado por la cantidad de ligas a cargo. A diferencia de otros países, en Suecia no responden inmediatamente por WhatsApp ya que ese lugar lo ocupan los mensajes de texto y las llamadas. Con su compañero chileno la relación es más cercana y comparten partidos de Copa Libertadores y Sudamericana. En caso de tener una duda, primero consulta con él por la comodidad de hablar el mismo idioma y la interacción sin demoras.
          </p>

          <p>
            A la hora de representar a un escandinavo, Gabriel lo describe como alguien reservado que establece barreras. Tanto en Malmö como en su anterior paso por la academia FA2000, notó que los clubes valoran la diversidad cultural, pero eso no cambia su forma de ser. Le sucedió en ambas instituciones que información importante para su trabajo no llegaba si él no iba a buscarla. En consecuencia, plantea que <strong>la clave es preguntar, repreguntar y estar seguro de no perderte de nada</strong>. Aunque dice que no influye en su trabajo, Chaves todavía no conoce a otros hispanohablantes que trabajen en el club y admite que le gustaría que hubiera más integración.
          </p>

          <figure class="reel-embed-card" aria-label="Reel de Instagram de Gabriel Chaves sobre su experiencia en Malmö">
            <div class="reel-embed-header">
              <span class="reel-embed-kicker">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
                REEL DE INSTAGRAM
              </span>
              <span class="reel-embed-account">Gabriel Chaves</span>
            </div>
            <div class="reel-embed-frame-wrap">
              <iframe
                src="https://www.instagram.com/p/DXeVjjTAleQ/embed/"
                title="Reel de Instagram de Gabriel Chaves"
                class="reel-embed-iframe"
                loading="lazy"
                allowfullscreen
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
              ></iframe>
            </div>
            <figcaption class="reel-embed-footer">
              <a
                href="https://www.instagram.com/p/DXeVjjTAleQ/?utm_source=ig_web_button_share_sheet&cnvx=MzRlODBiNWFlZA=="
                target="_blank"
                rel="noopener noreferrer"
                class="reel-embed-link"
              >
                Abrir Reel en Instagram &rarr;
              </a>
            </figcaption>
          </figure>

          <p>
            Alrededor de este tipo de profesiones hay una pregunta muy repetida en la industria del fútbol: <strong>¿Es posible vivir de esto?</strong> Gabriel complementa el <em>scouting</em> con su trabajo en un hotel de Copenhague, al igual que su compañero chileno que combina con estudios y otro trabajo, y el ojeador egipcio, que tiene experiencia con agencias de representantes. Tal como es el caso de los <em>scouts</em> de Malmö, muchos de sus colegas suman trabajos <em>freelance</em> o para agencias. También, hay otros rubros profesionales que están ganando terreno en el deporte, como los analistas de datos.
          </p>

          <p>
            En concreto, <strong>Rodrigo Cumbraos</strong> es un joven gallego que trabaja desde 2024 en Driblab, una empresa de <em>big data</em> aplicada al fútbol, y conoce muy bien al ojeador argentino desde una oportunidad cuando coincidieron en Cracovia, Polonia. Cumbraos aporta que el cordobés es una persona simpática y amena.
          </p>

          <p>
            Chaves explica que quienes entraron cuando el campo recién se abría pudieron conseguir puestos de tiempo completo. Hoy, en cambio, <strong>hay un embudo de gente intentando entrar</strong> y conseguir un lugar no es sencillo, sobre todo para quienes no hablan el idioma del país ni el del club para el que trabajan.
          </p>

          <p>
            A su vez, se percibe un ecosistema que invierte. En Dinamarca, hasta en clubes de barrio tienen <strong>cámaras que siguen automáticamente la pelota durante el partido</strong>. La sofisticación del fútbol amateur y formativo en Escandinavia colaboró con el crecimiento de las principales ligas de la región.
          </p>

          <figure class="reel-embed-card" aria-label="Reel de Instagram de SCOUTEAR sobre el fútbol escandinavo">
            <div class="reel-embed-header">
              <span class="reel-embed-kicker">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
                REEL DE INSTAGRAM
              </span>
              <span class="reel-embed-account">@scoutear_revista</span>
            </div>
            <div class="reel-embed-frame-wrap">
              <iframe
                src="https://www.instagram.com/reel/DgwWgDQhCBt/embed/"
                title="Reel de Instagram de SCOUTEAR - Fútbol escandinavo"
                class="reel-embed-iframe"
                loading="lazy"
                allowfullscreen
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
              ></iframe>
            </div>
            <figcaption class="reel-embed-footer">
              <a
                href="https://www.instagram.com/reel/DgwWgDQhCBt/?utm_source=ig_web_button_share_sheet&jplx=MzRlODBiNWFlZA=="
                target="_blank"
                rel="noopener noreferrer"
                class="reel-embed-link"
              >
                Abrir Reel en Instagram &rarr;
              </a>
            </figcaption>
          </figure>

          <p>
            Tommy Söderström, jefe de la academia del club sueco Brommapojkarna, dijo que <strong>los mejores equipos de Suecia tienen un nivel similar al de la segunda división inglesa</strong>. Cuando Jaime Segura fue consultado sobre esta comparación, la consideró justa y atinada. El ex-<em>scout</em> de Häcken cree que hay ciertos equipos y temporadas de la liga sueca con un nivel competitivo comparable al de ese torneo o incluso al de los equipos que se ubican en la parte baja de la tabla de la Premier League.
          </p>

          <p>
            Según Segura, ese nivel no pasa inadvertido. Comentó que cuando trabajaba en Malmö, recibían a muchos <em>scouts</em> ya que los clubes de las grandes ligas europeas ponen cada vez más atención en sus jugadores. La razón es que el futbolista de la región suele tener una <strong>mentalidad apta para el alto rendimiento</strong> y capacidad para adaptarse a contextos muy diversos.
          </p>

          <figure class="video-embed-card" aria-label="Video en YouTube relacionado con la nota de tapa">
            <div class="video-embed-header">
              <span class="video-embed-kicker">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
                YOUTUBE · VIDEO
              </span>
              <span class="video-embed-tag">SCOUTEAR</span>
            </div>
            <div class="video-embed-ratio">
              <iframe
                src="https://www.youtube.com/embed/GeeU-0MYxt4?rel=0"
                title="Video de YouTube - Nota de tapa SCOUTEAR"
                class="video-embed-iframe"
                loading="lazy"
                referrerpolicy="strict-origin-when-cross-origin"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowfullscreen
              ></iframe>
            </div>
            <figcaption class="video-embed-footer">
              <span class="video-embed-caption">Material audiovisual complementario sobre el fútbol escandinavo.</span>
              <a
                href="https://youtu.be/GeeU-0MYxt4?si=r7p85yaM6RdEYjMo"
                target="_blank"
                rel="noopener noreferrer"
                class="video-embed-link"
              >
                Ver en YouTube &rarr;
              </a>
            </figcaption>
          </figure>

          <p>
            En definitiva, el fútbol sueco exige a los <em>scouts</em>, al igual que a los jugadores, un nivel acorde al de la 19ª mejor liga de Europa según la UEFA y una familiarización con la cultura del país. Para aquel que pueda habituarse a sus formas y costumbres, <strong>Suecia es una gran oportunidad</strong> para trabajar en instituciones con muchas áreas profesionales y espacios para que los extranjeros aporten su conocimiento y pasión por el fútbol.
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
      prevPageId: 'inicio',
      nextLabel: 'Ir a Crónicas &rarr;',
      nextPageId: 'cronicas',
      publications: [
        {
          id: 'nota-1',
          pageTag: 'Pág. 8',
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

        <h2 class="titulo-nota titulo-nota-full">De Montevideo a Bournemouth: el camino de Francisco Lorenzo para ser scout en la Premier&nbsp;League</h2>

        <div class="bajada-nota">
          Durante su estadía en el club inglés, los <em>Cherries</em> pagaron €35 millones por Rayan al Vasco da Gama y ficharon a Julio Soler, el lateral izquierdo de Lanús.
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
            <strong>Francisco Lorenzo</strong> siempre quiso trabajar en el fútbol, pero a los 18 años las opciones parecían reducirse a ser futbolista o entrenador. El <em>scouting</em> y el análisis de datos todavía no eran una salida laboral visible. Con formación en ingeniería, conocimientos estadísticos por encima del promedio y buen nivel de inglés, vio en una vacante de Opta Sports en Montevideo una puerta de entrada posible. Era 2014 y la empresa de origen inglés empezaba a crecer. No tenía la certeza de que iba a poder hacer todo lo que vino después, pero sí la confianza de que por ahí podía generar su propio camino.
          </p>

          <p>
            En Opta pasó muchos años <strong>etiquetando partidos en vivo y elaborando informes</strong>, una tarea que le permitió entender qué estadísticas eran útiles y cuáles podían confundir. Después llegaron los cursos de <em>scouting</em> y la certeza de que ese era su lugar, tras sus años adolescentes y horas de juego invertidas en el <em>Football Manager</em>.
          </p>

          <p>
            En 2021 se sumó a Peñarol, donde la estructura deportiva era casi nula. El desafío fue ofrecer un servicio, presentar una propuesta y encontrar dónde ser útil. Dos años más tarde dio el salto al <strong>Bournemouth, donde fue <em>scout</em> de Sudamérica entre 2023 y 2026</strong>. Cuando llegó, el club peleaba por no descender y vivió un crecimiento gradual año tras año: del 15° puesto al 12°, luego al 9° y finalmente al 6°, que le dio un lugar en la Europa League 2026/27.
          </p>

          <figure class="video-embed-card" aria-label="Entrevista completa en YouTube con Francisco Lorenzo">
            <div class="video-embed-header">
              <span class="video-embed-kicker">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
                YOUTUBE · ENTREVISTA COMPLETA
              </span>
              <span class="video-embed-tag">Francisco Lorenzo</span>
            </div>
            <div class="video-embed-ratio">
              <iframe
                src="https://www.youtube.com/embed/ZNRMOtXvoNY?rel=0"
                title="Entrevista completa con Francisco Lorenzo - SCOUTEAR"
                class="video-embed-iframe"
                loading="lazy"
                referrerpolicy="strict-origin-when-cross-origin"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowfullscreen
              ></iframe>
            </div>
            <figcaption class="video-embed-footer">
              <span class="video-embed-caption">Entrevista completa con Francisco Lorenzo, ex-scout de AFC Bournemouth.</span>
              <a
                href="https://youtu.be/ZNRMOtXvoNY"
                target="_blank"
                rel="noopener noreferrer"
                class="video-embed-link"
              >
                Ver en YouTube &rarr;
              </a>
            </figcaption>
          </figure>

          <div class="qa-pregunta">¿Fue un atajo ingresar a la industria del fútbol, donde hay mucha competencia, como analista de datos?</div>
          <div class="qa-respuesta">
            Más que un atajo, lo veo como un camino alternativo, porque me llevó unos años. Si hacía el curso de entrenador era entrar en una fila larguísima, y acá vi una puerta distinta que iba a crecer con el tiempo. Cuando empecé a hacer <em>scouting</em> no era simplemente un <em>scout</em>, era un <strong><em>scout</em> con conocimiento de datos</strong>, y eso me daba un distintivo y un <em>plus</em>. A los <em>scouts</em> les recomiendo especializarse en una región. En lugar de decir 'soy <em>scout</em>', podés decir que sos <em>scout</em> de Argentina, de Argentina, Chile y Uruguay o de Sudamérica. Si el perfil es demasiado ambiguo, al otro le cuesta entender para qué podés servir. Si alguien me dice que es especialista en Colombia, tenés claro cuál es su valor.
          </div>

          <div class="qa-pregunta">¿Cuál fue la mayor diferencia entre trabajar en el fútbol uruguayo y en la Premier League?</div>
          <div class="qa-respuesta">
            <strong>La estructura, sin dudas.</strong> Cuando entramos en Peñarol en 2021, había un director deportivo, un secretario técnico y un videoanalista que estaba más vinculado al cuerpo técnico que al club. Nosotros ofrecimos un servicio, hicimos una presentación y después tuvimos que encontrar dónde éramos útiles, con informes previos y posteriores a los partidos para el entrenador. Además, se siente la presión. No es solo Sudamérica contra Europa, sino un club enorme contra otro de otra dimensión. Peñarol tiene una repercusión gigante y si pierde cinco partidos seguidos es un caos. Son dos extremos opuestos. En Bournemouth, trabajaba con la tranquilidad de una estructura ya armada, con tres coordinadores de <em>scouting</em> y <em>scouts</em> por regiones. En Peñarol disfrutaba del cara a cara diario con jugadores y <em>staff</em>, y en Bournemouth iba solo dos veces al año y después el contacto era poco. Es algo muy prolijo y profesional, frente a algo más casero, pero también más cercano.
          </div>

          <figure class="reel-embed-card" aria-label="Reel de Instagram de SCOUTEAR sobre diferencias entre Peñarol y Bournemouth">
            <div class="reel-embed-header">
              <span class="reel-embed-kicker">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
                REEL DE INSTAGRAM
              </span>
              <span class="reel-embed-account">@scoutear_revista</span>
            </div>
            <div class="reel-embed-frame-wrap">
              <iframe
                src="https://www.instagram.com/reel/DgwLiCQAYxT/embed/"
                title="Reel de Instagram de SCOUTEAR - Francisco Lorenzo"
                class="reel-embed-iframe"
                loading="lazy"
                allowfullscreen
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
              ></iframe>
            </div>
            <figcaption class="reel-embed-footer">
              <a
                href="https://www.instagram.com/reel/DgwLiCQAYxT/?utm_source=ig_web_button_share_sheet&jplx=MzRlODBiNWFlZA=="
                target="_blank"
                rel="noopener noreferrer"
                class="reel-embed-link"
              >
                Abrir Reel en Instagram &rarr;
              </a>
            </figcaption>
          </figure>

          <div class="qa-pregunta">¿Cómo cambia el uso de los datos y el presupuesto en <em>scouting</em> entre un contexto y otro?</div>
          <div class="qa-respuesta">
            En Bournemouth los datos ya estaban integrados y mi rol era exclusivamente de <em>scouting</em>. En Peñarol sí los usábamos, pero como un complemento, algo que va de la mano y suma una opinión más. El presupuesto es muy distinto y el objetivo también. En Inglaterra buscás a largo plazo y en general hay dinero para comprar. En Peñarol el plazo era más corto y en ese momento no había dinero, así que había que buscar jugadores libres o a préstamo. <strong>En un lugar tenés que encontrar oportunidades de negocio y en el otro valor a futuro.</strong> Aprendí mucho de los dos.
          </div>

          <!-- RECUADRO AZUL MARINO: Dos fichajes con el sello de Francisco Lorenzo -->
          <div class="recuadro-azul">
            <h3 class="recuadro-titulo">Dos fichajes con el sello de Francisco Lorenzo</h3>
            <figure class="recuadro-photo">
              <img src="/assets/aistudio/soler-rayan_757234b3.jpg" alt="Julio Soler y Rayan entrenando juntos en AFC Bournemouth" class="recuadro-photo-img">
            </figure>
            <p>
              Durante su etapa en el AFC Bournemouth llegaron de manera directa dos futbolistas sudamericanos: <strong>Julio Soler</strong>, el lateral izquierdo de Lanús, y <a href="#" class="inline-nota-link" data-page="la-historia-detras-de" data-nota="nota-1">Rayan</a>, un extremo derecho por el que el club inglés pagó 35 millones de euros al Vasco da Gama. Lorenzo aclara que su participación estuvo en la evaluación del nivel del futbolista para la Premier League, el reporte en video y el contacto con el agente, pero no en la negociación.
            </p>
            <p>
              El seguimiento de Rayan lo hizo un <em>scout</em> portugués y fue en el Sudamericano Sub 20 cuando Lorenzo lo vio en vivo. Lo define como un jugador con un estilo <strong>"muy <em>Premier</em>"</strong> y destaca su zancada. Según cuenta, Bournemouth convenció al brasileño mostrándole que conocía su perfil y que tendría lugar en el equipo, algo clave a seis meses del Mundial.
            </p>
            <p>
              Por otro lado, Soler llegó con 19 años y encontró en Kerkez y luego en Truffert a dos titulares que jugaron los 38 partidos de liga. Aún así, <strong>confía en su proyección</strong> tras haber llegado a la final del Mundial Sub 20.
            </p>
          </div>

          <div class="qa-pregunta">¿Es mejor el <em>scouting</em> regional o por posición?</div>
          <div class="qa-respuesta">
            En Bournemouth la división era por regiones. Yo tenía Sudamérica y trabajaba desde acá, viajando y cubriendo lo que podía porque el continente es muy grande. Para los clubes con estructuras enormes, como los <em>Top 6</em>, lo ideal sería tener las dos cosas y cruzar referencias. Quien es experto en una posición la conoce muy bien, pero no necesariamente el contexto de cada liga. Si me mandan a ver un jugador de Polonia lo voy a entender, pero no conozco su cultura, el nivel de la liga o la presión de ese club. <strong>Por eso lo mejor es complementar un método de <em>scouting</em> con el otro.</strong>
          </div>

          <figure class="reel-embed-card" aria-label="Publicación de Instagram de SCOUTEAR sobre scouting regional y por posición">
            <div class="reel-embed-header">
              <span class="reel-embed-kicker">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
                PUBLICACIÓN DE INSTAGRAM
              </span>
              <span class="reel-embed-account">@scoutear_revista</span>
            </div>
            <div class="reel-embed-frame-wrap">
              <iframe
                src="https://www.instagram.com/p/DgwesmclQLw/embed/"
                title="Publicación de Instagram de SCOUTEAR - Scouting regional o por posición"
                class="reel-embed-iframe"
                loading="lazy"
                allowfullscreen
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
              ></iframe>
            </div>
            <figcaption class="reel-embed-footer">
              <a
                href="https://www.instagram.com/p/DgwesmclQLw/?utm_source=ig_web_button_share_sheet&avpt=MzRlODBiNWFlZA=="
                target="_blank"
                rel="noopener noreferrer"
                class="reel-embed-link"
              >
                Abrir publicación en Instagram &rarr;
              </a>
            </figcaption>
          </figure>

          <div class="qa-pregunta">¿Puede el trabajo del <em>scouting</em> cambiar la realidad de los clubes o de los futbolistas?</div>
          <div class="qa-respuesta">
            Sí, sin duda, y <strong>Rayan es un caso clarísimo</strong>. Era imposible que un entrenador lo siguiera de la manera más tradicional. En cambio hay gente que está todo el día monitoreando una liga, yendo a ver al jugador en vivo, averiguando referencias e investigándolo personalmente. Algo similar ocurre hoy en Peñarol con Cristian Jaime, a quien entiendo que el club le hizo un seguimiento antes de ir por él, y el impacto fue casi inmediato. Dicho esto, los que están en la cancha son los jugadores. Son once los que juegan y tienen que improvisar muchísimo, así que la incidencia de las individualidades es altísima. La táctica es muy importante, pero en mi opinión la jerarquía individual va por encima.
          </div>

          <div class="qa-pregunta">¿Alguna vez sentiste que una recomendación tuya no fue escuchada?</div>
          <div class="qa-respuesta">
            Es una sensación constante y parte del trabajo, ya que quien decide no puede estar al tanto de todo. Seguramente hice alguna recomendación que no me escucharon y por suerte no lo hicieron. Pero cuando un jugador que recomendé rinde bien, <strong>me da confianza para el próximo período de pases</strong>. Puedo volver sobre esos nombres y mostrar dónde y cómo juegan, no como recriminación sino para mostrar que el rumbo era correcto.
          </div>

          <div class="qa-respuesta">
            También hay jugadores que no explotaron su potencial y ahí hay que entender por qué. Con el tiempo me di cuenta de que con algunos erré en la proyección porque no eran tan competitivos y <strong>empecé a buscar futbolistas con esa mentalidad</strong>.
          </div>

          <figure class="reel-embed-card" aria-label="Reel de Instagram de SCOUTEAR sobre mentalidad competitiva">
            <div class="reel-embed-header">
              <span class="reel-embed-kicker">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
                REEL DE INSTAGRAM
              </span>
              <span class="reel-embed-account">@scoutear_revista</span>
            </div>
            <div class="reel-embed-frame-wrap">
              <iframe
                src="https://www.instagram.com/reel/DgwMGt4AAy1/embed/"
                title="Reel de Instagram de SCOUTEAR - Mentalidad y scouting"
                class="reel-embed-iframe"
                loading="lazy"
                allowfullscreen
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
              ></iframe>
            </div>
            <figcaption class="reel-embed-footer">
              <a
                href="https://www.instagram.com/reel/DgwMGt4AAy1/?utm_source=ig_web_button_share_sheet&evlk=MzRlODBiNWFlZA=="
                target="_blank"
                rel="noopener noreferrer"
                class="reel-embed-link"
              >
                Abrir Reel en Instagram &rarr;
              </a>
            </figcaption>
          </figure>

          <p>
            Lorenzo dejó Bournemouth tras una reestructuración del club y su puesto lo ocupó el argentino <strong>Camilo Francka</strong>, a quien conoce muy bien. Hoy se dedica a la formación de nuevos <em>scouts</em> a través de Academia Scouting, un curso <em>online</em> donde pone a disposición sus conocimientos en las áreas de <em>data scouting</em>, secretarías técnicas y reclutamiento. Mientras tanto, busca oportunidades en otros clubes.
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
      prevPageId: 'inicio',
      nextLabel: 'Ir a Columnas de opinión &rarr;',
      nextPageId: 'columnas-de-opinion',
      publications: [
        {
          id: 'nota-1',
          pageTag: 'Pág. 11',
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
            Temprano por la mañana de un viernes en Liniers, nos adentramos en cómo es un día cualquiera en el <strong>Club Atlético Vélez Sarsfield</strong>. Nos recibió el personal de la institución y avanzamos por el acceso principal, rumbo a la sala de&nbsp;prensa.
          </p>

          <p>
            En ese pasillo, se combinan dos elementos que componen la cultura del club. En este espacio no solo se encuentran las típicas estatuas de sus ídolos, exposición de títulos y piezas de museo que ponen en valor el éxito deportivo, sino que también se observa en una de sus paredes la frase de <strong>José Amalfitani</strong>, que presidió la institución durante más de 30 años y resumió en pocas palabras los valores de&nbsp;Vélez.
          </p>

          <!-- RECUADRO AZUL MARINO: José Amalfitani -->
          <div class="recuadro-azul recuadro-bio">
            <figure class="recuadro-bio-media">
              <img src="/assets/aistudio/FOTO_FRASE_CR_NICA_9db7a82a.jpg" alt="Estatua de José Luis Chilavert y mural con la frase de José Amalfitani en el Estadio José Amalfitani" class="recuadro-bio-img">
            </figure>
            <div class="recuadro-bio-body">
              <h3 class="recuadro-titulo">José Amalfitani, el dirigente que salvó a Vélez con un inolvidable gesto</h3>
              <p>
                Amalfitani tenía 15 años cuando se fundó el club que en la actualidad está afincado en el barrio de Liniers y se hizo socio. Ya comenzaba a sentir ese amor incondicional a la institución a la que le dedicaría su vida. En <strong>1920, con 27 años, llegó a la presidencia del club</strong>, y retomó funciones desde 1923 a 1925. Una vez concluido su mandato hizo una pausa y se volcó por necesidad al negocio familiar en el corralón de materiales de su abuelo.
              </p>
              <p>
                Hasta que en 1940, Vélez sufrió su primer y único descenso en la historia. Además de la debacle futbolística, el Fortín estaba sumergido en una crisis económica y a punto de quedarse sin cancha. En medio de la desesperanza, Don Pepe tuvo un gesto altruista que lo marcó para siempre: <strong>se hizo cargo de las deudas de la institución con su patrimonio</strong> llegando a hipotecar su casa para conseguir los fondos.
              </p>
              <p>
                “Señores, yo no he venido al funeral de Vélez Sarsfield. Qué me importa la Segunda o la Tercera si hemos paseado nuestra divisa triunfal por todo el continente. Mientras haya 10 socios, el club sigue en pie”, expresó en un encendido discurso que lo iba a posicionar como un líder absoluto en la institución. En 1941 fue elegido como presidente y permaneció hasta 1969, siendo <strong>reelecto nueve veces</strong>.
              </p>
            </div>
          </div>

          <p>
            Ya ubicados en nuestros asientos, como periodistas en la conferencia de prensa del entrenador, recibimos a los <strong>responsables de distintas áreas del club</strong> que explicaron el andamiaje administrativo que sostiene al deporte profesional.
          </p>

          <p>
            Fernando Banchero, gerente de Operaciones, detalló la complejidad de mantener las sedes donde conviven a diario miles de socios y deportistas y Karina Linares, al frente de Capital Humano, habló de la digitalización de procesos, la comunicación interna y la cultura organizacional. Más adelante, Gustavo García, vicepresidente segundo, planteó la responsabilidad política de conducir una <strong>Asociación Civil sin fines de lucro</strong> y Francisco Llorente, gerente de <em>Marketing</em>, expuso las estrategias de patrocinio para generar ingresos y el desarrollo de la&nbsp;marca.
          </p>

          <p>
            Cada orador aportó su visión sobre la gestión del club, que se vio condensada en el diálogo con Sebastián Pait, director de fútbol, y 'Ricky' Álvarez, director deportivo. Su planteo siguió la línea institucional de Vélez, donde <strong>el fútbol es el motor económico del club y no un gasto</strong>. Explicitaron que las ventas de los futbolistas generan el superávit con el que se cubren las pérdidas de las distintas disciplinas, actividades e infraestructura.
          </p>

          <figure class="photo-figure-plain">
            <img src="/assets/aistudio/pait-alvarez_09801445.jpg" alt="Sebastián Pait y Ricardo Álvarez en la sala de prensa del Estadio José Amalfitani" class="photo-img">
            <figcaption class="epigrafe">
              Sebastián Pait, director de fútbol, y Ricardo Álvarez, director deportivo de Vélez Sarsfield.
            </figcaption>
          </figure>

          <p>
            Para sostener ese equilibrio, la institución necesita proyectar varias salidas de jugadores valiosos cada año. Es por eso que la dirección deportiva desea que en el futuro esas bajas signifiquen un <strong>ingreso extraordinario para el club</strong> y no uno necesario como se lo exige actualmente su balance económico.
          </p>

          <p>
            Esa formación de jóvenes talentos construyó un sello con reconocimiento internacional, que el club busca ubicar junto a escuelas como Ajax o Barcelona. Asimismo, la exitosa producción de "La Fábrica", como Vélez hace conocer a sus inferiores, tiene como amenaza <strong>la fuga prematura de jugadores</strong> que los <em>scouts</em> europeos detectan antes de la firma de su primer contrato profesional.
          </p>

          <figure class="video-embed-card" aria-label="Video en YouTube de Fútbol Neto sobre inferiores y fuga de juveniles">
            <div class="video-embed-header">
              <span class="video-embed-kicker">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
                YOUTUBE · VIDEO
              </span>
              <span class="video-embed-tag">Fútbol Neto</span>
            </div>
            <div class="video-embed-ratio">
              <iframe
                src="https://www.youtube.com/embed/Nb7qjnOxNAQ?rel=0"
                title="Video de YouTube de Fútbol Neto - Crónica Vélez"
                class="video-embed-iframe"
                loading="lazy"
                referrerpolicy="strict-origin-when-cross-origin"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowfullscreen
              ></iframe>
            </div>
            <figcaption class="video-embed-footer">
              <span class="video-embed-caption">Video de Fútbol Neto sobre la formación y fuga temprana de juveniles.</span>
              <a
                href="https://youtu.be/Nb7qjnOxNAQ?si=MQm5SGPLv4KQC4yb"
                target="_blank"
                rel="noopener noreferrer"
                class="video-embed-link"
              >
                Ver en YouTube &rarr;
              </a>
            </figcaption>
          </figure>

          <p>
            Pait y Álvarez explicaron la rigurosa metodología bajo la que se rige la captación de chicos de entre 12 y 15 años. Se evalúan <strong>tres dimensiones</strong>: una es la técnico-táctica, otra es el perfil biológico-médico, y la tercera es la personalidad, es decir, cómo maneja cada uno la frustración y el estrés en los momentos decisivos.
          </p>

          <p>
            El modelo evita descartar talentos por cuestiones puramente físicas y respeta los procesos de maduración tardía. A eso se suma una contención social y educativa, ya que hay 31 chicos que viven en la pensión y asisten obligatoriamente al Instituto Vélez Sarsfield. Álvarez sostuvo que uno de los objetivos fundamentales de su trabajo es <strong>formar personas con herramientas para desenvolverse en la sociedad</strong>, incluso si el fútbol no termina siendo su&nbsp;carrera.
          </p>

          <figure class="photo-figure-plain">
            <img src="/assets/aistudio/instituto_ea65d9be.jpg" alt="Frente del Instituto Vélez Sarsfield" class="photo-img">
            <figcaption class="epigrafe">
              El instituto cuenta con nivel inicial, primario, secundario y superior
            </figcaption>
          </figure>

          <p>
            Al proyectar la promoción a primera, Pait evalúa las líneas de sucesión en cada puesto del plantel. Por otra parte, cuando un jugador necesita rodaje, se gestionan <strong>préstamos estratégicos</strong> en otros clubes. En estas resoluciones, la dirección deportiva no tiene garantías, ya que aun el juvenil más destacado puede necesitar un extenso proceso antes de ganarse un&nbsp;lugar.
          </p>

          <p>
            A la hora de tomar decisiones, es obligatorio el <strong>consenso</strong> entre Álvarez, Pait, el cuerpo técnico y la dirigencia. Incluso, áreas de trabajo específicas como la del análisis de datos tienen un lugar importante en la dirección del fútbol, ya que el club tiene una plataforma y desarrolla herramientas propias que funcionan como complemento al ojo&nbsp;humano.
          </p>

          <p>
            Terminadas las exposiciones, la jornada siguió con una <strong>recorrida guiada</strong> por los espacios más reservados del&nbsp;estadio.
          </p>

          <!-- RECUADRO AZUL MARINO: Un paseo exclusivo por el Amalfitani -->
          <div class="recuadro-azul">
            <h3 class="recuadro-titulo">Un paseo exclusivo por el Amalfitani</h3>
            <figure class="recuadro-photo">
              <img src="/assets/aistudio/IMG_5003_9e560d8a.jpg" alt="Recorrida junto al campo de juego del Estadio José Amalfitani" class="recuadro-photo-img">
            </figure>
            <p>
              Un guía nos acompañó desde la sala de prensa por el pasillo principal y tomamos una salida que conecta con la <strong>zona mixta</strong> y, finalmente, con los vestuarios.
            </p>
            <p>
              Entramos al visitante, de dimensiones muy parecidas a las del local, pero de un pulcro color blanco y sin grandes identificaciones con la institución, algo que el otro vestuario sí tiene. Al terminar el recorrido, el guía nos explicó que no pasamos por el vestuario local ya que es un espacio que los jugadores prefieren mantener <strong>privado a las visitas externas</strong>.
            </p>
            <p>
              Hace años que el club realiza este tipo de recorridos y esa postura de los protagonistas es habitual. Algo parecido ocurrió con los <strong>cancheros</strong>, que en un principio no les permitían acercarse al césped del estadio por el mismo&nbsp;motivo.
            </p>
            <p>
              Directamente desde el vestuario, ingresamos por un túnel al campo de juego. No pudimos pisar el campo de juego, que requiere un cuidado particular, pero sí movernos por la zona de los <strong>bancos de suplentes</strong>.
            </p>
          </div>

          <p>
            Al salir del Fortín, la mañana todavía tenía una escena para mostrar. <strong>Los chicos de las categorías juveniles de Vélez</strong> esperaban para subir a los micros que, seguramente, los llevarían a jugar su partido de ese fin de semana. Estaban con ellos sus padres, sus profesores y se sacaban fotos grupales antes de&nbsp;salir.
          </p>

          <figure class="photo-figure-plain">
            <img src="/assets/aistudio/20261009_134728_573c31c3.jpg" alt="Juveniles de Vélez Sarsfield junto a sus familias antes de subir al micro" class="photo-img">
            <figcaption class="epigrafe">
              Los juveniles junto a sus familias antes de abordar el micro hacia el partido del fin de semana.
            </figcaption>
          </figure>

          <p>
            Para los chicos era un viernes más, pero esa imagen fue fundamental para darle sentido a todo lo que intentaron explicarnos esa mañana. No conocemos la historia detrás de cada uno de ellos, pero sabemos muy bien <strong>cómo trabaja el club para darle las mejores oportunidades</strong> y cumplir su&nbsp;sueño.
          </p>

          <p>
            Podrían ser los que van todos los días al instituto del club y también los que serán evaluados por su técnica, su físico y su carácter. Ninguno tiene el camino garantizado, porque los propios dirigentes admitieron que <strong>ni el juvenil más destacado tiene garantizado un camino sencillo</strong> hacia el fútbol profesional.
          </p>

          <p>
            Los millones de dólares que el club necesita ingresar por año, las líneas de sucesión y el sello de "La fábrica" tenían ahí su versión más concreta. En definitiva, no había manera más gráfica de demostrar <strong>la cultura del Club Atlético Vélez Sarsfield</strong> que en esos chicos esperando el micro para ir a jugar su&nbsp;partido.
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
      prevPageId: 'inicio',
      nextLabel: 'Ir a La historia detrás de &rarr;',
      nextPageId: 'la-historia-detras-de',
      publications: [
        {
          id: 'nota-1',
          pageTag: 'Pág. 14',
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
            En el fútbol local todavía hay dirigentes que ven al <em>scouting</em> como un gasto aunque los números digan otra cosa. Anualmente, Lanús paga un aproximado de 25.000 dólares en la suscripción de TransferRoom, pero, por el hecho de tener a <strong>Matías Esquivel</strong> cargado en esa plataforma, el Mamelodi Sundowns de Sudáfrica lo siguió durante meses y pagó casi tres millones de dólares por su&nbsp;pase.
          </p>

          <figure class="reel-embed-card" aria-label="Reel de Instagram de Fútbol Neto sobre el caso Matías Esquivel">
            <div class="reel-embed-header">
              <span class="reel-embed-kicker">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
                REEL DE INSTAGRAM
              </span>
              <span class="reel-embed-account">Fútbol Neto</span>
            </div>
            <div class="reel-embed-frame-wrap">
              <iframe
                src="https://www.instagram.com/reel/DVMbOIMkYy2/embed/"
                title="Reel de Instagram de Fútbol Neto"
                class="reel-embed-iframe"
                loading="lazy"
                allowfullscreen
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
              ></iframe>
            </div>
            <figcaption class="reel-embed-footer">
              <a
                href="https://www.instagram.com/reel/DVMbOIMkYy2/?utm_source=ig_web_button_share_sheet&knvt=MzRlODBiNWFlZA=="
                target="_blank"
                rel="noopener noreferrer"
                class="reel-embed-link"
              >
                Abrir Reel en Instagram &rarr;
              </a>
            </figcaption>
          </figure>

          <p>
            <a href="#" class="inline-nota-link" data-page="mercado-de-pases" data-nota="nota-1">Matías Sarue</a>, <em>Chief Scout</em> del club argentino, <strong>atribuye el 70% de la operación a esta herramienta</strong> ya que considera que ningún representante tradicional hubiera llegado a ese mercado. Este caso expone cómo una inversión mínima para la institución puede suponer un retorno enorme en&nbsp;ingresos.
          </p>

          <p>
            A su vez, el <em>scouting</em> también trata de saber ver lo que otros no ven. En su paso por Gimnasia y Esgrima La Plata, el delantero <strong>Rodrigo Castillo</strong> no tuvo una producción goleadora deslumbrante. Pero el Granate fue más allá del dato y detectó que sus apoyos de espalda, sus diagonales y su velocidad eran grandes atributos que iba a poder explotar en un mejor contexto, tal como sucedió cuando se convirtió en una pieza fundamental del equipo campeón de la Copa Sudamericana&nbsp;2025.
          </p>

          <figure class="photo-figure-plain">
            <img src="/assets/aistudio/infografia_COLUMNA_DE_OPINI_N_53e6bf0f.jpg" alt="Infografía: Cómo un año en Lanús le transformó la carrera a Rodrigo Castillo" class="photo-img">
          </figure>

          <p>
            Una secretaría técnica también debe <strong>anticiparse para reducir los daños</strong> de perder futbolistas. En invierno de 2024, Vélez sabía que uno de sus mejores defensores, Valentín Gómez, podía irse y no tenía un reemplazante zurdo en las inferiores. Por lo tanto, el Fortín contrató a Aaron Quirós antes de vender a Gómez y evitó la compra desesperada de último momento.
          </p>

          <p>
            Además, no solo se analizan jugadores. Cuando Sebastián Méndez dejó al equipo en zona de riesgo, Vélez no eligió a su sucesor por contactos, sino que perfiló entrenadores según sus métricas y trayectoria. El resultado de esta búsqueda fue la contratación de <strong>Gustavo Quinteros</strong>, el técnico que lo sacó campeón del Torneo de la Liga Profesional de Fútbol en diciembre de&nbsp;2024.
          </p>

          <a href="#" class="nota-relacionada" data-page="cronicas" data-nota="nota-1">
            <span class="nota-relacionada-media">
              <img src="/assets/aistudio/CR_NICA_-_FOTO_PRINCIPAL_f02c48e4.jpg" alt="Juveniles de Vélez Sarsfield en Puerta 11 del Estadio José Amalfitani" class="nota-relacionada-img" style="object-position: center 25%;">
            </span>
            <span class="nota-relacionada-body">
              <span class="nota-relacionada-kicker">Leé también · Crónica</span>
              <span class="nota-relacionada-titulo">La fábrica de futbolistas de Vélez compensa con sus ventas el déficit operativo del&nbsp;club</span>
              <span class="nota-relacionada-bajada">Una jornada de visita al Estadio José Amalfitani, donde las autoridades del club (Sebastián Pait y Ricky Álvarez, entre otros) abrieron las puertas del Fortín para dar a conocer el proceso formativo de los&nbsp;juveniles.</span>
            </span>
          </a>

          <p>
            Tampoco es cuestión de buscar únicamente jóvenes talentos. En 2014, <strong>Pablo Budna</strong> detectó que en el plantel de Boca había un bache entre los pibes y los veteranos. Es por eso que el Xeneize salió a buscar jugadores de entre 26 y 28 años con un recorrido probado en el fútbol argentino. Los elegidos para achicar la brecha fueron Marcelo Meli y Andrés Chávez.
          </p>

          <p>
            En conclusión, los clubes argentinos son <strong>asociaciones civiles</strong> y no pueden permitirse comprar al jugador de moda o improvisar sobre el cierre del mercado. Es despilfarrar un dinero que no&nbsp;sobra.
          </p>

          <p>
            Por ende, <strong>invertir en <em>scouting</em> es la decisión más rentable</strong> que puede tomar un club con recursos limitados. Mientras tanto, los arcaicos y austeros seguirán vendiendo barato y comprando caro.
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
      prevPageId: 'inicio',
      nextLabel: 'Ir a Mercado de pases &rarr;',
      nextPageId: 'mercado-de-pases',
      publications: [
        {
          id: 'nota-1',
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

        <h2 class="titulo-nota titulo-nota-full">El fichaje de Rayan: cómo llegó a Bournemouth uno de los mejores futbolistas jóvenes de la Premier&nbsp;League</h2>

        <div class="bajada-nota">
          Un seguimiento iniciado en el Sudamericano Sub-17 de 2023, el trabajo coordinado de dos scouts y una propuesta a seis meses del Mundial convirtieron a la joya de Vasco da Gama en figura inmediata del fútbol&nbsp;inglés.
        </div>

        <p class="autor-nota">Por Matías Bocchicchio</p>

        <div class="cuerpo-texto">
          <figure class="photo-figure-plain">
            <!-- TODO: al pegar en Google Sites, si la foto no carga con ruta relativa, reemplazá src por la URL pública de la imagen -->
            <img src="/assets/aistudio/https___media.trivela.com.br_main_2026_02_rayan-bournemouth-everton-scaled-e1772217538381_a8382988.webp" alt="Rayan festejando con la camiseta de AFC Bournemouth" class="photo-img">
            <figcaption class="epigrafe">
              Rayan durante su etapa inicial en AFC Bournemouth.
            </figcaption>
          </figure>
          <p>
            Cinco goles y dos asistencias en sus primeros 13 partidos de Premier League. Rayan llegó al Bournemouth en enero y su impacto fue inmediato, pero detrás de esa adaptación sin escalas hubo <strong>casi tres años de seguimiento</strong>, informes de video y una lectura precisa del mercado. Para <a href="#" class="inline-nota-link" data-page="entrevistas" data-nota="nota-1">Francisco Lorenzo</a>, ex <em>scout</em> del club inglés en Sudamérica, es un caso que muestra cómo el trabajo de detección puede cambiarle la historia a una institución y a un jugador. Un entrenador, asegura, jamás lo habría descubierto con los métodos&nbsp;tradicionales.
          </p>

          <h3>Un primer vistazo por televisión</h3>

          <p>
            Lorenzo lo vio por primera vez desde su casa, durante el <strong>Sudamericano Sub-17 de 2023</strong>, que Brasil ganó con cinco goles del delantero. En el Bournemouth el <em>scouting</em> se organizaba por regiones: Lorenzo cubría las otras nueve ligas sudamericanas y Brasil quedaba a cargo de un <em>scout</em> portugués. Igual, él seguía a la selección brasileña en los torneos continentales, que funcionan como un primer filtro enorme para los clubes de la Premier&nbsp;League.
          </p>

          <p>
            En el Sudamericano Sub-20 de 2025 volvió a verlo, esta vez en vivo, y desde entonces el jugador quedó bajo <strong>monitoreo permanente</strong>. Lorenzo se ocupó de identificarlo, armar los informes técnicos y de video, evaluar si tenía nivel para Inglaterra y hacer el primer contacto con su agente. Las negociaciones no pasaron por él. Para el <em>scout</em>, esa coordinación con su colega fue un trabajo en equipo que terminó dando&nbsp;resultado.
          </p>

          <figure class="reel-embed-card" aria-label="Reel de Instagram de Nuestra Premier sobre Rayan">
            <div class="reel-embed-header">
              <span class="reel-embed-kicker">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
                REEL DE INSTAGRAM
              </span>
              <span class="reel-embed-account">Nuestra Premier</span>
            </div>
            <div class="reel-embed-frame-wrap">
              <iframe
                src="https://www.instagram.com/reel/DePcpZ3BiZ6/embed/"
                title="Reel de Instagram de Nuestra Premier sobre Rayan"
                class="reel-embed-iframe"
                loading="lazy"
                allowfullscreen
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
              ></iframe>
            </div>
            <figcaption class="reel-embed-footer">
              <a
                href="https://www.instagram.com/reel/DePcpZ3BiZ6/?utm_source=ig_web_button_share_sheet&gwpx=MzRlODBiNWFlZA=="
                target="_blank"
                rel="noopener noreferrer"
                class="reel-embed-link"
              >
                Abrir Reel en Instagram &rarr;
              </a>
            </figcaption>
          </figure>

          <h3>Un chico de Vasco</h3>

          <p>
            Rayan es hijo de <strong>Valkmar</strong>, ex defensor del Vasco entre fines de los 90 y principios de los 2000, y llegó a São Januário a los seis años. Debutó en Primera en 2023 y, en tres temporadas, acumuló 25 goles y dos asistencias en 99 partidos. Su 2025 fue el de la explosión: fue clave para que el club llegara a la final de la Copa do Brasil y para que evitara el descenso en el <em>Brasileirão</em>. En enero de 2026 pasó al Bournemouth en una operación de hasta 30 millones de libras (unos 35 millones de euros), la venta más cara de la historia del&nbsp;Vasco.
          </p>

          <figure class="photo-figure-plain">
            <img src="/assets/aistudio/padre-rayan_9ac9f38d.webp" alt="Rayan junto a su padre Valkmar en el estadio São Januário de Vasco da Gama" class="photo-img">
            <figcaption class="epigrafe">
              Rayan junto a su padre Valkmar, campeón de la Serie A y la Copa Mercosur 2000 con Vasco.
            </figcaption>
          </figure>

          <h3>Un perfil "muy <em>Premier</em>" y la cuenta del mercado</h3>

          <p>
            En sus reportes, Lorenzo destacó que era un <strong>delantero técnico y veloz</strong>, con una zancada que lo diferenciaba. Para él, tenía un estilo muy de Premier League. Su consolidación en el <em>Brasileirão</em> a los 19 años, en un club tan exigente como el Vasco, terminó de confirmar la&nbsp;apuesta.
          </p>

          <p>
            Ese año de explosión llevó su cotización de unos 10 millones a cerca de 30. No fue un freno. En Inglaterra es habitual que los clubes prefieran <strong>esperar y pagar más a cambio de correr menos riesgo</strong>, porque con más información en una liga competitiva hay más certezas sobre cómo va a rendir el&nbsp;jugador.
          </p>

          <h3>Cómo ganarles a los grandes</h3>

          <p>
            Rayan tenía el interés de clubes de mayor peso, pero <strong>el Bournemouth lo convenció con un proyecto concreto</strong>. Le mostró que conocía su perfil en detalle y le aseguró un lugar en el plantel. A seis meses del Mundial, sumar minutos en la Premier League era una oportunidad clave tanto para el jugador como para el&nbsp;club.
          </p>

          <p>
            También pesó el entorno. Como el Brighton, el Bournemouth es un club costero del sur de Inglaterra, algo que atrae a los sudamericanos. Y en el vestuario ya estaban Evanilson, otros brasileños, el argentino Marcos Senesi y Julio Soler, un <strong>sostén importante para acelerar la&nbsp;adaptación</strong>.
          </p>

          <figure class="reel-embed-card" aria-label="Reel de Instagram de SCOUTEAR sobre Rayan">
            <div class="reel-embed-header">
              <span class="reel-embed-kicker">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
                REEL DE INSTAGRAM
              </span>
              <span class="reel-embed-account">@scoutear_revista</span>
            </div>
            <div class="reel-embed-frame-wrap">
              <iframe
                src="https://www.instagram.com/reel/DgwTHzngOYr/embed/"
                title="Reel de Instagram de SCOUTEAR sobre Rayan"
                class="reel-embed-iframe"
                loading="lazy"
                allowfullscreen
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
              ></iframe>
            </div>
            <figcaption class="reel-embed-footer">
              <a
                href="https://www.instagram.com/reel/DgwTHzngOYr/?utm_source=ig_web_button_share_sheet&dmpr=MzRlODBiNWFlZA=="
                target="_blank"
                rel="noopener noreferrer"
                class="reel-embed-link"
              >
                Abrir Reel en Instagram &rarr;
              </a>
            </figcaption>
          </figure>

          <h3>Su rendimiento en la Premier League</h3>

          <p>
            Debutó el 31 de enero de 2026 ante Wolverhampton, con 19 años y 181 días, y lo hizo con una asistencia. Una semana más tarde convirtió su primer gol en el 1-1 con Aston Villa, en el segundo tiempo, y tres días después volvió a marcar en la victoria 2-1 sobre Everton. Con ese arranque se convirtió en el <strong>tercer adolescente de la historia de la Premier League</strong> con un gol o una asistencia en cada uno de sus tres primeros partidos, y en el sudamericano más joven en anotar o asistir en sus dos primeras&nbsp;apariciones.
          </p>

          <p>
            Terminó la temporada 2025/26 con cinco goles y dos asistencias en 13 encuentros de liga, once de ellos como titular, con 28 remates, ocho al arco. El Bournemouth cerró sexto y se clasificó a la Europa League. <strong>Carlo Ancelotti lo convocó a la selección de Brasil</strong> y fue titular en el&nbsp;Mundial.
          </p>

          <div class="tabla-wrap">
            <table class="tabla-datos">
              <thead>
                <tr>
                  <th>Competencia</th>
                  <th class="num">Partidos</th>
                  <th class="num">Goles</th>
                  <th class="num">Asistencias</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Premier League 2025/26</td>
                  <td class="num">13</td>
                  <td class="num">5</td>
                  <td class="num">2</td>
                </tr>
                <tr>
                  <td>Premier League 2026/27 (primeros 11 partidos)</td>
                  <td class="num">11</td>
                  <td class="num">1</td>
                  <td class="num">0</td>
                </tr>
                <tr>
                  <td>Europa League 2026/27 (primeros 5 partidos)</td>
                  <td class="num">5</td>
                  <td class="num">4</td>
                  <td class="num">0</td>
                </tr>
                <tr class="fila-total">
                  <td>Total con el Bournemouth, todas las competencias (al 4 de diciembre)</td>
                  <td class="num">34</td>
                  <td class="num">11</td>
                  <td class="num">2</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p>
            En la actual temporada el panorama es distinto. Andoni Iraola se fue al Liverpool y el equipo pasó a manos de <strong>Marco Rose</strong>, con otra idea de juego. Según contó el propio Rayan a <em>Marca</em>, el español defendía con marca al hombre y buscaba transiciones más directas, mientras que el alemán prefiere defender en zona y tener más la pelota. El resultado colectivo es muy bueno: el Bournemouth es quinto, con 22 puntos en 13 fechas, lleva 12 partidos sin perder, ganó los cinco que jugó en la Europa League y está en cuartos de final de la Copa de la Liga, donde se medirá con el&nbsp;Liverpool.
          </p>

          <h3>Con la mira de los grandes</h3>

          <p>
            Rayan reconoció en la misma entrevista que <strong>tuvo dudas antes de dejar el Vasco a los 19 años</strong> para jugar en la liga más exigente del mundo. Contó que el vestuario lo ayudó mucho desde el primer día y que la asistencia en el debut y el gol en el segundo partido le dieron&nbsp;confianza.
          </p>

          <p>
            Ahora, su contrato llega hasta junio de 2031 y su cláusula de rescisión sería de <strong>entre 100 y 130 millones de libras</strong>. El delantero admitió que sueña con jugar en un grande de Europa, dijo que está abierto a ofertas si cierra bien la temporada y citó los casos de Dean Huijsen, Antoine Semenyo e Illia Zabarnyi, que dieron el salto a Real Madrid, Manchester City y PSG tras pasar por el Vitality&nbsp;Stadium.
          </p>

          <a href="#" class="nota-relacionada" data-page="entrevistas" data-nota="nota-1">
            <span class="nota-relacionada-media">
              <!-- TODO: al pegar en Google Sites, si la foto no carga con ruta relativa, reemplazá src por la URL pública de la imagen -->
              <img src="/assets/aistudio/Gemini_Generated_Image_b82vj1b82vj1b82v_3ea360d1.jpeg" alt="Francisco Lorenzo, ex-scout de AFC Bournemouth en Sudamérica" class="nota-relacionada-img" style="object-position: center 14%;">
            </span>
            <span class="nota-relacionada-body">
              <span class="nota-relacionada-kicker">Leé también · Entrevista</span>
              <span class="nota-relacionada-titulo">De Montevideo a Bournemouth: el camino de Francisco Lorenzo para ser scout en la Premier&nbsp;League</span>
              <span class="nota-relacionada-bajada">El ex-scout de Bournemouth en Sudamérica habla sobre su trayectoria, sus casos de éxito como el fichaje de Rayan en su etapa de trabajo con el club de Premier League, que comparó con su experiencia en&nbsp;Peñarol.</span>
            </span>
          </a>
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
      prevPageId: 'inicio',
      nextLabel: 'Ir a Cómo scoutea &rarr;',
      nextPageId: 'como-scoutea',
      publications: [
        {
          id: 'nota-1',
          cardTitle: 'Matías Sarue sería el reemplazo de Javier Wainer como Secretario Técnico de&nbsp;Racing',
          cardImageSrc: '/assets/aistudio/2HZD3PUMXMAAg3ZV_60e499a7.jpeg',
          cardImageAlt: 'Matías Sarue con la Copa Sudamericana y la Recopa Sudamericana en el estadio de Lanús',
          cardImagePosition: 'center 22%',
          cardImageNoBox: true,
          cardSummary:
            'Tras un 2026 marcado por la crisis deportiva, la dirigencia de Diego Milito busca acompañar la llegada de Guillermo Barros Schelotto con más cambios en el área de&nbsp;fútbol.',
          ctaLabel: 'Leer nota completa &rarr;',
          articleHtml: `      <article class="articulo-panel">
        <div class="meta-nota">
          <span class="section-kicker">MERCADO DE PASES</span>
        </div>

        <h2 class="titulo-nota">Matías Sarue sería el reemplazo de Javier Wainer como Secretario Técnico de&nbsp;Racing</h2>

        <div class="bajada-nota">
          Tras un 2026 marcado por la crisis deportiva, la dirigencia de Diego Milito busca acompañar la llegada de Guillermo Barros Schelotto con más cambios en el área de&nbsp;fútbol.
        </div>

        <p class="autor-nota">Por Matías Bocchicchio</p>

        <div class="cuerpo-texto">
          <figure class="photo-figure-plain">
            <!-- TODO: al pegar en Google Sites, si la foto no carga con ruta relativa, reemplazá src por la URL pública de la imagen -->
            <img src="/assets/aistudio/2HZD3PUMXMAAg3ZV_60e499a7.jpeg" alt="Matías Sarue con la Copa Sudamericana y la Recopa Sudamericana en el estadio de Lanús" class="photo-img">
            <figcaption class="epigrafe">
              Matías Sarue en Lanús, donde integró la estructura deportiva campeona de la Copa Sudamericana y la Recopa.
            </figcaption>
          </figure>

          <p>
            Racing reordena su área de fútbol de arriba abajo. El club confirmó que Sebastián Saja deja de ser el director deportivo y que Javier Wainer no continúa como secretario técnico, en el marco de una reestructuración de cara a 2027. En ese proceso, según informaron distintos medios, <strong>la llegada de Matías Sarue será el primer paso</strong>, aunque no como director deportivo, según adelantó el periodista Juan Pablo De Luca. Melgar, de Perú, anunció su salida el 8 de diciembre, apenas mes y medio después de haberlo presentado como director deportivo. Sarue tiene casi 34 años, viene de cuatro temporadas al frente del <em>scouting</em> de Lanús y se espera su presentación oficial en las próximas&nbsp;horas.
          </p>

          <h3>Las salidas de Wainer y Saja</h3>

          <p>
            Con pasado en Bayer Leverkusen y Roma, Wainer había llegado con Milito para formar un <strong>doble comando</strong> con el director deportivo, Sebastián Saja. La idea era combinar el conocimiento de vestuario del ex arquero con la metodología de captación del secretario&nbsp;técnico.
          </p>

          <figure class="tweet-embed-card" aria-label="Publicación en X de Racing Club">
            <div class="tweet-embed-header">
              <span class="tweet-embed-kicker">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
                PUBLICACIÓN EN X
              </span>
              <span class="tweet-embed-account">@RacingClub</span>
            </div>
            <div class="tweet-embed-frame-wrap">
              <iframe
                src="https://platform.twitter.com/embed/Tweet.html?id=2130814895897858492&lang=es"
                title="Publicación en X de Racing Club"
                class="tweet-embed-iframe"
                loading="lazy"
                allowtransparency="true"
              ></iframe>
            </div>
            <figcaption class="tweet-embed-footer">
              <a
                href="https://x.com/RacingClub/status/2130814895897858492?a=LarXiH7GDaotCSICLOI&s=20"
                target="_blank"
                rel="noopener noreferrer"
                class="tweet-embed-link"
              >
                Abrir publicación en X &rarr;
              </a>
            </figcaption>
          </figure>

          <p>
            La dupla no dio los resultados esperados. A mediados de noviembre trascendió que Wainer no seguía, en medio de una asamblea fallida y de fuertes cuestionamientos a las incorporaciones del ciclo. Pocos refuerzos lograron consolidarse y varios, como Damián Pizarro, terminaron devueltos o cedidos. <strong>La dirección deportiva de Saja acumuló fracasos en cuatro mercados de pases</strong> y, con el correr del tiempo, el ex arquero concentró la mayor parte del peso en las decisiones y las negociaciones. Esta semana se sumó la salida del propio Saja, que su ex compañero Milito había sostenido durante todo el semestre pese a los rumores de un&nbsp;despido.
          </p>

          <h3>Quién es Matías Sarue</h3>

          <p>
            El ex-Jefe de <em>Scouting</em> de Lanús empezó en el club como colaborador de <strong>Diego Huerta</strong>, entonces jefe de la Secretaría Técnica, junto a Agustín Anastasi. Cuando Huerta se fue a Cerro Porteño y Anastasi a Orlando City, él quedó al frente del área, con Facundo Rodríguez y Matías Petrone como auxiliares. Trabajaban en una oficina dentro del club, analizaban video todos los días y se reunían de manera periódica con los&nbsp;dirigentes.
          </p>

          <figure class="video-embed-card" aria-label="Video en YouTube de Fútbol Neto sobre Matías Sarue">
            <div class="video-embed-header">
              <span class="video-embed-kicker">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
                YOUTUBE · VIDEO
              </span>
              <span class="video-embed-tag">Fútbol Neto</span>
            </div>
            <div class="video-embed-ratio">
              <iframe
                src="https://www.youtube.com/embed/rQSUgDOPEZs?rel=0"
                title="Video de YouTube de Fútbol Neto - Matías Sarue"
                class="video-embed-iframe"
                loading="lazy"
                referrerpolicy="strict-origin-when-cross-origin"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowfullscreen
              ></iframe>
            </div>
            <figcaption class="video-embed-footer">
              <span class="video-embed-caption">Material audiovisual de Fútbol Neto sobre el trabajo de Matías Sarue.</span>
              <a
                href="https://youtu.be/rQSUgDOPEZs?si=Ej2PyiKp55efYmr7"
                target="_blank"
                rel="noopener noreferrer"
                class="video-embed-link"
              >
                Ver en YouTube &rarr;
              </a>
            </figcaption>
          </figure>

          <p>
            En ese período, el Granate llegó a las semifinales de la Sudamericana 2024, <strong>ganó la Sudamericana 2025 y la Recopa 2026</strong>. Entre los fichajes que se asocian a su gestión figuran aciertos como Nahuel Losada, Ramiro Castillo, José Canale, Sasha Marcich y Agustín Cardozo. También hubo errores, como los de Augusto Lotti, Franco Watson, Alexis Canelo y Jonathan&nbsp;Torres.
          </p>

          <p>
            Tiene licencia de entrenador CONMEBOL PRO, es analista de sistemas por ORT y periodista deportivo recibido en TEA. Antes de Lanús fue ayudante de campo y analista táctico en Santamarina de Tandil, colaboraba con el analista del cuerpo técnico de Gabriel Heinze en Argentinos Juniors, entrenó juveniles en Defensores de Belgrano y trabajó en videoanálisis en Palestino y Ñublense, de Chile. En octubre dejó Lanús para asumir como <strong>director deportivo de Melgar</strong>, un ciclo que duró poco más de un&nbsp;mes.
          </p>

          <figure class="photo-figure-plain">
            <img src="/assets/aistudio/sarue-melgar_31c7fce1.jpg" alt="Matías Sarue en su conferencia de prensa de presentación en Melgar" class="photo-img">
            <figcaption class="epigrafe">
              La conferencia de prensa de presentación de Matías Sarue en Melgar fue el 28 de octubre de 2026.
            </figcaption>
          </figure>

          <p>
            También conoce a <strong>Milito</strong> de su paso por Racing, cuando el actual presidente era secretario técnico, entre fines de 2017 y 2020. Según trascendió, Sarue mantiene además un vínculo personal con Kevin Feldman, secretario general del club, que ya lo había consultado en mercados anteriores. Con la salida de Saja, el área deportiva queda sin su cabeza. Según De Luca, Sarue no ocupará el cargo de director deportivo, sino que su llegada marcará el comienzo del proceso de&nbsp;reestructuración.
          </p>

          <h3>El contexto de crisis en Avellaneda</h3>

          <p>
            El recambio llega después de <strong>uno de los peores años de Racing desde 2013</strong>. El equipo quedó eliminado en la fase de grupos de la Copa Sudamericana, en una zona compartida con Caracas, Botafogo e Independiente Petrolero. Gustavo Costas se fue en medio de un clima conflictivo, el ciclo de Juan Pablo Vojvoda duró apenas 13 partidos y el torneo cerró con el equipo en el puesto 20 sobre 30. Resultado: el club jugará 2027 sin competencias&nbsp;internacionales.
          </p>

          <figure class="photo-figure-plain">
            <img src="/assets/aistudio/milito-racing_70ef9507.webp" alt="Diego Milito, presidente de Racing Club" class="photo-img">
            <figcaption class="epigrafe">
              Diego Milito, presidente electo en diciembre de 2024, tiene todavía dos años más de mandato en el club.
            </figcaption>
          </figure>

          <p>
            Ante ese escenario, Milito apostó por una reestructuración profunda. <strong>Guillermo Barros Schelotto</strong> dejó Vélez el 2 de diciembre, después de 20 meses, 74 partidos y dos títulos (la Supercopa Argentina y la Supercopa Internacional), y tiene un acuerdo de palabra con Milito para dirigir a Racing hasta el 31 de diciembre de 2028, cuando termina el mandato del presidente. El club buscaría presentarlo antes del 14 de diciembre, cuando el plantel regresa de las vacaciones para iniciar la pretemporada, y todavía no hay comunicado oficial sobre su&nbsp;llegada.
          </p>

          <p>
            El cuerpo técnico ya conversa sobre el armado del equipo. Entre los nombres que suenan están Cristian Pavón, que quedaría libre de Gremio el 31 de diciembre, Matías Pellegrini, Carlos Alcaraz y Marcelino Moreno. También hubo sondeos complejos por Rodrigo De Paul. Con un mercado condicionado por las ventas que logre concretar el club, <strong>la llegada de Sarue apunta a darle un perfil más profesional a la toma de&nbsp;decisiones</strong>.
          </p>

          <a href="#" class="nota-relacionada" data-page="columnas-de-opinion" data-nota="nota-1">
            <span class="nota-relacionada-media">
              <!-- TODO: al pegar en Google Sites, si la foto no carga con ruta relativa, reemplazá src por la URL pública de la imagen -->
              <img src="/assets/aistudio/FIRMA_COLUMNA_DE_OPINION_3b23875e.jpg" alt="Matías Bocchicchio, autor de la columna de opinión" class="nota-relacionada-img" style="object-position: center 12%;">
            </span>
            <span class="nota-relacionada-body">
              <span class="nota-relacionada-kicker">Leé también · Columna de opinión</span>
              <span class="nota-relacionada-titulo">Los clubes argentinos deberían invertir en scouting para tener éxito en los mercados de&nbsp;pases</span>
              <span class="nota-relacionada-bajada">Demostración mediante casos concretos de por qué invertir en scouting tiene un impacto positivo en los resultados deportivos y aumenta los&nbsp;ingresos de&nbsp;instituciones gestionadas&nbsp;profesionalmente.</span>
            </span>
          </a>

          <h3>El balance de los últimos mercados</h3>

          <p>
            Los recientes períodos de pases de La Academia dieron mucho de qué hablar, con <strong>ventas por mucho más dinero de lo que se invirtió</strong> en reemplazos que no estuvieron a la altura. Estos son los diez fichajes y las diez ventas más caras, ordenados de mayor a&nbsp;menor.
          </p>

          <div class="balance-mercado" aria-label="Balance de ventas y fichajes de Racing en los últimos mercados">
            <div class="balance-resumen">
              <div class="balance-kpi ventas">
                <div class="balance-kpi-label">Total 10 ventas principales</div>
                <div class="balance-kpi-val">36,3 millones €</div>
              </div>
              <div class="balance-kpi fichajes">
                <div class="balance-kpi-label">Total 10 fichajes principales</div>
                <div class="balance-kpi-val">16,8 millones €</div>
              </div>
            </div>

            <div class="balance-grid">
              <div>
                <h4 class="balance-col-titulo">Ventas (en millones de €)</h4>
                <div class="balance-lista">
                  <div class="balance-fila">
                    <div class="balance-fila-top">
                      <span class="balance-jugador">1. Maximiliano Salas <span class="balance-detalle">· River</span></span>
                      <span class="balance-monto">8,00 M€</span>
                    </div>
                    <div class="balance-track"><div class="balance-bar-ventas" style="width: 100%;"></div></div>
                  </div>
                  <div class="balance-fila">
                    <div class="balance-fila-top">
                      <span class="balance-jugador">2. Juan Nardoni <span class="balance-detalle">· Grêmio</span></span>
                      <span class="balance-monto">6,75 M€</span>
                    </div>
                    <div class="balance-track"><div class="balance-bar-ventas" style="width: 84.4%;"></div></div>
                  </div>
                  <div class="balance-fila">
                    <div class="balance-fila-top">
                      <span class="balance-jugador">3. Santiago Sosa <span class="balance-detalle">· Vasco da Gama</span></span>
                      <span class="balance-monto">6,05 M€</span>
                    </div>
                    <div class="balance-track"><div class="balance-bar-ventas" style="width: 75.6%;"></div></div>
                  </div>
                  <div class="balance-fila">
                    <div class="balance-fila-top">
                      <span class="balance-jugador">4. Gabriel Rojas <span class="balance-detalle">· Cruzeiro</span></span>
                      <span class="balance-monto">5,25 M€</span>
                    </div>
                    <div class="balance-track"><div class="balance-bar-ventas" style="width: 65.6%;"></div></div>
                  </div>
                  <div class="balance-fila">
                    <div class="balance-fila-top">
                      <span class="balance-jugador">5. Johan Carbonero <span class="balance-detalle">· Internacional</span></span>
                      <span class="balance-monto">3,41 M€</span>
                    </div>
                    <div class="balance-track"><div class="balance-bar-ventas" style="width: 42.6%;"></div></div>
                  </div>
                  <div class="balance-fila">
                    <div class="balance-fila-top">
                      <span class="balance-jugador">6. Agustín Almendra <span class="balance-detalle">· Necaxa</span></span>
                      <span class="balance-monto">2,15 M€</span>
                    </div>
                    <div class="balance-track"><div class="balance-bar-ventas" style="width: 26.9%;"></div></div>
                  </div>
                  <div class="balance-fila">
                    <div class="balance-fila-top">
                      <span class="balance-jugador">7. Franco Pardo <span class="balance-detalle">· Santos Laguna</span></span>
                      <span class="balance-monto">1,75 M€</span>
                    </div>
                    <div class="balance-track"><div class="balance-bar-ventas" style="width: 21.9%;"></div></div>
                  </div>
                  <div class="balance-fila">
                    <div class="balance-fila-top">
                      <span class="balance-jugador">7. Baltasar Rodríguez <span class="balance-detalle">· Estudiantes (LP)</span></span>
                      <span class="balance-monto">1,75 M€</span>
                    </div>
                    <div class="balance-track"><div class="balance-bar-ventas" style="width: 21.9%;"></div></div>
                  </div>
                  <div class="balance-fila">
                    <div class="balance-fila-top">
                      <span class="balance-jugador">9. Adrián Balboa <span class="balance-detalle">· Pari NN</span></span>
                      <span class="balance-monto">0,84 M€</span>
                    </div>
                    <div class="balance-track"><div class="balance-bar-ventas" style="width: 10.5%;"></div></div>
                  </div>
                  <div class="balance-fila">
                    <div class="balance-fila-top">
                      <span class="balance-jugador">10. Bruno Zuculini <span class="balance-detalle">· Nacional</span></span>
                      <span class="balance-monto">0,31 M€</span>
                    </div>
                    <div class="balance-track"><div class="balance-bar-ventas" style="width: 3.9%;"></div></div>
                  </div>
                </div>
              </div>

              <div>
                <h4 class="balance-col-titulo">Fichajes (en millones de €)</h4>
                <div class="balance-lista">
                  <div class="balance-fila">
                    <div class="balance-fila-top">
                      <span class="balance-jugador">1. Tomás Conechny <span class="balance-detalle">· Alavés</span></span>
                      <span class="balance-monto">3,00 M€</span>
                    </div>
                    <div class="balance-track"><div class="balance-bar-fichajes" style="width: 37.5%;"></div></div>
                  </div>
                  <div class="balance-fila">
                    <div class="balance-fila-top">
                      <span class="balance-jugador">2. Matko Miljevic <span class="balance-detalle">· Huracán</span></span>
                      <span class="balance-monto">2,60 M€</span>
                    </div>
                    <div class="balance-track"><div class="balance-bar-fichajes" style="width: 32.5%;"></div></div>
                  </div>
                  <div class="balance-fila">
                    <div class="balance-fila-top">
                      <span class="balance-jugador">2. Elías Torres <span class="balance-detalle">· Aldosivi</span></span>
                      <span class="balance-monto">2,60 M€</span>
                    </div>
                    <div class="balance-track"><div class="balance-bar-fichajes" style="width: 32.5%;"></div></div>
                  </div>
                  <div class="balance-fila">
                    <div class="balance-fila-top">
                      <span class="balance-jugador">4. Matías Pérez <span class="balance-detalle">· Cerro Porteño</span></span>
                      <span class="balance-monto">2,35 M€</span>
                    </div>
                    <div class="balance-track"><div class="balance-bar-fichajes" style="width: 29.4%;"></div></div>
                  </div>
                  <div class="balance-fila">
                    <div class="balance-fila-top">
                      <span class="balance-jugador">5. Gastón Lodico <span class="balance-detalle">· Instituto</span></span>
                      <span class="balance-monto">1,75 M€</span>
                    </div>
                    <div class="balance-track"><div class="balance-bar-fichajes" style="width: 21.9%;"></div></div>
                  </div>
                  <div class="balance-fila">
                    <div class="balance-fila-top">
                      <span class="balance-jugador">6. Ulises Ortegoza <span class="balance-detalle">· Talleres</span></span>
                      <span class="balance-monto">1,30 M€</span>
                    </div>
                    <div class="balance-track"><div class="balance-bar-fichajes" style="width: 16.3%;"></div></div>
                  </div>
                  <div class="balance-fila">
                    <div class="balance-fila-top">
                      <span class="balance-jugador">7. Alan Forneris <span class="balance-detalle">· Colón</span></span>
                      <span class="balance-monto">1,05 M€</span>
                    </div>
                    <div class="balance-track"><div class="balance-bar-fichajes" style="width: 13.1%;"></div></div>
                  </div>
                  <div class="balance-fila">
                    <div class="balance-fila-top">
                      <span class="balance-jugador">8. Duván Vergara <span class="balance-detalle">· CD América</span></span>
                      <span class="balance-monto">0,85 M€</span>
                    </div>
                    <div class="balance-track"><div class="balance-bar-fichajes" style="width: 10.6%;"></div></div>
                  </div>
                  <div class="balance-fila">
                    <div class="balance-fila-top">
                      <span class="balance-jugador">9. Adrián Fernández <span class="balance-detalle">· San Telmo</span></span>
                      <span class="balance-monto">0,68 M€</span>
                    </div>
                    <div class="balance-track"><div class="balance-bar-fichajes" style="width: 8.5%;"></div></div>
                  </div>
                  <div class="balance-fila">
                    <div class="balance-fila-top">
                      <span class="balance-jugador">10. Franco Pardo <span class="balance-detalle">· Unión</span></span>
                      <span class="balance-monto">0,64 M€</span>
                    </div>
                    <div class="balance-track"><div class="balance-bar-fichajes" style="width: 8%;"></div></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <p>
            Sumando los diez movimientos de cada lista, el club recibió unos <strong>36,3 millones de euros por ventas</strong> y pagó cerca de 16,8 millones por fichajes. Hay una curiosidad en el medio: Franco Pardo llegó por 640 mil euros en 2025/26 y se fue a Santos Laguna por 1,75 millones en 2026/27. La lista no incluye préstamos, cesiones ni jugadores libres, como Marcos Rojo, Alfonso Espino, Matías Kranevitter y Valentín&nbsp;Carboni.
          </p>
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
      prevPageId: 'inicio',
      nextLabel: 'Ir a Sobre nosotros &rarr;',
      nextPageId: 'sobre-nosotros',
      publications: [
        {
          id: 'nota-1',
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

        <p class="autor-nota">Por Matías Bocchicchio</p>

        <div class="cuerpo-texto">
          <figure class="photo-figure-plain">
            <!-- TODO: al pegar en Google Sites, si la foto no carga con ruta relativa, reemplazá src por la URL pública de la imagen -->
            <img src="/assets/aistudio/1778742814620_12b29d0a.jpeg" alt="Plantel de Independiente del Valle celebrando un título" class="photo-img">
            <figcaption class="epigrafe">
              El plantel de Independiente del Valle celebrando la obtención de la Supercopa Ecuador 2026.
            </figcaption>
          </figure>

          <p>
            Cuando se habla de Independiente del Valle, el foco suele estar en las ventas millonarias o en los juveniles que saltan a Europa antes de cumplir 18 años. Pero detrás de esa vidriera hay una estructura pensada para que ningún área dependa de la improvisación ni de un nombre propio. <strong>Patrick Smith</strong>, secretario técnico del primer equipo, la explicó en el <em>podcast</em> <em>Fútbol Neto</em>: el club, que nació como un proyecto social, se apoya en cuatro pilares. Son el <em>scouting</em>, la formación deportiva, académica y humana, la infraestructura de primer nivel y la solidez&nbsp;económica.
          </p>

          <figure class="video-embed-card" aria-label="Video en YouTube de Fútbol Neto sobre Independiente del Valle">
            <div class="video-embed-header">
              <span class="video-embed-kicker">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
                YOUTUBE · VIDEO
              </span>
              <span class="video-embed-tag">Fútbol Neto</span>
            </div>
            <div class="video-embed-ratio">
              <iframe
                src="https://www.youtube.com/embed/UpRJuJOjB64?rel=0"
                title="Video de YouTube de Fútbol Neto - Independiente del Valle"
                class="video-embed-iframe"
                loading="lazy"
                referrerpolicy="strict-origin-when-cross-origin"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowfullscreen
              ></iframe>
            </div>
            <figcaption class="video-embed-footer">
              <span class="video-embed-caption">Charla de Patrick Smith en Fútbol Neto sobre la estructura de Independiente del Valle.</span>
              <a
                href="https://youtu.be/UpRJuJOjB64?si=Xbq9TlIfA8EGcZ4h"
                target="_blank"
                rel="noopener noreferrer"
                class="video-embed-link"
              >
                Ver en YouTube &rarr;
              </a>
            </figcaption>
          </figure>

          <p>
            Los resultados acompañan. En noviembre, el equipo de Joaquín Papa se consagró <strong>bicampeón de Ecuador</strong>, con 27 triunfos, tres empates y cinco derrotas en 35 partidos, y clasificó a la Copa Libertadores 2027. Fue su tercer título de liga, después de los de 2021 y&nbsp;2025.
          </p>

          <h3>La cúpula y el doble comando</h3>

          <p>
            La conducción política es la misma desde los orígenes del proyecto. El directorio lo integran <strong>Michel Deller, Santiago Morales</strong> (director general) y <strong>Franklin Tello</strong>, junto a la Comisión de Fútbol. Ese respaldo es el que permite invertir en las áreas técnicas y darle peso real a la estructura&nbsp;deportiva.
          </p>

          <p>
            Por debajo, el fútbol se divide entre formativas y primera división, cada una con su director deportivo. En el plantel profesional el cargo lo ocupa <strong>Luis Fernando Saritama</strong>, gerente deportivo desde enero de 2025, ex capitán de Deportivo Quito, campeón en 2008, 2009 y 2011, y ex jugador de la selección ecuatoriana. A su lado trabaja Patrick Smith, licenciado en Economía que llegó al club como asistente del gerente de formativas y, a los seis meses, pasó a ser su mano&nbsp;derecha.
          </p>

          <figure class="photo-figure-plain">
            <img src="/assets/aistudio/saritama-smith_0a076ca7.jpeg" alt="Luis Fernando Saritama y Patrick Smith en el Gigante de Arroyito" class="photo-img">
            <figcaption class="epigrafe">
              Luis Fernando Saritama y Patrick Smith en la previa del duelo frente a Rosario Central en el Gigante de Arroyito.
            </figcaption>
          </figure>

          <p>
            La combinación no es casual. Saritama aporta la lectura del vestuario y la experiencia de haber jugado. Smith se encarga de los procesos, los protocolos internos, el plan de sucesión de juveniles y la relación del día a día con el cuerpo técnico y el plantel. Para Smith, el club es singular en Sudamérica porque <strong>promueve el crecimiento de profesionales que no vienen del campo de juego</strong> y les da un lugar en la mesa de&nbsp;decisiones.
          </p>

          <h3>El mapa del <em>scouting</em></h3>

          <p>
            El área de captación la dirige desde agosto de 2021 el español <strong>Arkaitz Mota</strong>, jefe de <em>scouting</em> tanto del fútbol profesional como de las formativas. Llegó a Ecuador con un recorrido de peso: pasó por el <em>scouting</em> del Barcelona entre 2002 y 2007, por la captación nacional e internacional del Real Madrid entre 2008 y 2014 y por la academia&nbsp;Aspire.
          </p>

          <figure class="photo-figure-plain">
            <img src="/assets/aistudio/a-mota_25fda679.webp" alt="Arkaitz Mota e Igor Oca junto a la Copa Sudamericana 2022" class="photo-img">
            <figcaption class="epigrafe">
              Arkaitz Mota (a la derecha) e Igor Oca con la Sudamericana 2022 en Córdoba.
            </figcaption>
          </figure>

          <p>
            En el plano local, Mota fue pieza clave en una red que cubre todo el país, con foco en zonas vulnerables de la costa como Esmeraldas, el Valle del Chota y Guayaquil, de donde sale el <strong>80% de los chicos de formativas</strong>. La componen más de 800 escuelas, entre franquiciadas y convenidas, y cuatro centros de alto rendimiento propios. La idea es anticiparse hasta tres años al ingreso a la Sub-12, la categoría más chica del&nbsp;club.
          </p>

          <p>
            En paralelo, el departamento trabaja con Smith en el <strong>plan de sucesión del primer equipo</strong>. La premisa es contar con tres futbolistas por puesto, con el segundo o el tercero surgido de la cantera, y seguir de manera permanente varias ligas sudamericanas durante todo el año. Como el club vende talentos incluso antes de que cumplan 18, necesita tener siempre dos o tres alternativas evaluadas en cada posición. Esa estrategia empieza a replicarse en el esquema multiclub, que incluye proyectos en Colombia, Panamá y Brasil. En Curitiba, Mota participa en el armado junto al director deportivo William&nbsp;Thomas.
          </p>

          <h3>Fútbol Intelligence: el salto después de Vigo</h3>

          <p>
            Independiente del Valle recibe todo el tiempo a dirigentes y técnicos de otros países, y también manda a su gente a aprender afuera. En ese marco, Smith viajó tres semanas al <strong>Celta de Vigo</strong> y se reunió con Marco Garcés para hablar de transformación digital y de decisiones basadas en&nbsp;datos.
          </p>

          <figure class="photo-figure-plain">
            <img src="/assets/aistudio/vigo_792b1f48.jpeg" alt="Miembros del área de fútbol de Independiente del Valle en la ciudad deportiva del Celta de Vigo" class="photo-img">
            <figcaption class="epigrafe">
              Miembros del área de fútbol de Independiente del Valle en la ciudad deportiva del Celta de Vigo.
            </figcaption>
          </figure>

          <p>
            De ese intercambio nació Fútbol Intelligence, un área integrada por <strong>dos analistas que trabajan a distancia</strong>: uno desde España y un argentino, Roberto Aboian, confirmado en el cargo el 7 de agosto de 2026. Aboian venía de Argentinos Juniors, donde fue analista de datos del departamento de <em>scouting</em> entre abril de 2025 y febrero de 2026, y de Liverpool de Uruguay, donde trabajó como analista de video del primer equipo entre enero y mayo de este&nbsp;año.
          </p>

          <p>
            Consultado por <em>SCOUTEAR</em>, Aboian explicó que su tarea está <strong>centrada en proyectos</strong>. Consiste en ordenar el área de <em>scouting</em> desde los datos, elaborar los reportes previos y posteriores a los partidos y, a mediano plazo, ponerse a disposición del cuerpo&nbsp;técnico.
          </p>

          <div class="tweet-embed-grid" aria-label="Publicaciones en X de Roberto Aboian">
            <figure class="tweet-embed-card" aria-label="Publicación en X de Roberto Aboian">
              <div class="tweet-embed-header">
                <span class="tweet-embed-kicker">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                  PUBLICACIÓN EN X
                </span>
                <span class="tweet-embed-account">@robaboian_</span>
              </div>
              <div class="tweet-embed-frame-wrap">
                <iframe
                  src="https://platform.twitter.com/embed/Tweet.html?id=2088327975456366720&lang=es"
                  title="Publicación en X de Roberto Aboian 1"
                  class="tweet-embed-iframe"
                  loading="lazy"
                  allowtransparency="true"
                ></iframe>
              </div>
              <figcaption class="tweet-embed-footer">
                <a
                  href="https://x.com/robaboian_/status/2088327975456366720?a=q4BHFTQ4I_svoUp4yqE&s=20"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="tweet-embed-link"
                >
                  Abrir publicación en X &rarr;
                </a>
              </figcaption>
            </figure>

            <figure class="tweet-embed-card" aria-label="Publicación en X de Roberto Aboian">
              <div class="tweet-embed-header">
                <span class="tweet-embed-kicker">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                  PUBLICACIÓN EN X
                </span>
                <span class="tweet-embed-account">@robaboian_</span>
              </div>
              <div class="tweet-embed-frame-wrap">
                <iframe
                  src="https://platform.twitter.com/embed/Tweet.html?id=2109065480057336225&lang=es"
                  title="Publicación en X de Roberto Aboian 2"
                  class="tweet-embed-iframe"
                  loading="lazy"
                  allowtransparency="true"
                ></iframe>
              </div>
              <figcaption class="tweet-embed-footer">
                <a
                  href="https://x.com/robaboian_/status/2109065480057336225?a=lwF5cEYHsxq32D2eGHA&s=20"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="tweet-embed-link"
                >
                  Abrir publicación en X &rarr;
                </a>
              </figcaption>
            </figure>
          </div>

          <p>
            Eso coincide con lo que describió Smith en <em>Fútbol Neto</em>. Por un lado, el área prepara informes previos y, sobre todo, <strong>reportes posteriores</strong>, que al día siguiente usan Saritama, Smith y el entrenador para evaluar si el equipo cumplió con el modelo de juego, más allá del resultado. Por otro, traduce a métricas el perfil que el club busca en cada posición, definido entre Mota, el técnico y la secretaría técnica, para filtrar jugadores en ligas que los <em>scouts</em> no llegan a cubrir por&nbsp;completo.
          </p>

          <h3>Blindar el método</h3>

          <p>
            Los entrenadores que triunfan en Independiente del Valle suelen dar el salto al exterior en un plazo de año y medio o dos. Por eso la dirección deportiva armó <strong>departamentos estandarizados</strong>, para que el conocimiento se quede en la institución cuando se va el técnico de&nbsp;turno.
          </p>

          <figure class="photo-figure-plain">
            <img src="/assets/aistudio/anselmi_9b16e7c1.jpg" alt="Martín Anselmi levantando un trofeo con Independiente del Valle" class="photo-img">
            <figcaption class="epigrafe">
              Después de Independiente del Valle, el entrenador argentino Martín Anselmi pasó por Cruz Azul, Porto, Botafogo y Elche.
            </figcaption>
          </figure>

          <p>
            Uno es el <strong>Departamento de Rendimiento Deportivo</strong>, creado junto al readaptador Alberto Ciegata, que reúne nutrición, preparación física, área médica, recuperación de lesiones y análisis de cargas con GPS. Así, la metodología física es del club y no del preparador físico del momento. Otro es el área de Metodología y Balón Parado, que funciona con una línea unificada desde 2016 y sumó hace poco una columna dedicada a la pelota parada, con una consultoría en cuatro etapas del especialista portugués Rui Sousa. En ese trabajo participan <em>scouting</em>, datos, el asistente institucional Jairo Campos, que se ocupa de retener el conocimiento dentro del club, e Ignacio Rizzo, del cuerpo técnico de&nbsp;Papa.
          </p>

          <p>
            La contención humana también está estructurada. En el primer equipo, Smith trabajó con el psicólogo del club en un protocolo de entrevistas personales previas al fichaje, para conocer el entorno familiar y la personalidad del jugador. En formativas, el área IDV Raíces acompaña el desarraigo de los <strong>220 jugadores y las 80 jugadoras</strong> que viven, estudian y comen todo el año dentro del&nbsp;predio.
          </p>

          <figure class="reel-embed-card" aria-label="Publicación de Instagram de Revista Ekos sobre IDV Raíces">
            <div class="reel-embed-header">
              <span class="reel-embed-kicker">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
                PUBLICACIÓN DE INSTAGRAM
              </span>
              <span class="reel-embed-account">Revista Ekos</span>
            </div>
            <div class="reel-embed-frame-wrap">
              <iframe
                src="https://www.instagram.com/p/DbY0leqDdOr/embed/"
                title="Publicación de Instagram de Revista Ekos sobre IDV Raíces"
                class="reel-embed-iframe"
                loading="lazy"
                allowfullscreen
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
              ></iframe>
            </div>
            <figcaption class="reel-embed-footer">
              <a
                href="https://www.instagram.com/p/DbY0leqDdOr/?utm_source=ig_web_copy_link&hvrq=NTc4MTIwNjQ2YQ=="
                target="_blank"
                rel="noopener noreferrer"
                class="reel-embed-link"
              >
                Abrir publicación en Instagram &rarr;
              </a>
            </figcaption>
          </figure>

          <h3>El valor del <em>scouting</em> dentro del modelo</h3>

          <p>
            En Independiente del Valle, el <em>scouting</em> y el análisis de datos <strong>no compiten con el ojo del entrenador ni con el vestuario</strong>. Conviven dentro del mismo sistema. El video y la entrevista personal siguen pesando mucho a la hora de cerrar una contratación, pero los datos ordenan la búsqueda, amplían el radar y permiten evaluar el propio modelo de&nbsp;juego.
          </p>

          <p>
            Ese equilibrio explica por qué el club se volvió una <strong>referencia continental</strong>. En Sangolquí, la secretaría técnica no es un accesorio del mercado de pases, sino la garantía de que el proyecto siga produciendo y compitiendo sin perder su&nbsp;identidad.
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
          <a href="https://www.instagram.com/scoutear_revista/" target="_blank" rel="noopener" class="btn-social">
            Instagram
          </a>
          <a href="https://www.youtube.com/channel/UCysdUHHjwsV3RuZhrVO3-cA" target="_blank" rel="noopener" class="btn-social">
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
        <a href="#" class="btn-nav btn-nav-outline" data-page="inicio">
          &larr; Volver a Inicio
        </a>

        <a href="#" class="btn-nav btn-nav-solid" data-page="sobre-nosotros">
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
    description: 'Qué es SCOUTEAR, ejes de cobertura, público y alcance editorial y equipo.',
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

    .parrafo:last-child {
      margin-bottom: 0;
    }

    .grid-datos-2 {
      display: grid;
      grid-template-columns: 1fr;
      gap: 14px;
      margin-top: 14px;
    }

    .item-dato {
      background-color: #FAFCFE;
      border: 1px solid var(--borde-suave);
      border-left: 4px solid var(--azul-medio);
      border-radius: 3px;
      padding: 16px;
    }

    .dato-etiqueta {
      font-family: var(--fuente-titulo);
      font-size: 0.92rem;
      font-weight: 700;
      font-style: italic;
      text-transform: uppercase;
      color: var(--azul-marino);
      letter-spacing: 0.6px;
      margin-bottom: 6px;
    }

    .dato-valor {
      font-weight: 400;
      color: #2D3E52;
      font-size: 0.96rem;
      line-height: 1.55;
    }

    .equipo-mail {
      color: var(--azul-medio);
      font-weight: 700;
      text-decoration: none;
    }

    .equipo-mail:hover {
      text-decoration: underline;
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

    .grid-embeds-2 {
      display: grid;
      grid-template-columns: 1fr;
      gap: 18px;
      align-items: start;
    }

    .channel-embed-card {
      background-color: #F4F7FB;
      border: 1px solid var(--borde-suave);
      border-top: 3px solid var(--azul-medio);
      border-radius: 4px;
      overflow: hidden;
      box-shadow: 0 4px 12px rgba(15, 45, 92, 0.08);
    }

    .channel-embed-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 10px 14px;
      background-color: var(--azul-marino);
      color: var(--blanco);
    }

    .channel-embed-kicker {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-family: var(--fuente-titulo);
      font-size: 0.78rem;
      font-weight: 700;
      font-style: italic;
      text-transform: uppercase;
      letter-spacing: 1px;
      color: var(--celeste);
    }

    .channel-embed-account {
      font-size: 0.78rem;
      font-weight: 600;
      color: #DCEAF7;
    }

    .channel-embed-video-ratio {
      position: relative;
      width: 100%;
      aspect-ratio: 16 / 9;
      background-color: #081B38;
    }

    .channel-embed-video-iframe {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      border: 0;
      display: block;
    }

    .channel-embed-ig-wrap {
      width: 100%;
      background-color: var(--blanco);
    }

    .channel-embed-ig-iframe {
      display: block;
      width: 100%;
      height: 460px;
      border: 0;
      background-color: var(--blanco);
    }

    .channel-embed-footer {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 10px 14px;
      background-color: #F4F7FB;
      border-top: 1px solid var(--borde-suave);
    }

    .channel-embed-link {
      font-family: var(--fuente-titulo);
      font-size: 0.84rem;
      font-weight: 700;
      font-style: italic;
      text-transform: uppercase;
      letter-spacing: 0.6px;
      color: var(--azul-marino);
      text-decoration: none;
    }

    .channel-embed-link:hover {
      color: var(--azul-medio);
      text-decoration: underline;
    }

    @media (min-width: 680px) {
      .grid-datos-2 {
        grid-template-columns: repeat(2, 1fr);
      }
      .grid-embeds-2 {
        grid-template-columns: repeat(2, minmax(0, 1fr));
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
          <strong>SCOUTEAR</strong> es una publicación periodística especializada dedicada a visibilizar y analizar el trabajo de los <em>scouts</em> (ojeadores) y su interacción con los distintos estamentos de la industria del fútbol: secretarías técnicas, cuerpos técnicos, analistas de datos, directivos y empresas de tecnología aplicada al deporte.
        </p>
      </section>

      <!-- QUÉ ABORDAMOS -->
      <section class="seccion-card">
        <h2 class="titulo-card">Qué abordamos en cada publicación</h2>
        <div class="grid-datos-2">
          <div class="item-dato">
            <div class="dato-etiqueta"><em>Scouting</em> en el exterior</div>
            <div class="dato-valor">
              Historias sobre procesos de selección, detección de talento y el trabajo cotidiano de ojeadores en ligas y clubes de todo el mundo.
            </div>
          </div>

          <div class="item-dato">
            <div class="dato-etiqueta">Entrevistas en primera persona</div>
            <div class="dato-valor">
              Conversaciones en profundidad con profesionales del área sobre metodologías de captación, formación y lectura de mercados.
            </div>
          </div>

          <div class="item-dato">
            <div class="dato-etiqueta">Gestión formativa y secretarías técnicas</div>
            <div class="dato-valor">
              Crónicas y radiografías sobre cómo se estructuran las áreas deportivas y el trabajo con futbolistas juveniles en clubes profesionales.
            </div>
          </div>

          <div class="item-dato">
            <div class="dato-etiqueta">Mercado, datos y rentabilidad</div>
            <div class="dato-valor">
              Análisis económico y de movimientos de mercado para entender el impacto deportivo y financiero de invertir en <em>scouting</em>.
            </div>
          </div>
        </div>
      </section>

      <!-- PÚBLICO Y ALCANCE EDITORIAL -->
      <section class="seccion-card">
        <h2 class="titulo-card">Público y alcance editorial</h2>
        <div class="grid-datos-2">
          <div class="item-dato">
            <div class="dato-etiqueta">A quién está dirigida</div>
            <div class="dato-valor">
              Profesionales de la industria, estudiantes e interesados en el <em>scouting</em> y la dirección deportiva, dentro del público hispanohablante y con foco principal en Argentina.
            </div>
          </div>

          <div class="item-dato">
            <div class="dato-etiqueta">Enfoque y límites del proyecto</div>
            <div class="dato-valor">
              El eje está puesto en los procesos, estructuras e historias de trabajo: no publicamos evaluaciones individuales de futbolistas, actualidad de partidos ni servicios de representación o intermediación de pases.
            </div>
          </div>
        </div>
      </section>

      <!-- EL EQUIPO -->
      <section class="seccion-card">
        <h2 class="titulo-card">Equipo</h2>
        <p class="parrafo">
          <strong>Dirección, Redacción, Edición y Diseño:</strong> Matías Bocchicchio.
        </p>
        <p class="parrafo">
          <strong>Contacto editorial y comercial:</strong> <a href="mailto:revistascoutear@gmail.com" class="equipo-mail">revistascoutear@gmail.com</a>
        </p>
      </section>

      <!-- CANALES OFICIALES -->
      <section class="seccion-card">
        <h2 class="titulo-card">Seguinos en nuestras redes</h2>
        <div class="grid-embeds-2">
          <figure class="channel-embed-card" aria-label="Canal de YouTube oficial de SCOUTEAR">
            <div class="channel-embed-header">
              <span class="channel-embed-kicker">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
                YOUTUBE · CANAL OFICIAL
              </span>
              <span class="channel-embed-account">SCOUTEAR</span>
            </div>
            <div class="channel-embed-video-ratio">
              <iframe
                src="https://www.youtube.com/embed/videoseries?list=UUysdUHHjwsV3RuZhrVO3-cA"
                title="Canal de YouTube de SCOUTEAR"
                class="channel-embed-video-iframe"
                loading="lazy"
                referrerpolicy="strict-origin-when-cross-origin"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowfullscreen
              ></iframe>
            </div>
            <figcaption class="channel-embed-footer">
              <a
                href="https://www.youtube.com/channel/UCysdUHHjwsV3RuZhrVO3-cA"
                target="_blank"
                rel="noopener noreferrer"
                class="channel-embed-link"
              >
                Abrir canal en YouTube &rarr;
              </a>
            </figcaption>
          </figure>

          <figure class="channel-embed-card" aria-label="Perfil oficial de Instagram de SCOUTEAR">
            <div class="channel-embed-header">
              <span class="channel-embed-kicker">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
                INSTAGRAM · PERFIL OFICIAL
              </span>
              <span class="channel-embed-account">@scoutear_revista</span>
            </div>
            <div class="channel-embed-ig-wrap">
              <iframe
                src="https://www.instagram.com/scoutear_revista/embed/"
                title="Instagram oficial de SCOUTEAR (@scoutear_revista)"
                class="channel-embed-ig-iframe"
                loading="lazy"
                allowfullscreen
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
              ></iframe>
            </div>
            <figcaption class="channel-embed-footer">
              <a
                href="https://www.instagram.com/scoutear_revista/"
                target="_blank"
                rel="noopener noreferrer"
                class="channel-embed-link"
              >
                Abrir perfil en Instagram &rarr;
              </a>
            </figcaption>
          </figure>
        </div>
      </section>

      <nav class="nav-acciones" aria-label="Navegación de página">
        <a href="#" class="btn-nav btn-nav-outline" data-page="como-scoutea">
          &larr; Volver a Cómo scoutea
        </a>

        <a href="#" class="btn-nav btn-nav-solid" data-page="inicio">
          Volver a Inicio &rarr;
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
            <a href="mailto:revistascoutear@gmail.com?subject=Consulta%20SCOUTEAR" class="btn-direct-mail">
              Escribir a revistascoutear@gmail.com
            </a>
          </div>

          <div>
            <h3 style="font-family: var(--fuente-titulo); font-size: 1.05rem; font-weight: 700; font-style: italic; color: var(--azul-marino); text-transform: uppercase; margin-bottom: 6px;">
              Redes sociales
            </h3>
            <div class="grid-redes">
              <a href="https://www.instagram.com/scoutear_revista/" target="_blank" rel="noopener" class="btn-social">Instagram</a>
              <a href="https://www.youtube.com/channel/UCysdUHHjwsV3RuZhrVO3-cA" target="_blank" rel="noopener" class="btn-social">YouTube</a>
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
        <a href="#" class="btn-nav btn-nav-outline" data-page="sobre-nosotros">
          &larr; Volver a Sobre nosotros
        </a>

        <a href="#" class="btn-nav btn-nav-solid" data-page="inicio">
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

      var emailDestino = "revistascoutear@gmail.com";

      var subjectEncoded = encodeURIComponent("[" + asunto + "] Contacto de " + nombre);
      var bodyEncoded = encodeURIComponent("Nombre: " + nombre + "\\n\\nMensaje:\\n" + mensaje);

      window.location.href = "mailto:" + emailDestino + "?subject=" + subjectEncoded + "&body=" + bodyEncoded;
    }
  </script>

</body>
</html>`,
  },
];
