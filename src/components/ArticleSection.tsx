import React, { useState } from 'react';
import { MagazineArticle } from '../types/magazine';
import { ArrowUpRight } from 'lucide-react';

interface ArticleSectionProps {
  articles: MagazineArticle[];
}

export const ArticleSection: React.FC<ArticleSectionProps> = ({ articles }) => {
  const [selectedArticleId, setSelectedArticleId] = useState(articles[0]?.id || '');
  const activeArticle = articles.find((a) => a.id === selectedArticleId) || articles[0];

  return (
    <section id="articulos" className="py-20 px-6 max-w-7xl mx-auto border-t border-stone-200 dark:border-stone-800">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-4 border-b border-stone-200 dark:border-stone-800">
        <div>
          <div className="text-xs uppercase tracking-widest text-stone-500 dark:text-stone-400 mb-1">
            Contenidos Seleccionados · Crónicas & Ensayos
          </div>
          <h2 className="text-3xl lg:text-4xl font-editorial-serif font-medium text-stone-900 dark:text-stone-100">
            Artículos y Ensayos de la Edición
          </h2>
        </div>

        {/* Tab switcher */}
        <div className="flex flex-wrap gap-2">
          {articles.map((art, index) => (
            <button
              key={art.id}
              onClick={() => setSelectedArticleId(art.id)}
              className={`px-3.5 py-1.5 text-xs font-medium transition-all cursor-pointer rounded-xs ${
                selectedArticleId === art.id
                  ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900'
                  : 'bg-stone-100 dark:bg-stone-900 text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100'
              }`}
            >
              0{index + 1}. {art.category}
            </button>
          ))}
        </div>
      </div>

      {activeArticle && (
        <article className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Main Reading Column (70% - 8 cols) */}
          <div className="lg:col-span-8 space-y-8">
            <div>
              {/* Unboxed Metadata (Zero-pill discipline) */}
              <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-4">
                <span>{activeArticle.category}</span>
                <span aria-hidden="true">·</span>
                <span>{activeArticle.pageRange}</span>
                <span aria-hidden="true">·</span>
                <span>{activeArticle.readTime}</span>
              </div>

              <h3 className="text-3xl lg:text-4xl font-editorial-serif font-normal text-stone-900 dark:text-stone-100 leading-tight mb-3">
                {activeArticle.title}
              </h3>

              <p className="text-base lg:text-lg font-serif italic text-stone-600 dark:text-stone-300">
                {activeArticle.subtitle}
              </p>
            </div>

            {/* Lead paragraph */}
            <div className="text-base text-stone-800 dark:text-stone-200 font-medium leading-relaxed pb-4 border-b border-stone-200 dark:border-stone-800">
              {activeArticle.lead}
            </div>

            {/* Drop Cap Opening Paragraph */}
            {activeArticle.contentParagraphs[0] && (
              <p className="text-stone-700 dark:text-stone-300 text-base leading-relaxed first-letter:text-5xl first-letter:font-editorial-serif first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-stone-900 dark:first-letter:text-stone-100">
                {activeArticle.contentParagraphs[0]}
              </p>
            )}

            {/* Wide Pull Quote */}
            {activeArticle.quote && (
              <blockquote className="my-8 py-6 border-y border-stone-300 dark:border-stone-700">
                <p className="text-xl lg:text-2xl font-editorial-serif italic text-stone-800 dark:text-stone-200 leading-snug">
                  &ldquo;{activeArticle.quote}&rdquo;
                </p>
                <cite className="block mt-3 text-xs tracking-widest uppercase font-sans not-italic text-stone-500 dark:text-stone-400">
                  — {activeArticle.author} · Fragmento del texto original
                </cite>
              </blockquote>
            )}

            {/* Subsequent Paragraphs */}
            {activeArticle.contentParagraphs.slice(1).map((para, i) => (
              <p key={i} className="text-stone-700 dark:text-stone-300 text-base leading-relaxed">
                {para}
              </p>
            ))}

            {/* Bylines */}
            <div className="pt-6 border-t border-stone-200 dark:border-stone-800 flex flex-wrap items-center justify-between text-xs text-stone-500 dark:text-stone-400">
              <div>
                <span className="font-semibold text-stone-900 dark:text-stone-200">Texto:</span> {activeArticle.author}
              </div>
              {activeArticle.photographer && (
                <div>
                  <span className="font-semibold text-stone-900 dark:text-stone-200">Fotografía:</span>{' '}
                  {activeArticle.photographer}
                </div>
              )}
            </div>
          </div>

          {/* Right Column / Margin Notes & Visual (4 cols) */}
          <div className="lg:col-span-4 space-y-6 lg:pl-6 lg:border-l border-stone-200 dark:border-stone-800">
            {activeArticle.imageSrc && (
              <div className="space-y-2">
                <div className="overflow-hidden bg-stone-100 dark:bg-stone-900 border border-stone-200 dark:border-stone-800">
                  <img
                    src={activeArticle.imageSrc}
                    alt={activeArticle.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-auto object-cover hover:scale-102 transition-transform duration-500"
                  />
                </div>
                {activeArticle.imageCaption && (
                  <p className="text-xs font-serif italic text-stone-500 dark:text-stone-400 leading-snug">
                    {activeArticle.imageCaption}
                  </p>
                )}
              </div>
            )}

            {/* Curatorial Margin Note */}
            <div className="p-5 bg-stone-100/70 dark:bg-stone-900/40 border border-stone-200 dark:border-stone-800 space-y-2">
              <div className="text-xs uppercase tracking-widest text-stone-500 dark:text-stone-400 font-semibold">
                Nota de Edición
              </div>
              <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed font-sans">
                Este pliego forma parte de la serie curatorial sobre el espacio doméstico y la monumentalidad. Maquetado en caja tipográfica de 120 mm de ancho para garantizar una cadencia de lectura pausada.
              </p>
            </div>

            {/* Table of Contents Quick Peek */}
            <div className="space-y-2 pt-4">
              <div className="text-xs uppercase tracking-widest text-stone-500 dark:text-stone-400 font-semibold mb-2">
                Otros artículos en este número
              </div>
              <ul className="space-y-2">
                {articles.map((item) => (
                  <li key={item.id}>
                    <button
                      onClick={() => setSelectedArticleId(item.id)}
                      className={`text-left text-xs w-full flex items-center justify-between py-1.5 transition-colors cursor-pointer border-b border-stone-200/50 dark:border-stone-800/50 ${
                        item.id === selectedArticleId
                          ? 'font-semibold text-stone-900 dark:text-stone-100'
                          : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white'
                      }`}
                    >
                      <span className="truncate pr-2">{item.title}</span>
                      <ArrowUpRight className="w-3 h-3 shrink-0 opacity-70" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </article>
      )}
    </section>
  );
};
