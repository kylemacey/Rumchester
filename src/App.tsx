import { useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  Camera,
  Clock,
  GlassWater,
  Instagram,
  MapPin,
  Menu,
  X,
} from "lucide-react";
import { gallery, images, principles, site } from "./content/site";
import { assetPath } from "./lib/paths";

type RumchesterEvent = {
  title: string;
  description: string;
  startTime: string;
  image: string;
  location: string;
};

const navItems = [
  { href: "#story", label: "Story" },
  { href: "#events", label: "Events" },
  { href: "#gallery", label: "Gallery" },
];

function formatEventDate(startTime: string) {
  const date = new Date(startTime);

  if (Number.isNaN(date.getTime())) {
    return "Date coming soon";
  }

  return new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(date);
}

function imageFromEvent(event: RumchesterEvent) {
  if (/^https?:\/\//.test(event.image)) {
    return event.image;
  }

  return assetPath(event.image);
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-cane/15 bg-ink/78 text-cane backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
        <a href="#top" className="flex min-w-0 items-center gap-3 font-display text-xl font-semibold tracking-normal">
          <span className="grid h-9 w-9 place-items-center rounded-lg border border-rum/40 bg-molasses text-rum">
            R
          </span>
          <span>{site.name}</span>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="text-sm font-medium text-cane/82 transition hover:text-white">
              {item.label}
            </a>
          ))}
          <a
            href={site.instagramUrl}
            className="inline-flex items-center gap-2 rounded-lg border border-rum/50 px-3 py-2 text-sm font-semibold text-cane transition hover:border-rum hover:bg-rum/15 hover:text-white"
          >
            <Instagram className="h-4 w-4" aria-hidden="true" />
            Instagram
          </a>
        </div>

        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-lg border border-cane/25 text-cane md:hidden"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </nav>

      {menuOpen ? (
        <div className="border-t border-cane/15 bg-ink px-4 py-4 md:hidden">
          <div className="mx-auto grid max-w-6xl gap-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-3 text-sm font-semibold text-cane/85 hover:bg-cane/10 hover:text-white"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href={site.instagramUrl}
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-lg bg-rum px-4 py-3 text-sm font-bold text-ink"
              onClick={() => setMenuOpen(false)}
            >
              <Instagram className="h-4 w-4" aria-hidden="true" />
              Start Sipping
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative flex min-h-[88svh] overflow-hidden bg-ink text-cane">
      <img src={images.hero} alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/68 to-ink/16" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/92 via-ink/18 to-ink/28" />

      <div className="relative mx-auto flex w-full max-w-6xl items-center px-4 pb-16 pt-28 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="mb-5 inline-flex items-center gap-2 rounded-lg border border-rum/45 bg-ink/42 px-3 py-2 text-sm font-semibold text-parchment backdrop-blur">
            <MapPin className="h-4 w-4 text-hibiscus" aria-hidden="true" />
            {site.tagline}
          </p>
          <h1 className="font-display text-6xl font-semibold leading-[0.95] tracking-normal text-white sm:text-7xl lg:text-8xl">
            {site.name}
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-cane/86 sm:text-xl">{site.intro}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href={site.instagramUrl}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-rum px-5 py-3 text-base font-bold text-ink shadow-warm transition hover:bg-parchment"
            >
              Start Sipping
              <Instagram className="h-5 w-5" aria-hidden="true" />
            </a>
            <a
              href="#events"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-cane/40 bg-ink/38 px-5 py-3 text-base font-bold text-cane backdrop-blur transition hover:border-cane hover:bg-cane/12"
            >
              Upcoming Events
              <CalendarDays className="h-5 w-5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Story() {
  return (
    <section id="story" className="bg-parchment text-ink">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_0.82fr] lg:px-8">
        <div>
          <p className="mb-4 flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-hibiscus">
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            Our Story
          </p>
          <h2 className="max-w-3xl font-display text-4xl font-semibold leading-tight tracking-normal text-molasses sm:text-5xl">
            A Rochester rum table, built one pour at a time.
          </h2>
          <div className="mt-7 grid gap-5 text-lg leading-8 text-molasses/82">
            {site.story.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            {principles.map((principle) => (
              <span key={principle} className="rounded-lg border border-molasses/15 bg-white/38 px-3 py-2 text-sm font-bold text-bottle">
                {principle}
              </span>
            ))}
          </div>
        </div>

        <figure className="overflow-hidden rounded-lg border border-molasses/15 bg-molasses shadow-warm">
          <img src={images.story} alt="Warm tabletop rum tasting scene" className="aspect-[4/3] h-full w-full object-cover" />
        </figure>
      </div>
    </section>
  );
}

function Events() {
  const [events, setEvents] = useState<RumchesterEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadFailed, setLoadFailed] = useState(false);

  useEffect(() => {
    let active = true;

    fetch(assetPath("data/events.json"))
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Events request failed with ${response.status}`);
        }
        return response.json() as Promise<RumchesterEvent[]>;
      })
      .then((data) => {
        if (active) {
          setEvents(data);
          setLoading(false);
        }
      })
      .catch(() => {
        if (active) {
          setLoadFailed(true);
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  const sortedEvents = useMemo(
    () =>
      [...events].sort((a, b) => {
        return new Date(a.startTime).getTime() - new Date(b.startTime).getTime();
      }),
    [events],
  );

  return (
    <section id="events" className="bg-bottle text-cane">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-4 flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-rum">
              <CalendarDays className="h-4 w-4" aria-hidden="true" />
              Events
            </p>
            <h2 className="font-display text-4xl font-semibold tracking-normal text-white sm:text-5xl">Upcoming pours</h2>
          </div>
          <a
            href={site.instagramUrl}
            className="inline-flex w-fit items-center gap-2 rounded-lg border border-rum/55 px-4 py-3 text-sm font-bold text-parchment transition hover:bg-rum/15 hover:text-white"
          >
            Follow for updates
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {loading ? (
            <div className="rounded-lg border border-cane/15 bg-ink/28 p-6 text-cane/75">Loading events...</div>
          ) : null}

          {!loading && loadFailed ? (
            <div className="rounded-lg border border-hibiscus/35 bg-ink/28 p-6 text-cane/82">
              Events are coming soon. Check Instagram for the latest.
            </div>
          ) : null}

          {!loading && !loadFailed && sortedEvents.length === 0 ? (
            <div className="rounded-lg border border-cane/15 bg-ink/28 p-6 text-cane/82">
              No scheduled events yet. The next pour is being planned.
            </div>
          ) : null}

          {sortedEvents.map((event) => (
            <article key={`${event.title}-${event.startTime}`} className="grid overflow-hidden rounded-lg border border-cane/15 bg-ink/28 sm:grid-cols-[180px_1fr]">
              <img src={imageFromEvent(event)} alt="" className="h-52 w-full object-cover sm:h-full" />
              <div className="flex min-w-0 flex-col gap-4 p-5">
                <div>
                  <p className="mb-2 flex items-center gap-2 text-sm font-semibold text-rum">
                    <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
                    {formatEventDate(event.startTime)}
                  </p>
                  <h3 className="font-display text-2xl font-semibold tracking-normal text-white">{event.title}</h3>
                </div>
                <p className="text-sm leading-6 text-cane/78">{event.description}</p>
                <p className="mt-auto flex items-center gap-2 text-sm font-semibold text-parchment">
                  <MapPin className="h-4 w-4 shrink-0 text-hibiscus" aria-hidden="true" />
                  {event.location}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  return (
    <section id="gallery" className="bg-cane text-ink">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="mb-4 flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-hibiscus">
            <Camera className="h-4 w-4" aria-hidden="true" />
            Gallery
          </p>
          <h2 className="font-display text-4xl font-semibold tracking-normal text-molasses sm:text-5xl">Small scenes from the route.</h2>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {gallery.map((item) => (
            <figure key={item.title} className="group overflow-hidden rounded-lg border border-molasses/15 bg-white shadow-warm">
              <img src={item.image} alt="" className="aspect-square w-full object-cover transition duration-500 group-hover:scale-[1.03]" />
              <figcaption className="flex items-center justify-between gap-3 px-4 py-4 text-sm font-bold text-bottle">
                {item.title}
                <GlassWater className="h-4 w-4 text-rum" aria-hidden="true" />
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-ink text-cane">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center lg:px-8">
        <div>
          <p className="font-display text-2xl font-semibold tracking-normal text-white">{site.name}</p>
          <p className="mt-1 text-sm text-cane/68">{site.tagline}</p>
        </div>
        <a
          href={site.instagramUrl}
          className="inline-flex w-fit items-center gap-2 rounded-lg border border-cane/20 px-4 py-3 text-sm font-bold text-cane transition hover:border-rum hover:text-white"
        >
          <Instagram className="h-4 w-4" aria-hidden="true" />
          Instagram
        </a>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-ink font-sans">
      <Header />
      <main>
        <Hero />
        <Story />
        <Events />
        <Gallery />
      </main>
      <Footer />
    </div>
  );
}
