import { useState, useEffect } from 'react';
import { Menu, X, Play } from 'lucide-react';
import { LINKS } from '../data/ministryContent';

const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Convictions', href: '#convictions' },
  { label: 'Teachings & Media', href: '#teachings' },
  { label: 'Living Springs Chapel', href: '#living-springs' },
  { label: 'Invite / Contact', href: '#invite' },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 border-b ${
        scrolled
          ? 'bg-[#061230]/92 backdrop-blur-md border-white/[0.08]'
          : 'bg-[#061230]/80 backdrop-blur-md border-white/[0.04]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="text-base sm:text-lg font-semibold tracking-tight text-white hover:text-[#38BDF8] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] rounded-sm"
        >
          Raphael Yapha
        </a>

        {/* Zone 2: Clean Single-Line Text Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#DBEAFE]/85"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 after:bg-[#38BDF8] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={LINKS.youtubeChannel}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0E2459] hover:bg-[#143275] border border-[#38BDF8]/30 text-xs sm:text-sm font-medium text-white transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
          >
            <Play className="w-3.5 h-3.5 text-[#38BDF8] fill-[#38BDF8]" aria-hidden="true" />
            <span>Watch on YouTube</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg bg-[#0A1B44] border border-white/10 text-[#DBEAFE] hover:text-white hover:bg-[#0E2459] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#061230]/98 backdrop-blur-xl border-b border-white/10 px-4 pt-3 pb-6">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleLinkClick}
                className="px-3 py-3 rounded-lg text-sm font-medium text-[#DBEAFE] hover:text-white hover:bg-[#0A1B44] transition-colors"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-3 mt-2 border-t border-white/10">
              <a
                href={LINKS.youtubeChannel}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleLinkClick}
                className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-full bg-[#38BDF8] text-[#061230] text-sm font-semibold hover:bg-[#7DD3FC] transition-colors"
              >
                <Play className="w-4 h-4 fill-[#061230]" aria-hidden="true" />
                <span>Watch on YouTube</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
