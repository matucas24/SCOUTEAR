import { MagazineIssue } from '../types/magazine';

export const initialMagazineData: MagazineIssue = {
  title: 'ÉPOQUE',
  subtitle: 'Revista de Arte, Arquitectura y Cultura Material',
  issueNumber: 'Volumen 14',
  seasonYear: 'Otoño / Invierno 2024',
  dimensions: '210 × 280 mm · Cosido a la vista',
  pagesCount: 148,
  paperStock: 'Fedrigoni Arena Natural Bulk 140g · Cubierta Tintoretto Gesso 300g',
  circulation: '1.200 ejemplares numerados a mano',
  coverImage: '/src/assets/images/magazine_cover_editorial_1793881991760.jpg',
  spreadImage: '/src/assets/images/magazine_spread_editorial_1793881992482.jpg',
  featureImage: '/src/assets/images/magazine_feature_article_1793881992628.jpg',
  curatorialStatement:
    'Una investigación visual sobre la escala, el hormigón y la luz mediterránea. Este número explora cómo los volúmenes arquitectónicos dialogan con la intimidad de los objetos cotidianos y la permanencia de la tinta sobre papel.',
  colophon: {
    editorInChief: 'Mati Bocchicchio & Consejo Editorial',
    artDirection: 'Taller de Tipografía y Diseño',
    editorialDesign: 'Composición editorial en retícula de 12 columnas',
    photography: 'Eleanor Vance, Lucas Morán y Archivo Histórico',
    typography: 'Cormorant Garamond (titulares) & Plus Jakarta Sans (cuerpo de texto)',
    press: 'Imprenta Artesanal Gráfica Moderna',
    location: 'Buenos Aires / Madrid',
  },
  articles: [
    {
      id: 'brutalist-ascension',
      title: 'La Ascensión Brutalista: Masa, Sombra y Silencio',
      subtitle: 'Entrevista monográfica con el escultor Anna Elisabetha',
      author: 'Clara Santillán',
      photographer: 'Eleanor Vance',
      pageRange: 'Págs. 14 – 29',
      category: 'Arquitectura & Escultura',
      readTime: '8 min de lectura',
      lead:
        'En los suburbios del valle, una serie de monolitos de hormigón armado desafía la gravedad mediante un juego riguroso de vacíos y claroscuros.',
      quote:
        'El hormigón no es solo un material constructivo; es la fosilización del tiempo y la huella indeleble de las manos que moldearon el encofrado.',
      contentParagraphs: [
        'Durante la transición de mediados de siglo, la luz natural dejó de concebirse como un mero factor lumínico y pasó a entenderse como un elemento activo en la modulación del espacio arquitectónico.',
        'En las piezas de Anna Elisabetha, la escala humana se vuelve consciente de su pequeñez. No se trata de una monumentalidad abrumadora, sino de un refugio telúrico que invita a la contemplación silenciosa.',
        'La composición editorial de este pliego utiliza amplios márgenes de descanso visual, permitiendo que la fotografía en blanco y negro respire junto a columnas de texto medidas meticulosamente a 65 caracteres por línea.',
      ],
      imageSrc: '/src/assets/images/magazine_cover_editorial_1793881991760.jpg',
      imageCaption: 'Fig. 01 — Monolito de encofrado texturado al sol del atardecer.',
    },
    {
      id: 'sculpted-simplicity',
      title: 'Simplicidad Esculpida: Objetos con Alma',
      subtitle: 'Un recorrido por los talleres de cerámica experimental',
      author: 'Julián Bellocq',
      photographer: 'Archivo Editorial',
      pageRange: 'Págs. 48 – 61',
      category: 'Cultura Material',
      readTime: '6 min de lectura',
      lead:
        'Explorando la belleza intrínseca de los materiales crudos y la narrativa que emerge de las piezas modeladas a mano.',
      quote:
        'Cuando retiramos lo superfluo, no queda la nada; queda la verdad honesta de la materia prima.',
      contentParagraphs: [
        'El gres de alta temperatura y los esmaltes de ceniza vegetal revelan una tonalidad que ninguna pantalla digital puede simular con exactitud. El pliego central de este reportaje pone en contraste la textura táctil del papel mate con la suavidad vidriada de los recipientes.',
        'Cada objeto cuenta la historia de un proceso sin prisa, una cadencia artesanal que resiste a la inmediatez contemporánea y encuentra en la revista impresa su soporte natural.',
      ],
      imageSrc: '/src/assets/images/magazine_spread_editorial_1793881992482.jpg',
      imageCaption: 'Fig. 02 — Pliego central desplegado: diálogo entre tipografía serifa y fotografía de bodegón.',
    },
    {
      id: 'geometry-and-light',
      title: 'Geometría y Luz: Terrenos de Arcilla',
      subtitle: 'Estudio espacial de la Casa Terracota en las costas del sur',
      author: 'Sofía Miró',
      photographer: 'Lucas Morán',
      pageRange: 'Págs. 74 – 89',
      category: 'Espacio & Paisaje',
      readTime: '7 min de lectura',
      lead:
        'Planos inclinados de color ocre y vanos geométricos que capturan la brisa marina y organizan el tránsito solar a lo largo de las estaciones.',
      quote:
        'La arquitectura debe fundirse con el polvo del suelo del que brota para no sentirse una intrusa en el horizonte.',
      contentParagraphs: [
        'Construida enteramente con áridos locales y mortero pigmentado con tierras naturales, la vivienda prescinde de adornos para concentrarse en la pureza de sus escalinatas exteriores y patios de sombra.',
        'La maquetación de esta crónica aprovecha la proporción áurea para ubicar las citas destacadas en la mitad superior de la página, guiando al lector en una experiencia inmersiva.',
      ],
      imageSrc: '/src/assets/images/magazine_feature_article_1793881992628.jpg',
      imageCaption: 'Fig. 03 — Escalera de terracota y cielo recortado en ángulo cenital.',
    },
  ],
};
