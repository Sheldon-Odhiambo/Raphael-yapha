import { useState, useEffect, useCallback } from 'react';
import { Play, ArrowDownRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { HERO_SLIDES, LINKS } from '../data/ministryContent';
import { ResilientImage } from './ResilientImage';
import { HeroEntrance, EASE_OUT_EXPO } from './MotionPrimitives';

const SLIDE_INTERVAL_MS = 3000;

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  // Preload all hero portraits on mount to eliminate network pop-in during transitions
  useEffect(() => {
    HERO_SLIDES.forEach((slide) => {
      const img = new Image();
      img.referrerPolicy = 'no-referrer';
      img.src = slide.src;
    });
  }, []);

  const goToSlide = useCallback((nextIdx: number) => {
    setActiveIndex((current) => {
      if (nextIdx === current) return current;
      setPrevIndex(current);
      return nextIdx;
    });
  }, []);

  useEffect(() => {
    if (shouldReduceMotion || isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((current) => {
        setPrevIndex(current);
        return (current + 1) % HERO_SLIDES.length;
      });
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [shouldReduceMotion, isPaused]);

  const currentSlide = HERO_SLIDES[activeIndex];
  const previousSlide = prevIndex !== null ? HERO_SLIDES[prevIndex] : null;

  return (
    <section
      id="top"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative min-h-[88vh] lg:min-h-[92vh] flex items-center pt-20 pb-16 lg:pt-24 lg:pb-20 overflow-hidden bg-[#061230]"
    >
      {/* Subtle Ambient Deep-Blue Depth Motion */}
      <motion.div
        aria-hidden="true"
        animate={
          shouldReduceMotion
            ? undefined
            : {
                opacity: [0.32, 0.52, 0.32],
                scale: [1, 1.06, 1],
              }
        }
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="pointer-events-none absolute -top-24 right-[10%] w-[36rem] h-[36rem] rounded-full bg-[#0E2459]/45 blur-3xl"
      />

      {/* Seamless Full-Bleed Right Portrait Layer (Solid-Base Crossfade — zero dark flash) */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="relative w-full h-full lg:ml-auto lg:w-[64%] xl:w-[60%] overflow-hidden">
          {/* Outgoing slide remains solid at opacity 1 underneath while incoming dissolves over it */}
          {previousSlide && previousSlide.src !== currentSlide.src && (
            <div className="absolute inset-0 z-0">
              <ResilientImage
                src={previousSlide.src}
                alt={previousSlide.alt}
                fallbackTitle="Raphael Yapha"
                isPortrait
                priority
                className="w-full h-full opacity-50 sm:opacity-65 lg:opacity-90"
              />
            </div>
          )}

          {/* Active incoming slide dissolves smoothly over the outgoing base */}
          <motion.div
            key={currentSlide.src}
            initial={
              shouldReduceMotion || prevIndex === null
                ? { opacity: 1, scale: 1 }
                : { opacity: 0, scale: 1.045 }
            }
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              opacity: { duration: 1.05, ease: EASE_OUT_EXPO },
              scale: { duration: 3.4, ease: 'easeOut' },
            }}
            className="absolute inset-0 z-10 will-change-[transform,opacity]"
          >
            <ResilientImage
              src={currentSlide.src}
              alt={currentSlide.alt}
              fallbackTitle="Raphael Yapha"
              isPortrait
              priority
              className="w-full h-full opacity-50 sm:opacity-65 lg:opacity-90"
            />
          </motion.div>

          {/* Subtle Royal Navy Tint */}
          <div className="absolute inset-0 z-20 bg-[#0A225C]/15" />

          {/* Left-edge seamless melt into #061230 */}
          <div
            className="absolute inset-0 z-20"
            style={{
              background:
                'linear-gradient(90deg, #061230 0%, rgba(6,18,48,0.92) 18%, rgba(6,18,48,0.52) 45%, rgba(6,18,48,0.12) 78%, rgba(6,18,48,0.35) 100%)',
            }}
          />

          {/* Top & Bottom edge seamless fade into #061230 */}
          <div
            className="absolute inset-0 z-20"
            style={{
              background:
                'linear-gradient(180deg, #061230 0%, rgba(6,18,48,0.15) 18%, rgba(6,18,48,0) 55%, rgba(6,18,48,0.85) 88%, #061230 100%)',
            }}
          />

          {/* Extra mobile contrast veil so typography remains crisp at 4.5:1+ */}
          <div className="absolute inset-0 z-20 bg-[#061230]/55 lg:hidden" />
        </div>
      </div>

      {/* Left Content Column */}
      <div className="relative z-30 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-2xl">
          <HeroEntrance delay={0.04}>
            <p className="text-xs sm:text-sm font-medium tracking-wide text-[#38BDF8] mb-5">
              Revealing Jesus, Empowering Destinies{' '}
              <span className="text-[#DBEAFE]/45 mx-1.5" aria-hidden="true">
                ·
              </span>{' '}
              <span className="text-[#DBEAFE]/90">
                Teacher, Shepherd &amp; Missions Overseer
              </span>
            </p>
          </HeroEntrance>

          <HeroEntrance delay={0.1}>
            <h1 className="hollow-display-name text-5xl sm:text-6xl lg:text-[4.5rem] font-extrabold tracking-tight leading-[1.06] text-balance mb-6">
              Raphael Yapha
            </h1>
          </HeroEntrance>

          <HeroEntrance delay={0.16}>
            <p className="text-base sm:text-lg text-[#DBEAFE] leading-relaxed max-w-xl mb-8">
              Dedicated to proclaiming the whole counsel of Scripture, raising faithful leaders and
              Christ-centered families, and advancing practical charity and Gospel missions—serving
              as Overseer of Living Springs Chapel International along Maasai Lodge Road.
            </p>
          </HeroEntrance>

          <HeroEntrance delay={0.22}>
            <blockquote className="mb-9 py-4 border-y border-white/10 max-w-xl">
              <p className="font-serif italic text-xl sm:text-[1.375rem] text-white/95 leading-relaxed">
                “The Church flourishes best not when one voice stands alone, but when every believer
                discovers their grace and we build together across every generation.”
              </p>
            </blockquote>
          </HeroEntrance>

          <HeroEntrance delay={0.28}>
            <div className="flex flex-wrap items-center gap-4">
              <motion.a
                whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                transition={{ duration: 0.15, ease: EASE_OUT_EXPO }}
                href={LINKS.youtubeChannel}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-[#38BDF8] hover:bg-[#7DD3FC] text-[#061230] text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#061230]"
              >
                <Play className="w-4 h-4 fill-[#061230]" aria-hidden="true" />
                <span>Watch Sermons on YouTube</span>
              </motion.a>

              <motion.a
                whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                transition={{ duration: 0.15, ease: EASE_OUT_EXPO }}
                href="#invite"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#0E2459]/75 hover:bg-[#0E2459] border border-[#38BDF8]/35 hover:border-[#38BDF8]/65 text-white text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
              >
                <span>Invite Raphael Yapha</span>
                <ArrowDownRight className="w-4 h-4 text-[#38BDF8]" aria-hidden="true" />
              </motion.a>
            </div>
          </HeroEntrance>

          {/* Portrait Sequence Progress Controls */}
          <HeroEntrance delay={0.34}>
            <div className="mt-10 flex items-center gap-4">
              <div className="flex items-center gap-2" role="tablist" aria-label="Hero portraits">
                {HERO_SLIDES.map((slide, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={slide.src}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`View portrait ${idx + 1}: ${slide.caption}`}
                      onClick={() => goToSlide(idx)}
                      className="group py-2 px-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] rounded-sm"
                    >
                      <span
                        className={`relative block h-1 rounded-full overflow-hidden transition-all duration-300 ${
                          isActive ? 'w-10 bg-white/20' : 'w-3 bg-white/25 group-hover:bg-white/50'
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            key={`progress-${activeIndex}-${isPaused ? 'paused' : 'play'}`}
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: isPaused || shouldReduceMotion ? 1 : 1 }}
                            transition={{
                              duration: isPaused || shouldReduceMotion ? 0.2 : SLIDE_INTERVAL_MS / 1000,
                              ease: 'linear',
                            }}
                            className="absolute inset-0 bg-[#38BDF8] origin-left"
                          />
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
              <span className="text-xs text-[#DBEAFE]/70 tabular-nums">
                0{activeIndex + 1} / 0{HERO_SLIDES.length}
                <span className="hidden sm:inline"> · {currentSlide.caption}</span>
              </span>
            </div>
          </HeroEntrance>
        </div>
      </div>
    </section>
  );
}
