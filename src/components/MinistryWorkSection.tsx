import { useState, useEffect } from 'react';
import { ArrowDownRight, ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  FIELD_GALLERY,
  MINISTRY_SPHERES,
  type MinistrySphereCategory,
} from '../data/ministryContent';
import { ResilientImage } from './ResilientImage';
import { FadeUpReveal, InteractiveCard, EASE_OUT_EXPO } from './MotionPrimitives';

export type InquiryPurpose =
  | 'Speaking Invitation'
  | 'Charity & Missions'
  | 'Pastoral Guidance'
  | 'Prayer Request';

interface MinistryWorkSectionProps {
  onSelectInquiry: (purpose: InquiryPurpose) => void;
}

type FilterOption = 'All' | MinistrySphereCategory;

const FILTER_OPTIONS: { label: string; value: FilterOption }[] = [
  { label: 'All Spheres', value: 'All' },
  { label: 'Church Ministry', value: 'Church Ministry' },
  { label: 'Charity & Mercy', value: 'Charity & Mercy' },
  { label: 'Missions & Outreach', value: 'Missions & Outreach' },
];

export function MinistryWorkSection({ onSelectInquiry }: MinistryWorkSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleSpheres =
    activeFilter === 'All'
      ? MINISTRY_SPHERES
      : MINISTRY_SPHERES.filter((item) => item.category === activeFilter);

  const handleActionClick = (purpose: InquiryPurpose) => {
    onSelectInquiry(purpose);
    const inviteEl = document.getElementById('invite');
    if (inviteEl) {
      inviteEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % FIELD_GALLERY.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + FIELD_GALLERY.length) % FIELD_GALLERY.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex]);

  const activeLightboxItem =
    lightboxIndex !== null ? FIELD_GALLERY[lightboxIndex] : null;

  return (
    <section
      id="ministry-work"
      className="relative py-20 sm:py-28 bg-[#061230] border-t border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Interactive Sphere Filter */}
        <FadeUpReveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14">
            <div className="max-w-2xl">
              <p className="text-xs sm:text-sm font-medium tracking-wide text-[#38BDF8] mb-3">
                His Ministry, Charity &amp; Missions
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight text-balance mb-4">
                What Raphael Yapha Leads &amp; Serves
              </h2>
              <p className="text-base text-[#DBEAFE]/85 leading-relaxed">
                A personal stewardship spanning daily pastoral oversight, family discipleship,
                hands-on community charity, and regional and global Gospel missions.
              </p>
            </div>

            {/* Segmented Sphere Filter */}
            <div
              role="tablist"
              aria-label="Filter ministry spheres"
              className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[#0A1B44] border border-white/[0.08] self-start lg:self-auto"
            >
              {FILTER_OPTIONS.map((option) => {
                const isActive = activeFilter === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(option.value)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
                      isActive
                        ? 'bg-[#0E2459] text-white border border-[#38BDF8]/40'
                        : 'text-[#DBEAFE]/75 hover:text-white border border-transparent'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>
        </FadeUpReveal>

        {/* Editorial Grid Covering Ministry, Pastoral Care, Charity, and Missions */}
        <motion.div
          layout
          className={`grid grid-cols-1 gap-7 ${
            visibleSpheres.length === 1 ? 'lg:grid-cols-1 max-w-3xl' : 'md:grid-cols-2'
          }`}
        >
          <AnimatePresence mode="popLayout">
            {visibleSpheres.map((sphere, idx) => (
              <motion.div
                key={sphere.id}
                layout
                initial={{ opacity: 0, y: 18, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.05,
                  ease: EASE_OUT_EXPO,
                }}
                className="h-full"
              >
                <InteractiveCard className="h-full">
                  <article className="group h-full rounded-2xl bg-[#0A1B44] border border-white/[0.08] hover:border-[#38BDF8]/35 transition-colors duration-200 overflow-hidden flex flex-col justify-between p-6 sm:p-7">
                    {/* Top Card Header */}
                    <div>
                      <div className="flex items-baseline justify-between gap-3 mb-2.5">
                        <span className="text-xs font-semibold text-[#38BDF8] tabular-nums">
                          {sphere.index}
                        </span>
                        <span className="text-xs text-[#DBEAFE]/70">{sphere.category}</span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-bold text-white leading-snug mb-5">
                        {sphere.title}
                      </h3>
                    </div>

                    {/* Centered, Unobstructed Image Frame */}
                    <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-[#061230] border border-white/[0.08] mb-6">
                      <ResilientImage
                        src={sphere.imageUrl}
                        alt={sphere.imageAlt}
                        fallbackTitle={sphere.title}
                        fit="contain-ambient"
                        priority
                        className="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    </div>

                    {/* Bottom Card Copy & Action */}
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <p className="text-sm sm:text-[15px] text-[#DBEAFE]/85 leading-relaxed mb-5">
                          {sphere.description}
                        </p>

                        <ul className="space-y-2 pt-4 border-t border-white/[0.08] mb-6">
                          {sphere.highlights.map((highlight) => (
                            <li
                              key={highlight}
                              className="text-xs sm:text-sm text-[#DBEAFE]/85 flex items-baseline gap-2.5"
                            >
                              <span className="text-[#38BDF8]" aria-hidden="true">
                                ·
                              </span>
                              <span>{highlight}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-1">
                        <button
                          type="button"
                          onClick={() => handleActionClick(sphere.actionPurpose)}
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#0E2459] hover:bg-[#143275] border border-[#38BDF8]/30 text-xs sm:text-sm font-medium text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                        >
                          <span>{sphere.actionLabel}</span>
                          <ArrowDownRight className="w-4 h-4 text-[#38BDF8]" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </article>
                </InteractiveCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Field Moments Gallery · Ministry, Charity & Missions in Action */}
        <FadeUpReveal delay={0.1} className="mt-14 pt-12 border-t border-white/[0.06]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#38BDF8] mb-2">
                Field Chronicle
              </p>
              <h3 className="text-2xl font-bold tracking-tight text-white">
                Ministry, Charity &amp; Missions in Action
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-[#DBEAFE]/75">
              Select any photograph to view full frame.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {FIELD_GALLERY.map((item, idx) => (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                initial={{ opacity: 0, y: 16, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                whileHover={{ y: -4 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.06,
                  ease: EASE_OUT_EXPO,
                }}
                className="group relative aspect-[4/5] rounded-2xl overflow-hidden bg-[#0A1B44] border border-white/[0.08] hover:border-[#38BDF8]/40 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
              >
                <ResilientImage
                  src={item.src}
                  alt={item.alt}
                  fallbackTitle={item.label}
                  objectPosition="center"
                  className="w-full h-full transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
                <div className="absolute inset-0 bg-[#0A225C]/10 pointer-events-none" />
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(6,18,48,0.05) 0%, rgba(6,18,48,0.1) 58%, rgba(6,18,48,0.92) 100%)',
                  }}
                />

                <div className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-[#061230]/75 border border-white/15 flex items-center justify-center text-[#DBEAFE] opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                </div>

                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="text-xs font-medium text-[#38BDF8] mb-1">{item.label}</p>
                  <p className="text-xs sm:text-[13px] text-[#DBEAFE]/90 leading-snug line-clamp-2">
                    {item.caption}
                  </p>
                </div>
              </motion.button>
            ))}
          </div>
        </FadeUpReveal>
      </div>

      {/* Lightbox Modal for Field Chronicle */}
      <AnimatePresence>
        {activeLightboxItem && lightboxIndex !== null && (
          <motion.div
            key="field-lightbox-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={activeLightboxItem.label}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#03091B]/90 backdrop-blur-md"
          >
            <motion.div
              key={activeLightboxItem.id}
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl rounded-2xl bg-[#0A1B44] border border-white/15 overflow-hidden shadow-2xl"
            >
              <div className="relative aspect-[4/3] sm:aspect-[16/10] bg-[#061230]">
                <ResilientImage
                  src={activeLightboxItem.src}
                  alt={activeLightboxItem.alt}
                  fallbackTitle={activeLightboxItem.label}
                  fit="contain-ambient"
                  priority
                />
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close photograph"
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#061230]/80 hover:bg-[#0E2459] border border-white/15 text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-[#38BDF8] mb-1">
                    {activeLightboxItem.label} · 0{lightboxIndex + 1} / 0{FIELD_GALLERY.length}
                  </p>
                  <p className="text-sm sm:text-base text-white/95">
                    {activeLightboxItem.caption}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    aria-label="Previous photograph"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + FIELD_GALLERY.length) % FIELD_GALLERY.length
                      )
                    }
                    className="w-10 h-10 rounded-full bg-[#0E2459] hover:bg-[#143275] border border-white/15 text-white flex items-center justify-center transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next photograph"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % FIELD_GALLERY.length)
                    }
                    className="w-10 h-10 rounded-full bg-[#0E2459] hover:bg-[#143275] border border-white/15 text-white flex items-center justify-center transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
