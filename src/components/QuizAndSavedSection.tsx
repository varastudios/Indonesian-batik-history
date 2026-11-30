import React, { useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Columns2,
  RotateCcw,
  Trash2,
  XCircle
} from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/editorial';
import { BatikMotif } from '../types/batik';
import { BatikPatternSvg, MotifVisualFrame } from './BatikPatternSwatch';

export const QuizSection: React.FC = () => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const q = QUIZ_QUESTIONS[currentIdx];

  const handleChoose = (idx: number) => {
    if (selectedOpt !== null) return;
    setSelectedOpt(idx);
    if (idx === q.correctIndex) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 < QUIZ_QUESTIONS.length) {
      setCurrentIdx((i) => i + 1);
      setSelectedOpt(null);
    } else {
      setFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedOpt(null);
    setScore(0);
    setFinished(false);
  };

  return (
    <section className="mx-auto max-w-4xl px-5 py-12 sm:px-8">
      <div className="border-b border-[#E2D6C5] pb-8 text-center">
        <p className="text-xs font-medium tracking-widest text-[#9E5D68]">
          INTERACTIVE CULTURAL CHALLENGE
        </p>
        <h2 className="mt-2 font-serif text-3xl font-semibold text-[#2A1D19] sm:text-4xl">
          Batik Knowledge &amp; Pattern Recognition Quiz
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-sm text-[#6E5A54]">
          Test your eye on traditional motif geometry, regional origins across Indonesia, and
          century-old wax-resist heritage.
        </p>
      </div>

      {finished ? (
        <div className="mt-8 rounded-2xl border border-[#DFD2C0] bg-[#FBF8F3] p-8 text-center sm:p-10">
          <p className="text-xs font-medium tracking-widest text-[#9E5D68]">
            CHALLENGE COMPLETE
          </p>
          <p className="mt-3 font-serif text-5xl font-semibold tabular-nums text-[#2A1D19]">
            {score} / {QUIZ_QUESTIONS.length}
          </p>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#4F3A33]">
            {score >= 7
              ? 'Remarkable mastery — you read Javanese and archipelago batik traditions with the discerning eye of a museum curator.'
              : score >= 4
                ? 'Well explored! You recognize several foundational motifs and regional customs across Indonesia.'
                : 'A wonderful beginning. Explore the Encyclopedia and Pattern Recognition Lab, then try the challenge again.'}
          </p>

          <button
            type="button"
            onClick={handleRestart}
            className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#2A1D19] px-5 py-2.5 text-sm font-medium text-[#FBF8F3] hover:bg-[#4F3A33]"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Retake Knowledge Challenge</span>
          </button>
        </div>
      ) : (
        <div className="mt-8 rounded-2xl border border-[#DFD2C0] bg-[#FBF8F3] p-6 sm:p-8">
          {/* Progress Header */}
          <div className="flex items-center justify-between text-xs text-[#6E5A54]">
            <span>
              {q.category} · Question{' '}
              <strong className="tabular-nums text-[#2A1D19]">
                {currentIdx + 1} of {QUIZ_QUESTIONS.length}
              </strong>
            </span>
            <span className="tabular-nums">
              Score: <strong className="text-[#2A1D19]">{score}</strong>
            </span>
          </div>

          <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[#EFE5D8]">
            <div
              className="h-full bg-[#9E5D68] transition-all duration-300"
              style={{
                width: `${((currentIdx + 1) / QUIZ_QUESTIONS.length) * 100}%`
              }}
            />
          </div>

          {/* Visual Clue if present */}
          {(q.imageUrl || q.svgPreview) && (
            <div className="mt-6 overflow-hidden rounded-xl border border-[#DFD2C0] bg-[#EFE5D8]">
              <div className="aspect-[16/9] max-h-64 w-full overflow-hidden">
                {q.imageUrl ? (
                  <img
                    src={q.imageUrl}
                    alt="Batik quiz visual clue"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                ) : q.svgPreview ? (
                  <BatikPatternSvg type={q.svgPreview} />
                ) : null}
              </div>
            </div>
          )}

          <h3 className="mt-6 font-serif text-2xl font-semibold leading-snug text-[#2A1D19]">
            {q.prompt}
          </h3>

          <div className="mt-5 space-y-2.5">
            {q.options.map((opt, idx) => {
              const answered = selectedOpt !== null;
              const isCorrect = idx === q.correctIndex;
              const isChosen = idx === selectedOpt;

              let btnStyle =
                'border-[#DFD2C0] bg-[#FBF8F3] text-[#2A1D19] hover:border-[#9E5D68] hover:bg-[#F5EFE6]';
              if (answered) {
                if (isCorrect) {
                  btnStyle = 'border-[#5F7458] bg-[#EEF3EC] text-[#22331D]';
                } else if (isChosen) {
                  btnStyle = 'border-[#9E5D68] bg-[#F6E4E7] text-[#5B252E]';
                } else {
                  btnStyle = 'border-[#ECE2D4] bg-[#FBF8F3] text-[#8E7A73] opacity-75';
                }
              }

              return (
                <button
                  key={opt}
                  type="button"
                  disabled={answered}
                  onClick={() => handleChoose(idx)}
                  className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border px-4 py-3.5 text-left text-sm font-medium transition-colors disabled:cursor-default ${btnStyle}`}
                >
                  <span>{opt}</span>
                  {answered && isCorrect && (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#496342]" />
                  )}
                  {answered && isChosen && !isCorrect && (
                    <XCircle className="h-4 w-4 shrink-0 text-[#9E5D68]" />
                  )}
                </button>
              );
            })}
          </div>

          {selectedOpt !== null && (
            <div className="mt-6 rounded-xl border border-[#DFD2C0] bg-[#F5EFE6] p-5">
              <p className="text-xs font-semibold tracking-wider text-[#9E5D68]">
                {selectedOpt === q.correctIndex ? 'CORRECT INSIGHT' : 'CULTURAL EXPLANATION'}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#2A1D19]">
                {q.explanation}
              </p>
              <button
                type="button"
                onClick={handleNext}
                className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#2A1D19] px-4 py-2 text-xs font-medium text-[#FBF8F3] hover:bg-[#4F3A33]"
              >
                <span>
                  {currentIdx + 1 < QUIZ_QUESTIONS.length
                    ? 'Next Question'
                    : 'View Final Score'}
                </span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
};

interface SavedCollectionSectionProps {
  motifs: BatikMotif[];
  savedIds: string[];
  onSelectMotif: (id: string) => void;
  onToggleSave: (id: string) => void;
  onToggleCompare: (id: string) => void;
  onExploreEncyclopedia: () => void;
}

export const SavedCollectionSection: React.FC<SavedCollectionSectionProps> = ({
  motifs,
  savedIds,
  onSelectMotif,
  onToggleSave,
  onToggleCompare,
  onExploreEncyclopedia
}) => {
  const savedMotifs = motifs.filter((m) => savedIds.includes(m.id));

  return (
    <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
      <div className="border-b border-[#E2D6C5] pb-8">
        <p className="text-xs font-medium tracking-widest text-[#9E5D68]">
          PERSONAL DISCOVERY NOTEBOOK
        </p>
        <h2 className="mt-2 font-serif text-3xl font-semibold text-[#2A1D19] sm:text-4xl">
          Your Saved Batik Collection
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-[#6E5A54]">
          Bookmark motifs across Java, Sumatra, Bali, Kalimantan, and Papua to revisit their
          cultural symbolism or compare patterns side by side. Saved locally in your browser.
        </p>
      </div>

      {savedMotifs.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-[#DFD2C0] bg-[#F5EFE6]/70 px-6 py-14 text-center">
          <Bookmark className="mx-auto h-8 w-8 text-[#9E5D68]" aria-hidden="true" />
          <h3 className="mt-4 font-serif text-2xl font-medium text-[#2A1D19]">
            Your personal collection is empty
          </h3>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#6E5A54]">
            Tap the bookmark icon on any batik motif in the Encyclopedia or Archipelago Map to
            curate your own heritage study collection.
          </p>
          <button
            type="button"
            onClick={onExploreEncyclopedia}
            className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#2A1D19] px-5 py-2.5 text-xs font-medium text-[#FBF8F3] hover:bg-[#4F3A33]"
          >
            <span>Browse Motif Encyclopedia</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {savedMotifs.map((motif) => (
            <div
              key={motif.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#DFD2C0] bg-[#FBF8F3]"
            >
              <button
                type="button"
                onClick={() => onSelectMotif(motif.id)}
                className="cursor-pointer text-left"
              >
                <MotifVisualFrame motif={motif} />
              </button>
              <div className="flex flex-1 flex-col p-5">
                <p className="text-xs text-[#6E5A54]">
                  {motif.regionLabel} · {motif.patternFamily}
                </p>
                <button
                  type="button"
                  onClick={() => onSelectMotif(motif.id)}
                  className="mt-1 cursor-pointer text-left font-serif text-2xl font-semibold text-[#2A1D19] hover:text-[#9E5D68]"
                >
                  {motif.name}
                </button>
                <p className="mt-2 line-clamp-2 text-sm text-[#4F3A33]">
                  {motif.culturalMeaning}
                </p>

                <div className="mt-auto flex items-center justify-between border-t border-[#ECE2D4] pt-4">
                  <button
                    type="button"
                    onClick={() => onToggleCompare(motif.id)}
                    className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-[#2A1D19] hover:text-[#9E5D68]"
                  >
                    <Columns2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Add to Compare</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onToggleSave(motif.id)}
                    className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-[#9E5D68] hover:text-[#2A1D19]"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Remove</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};
