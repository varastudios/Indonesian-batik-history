import React, { useState } from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
import { JOURNAL_ARTICLES } from '../data/editorial';
import { BatikMotif } from '../types/batik';

interface JournalSectionProps {
  motifs: BatikMotif[];
  onSelectMotif: (id: string) => void;
}

export const JournalSection: React.FC<JournalSectionProps> = ({
  motifs,
  onSelectMotif
}) => {
  const [selectedArticleId, setSelectedArticleId] = useState(JOURNAL_ARTICLES[0].id);

  const activeArticle =
    JOURNAL_ARTICLES.find((a) => a.id === selectedArticleId) || JOURNAL_ARTICLES[0];
  const relatedMotif = motifs.find((m) => m.id === activeArticle.relatedMotifId);

  return (
    <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
      <div className="border-b border-[#E2D6C5] pb-8">
        <p className="text-xs font-medium tracking-widest text-[#9E5D68]">
          CULTURAL DISCOURSE &amp; TEXTILE MONOGRAPHS
        </p>
        <h2 className="mt-2 font-serif text-3xl font-semibold text-[#2A1D19] sm:text-4xl">
          The Pusaka Batik Journal
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#6E5A54]">
          Long-form essays exploring Indonesian craft philosophy, botanical dye chemistry,
          ceremonial attire, and outer-archipelago textile discoveries.
        </p>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        {/* Left Article Index Rail */}
        <div className="space-y-3 lg:col-span-4">
          {JOURNAL_ARTICLES.map((article) => {
            const isSelected = article.id === activeArticle.id;
            return (
              <button
                key={article.id}
                type="button"
                onClick={() => setSelectedArticleId(article.id)}
                className={`w-full cursor-pointer rounded-xl border p-4 text-left transition-colors ${
                  isSelected
                    ? 'border-[#9E5D68] bg-[#F5E2E6]/45'
                    : 'border-[#DFD2C0] bg-[#FBF8F3] hover:border-[#B5727C]'
                }`}
              >
                <p className="text-xs text-[#6E5A54]">
                  {article.category} · {article.readTime}
                </p>
                <h3 className="mt-1 font-serif text-xl font-semibold leading-snug text-[#2A1D19]">
                  {article.title}
                </h3>
                <p className="mt-1.5 text-xs text-[#6E5A54]">
                  By {article.author} · {article.publishedDate}
                </p>
              </button>
            );
          })}
        </div>

        {/* Right Editorial Monograph Canvas (Asymmetric 70/30 layout inside) */}
        <article className="rounded-2xl border border-[#DFD2C0] bg-[#FBF8F3] p-6 sm:p-10 lg:col-span-8">
          <div className="border-b border-[#E4D8C8] pb-6">
            <p className="text-xs font-medium tracking-widest text-[#9E5D68]">
              {activeArticle.category.toUpperCase()} · {activeArticle.publishedDate.toUpperCase()} ·{' '}
              {activeArticle.readTime.toUpperCase()}
            </p>
            <h3 className="mt-3 font-serif text-3xl font-semibold leading-tight text-[#2A1D19] sm:text-4xl">
              {activeArticle.title}
            </h3>
            <p className="mt-2 font-serif text-lg italic text-[#6E5A54]">
              {activeArticle.subtitle}
            </p>
            <p className="mt-4 text-xs text-[#6E5A54]">
              Written by <strong className="text-[#2A1D19]">{activeArticle.author}</strong> —{' '}
              {activeArticle.authorRole}
            </p>
          </div>

          <div className="mt-7 grid gap-8 md:grid-cols-12">
            {/* Main Reading Column */}
            <div className="space-y-5 text-[15px] leading-[1.8] text-[#3B2A25] md:col-span-8">
              <p className="first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-5xl first-letter:font-semibold first-letter:leading-none first-letter:text-[#9E5D68]">
                {activeArticle.paragraphs[0]}
              </p>

              {/* Editorial Pull Quote with hairline top/bottom dividers */}
              <blockquote className="my-6 border-y border-[#DFD2C0] py-5 text-center font-serif text-xl italic leading-relaxed text-[#2A1D19]">
                “{activeArticle.pullQuote}”
              </blockquote>

              {activeArticle.paragraphs.slice(1).map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            {/* Margin Notes & Related Motif */}
            <aside className="space-y-5 md:col-span-4">
              <div className="rounded-xl border border-[#E2D6C5] bg-[#F5EFE6] p-4">
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9E5D68]">
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>ARCHIVE MARGIN NOTE</span>
                </p>
                <h4 className="mt-2 font-serif text-lg font-semibold text-[#2A1D19]">
                  {activeArticle.marginNoteTitle}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-[#4F3A33]">
                  {activeArticle.marginNoteBody}
                </p>
              </div>

              {relatedMotif && (
                <div className="rounded-xl border border-[#DFD2C0] bg-[#FBF8F3] p-4">
                  <p className="text-xs text-[#6E5A54]">Referenced Specimen</p>
                  <p className="mt-1 font-serif text-xl font-semibold text-[#2A1D19]">
                    {relatedMotif.name}
                  </p>
                  <p className="mt-1 text-xs text-[#6E5A54]">{relatedMotif.regionLabel}</p>
                  <button
                    type="button"
                    onClick={() => onSelectMotif(relatedMotif.id)}
                    className="mt-3 inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-[#9E5D68] hover:text-[#2A1D19]"
                  >
                    <span>Inspect Motif Dossier</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              )}
            </aside>
          </div>
        </article>
      </div>
    </section>
  );
};

export const AboutArchiveSection: React.FC = () => {
  return (
    <section className="mx-auto max-w-5xl px-5 py-14 sm:px-8">
      <div className="rounded-2xl border border-[#DFD2C0] bg-[#FBF8F3] p-8 sm:p-12">
        <p className="text-xs font-medium tracking-widest text-[#9E5D68]">
          ABOUT PUSAKA BATIK
        </p>
        <h2 className="mt-2 font-serif text-3xl font-semibold text-[#2A1D19] sm:text-4xl">
          A Non-Commercial Sanctuary for Indonesian Textile Heritage
        </h2>
        <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-[#4F3A33]">
          <p>
            <strong>Pusaka Batik</strong> was conceived as a dedicated digital cultural museum
            and botanical archive—never a retail storefront. Our mission is to honor the
            generations of Indonesian mothers, court artisans, coastal dye masters, and
            indigenous carvers whose hands preserved wax-resist heritage across centuries.
          </p>
          <p>
            Every pattern entry is researched against Indonesian museum scholarship, regional
            terminology, and traditional dye botany—representing courtly <em>Vorstenlanden</em>{' '}
            traditions alongside cosmopolitan <em>Pesisir</em> ports and outer-island voices
            from Sumatra, Kalimantan, Sulawesi, Bali, Madura, and Papua.
          </p>
        </div>

        <div className="mt-8 grid gap-6 border-t border-[#E4D8C8] pt-8 sm:grid-cols-3">
          <div>
            <h3 className="font-serif text-lg font-semibold text-[#2A1D19]">
              Cultural Accuracy
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[#6E5A54]">
              Origins, ceremonial protocols, and symbolic narratives are attributed faithfully to
              their specific regional communities.
            </p>
          </div>
          <div>
            <h3 className="font-serif text-lg font-semibold text-[#2A1D19]">
              Craft Literacy
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[#6E5A54]">
              Visual tools help visitors distinguish authentic hot-wax <em>Batik Tulis</em> and{' '}
              <em>Cap</em> from printed imitations.
            </p>
          </div>
          <div>
            <h3 className="font-serif text-lg font-semibold text-[#2A1D19]">
              Living Botanical Roots
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[#6E5A54]">
              Celebrates Indonesia’s natural indigo, soga bark, and mengkudu dye gardens that
              sustain eco-conscious workshops today.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
