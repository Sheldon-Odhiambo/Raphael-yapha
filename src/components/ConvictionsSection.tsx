import { CORE_CONVICTIONS } from '../data/ministryContent';
import { FadeUpReveal, InteractiveCard } from './MotionPrimitives';

export function ConvictionsSection() {
  return (
    <section
      id="convictions"
      className="relative py-20 sm:py-28 bg-[#061230] border-t border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeUpReveal>
          <div className="max-w-2xl mb-12 sm:mb-14">
            <p className="text-xs sm:text-sm font-medium tracking-wide text-[#38BDF8] mb-3">
              His Core Convictions
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight text-balance mb-4">
              Four Pillars Shaping Raphael Yapha’s Ministry
            </h2>
            <p className="text-base text-[#DBEAFE]/85 leading-relaxed">
              Every message he preaches, leader he mentors, and charitable outreach he leads is
              anchored in four enduring scriptural commitments.
            </p>
          </div>
        </FadeUpReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {CORE_CONVICTIONS.map((conviction, idx) => (
            <FadeUpReveal key={conviction.title} delay={idx * 0.06} className="h-full">
              <InteractiveCard className="h-full">
                <article className="h-full rounded-2xl bg-[#0A1B44] border border-white/[0.08] hover:border-[#38BDF8]/35 transition-colors duration-200 p-7 flex flex-col justify-between">
                  <div>
                    <div className="flex items-baseline justify-between gap-3 mb-5 pb-4 border-b border-white/[0.07]">
                      <span className="text-sm font-semibold text-[#38BDF8] tabular-nums">
                        {conviction.index}
                      </span>
                      <span className="text-xs text-[#DBEAFE]/65">{conviction.subtitle}</span>
                    </div>

                    <h3 className="text-lg font-semibold text-white leading-snug mb-3">
                      {conviction.title}
                    </h3>
                    <p className="text-sm text-[#DBEAFE]/85 leading-relaxed">
                      {conviction.description}
                    </p>
                  </div>
                </article>
              </InteractiveCard>
            </FadeUpReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
