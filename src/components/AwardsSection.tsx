import { motion } from 'motion/react';
import { POET_PROFILE, type ScriptMode } from '../data/poetProfile';

interface AwardsSectionProps {
  scriptMode: ScriptMode;
}

export function AwardsSection({ scriptMode }: AwardsSectionProps) {
  const [featuredAward, ...otherAwards] = POET_PROFILE.awards;

  return (
    <section
      id="awards"
      className="py-20 lg:py-28 bg-[#0E1815] text-[#FAF6EE] border-b border-[#D4AF6A]/20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-9 border-b border-white/12"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#D4AF6A] mb-3">
              04 · Honours &amp; Literary Recognition
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-[#FAF6EE]">
              National Awards &amp; Laurels
            </h2>
          </div>

          {scriptMode === 'ur' && (
            <p dir="rtl" className="font-nastaleeq text-2xl sm:text-3xl text-[#D4AF6A] shrink-0">
              قومی ادبی اعزازات اور بین الاقوامی پذیرائی
            </p>
          )}
        </motion.div>

        {/* Flagship National Award Frame — Syed Waris Shah Award */}
        {featuredAward && (
          <div className="mt-10 relative p-8 sm:p-12 bg-gradient-to-br from-[#162620] to-[#0D1512] border border-[#D4AF6A]/40">
            {/* Subtle Architectural Corner Accents */}
            <span
              aria-hidden="true"
              className="absolute -top-px -left-px w-7 h-7 border-t-2 border-l-2 border-[#D4AF6A]"
            />
            <span
              aria-hidden="true"
              className="absolute -bottom-px -right-px w-7 h-7 border-b-2 border-r-2 border-[#D4AF6A]"
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs tracking-wide text-[#D4AF6A]">
                  <span>{featuredAward.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{featuredAward.year}</span>
                  <span aria-hidden="true">·</span>
                  <span>{featuredAward.conferredByEn}</span>
                </div>

                <h3 className="mt-4 font-serif text-3xl sm:text-5xl font-semibold text-[#FAF6EE] leading-tight">
                  {featuredAward.titleEn}
                </h3>

                <p
                  dir="rtl"
                  className="mt-3 font-nastaleeq text-2xl sm:text-3xl text-[#D4AF6A] text-right"
                >
                  {featuredAward.titleUr}
                </p>

                {scriptMode === 'ur' ? (
                  <p
                    dir="rtl"
                    className="mt-5 font-nastaleeq text-lg sm:text-xl text-[#E8E1D5] text-right"
                  >
                    {featuredAward.summaryUr}
                  </p>
                ) : (
                  <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#D8D0C3] tracking-[0.01em] max-w-2xl">
                    {featuredAward.summaryEn}
                  </p>
                )}
              </div>

              <div className="lg:col-span-4 lg:border-l lg:border-[#D4AF6A]/25 lg:pl-8 space-y-5 text-xs sm:text-sm">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#9E9587]">
                    Honoured Volume
                  </p>
                  <p className="mt-1 font-serif text-2xl text-[#FAF6EE]">
                    {featuredAward.workEn}
                  </p>
                  {featuredAward.workUr && (
                    <p dir="rtl" className="font-nastaleeq-tight text-xl text-[#D4AF6A] text-right">
                      {featuredAward.workUr}
                    </p>
                  )}
                </div>

                <div className="pt-4 border-t border-white/10">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#9E9587]">
                    Conferring Institution
                  </p>
                  <p className="mt-1 text-[#FAF6EE]">{featuredAward.conferredByEn}</p>
                </div>

                {featuredAward.isbn && (
                  <div className="pt-4 border-t border-white/10">
                    <p className="text-[11px] uppercase tracking-[0.16em] text-[#9E9587]">
                      Published Edition ISBN-13
                    </p>
                    <p className="mt-1 font-mono text-[#D4AF6A] tabular-nums">
                      {featuredAward.isbn}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Secondary Institutional Honors */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {otherAwards.map((award) => (
            <article
              key={award.id}
              className="bg-[#14211C]/75 border border-white/12 p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-[#A9A091]">
                  <span>{award.category}</span>
                  <span className="font-mono text-[#D4AF6A]">{award.year}</span>
                </div>

                <h3 className="mt-3 font-serif text-2xl font-semibold text-[#FAF6EE]">
                  {award.titleEn}
                </h3>

                <p
                  dir="rtl"
                  className="mt-1.5 font-nastaleeq-tight text-lg text-[#D4AF6A] text-right"
                >
                  {award.titleUr}
                </p>

                {scriptMode === 'ur' ? (
                  <p
                    dir="rtl"
                    className="mt-4 font-nastaleeq-tight text-base text-[#CFC7BA] text-right"
                  >
                    {award.summaryUr}
                  </p>
                ) : (
                  <p className="mt-4 text-sm leading-relaxed text-[#C6BEB0]">
                    {award.summaryEn}
                  </p>
                )}
              </div>

              <p className="mt-6 pt-4 border-t border-white/10 text-xs text-[#9E9587]">
                {award.conferredByEn}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
