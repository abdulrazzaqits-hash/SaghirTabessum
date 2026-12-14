import { POET_PROFILE, type ScriptMode } from '../data/poetProfile';

interface AwardsSectionProps {
  scriptMode: ScriptMode;
}

export function AwardsSection({ scriptMode }: AwardsSectionProps) {
  const [featuredAward, ...otherAwards] = POET_PROFILE.awards;

  return (
    <section id="awards" className="py-16 lg:py-24 bg-[#F3EDE2]/55 border-b border-[#E2D9C9]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#DFD5C5]">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#9A6B26] mb-2">
              04. Honours &amp; Literary Recognition
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#171614]">
              National Awards &amp; Distinctions
            </h2>
          </div>

          {scriptMode === 'ur' && (
            <p dir="rtl" className="font-nastaleeq text-2xl sm:text-3xl text-[#9A6B26] shrink-0">
              قومی ادبی اعزازات اور پذیرائی
            </p>
          )}
        </div>

        {/* Lead Recognition Feature — Syed Waris Shah Award */}
        {featuredAward && (
          <div className="mt-10 bg-[#171614] text-[#FBF8F3] p-8 sm:p-11 border border-[#2C2925]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#C99B49]">
                  <span>{featuredAward.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{featuredAward.year}</span>
                  <span aria-hidden="true">·</span>
                  <span>{featuredAward.conferredByEn}</span>
                </div>

                <h3 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold tracking-wide text-[#FBF8F3]">
                  {featuredAward.titleEn}
                </h3>

                <p
                  dir="rtl"
                  className="mt-2 font-nastaleeq text-2xl text-[#C99B49] text-right"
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
                  <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#DFD7CA] tracking-[0.01em] max-w-2xl">
                    {featuredAward.summaryEn}
                  </p>
                )}
              </div>

              <div className="lg:col-span-4 lg:border-l lg:border-[#34302B] lg:pl-8 space-y-4 text-xs sm:text-sm">
                <div>
                  <p className="text-[11px] uppercase tracking-widest text-[#A69E91]">
                    Awarded For Work
                  </p>
                  <p className="mt-1 font-serif text-xl text-[#FBF8F3]">
                    {featuredAward.workEn}
                  </p>
                  {featuredAward.workUr && (
                    <p dir="rtl" className="font-nastaleeq-tight text-lg text-[#C99B49] text-right">
                      {featuredAward.workUr}
                    </p>
                  )}
                </div>

                <div className="pt-3 border-t border-[#34302B]">
                  <p className="text-[11px] uppercase tracking-widest text-[#A69E91]">
                    Conferred By
                  </p>
                  <p className="mt-1 text-[#FBF8F3]">{featuredAward.conferredByEn}</p>
                </div>

                {featuredAward.isbn && (
                  <div className="pt-3 border-t border-[#34302B]">
                    <p className="text-[11px] uppercase tracking-widest text-[#A69E91]">
                      Book ISBN-13
                    </p>
                    <p className="mt-1 font-mono text-[#C99B49] tabular-nums">
                      {featuredAward.isbn}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Additional Honors List — Clean 3-Column Hairline Grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {otherAwards.map((award) => (
            <article
              key={award.id}
              className="bg-[#FBF8F3] border border-[#DFD5C5] p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-[#6E685E]">
                  <span>{award.category}</span>
                  <span className="font-mono text-[#9A6B26] tabular-nums">{award.year}</span>
                </div>

                <h3 className="mt-3 font-serif text-2xl font-semibold text-[#171614]">
                  {award.titleEn}
                </h3>

                <p
                  dir="rtl"
                  className="mt-1.5 font-nastaleeq-tight text-lg text-[#9A6B26] text-right"
                >
                  {award.titleUr}
                </p>

                {scriptMode === 'ur' ? (
                  <p
                    dir="rtl"
                    className="mt-4 font-nastaleeq-tight text-base text-[#4B4740] text-right"
                  >
                    {award.summaryUr}
                  </p>
                ) : (
                  <p className="mt-4 text-sm leading-relaxed text-[#4B4740]">
                    {award.summaryEn}
                  </p>
                )}
              </div>

              <p className="mt-5 pt-4 border-t border-[#ECE4D5] text-xs text-[#6E685E]">
                {award.conferredByEn}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
