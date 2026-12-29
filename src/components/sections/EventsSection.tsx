import { gsap } from 'gsap';
import {
  Cake,
  CalendarPlus,
  Clock,
  Flower2,
  Gamepad2,
  Gift,
  MapPin,
  MessageCircleHeart,
  Shirt,
  Utensils,
} from 'lucide-react';
import { useLayoutEffect, useRef } from 'react';
import { useInvite } from '../../context/LanguageProvider';
import { ASSET } from '../../data/assets';
import type { CalendarInfo, EventIcon } from '../../data/invite';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { Art, BG_CLASS, BG_IMG } from '../ui/Art';
import { GoldDivider } from '../ui/GoldDivider';

const ICONS: Record<EventIcon, typeof Flower2> = {
  welcome: Flower2,
  godh: Gift,
  games: Gamepad2,
  cake: Cake,
  dinner: Utensils,
};

const toICS = (iso: string) => new Date(iso).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
const esc = (s: string) => s.replace(/[\\;,]/g, (m) => `\\${m}`).replace(/\n/g, '\\n');

function downloadIcs(c: CalendarInfo): void {
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Baby Shower Invite//EN',
    'BEGIN:VEVENT',
    `UID:${Date.now()}@babyshower-invite`,
    `DTSTAMP:${toICS(new Date().toISOString())}`,
    `DTSTART:${toICS(c.start)}`,
    `DTEND:${toICS(c.end)}`,
    `SUMMARY:${esc(c.title)}`,
    `DESCRIPTION:${esc(c.details)}`,
    `LOCATION:${esc(c.location)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ];
  const url = URL.createObjectURL(new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = 'baby-shower.ics';
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function googleUrl(c: CalendarInfo): string {
  const q = new URLSearchParams({
    action: 'TEMPLATE',
    text: c.title,
    dates: `${toICS(c.start)}/${toICS(c.end)}`,
    details: c.details,
    location: c.location,
  });
  return `https://calendar.google.com/calendar/render?${q.toString()}`;
}

export function EventsSection() {
  const { t, lang } = useInvite();
  const e = t.events;
  const ref = useRef<HTMLDivElement | null>(null);
  const railRef = useRef<HTMLSpanElement | null>(null);
  const listRef = useRef<HTMLOListElement | null>(null);
  useScrollReveal(ref);

  useLayoutEffect(() => {
    const rail = railRef.current;
    const list = listRef.current;
    if (!rail || !list || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const tween = gsap.fromTo(
      rail,
      { scaleY: 0 },
      { scaleY: 1, ease: 'none', scrollTrigger: { trigger: list, start: 'top 80%', end: 'bottom 70%', scrub: true } },
    );
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  const whatsapp = `https://wa.me/${t.rsvp.phone}?text=${encodeURIComponent(t.rsvp.message)}`;

  const dressCodeLabel =
    lang === 'mr' ? 'गडद निळा, आयव्हरी आणि अँटीक गोल्ड' : 'Midnight, ivory & antique gold';
  const dressSwatches =
    lang === 'mr'
      ? [
          { name: 'गडद निळा', color: '#16264A' },
          { name: 'आयव्हरी', color: '#F7F1E3' },
          { name: 'गोल्ड', color: '#B8944F' },
        ]
      : [
          { name: 'Midnight', color: '#16264A' },
          { name: 'Ivory', color: '#F7F1E3' },
          { name: 'Antique Gold', color: '#B8944F' },
        ];

  return (
    <div ref={ref} id="events">
      {/* Screen 1: Programme directly on page artwork, no boxes */}
      <section id="programme" className="screen-section bg-ivory !px-[14%] !py-[12svh]">
        <Art src={ASSET.bgEvents} className={BG_CLASS} imgClassName={BG_IMG} />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_66%_68%_at_50%_50%,rgba(247,241,227,0.78)_0%,rgba(247,241,227,0.4)_58%,transparent_86%)]"
        />

        <div className="relative z-10 w-full max-w-[344px] text-center">
          <h2 className="font-heading text-[clamp(1.1rem,2.5svh,1.35rem)] font-semibold uppercase tracking-[0.14em] text-midnight">
            {e.heading}
          </h2>
          <p className="mt-0.5 font-body text-[clamp(0.82rem,1.75svh,0.96rem)] italic text-midnight/80">
            {e.subheading}
          </p>
          <GoldDivider className="my-[clamp(6px,1.4svh,12px)]" />

          <ol ref={listRef} className="relative mt-2 space-y-[clamp(9px,1.7svh,16px)] text-left">
            <span
              ref={railRef}
              aria-hidden="true"
              className="absolute bottom-4 left-[17px] top-4 w-px origin-top border-l border-gold/75"
            />
            {e.items.map((item) => {
              const Icon = ICONS[item.icon];
              return (
                <li
                  key={item.id}
                  data-reveal
                  className="relative flex items-start gap-3"
                  style={{ visibility: 'hidden' }}
                >
                  <span className="relative z-10 mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold bg-ivory text-goldDark">
                    <Icon size={16} aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1 pb-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-heading text-[clamp(0.86rem,1.85svh,1rem)] font-semibold leading-tight text-midnight">
                        {item.title}
                      </h3>
                      <span className="inline-flex shrink-0 items-center gap-1 font-heading text-[clamp(0.68rem,1.45svh,0.76rem)] font-semibold text-goldDark">
                        <Clock size={10} aria-hidden="true" />
                        {item.time}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[clamp(0.75rem,1.6svh,0.86rem)] leading-snug text-midnight/85">
                      {item.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Screen 2: Venue + Dress Code + RSVP directly on page artwork */}
      <section id="venue" className="screen-section bg-ivory !px-[15%] !py-[12svh]">
        <Art src={ASSET.bgEvents} className={BG_CLASS} imgClassName={BG_IMG} />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_64%_66%_at_50%_50%,rgba(247,241,227,0.78)_0%,rgba(247,241,227,0.4)_58%,transparent_86%)]"
        />

        <div data-reveal className="relative z-10 w-full max-w-[336px] text-center" style={{ visibility: 'hidden' }}>
          <h3 className="font-heading text-[clamp(1rem,2.2svh,1.2rem)] font-semibold uppercase tracking-[0.18em] text-goldDark">
            {e.venueTitle}
          </h3>
          <p className="mt-1.5 flex items-center justify-center gap-1.5 font-heading text-[clamp(0.96rem,2.1svh,1.12rem)] font-semibold text-midnight">
            <MapPin size={15} className="shrink-0 text-coral" aria-hidden="true" />
            {e.venueName}
          </p>
          <p className="mt-0.5 text-[clamp(0.8rem,1.75svh,0.92rem)] leading-snug text-midnight/85">
            {e.address}
          </p>

          <GoldDivider className="my-[clamp(10px,1.9svh,16px)]" />

          <p className="flex items-center justify-center gap-1.5 font-heading text-[clamp(0.84rem,1.85svh,0.96rem)] font-semibold text-midnight">
            <Shirt size={14} className="text-goldDark" aria-hidden="true" />
            {e.dressCodeTitle}
          </p>
          <p className="mt-0.5 text-[clamp(0.8rem,1.75svh,0.92rem)] text-midnight/85">{dressCodeLabel}</p>

          <ul className="mt-2.5 flex justify-center gap-5">
            {dressSwatches.map((s) => (
              <li key={s.name} className="flex flex-col items-center gap-1">
                <span
                  className="h-7 w-7 border border-gold shadow-sm"
                  style={{ backgroundColor: s.color }}
                />
                <span className="text-[clamp(0.68rem,1.4svh,0.78rem)] text-midnight/85">{s.name}</span>
              </li>
            ))}
          </ul>

          <div className="mt-[clamp(14px,2.4svh,20px)] grid grid-cols-2 gap-2">
            <a href={e.mapUrl} target="_blank" rel="noopener noreferrer" className="luxury-btn !px-2 text-center">
              <MapPin size={13} className="shrink-0" aria-hidden="true" />
              <span className="truncate">{e.openMap}</span>
            </a>
            <button type="button" className="luxury-btn !px-2" onClick={() => downloadIcs(e.calendar)}>
              <CalendarPlus size={13} className="shrink-0" aria-hidden="true" />
              <span className="truncate">{e.addToCalendar}</span>
            </button>
          </div>

          <div className="mt-2.5 flex flex-col items-center gap-2">
            <a
              href={googleUrl(e.calendar)}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[clamp(0.68rem,1.4svh,0.76rem)] font-semibold uppercase tracking-[0.14em] text-goldDark underline underline-offset-4"
            >
              {e.googleCalendar}
            </a>
            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="luxury-btn luxury-btn-primary mt-1 w-full"
            >
              <MessageCircleHeart size={15} aria-hidden="true" />
              {e.rsvp}
            </a>
            <p className="text-[clamp(0.78rem,1.65svh,0.9rem)] italic text-midnight/85">{e.rsvpBy}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
