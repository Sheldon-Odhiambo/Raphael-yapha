import { ArrowUpRight } from 'lucide-react';
import { LINKS, MEDIA_ASSETS } from '../data/ministryContent';

const QUICK_LINKS = [
  { label: 'About Raphael Yapha', href: '#about' },
  { label: 'Core Convictions', href: '#convictions' },
  { label: 'Ministry, Charity & Missions', href: '#ministry-work' },
  { label: 'Teachings & Media', href: '#teachings' },
  { label: 'Worship Schedule', href: '#living-springs' },
  { label: 'Invite / Contact', href: '#invite' },
];

const SOCIAL_LINKS = [
  {
    label: 'YouTube',
    href: LINKS.youtubeChannel,
    icon: (
      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] fill-current" aria-hidden="true">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814ZM9.545 15.568V8.432L15.818 12l-6.273 3.568Z" />
      </svg>
    ),
  },
  {
    label: 'Instagram',
    href: LINKS.instagram,
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="w-[18px] h-[18px] stroke-current fill-none"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
        <circle cx="12" cy="12" r="4.25" />
        <circle cx="17.5" cy="6.5" r="0.9" className="fill-current stroke-none" />
      </svg>
    ),
  },
  {
    label: 'Facebook',
    href: LINKS.facebook,
    icon: (
      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] fill-current" aria-hidden="true">
        <path d="M13.5 21.5v-8.25h2.77l.415-3.22H13.5V7.975c0-.932.259-1.568 1.595-1.568h1.703V3.527A22.77 22.77 0 0 0 14.316 3.4c-2.456 0-4.138 1.499-4.138 4.252v2.378H7.4v3.22h2.778V21.5h3.322Z" />
      </svg>
    ),
  },
  {
    label: 'TikTok',
    href: LINKS.tiktok,
    icon: (
      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] fill-current" aria-hidden="true">
        <path d="M19.589 6.686a4.793 4.793 0 0 1-3.77-4.245V2h-3.445v13.672a2.896 2.896 0 0 1-5.201 1.743l-.002-.001.002.001a2.895 2.895 0 0 1 3.183-4.51v-3.5a6.329 6.329 0 0 0-5.394 10.692 6.33 6.33 0 0 0 10.857-4.424V8.687a8.182 8.182 0 0 0 4.773 1.526V6.79a4.831 4.831 0 0 1-1.003-.104Z" />
      </svg>
    ),
  },
];

export function Footer() {
  return (
    <footer className="bg-[#050E26] border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/[0.08]">
          {/* Brand & Emblem */}
          <div className="md:col-span-5 space-y-5">
            <div className="flex items-center gap-4">
              <img
                src={MEDIA_ASSETS.churchEmblem}
                alt="Living Springs Chapel International Emblem"
                referrerPolicy="no-referrer"
                className="w-12 h-12 object-contain shrink-0"
              />
              <div>
                <p className="text-base font-semibold text-white">Raphael Yapha</p>
                <p className="text-xs text-[#38BDF8]">
                  Living Springs Chapel International
                </p>
              </div>
            </div>

            <p className="font-serif italic text-lg text-[#DBEAFE]/90 leading-relaxed max-w-md">
              “Revealing Jesus, Empowering Destinies — Transforming Lives. Building Generations.”
            </p>

            <a
              href={LINKS.livingSpringsChapel}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#38BDF8] hover:text-[#7DD3FC] transition-colors"
            >
              <span>Visit Living Springs Chapel International Sanctuary</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold tracking-wide text-white/90 mb-4">
              Quick Navigation
            </h3>
            <ul className="space-y-2.5 text-sm text-[#DBEAFE]/80">
              {QUICK_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect & Broadcasts */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-wide text-white/90 mb-4">
              Media &amp; Fellowship
            </h3>
            <div className="flex flex-wrap items-center gap-3">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Follow Raphael Yapha on ${social.label}`}
                  title={social.label}
                  className="w-11 h-11 rounded-full bg-[#0A1B44] hover:bg-[#0E2459] border border-white/[0.1] hover:border-[#38BDF8]/45 text-[#DBEAFE] hover:text-[#38BDF8] flex items-center justify-center transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                >
                  {social.icon}
                </a>
              ))}
            </div>
            <p className="mt-4 text-xs text-[#DBEAFE]/70 leading-relaxed">
              Watch live services and teaching series on YouTube at{' '}
              <a
                href={LINKS.youtubeChannel}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#38BDF8] hover:text-[#7DD3FC] transition-colors"
              >
                @Pst.Raphael_Yapha
              </a>
              .
            </p>
          </div>
        </div>

        {/* Bottom Quiet Copyright Row */}
        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#DBEAFE]/60">
          <p>
            © {new Date().getFullYear()} Raphael Yapha · Living Springs Chapel
            International.
          </p>
          <p>Maasai Lodge Road · {LINKS.overseerEmail}</p>
        </div>
      </div>
    </footer>
  );
}
