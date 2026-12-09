export interface MagazineArticle {
  id: string;
  title: string;
  subtitle: string;
  author: string;
  photographer?: string;
  pageRange: string;
  category: string;
  readTime: string;
  lead: string;
  quote?: string;
  contentParagraphs: string[];
  imageSrc?: string;
  imageCaption?: string;
}

export interface MagazineIssue {
  title: string;
  subtitle: string;
  issueNumber: string;
  seasonYear: string;
  dimensions: string;
  pagesCount: number;
  paperStock: string;
  circulation: string;
  coverImage: string;
  spreadImage: string;
  featureImage: string;
  curatorialStatement: string;
  colophon: {
    editorInChief: string;
    artDirection: string;
    editorialDesign: string;
    photography: string;
    typography: string;
    press: string;
    location: string;
  };
  articles: MagazineArticle[];
}
