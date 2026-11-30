import React, { useState } from 'react';
import { CheckCircle2, Info } from 'lucide-react';
import { BATIK_CLASSIFICATIONS, COLOR_SYMBOLISM } from '../data/editorial';

export const CraftAndColorsSection: React.FC = () => {
  const [selectedClassId, setSelectedClassId] = useState(BATIK_CLASSIFICATIONS[0].id);
  const [selectedColorId, setSelectedColorId] = useState(COLOR_SYMBOLISM[0].id);
  const [craftImgError, setCraftImgError] = useState(false);

  const activeClass =
    BATIK_CLASSIFICATIONS.find((c) => c.id === selectedClassId) ||
    BATIK_CLASSIFICATIONS[0];
  const activeColor =
    COLOR_SYMBOLISM.find((c) => c.id === selectedColorId) || COLOR_SYMBOLISM[0];

  return (
    <div className="mx-auto max-w-7xl space-y-16 px-5 py-12 sm:px-8">
      {/* Part 1: Batik Classification & Technique */}
      <section>
        <div className="grid items-stretch gap-8 border-b border-[#E2D6C5] pb-10 lg:grid-cols-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs font-medium tracking-widest text-[#9E5D68]">
              CRAFTSMANSHIP &amp; CLASSIFICATION
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#2A1D19] sm:text-4xl">
              Wax, Copper &amp; Discipline: Understanding True Batik
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4F3A33]">
              In Indonesian textile scholarship, <em>batik</em> is defined not by its printed
              surface motif, but by the hot wax-resist dyeing process (<em>malam</em>). Examine
              how hand-drawn <strong>Batik Tulis</strong>, copper-stamped{' '}
              <strong>Batik Cap</strong>, <strong>Batik Kombinasi</strong>, and industrial{' '}
              <strong>Textile Printing</strong> differ in craft, materials, and visual
              evidence.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-[#DFD2C0] bg-[#EFE5D8]">
              {!craftImgError ? (
                <img
                  src="/src/assets/images/craft_canting_tulis_1796043494108.jpg"
                  alt="Master Indonesian batik artisan applying hot beeswax with a brass canting tool onto stretched cotton cloth"
                  referrerPolicy="no-referrer"
                  onError={() => setCraftImgError(true)}
                  className="aspect-[16/9] w-full object-cover"
                />
              ) : (
                <div className="flex aspect-[16/9] items-center justify-center bg-[#EFE5D8] p-8 text-center">
                  <p className="font-serif text-xl text-[#2A1D19]">
                    Traditional Brass Canting &amp; Beeswax Craftsmanship
                  </p>
                </div>
              )}
              <p className="border-t border-[#DFD2C0] bg-[#F5EFE6] px-4 py-2.5 font-serif text-xs italic text-[#6E5A54]">
                Fig. 2 — Artisan drawing hot golden malam through a spouted copper canting
                over a wooden gawangan frame.
              </p>
            </div>
          </div>
        </div>

        {/* Interactive Classification Selector */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <div className="space-y-2.5 lg:col-span-4">
            {BATIK_CLASSIFICATIONS.map((item) => {
              const isSelected = item.id === activeClass.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedClassId(item.id)}
                  className={`w-full cursor-pointer rounded-xl border p-4 text-left transition-colors ${
                    isSelected
                      ? 'border-[#9E5D68] bg-[#F5E2E6]/45'
                      : 'border-[#DFD2C0] bg-[#FBF8F3] hover:border-[#B5727C]'
                  }`}
                >
                  <p className="text-xs text-[#6E5A54]">{item.authenticityGrade}</p>
                  <p className="mt-0.5 font-serif text-xl font-semibold text-[#2A1D19]">
                    {item.name}
                  </p>
                  <p className="mt-0.5 text-xs text-[#6E5A54]">{item.indonesianTerm}</p>
                </button>
              );
            })}
          </div>

          <div className="rounded-2xl border border-[#DFD2C0] bg-[#FBF8F3] p-6 sm:p-8 lg:col-span-8">
            <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[#E6DACB] pb-4">
              <div>
                <h3 className="font-serif text-3xl font-semibold text-[#2A1D19]">
                  {activeClass.name}
                </h3>
                <p className="font-serif text-base italic text-[#6E5A54]">
                  {activeClass.indonesianTerm}
                </p>
              </div>
              <span className="font-mono text-xs tabular-nums text-[#9E5D68]">
                {activeClass.productionTime}
              </span>
            </div>

            <div className="mt-6 space-y-5 text-sm leading-relaxed text-[#4F3A33]">
              <div>
                <h4 className="font-serif text-lg font-semibold text-[#2A1D19]">
                  Production &amp; Wax Process
                </h4>
                <p className="mt-1.5">{activeClass.waxMethod}</p>
              </div>

              <div>
                <h4 className="font-serif text-lg font-semibold text-[#2A1D19]">
                  Visual Characteristics
                </h4>
                <ul className="mt-2 space-y-2">
                  {activeClass.visualCharacteristics.map((char) => (
                    <li key={char} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#9E5D68]"
                        aria-hidden="true"
                      />
                      <span>{char}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid gap-4 border-t border-[#E6DACB] pt-4 sm:grid-cols-2">
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#6E5A54]">
                    Traditional Materials
                  </h4>
                  <p className="mt-1 text-sm text-[#2A1D19]">{activeClass.materials}</p>
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#6E5A54]">
                    Historical Significance
                  </h4>
                  <p className="mt-1 text-sm text-[#2A1D19]">
                    {activeClass.historicalSignificance}
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-[#E2D6C5] bg-[#F5EFE6] p-4">
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9E5D68]">
                  <Info className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>HOW TO IDENTIFY ON FABRIC</span>
                </p>
                <p className="mt-1 text-sm text-[#2A1D19]">{activeClass.identificationTip}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Part 2: Traditional Colors & Botanical Symbolism */}
      <section className="border-t border-[#E2D6C5] pt-12">
        <div>
          <p className="text-xs font-medium tracking-widest text-[#9E5D68]">
            NATURAL PIGMENTS &amp; REGIONAL SYMBOLISM
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-[#2A1D19] sm:text-4xl">
            Traditional Batik Colors &amp; Botanical Meanings
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#6E5A54]">
            Indonesian batik palettes reflect geography and philosophy: inland royal courts
            favored contemplative <em>sogan</em> earth browns and indigo, while maritime coastal
            cities celebrated vibrant rose-crimson, emerald, and sunlit gold.
          </p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          {/* Interactive Color Swatch Grid */}
          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-6">
            {COLOR_SYMBOLISM.map((col) => {
              const isSelected = col.id === activeColor.id;
              return (
                <button
                  key={col.id}
                  type="button"
                  onClick={() => setSelectedColorId(col.id)}
                  className={`flex cursor-pointer items-center gap-4 rounded-xl border p-4 text-left transition-colors ${
                    isSelected
                      ? 'border-[#9E5D68] bg-[#F5E2E6]/45'
                      : 'border-[#DFD2C0] bg-[#FBF8F3] hover:border-[#B5727C]'
                  }`}
                >
                  <div
                    className="h-12 w-12 shrink-0 rounded-xl border border-[#2A1D19]/15"
                    style={{
                      background: `linear-gradient(135deg, ${col.hex} 0%, ${col.secondaryHex} 100%)`
                    }}
                  />
                  <div className="min-w-0">
                    <p className="truncate font-serif text-lg font-semibold text-[#2A1D19]">
                      {col.name}
                    </p>
                    <p className="truncate text-xs text-[#6E5A54]">{col.javaneseName}</p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Color Deep Dive */}
          <div className="rounded-2xl border border-[#DFD2C0] bg-[#F5EFE6]/75 p-6 sm:p-8 lg:col-span-6">
            <div className="flex items-center gap-4">
              <div
                className="h-16 w-16 shrink-0 rounded-2xl border border-[#2A1D19]/15"
                style={{
                  background: `linear-gradient(135deg, ${activeColor.hex} 0%, ${activeColor.secondaryHex} 100%)`
                }}
              />
              <div>
                <p className="text-xs font-medium text-[#9E5D68]">
                  {activeColor.regionDominance}
                </p>
                <h3 className="font-serif text-2xl font-semibold text-[#2A1D19]">
                  {activeColor.name}
                </h3>
                <p className="font-serif text-sm italic text-[#6E5A54]">
                  {activeColor.javaneseName}
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#4F3A33]">
              <div>
                <h4 className="font-serif text-base font-semibold text-[#2A1D19]">
                  Botanical &amp; Mineral Dye Source
                </h4>
                <p className="mt-1">{activeColor.naturalSource}</p>
              </div>
              <div>
                <h4 className="font-serif text-base font-semibold text-[#2A1D19]">
                  Cultural Symbolism
                </h4>
                <p className="mt-1">{activeColor.culturalMeaning}</p>
              </div>
              <div>
                <h4 className="font-serif text-base font-semibold text-[#2A1D19]">
                  Spiritual Resonance
                </h4>
                <p className="mt-1">{activeColor.spiritualSignificance}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
