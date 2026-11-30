import React, { useState } from 'react';
import { Award, MapPin } from 'lucide-react';
import { ARTISAN_COMMUNITIES, HISTORICAL_TIMELINE } from '../data/editorial';

export const HistoryHeritageSection: React.FC = () => {
  const [selectedEraId, setSelectedEraId] = useState(HISTORICAL_TIMELINE[4].id);

  const activeEra =
    HISTORICAL_TIMELINE.find((e) => e.id === selectedEraId) || HISTORICAL_TIMELINE[0];

  return (
    <div className="mx-auto max-w-7xl space-y-16 px-5 py-12 sm:px-8">
      {/* Historical Timeline */}
      <section>
        <div className="border-b border-[#E2D6C5] pb-8">
          <p className="text-xs font-medium tracking-widest text-[#9E5D68]">
            CHRONICLES OF NUSANTARA TEXTILE ART
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-[#2A1D19] sm:text-4xl">
            Historical Timeline of Indonesian Batik
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#6E5A54]">
            Trace the evolution of wax-resist artistry from 13th-century temple reliefs and
            Mataram palace edicts to coastal maritime synthesis and contemporary natural-dye
            revival.
          </p>
        </div>

        {/* Horizontal Era Rail */}
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
          {HISTORICAL_TIMELINE.map((entry, idx) => {
            const isSelected = entry.id === activeEra.id;
            return (
              <button
                key={entry.id}
                type="button"
                onClick={() => setSelectedEraId(entry.id)}
                className={`cursor-pointer rounded-xl border p-4 text-left transition-colors ${
                  isSelected
                    ? 'border-[#9E5D68] bg-[#F5E2E6]/45'
                    : 'border-[#DFD2C0] bg-[#FBF8F3] hover:border-[#B5727C]'
                }`}
              >
                <span className="font-mono text-[11px] tabular-nums text-[#9E5D68]">
                  0{idx + 1} · {entry.period}
                </span>
                <p className="mt-1.5 font-serif text-lg font-semibold leading-snug text-[#2A1D19]">
                  {entry.title}
                </p>
              </button>
            );
          })}
        </div>

        {/* Selected Era Reading Card */}
        <div className="mt-6 rounded-2xl border border-[#DFD2C0] bg-[#F5EFE6]/80 p-6 sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#DFD2C0] pb-4">
            <div>
              <p className="text-xs font-medium tracking-widest text-[#9E5D68]">
                {activeEra.eraCategory.toUpperCase()}
              </p>
              <h3 className="mt-1 font-serif text-3xl font-semibold text-[#2A1D19]">
                {activeEra.title}
              </h3>
            </div>
            <span className="font-mono text-sm font-medium tabular-nums text-[#4F3A33]">
              {activeEra.period}
            </span>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-base leading-relaxed text-[#2A1D19]">{activeEra.summary}</p>
            </div>
            <div className="space-y-4 rounded-xl border border-[#DFD2C0] bg-[#FBF8F3] p-5 lg:col-span-5">
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#6E5A54]">
                  Cultural Transformation
                </h4>
                <p className="mt-1 text-sm text-[#4F3A33]">{activeEra.culturalShift}</p>
              </div>
              <div className="border-t border-[#E6DACB] pt-3">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#6E5A54]">
                  Key Heritage Milestone
                </h4>
                <p className="mt-1 font-serif text-base italic text-[#2A1D19]">
                  {activeEra.keyArtifactOrMotif}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* UNESCO 2009 Feature */}
      <section className="rounded-2xl border border-[#D8CBB8] bg-gradient-to-br from-[#F5E2E6]/40 via-[#FBF8F3] to-[#EFE5D8]/60 p-7 sm:p-10">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-[#9E5D68]">
              <Award className="h-4 w-4" aria-hidden="true" />
              <span>UNESCO INTANGIBLE CULTURAL HERITAGE · 2 OCTOBER 2009</span>
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-[#2A1D19] sm:text-4xl">
              Why Indonesian Batik Is Recognized as Heritage of Humanity
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#4F3A33]">
              On 2 October 2009 in Abu Dhabi, UNESCO inscribed Indonesian Batik on the
              Representative List of the Intangible Cultural Heritage of Humanity. Crucially,
              the inscription honors far more than finished cloth—it safeguards the unbroken
              transmission of hand-drawn <em>canting</em> knowledge, botanical dyeing, and
              shared cultural philosophy permeating Indonesian life from cradle slings (
              <em>gendongan</em>) and bridal blessings to final funerary shrouds.
            </p>
          </div>

          <div className="space-y-3 rounded-xl border border-[#DFD2C0] bg-[#FBF8F3]/90 p-5 lg:col-span-4">
            <p className="font-serif text-lg font-semibold text-[#2A1D19]">
              Three Pillars of UNESCO Recognition
            </p>
            <ul className="space-y-2 text-xs leading-relaxed text-[#4F3A33]">
              <li>
                <strong className="text-[#2A1D19]">1. Craftsmanship:</strong> Mastery of hot
                beeswax resist with <em>canting tulis</em> and copper <em>cap</em>.
              </li>
              <li>
                <strong className="text-[#2A1D19]">2. Oral Symbolism:</strong> Patterns carry
                moral prayers worn at birth, marriage, and civic rites.
              </li>
              <li>
                <strong className="text-[#2A1D19]">3. Living Community:</strong> Passed across
                generations in family studios, guilds, and schools every 2 October (National
                Batik Day).
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Cultural Heritage: Artisans & Communities */}
      <section className="border-t border-[#E2D6C5] pt-12">
        <div>
          <p className="text-xs font-medium tracking-widest text-[#9E5D68]">
            CUSTODIANS OF THE CANTING
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-[#2A1D19] sm:text-4xl">
            Artisan Villages, Guilds &amp; Generations of Craft
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#6E5A54]">
            Behind every museum cloth stand communities of dedicated <em>pembatik</em>, copper
            stamp smiths, and botanical dye keepers sustaining regional identity.
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {ARTISAN_COMMUNITIES.map((comm) => (
            <div
              key={comm.id}
              className="rounded-2xl border border-[#DFD2C0] bg-[#FBF8F3] p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#6E5A54]">
                <span className="inline-flex items-center gap-1 text-[#9E5D68]">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{comm.location}</span>
                </span>
                <span>{comm.established}</span>
              </div>

              <h3 className="mt-2 font-serif text-2xl font-semibold text-[#2A1D19]">
                {comm.name}
              </h3>
              <p className="mt-1 text-xs font-medium text-[#A67E46]">
                Specialty: {comm.specialty}
              </p>

              <p className="mt-3 text-sm leading-relaxed text-[#4F3A33]">
                {comm.description}
              </p>

              <div className="mt-4 border-t border-[#ECE2D4] pt-3 text-xs leading-relaxed text-[#6E5A54]">
                <strong className="text-[#2A1D19]">Living Preservation:</strong>{' '}
                {comm.preservationEffort}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
