import { useState, useEffect } from 'react';
import { ArrowUpRight, Play, MapPin, Clock, X, BookOpen } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  LINKS,
  MEDIA_ASSETS,
  SERMON_SERIES,
  WORSHIP_SCHEDULE,
  type SermonSeries,
} from '../data/ministryContent';
import { ResilientImage } from './ResilientImage';
import { FadeUpReveal, InteractiveCard, EASE_OUT_EXPO } from './MotionPrimitives';

export function TeachingsSection() {
  const [selectedSeries, setSelectedSeries] = useState<SermonSeries | null>(null);

  useEffect(() => {
    if (!selectedSeries) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedSeries(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedSeries]);

  return (
    <section
      id="teachings"
      className="relative py-20 sm:py-28 bg-[#061230] border-t border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <FadeUpReveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14">
            <div className="max-w-2xl">
              <p className="text-xs sm:text-sm font-medium tracking-wide text-[#38BDF8] mb-3">
                Preaching &amp; Media by Raphael Yapha
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight text-balance mb-4">
                Sermon Series &amp; Weekly Pulpit Ministry
              </h2>
              <p className="text-base text-[#DBEAFE]/85 leading-relaxed">
                Explore foundational expository series preached by Raphael Yapha and streamed live
                on YouTube each week.
              </p>
            </div>

            <a
              href={LINKS.youtubeChannel}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 self-start lg:self-auto px-5 py-3 rounded-full bg-[#0E2459] hover:bg-[#143275] border border-[#38BDF8]/30 text-sm font-medium text-white transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
            >
              <Play className="w-4 h-4 text-[#38BDF8] fill-[#38BDF8]" aria-hidden="true" />
              <span>All Broadcasts on YouTube</span>
              <ArrowUpRight className="w-4 h-4 text-[#DBEAFE]/70" aria-hidden="true" />
            </a>
          </div>
        </FadeUpReveal>

        {/* Featured Sermon Series Grid (4 Series Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 mb-14">
          {SERMON_SERIES.map((series, idx) => (
            <FadeUpReveal key={series.id} delay={idx * 0.07} className="h-full">
              <InteractiveCard className="h-full">
                <article className="group h-full rounded-2xl bg-[#0A1B44] border border-white/[0.08] hover:border-[#38BDF8]/35 transition-colors duration-200 overflow-hidden flex flex-col justify-between p-6">
                  {/* Top Title */}
                  <div>
                    <p className="text-xs font-medium text-[#38BDF8] mb-1.5">{series.kicker}</p>
                    <h3 className="text-xl font-semibold text-white mb-4 leading-snug">
                      {series.title}
                    </h3>
                  </div>

                  {/* Centered Fully Visible Image */}
                  <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-[#061230] border border-white/[0.08] mb-5">
                    <ResilientImage
                      src={series.imageUrl}
                      alt={series.imageAlt}
                      fallbackTitle={series.title}
                      fit="contain-ambient"
                      priority
                      className="transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>

                  {/* Card Copy & Actions */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-sm text-[#DBEAFE]/85 leading-relaxed mb-3">
                        {series.summary}
                      </p>
                      <p className="text-xs text-[#DBEAFE]/65 mb-5">{series.scriptureFocus}</p>
                    </div>

                  <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/[0.08]">
                    <a
                      href={series.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#38BDF8] hover:bg-[#7DD3FC] text-[#061230] text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      <Play className="w-3.5 h-3.5 fill-[#061230]" aria-hidden="true" />
                      <span>Watch on YouTube</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => setSelectedSeries(series)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#0E2459] hover:bg-[#143275] border border-white/10 text-xs font-medium text-[#DBEAFE] hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                    >
                      <BookOpen className="w-3.5 h-3.5 text-[#38BDF8]" aria-hidden="true" />
                      <span>Series Outline</span>
                    </button>
                  </div>
                </div>
                </article>
              </InteractiveCard>
            </FadeUpReveal>
          ))}
        </div>

        {/* Living Springs Chapel Worship Schedule Panel */}
        <FadeUpReveal delay={0.1}>
          <div
            id="living-springs"
            className="scroll-mt-24 rounded-2xl bg-[#0A1B44] border border-white/[0.08] p-7 sm:p-10"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Sanctuary Identity & Location */}
              <div className="lg:col-span-5 space-y-5">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl bg-[#061230] border border-white/10 p-2 flex items-center justify-center shrink-0">
                    <img
                      src={MEDIA_ASSETS.churchEmblem}
                      alt="Living Springs Chapel International Emblem"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[#38BDF8]">
                      Living Springs Chapel International
                    </p>
                    <h3 className="text-xl sm:text-2xl font-bold text-white leading-tight">
                      Service Worship Schedule
                    </h3>
                  </div>
                </div>

                <p className="text-sm sm:text-[15px] text-[#DBEAFE]/85 leading-relaxed">
                  Join Raphael Yapha and the church family in person or via livestream for
                  expository teaching, heartfelt worship, and covenant fellowship.
                </p>

                <div className="flex items-start gap-3 pt-1 text-sm text-[#DBEAFE]">
                  <MapPin className="w-4 h-4 text-[#38BDF8] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-white">Living Springs Sanctuary</p>
                    <p className="text-[#DBEAFE]/80">
                      Maasai Lodge Road (behind Africa Fuels Petrol Station)
                    </p>
                  </div>
                </div>
              </div>

              {/* Service Times */}
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
                {WORSHIP_SCHEDULE.map((service) => (
                  <div
                    key={service.day}
                    className="rounded-xl bg-[#061230]/80 border border-white/[0.08] p-6 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="text-xs font-semibold tracking-wide text-[#38BDF8]">
                          {service.day}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-white tabular-nums">
                          <Clock className="w-3.5 h-3.5 text-[#38BDF8]" aria-hidden="true" />
                          {service.time}
                        </span>
                      </div>
                      <h4 className="text-base font-semibold text-white mb-2">{service.title}</h4>
                      <p className="text-sm text-[#DBEAFE]/80 leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </FadeUpReveal>
      </div>

      {/* Series Outline Modal */}
      <AnimatePresence>
        {selectedSeries && (
          <motion.div
            key="series-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="series-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#03091B]/80 backdrop-blur-sm"
            onClick={() => setSelectedSeries(null)}
          >
            <motion.div
              key="series-modal-panel"
              initial={{ opacity: 0, y: 16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.97 }}
              transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
              className="w-full max-w-lg rounded-2xl bg-[#0A1B44] border border-white/15 p-6 sm:p-8 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <p className="text-xs font-medium text-[#38BDF8] mb-1">{selectedSeries.kicker}</p>
                  <h3 id="series-modal-title" className="text-2xl font-bold text-white">
                    {selectedSeries.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedSeries(null)}
                  aria-label="Close series outline"
                  className="w-10 h-10 rounded-lg bg-[#0E2459] hover:bg-[#143275] text-[#DBEAFE] hover:text-white flex items-center justify-center transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <p className="text-sm text-[#DBEAFE]/90 leading-relaxed mb-5">
                {selectedSeries.summary}
              </p>

              <div className="rounded-xl bg-[#061230] border border-white/[0.08] p-4 mb-6">
                <p className="text-xs font-medium text-[#38BDF8] mb-2.5">
                  Key Focus Messages · {selectedSeries.scriptureFocus}
                </p>
                <ul className="space-y-2 text-sm text-[#DBEAFE]">
                  {selectedSeries.themes.map((theme, i) => (
                    <li key={theme} className="flex items-baseline gap-2.5">
                      <span className="text-xs text-[#38BDF8] tabular-nums">0{i + 1}.</span>
                      <span>{theme}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedSeries(null)}
                  className="px-4 py-2.5 rounded-full bg-[#0E2459] hover:bg-[#143275] text-xs sm:text-sm font-medium text-[#DBEAFE] transition-colors"
                >
                  Close
                </button>
                <a
                  href={selectedSeries.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#38BDF8] hover:bg-[#7DD3FC] text-[#061230] text-xs sm:text-sm font-semibold transition-colors"
                >
                  <Play className="w-4 h-4 fill-[#061230]" aria-hidden="true" />
                  <span>Open on YouTube</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
