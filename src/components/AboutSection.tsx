import { motion } from 'motion/react';
import { MEDIA_ASSETS, STRATEGIC_HORIZON_PILLARS } from '../data/ministryContent';
import { ResilientImage } from './ResilientImage';
import { FadeUpReveal, EASE_OUT_EXPO } from './MotionPrimitives';

export function AboutSection() {
  return (
    <section id="about" className="relative py-20 sm:py-28 bg-[#061230] border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
          {/* Left Column: Edge-Blended Pastoral Couple Portrait */}
          <FadeUpReveal className="lg:col-span-5 flex flex-col">
            <div className="group relative flex-1 min-h-[420px] sm:min-h-[500px] lg:min-h-full overflow-hidden rounded-2xl bg-[#061230]">
              <motion.div
                initial={{ scale: 1.07 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.9, ease: EASE_OUT_EXPO }}
                className="w-full h-full"
              >
                <ResilientImage
                  src={MEDIA_ASSETS.pastoralCouple}
                  alt="Raphael Yapha and his wife serving together in pastoral ministry"
                  fallbackTitle="Shepherding Households & Leaders Together"
                  isPortrait
                  className="w-full h-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </motion.div>

              {/* Subtle navy glaze */}
              <div className="absolute inset-0 bg-[#0A225C]/15 pointer-events-none" />

              {/* Multi-edge seamless fade into #061230 */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(6,18,48,0.55) 0%, rgba(6,18,48,0) 22%, rgba(6,18,48,0) 62%, #061230 100%)',
                }}
              />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(6,18,48,0.5) 0%, rgba(6,18,48,0) 18%, rgba(6,18,48,0) 82%, rgba(6,18,48,0.6) 100%)',
                }}
              />

              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <p className="text-xs font-medium tracking-wide text-[#38BDF8] mb-1">
                  Pastoral Stewardship · Maasai Lodge Road
                </p>
                <p className="font-serif italic text-lg sm:text-xl text-white/95 leading-snug">
                  “Called to equip the saints, anchor homes in truth, and steward a generational
                  witness for Christ.”
                </p>
              </div>
            </div>
          </FadeUpReveal>

          {/* Right Column: Editorial Biography & 2026–2033 Horizon */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-8">
            <FadeUpReveal delay={0.05}>
              <p className="text-xs sm:text-sm font-medium tracking-wide text-[#38BDF8] mb-3">
                About Raphael Yapha · Calling &amp; Character
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight text-balance">
                A Life Stewarded for Scripture, People, and Missions
              </h2>
            </FadeUpReveal>

            <FadeUpReveal delay={0.1}>
              <div className="space-y-5 text-[15px] sm:text-base text-[#DBEAFE]/90 leading-[1.7] max-w-2xl">
                <p>
                  Answering a lifelong call to full-time Gospel ministry, Raphael Yapha serves as a
                  Bible teacher, spiritual shepherd, and Overseer of Living Springs Chapel
                  International along Maasai Lodge Road. Alongside his wife, he has devoted his
                  life to proclaiming Scripture with clarity and walking faithfully with households
                  into spiritual maturity.
                </p>
                <p>
                  Rather than building ministry around a single personality, Raphael Yapha equips
                  people to discover and exercise their own grace—mentoring fellow pastors,
                  trustees, the Workforce Council, 12 Church Families, 9 Service Groups, and 13
                  Ministry Wings while personally championing community charity and missions.
                </p>
              </div>
            </FadeUpReveal>

            {/* 2026–2033 Strategic Horizon */}
            <FadeUpReveal delay={0.16}>
              <div className="pt-6 border-t border-white/10">
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5">
                  <h3 className="text-lg font-semibold text-white">
                    The 2026–2033 Strategic Horizon
                  </h3>
                  <span className="text-xs font-medium text-[#38BDF8] tabular-nums">
                    Eight-Year Apostolic Focus
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  {STRATEGIC_HORIZON_PILLARS.map((pillar) => (
                    <div
                      key={pillar.label}
                      className="rounded-xl bg-[#0A1B44] border border-white/[0.08] p-5"
                    >
                      <h4 className="text-sm font-semibold text-white mb-2">{pillar.label}</h4>
                      <p className="text-xs sm:text-[13px] text-[#DBEAFE]/80 leading-relaxed">
                        {pillar.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </FadeUpReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
