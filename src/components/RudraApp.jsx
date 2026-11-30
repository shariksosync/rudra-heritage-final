import { useEffect, useMemo, useRef, useState } from "react";
import { AdminArea } from "@/components/AdminArea.jsx";
import { Button, Icon, InView, Reveal, StarRating, StoreImage } from "@/components/StoreUI.jsx";
import { useRudra } from "@/context/RudraContext.jsx";
import { RUDRA_IMAGES } from "@/data/mock-data.js";

const NAV_ITEMS = [
  ["/", "Home"],
  ["/portfolio", "Portfolio"],
  ["/collections", "Collections"],
  ["/gallery", "Gallery"],
  ["/testimonials", "Testimonials"],
  ["/about", "Our Story"],
  ["/contact", "Contact"],
];

const CRAFT_DESCRIPTIONS = [
  "Rooted in authentic Maratha iconography, historic forts, and royal court references.",
  "Hand-sculpted, cast, and finely patinated by experienced Kolhapur master artisans.",
  "Multi-stage bronze and antique-gold finishes balanced for lasting depth and character.",
  "Tailored scales, bespoke plaques, and architectural commissions crafted for your space.",
];

function InternalLink({
  to,
  className = "",
  children,
  onMouseEnter,
  onFocus,
  onTouchStart,
  ...props
}) {
  const { navigate, prefetchRoute } = useRudra();
  return (
    <a
      href={to}
      className={className}
      onMouseEnter={(event) => {
        prefetchRoute(to);
        onMouseEnter?.(event);
      }}
      onFocus={(event) => {
        prefetchRoute(to);
        onFocus?.(event);
      }}
      onTouchStart={(event) => {
        prefetchRoute(to);
        onTouchStart?.(event);
      }}
      onClick={(event) => {
        if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
          return;
        event.preventDefault();
        navigate(to);
      }}
      {...props}
    >
      {children}
    </a>
  );
}

function SectionHeading({
  eyebrow,
  title,
  accent,
  copy,
  align = "left",
  light = false,
  divider = false,
}) {
  return (
    <div className={`mb-10 ${align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}`}>
      {eyebrow && (
        <p
          className={`mb-3 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] ${light ? "text-antique-gold" : "text-primary"} ${align === "center" ? "justify-center" : ""}`}
        >
          <span className="h-px w-6 bg-antique-gold/80" aria-hidden="true" />
          <span>{eyebrow}</span>
          {align === "center" && (
            <span className="h-px w-6 bg-antique-gold/80" aria-hidden="true" />
          )}
        </p>
      )}
      <h2
        className={`font-display text-3xl font-bold leading-tight sm:text-4xl lg:text-[42px] ${light ? "text-primary-foreground" : "text-foreground"}`}
      >
        {title}
        {accent ? (
          <>
            {" "}
            <span className={light ? "italic text-antique-gold" : "text-primary"}>{accent}</span>
          </>
        ) : null}
      </h2>
      {(divider || align === "center") && (
        <div
          className={`mt-4 editorial-divider ${align === "center" ? "justify-center" : ""}`}
          aria-hidden="true"
        >
          <span className={light ? "h-px w-10 bg-white/25" : "editorial-divider-line"} />
          <span
            className={light ? "size-2 rounded-full bg-antique-gold" : "editorial-divider-dot"}
          />
          <span className={light ? "h-px w-10 bg-white/25" : "editorial-divider-line"} />
        </div>
      )}
      {copy && (
        <p
          className={`mt-3.5 text-sm leading-7 sm:text-[15px] ${light ? "text-primary-foreground/80" : "text-muted-foreground"}`}
        >
          {copy}
        </p>
      )}
    </div>
  );
}

function StoreHeader() {
  const {
    path,
    store,
    mobileMenuOpen,
    setMobileMenuOpen,
    searchOpen,
    setSearchOpen,
    navigate,
    openInquiry,
  } = useRudra();
  const [query, setQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const quickSearches = ["Frame", "Shivaji", "Sword", "Fort", "Mural"];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function submitSearch(event) {
    event.preventDefault();
    const value = query.trim();
    navigate(value ? `/portfolio?q=${encodeURIComponent(value)}` : "/portfolio");
  }

  return (
    <>
      <div className="bg-charcoal border-b border-white/10 px-4 py-2 text-center text-[10px] font-medium uppercase tracking-[0.2em] text-primary-foreground/90 sm:text-[11px]">
        <span className="mx-2 text-primary" aria-hidden="true">
          ◆
        </span>
        {store.banner.announcement}
        <span className="mx-2 text-antique-gold" aria-hidden="true">
          ◆
        </span>
      </div>
      <header
        className={`sticky top-0 z-40 border-b backdrop-blur-xl transition-all duration-300 ${
          scrolled
            ? "border-primary/15 bg-background/95 shadow-[0_12px_36px_rgba(14,14,16,0.12)]"
            : "border-primary/10 bg-background/88 shadow-[0_6px_28px_rgba(14,14,16,0.06)]"
        }`}
      >
        <div className="mx-auto flex min-h-[82px] max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-7 lg:px-10">
          <InternalLink
            to="/"
            className="group flex min-w-0 items-center gap-3 sm:gap-3.5"
            aria-label="Rudra Arts And Handicrafts home"
          >
            <span className="relative grid size-11 shrink-0 place-items-center rounded-full border border-antique-gold/75 bg-white text-primary shadow-[0_0_20px_rgba(158,27,50,0.16)] transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground sm:size-12">
              <Icon name="crest" size={22} />
            </span>
            <span className="min-w-0">
              <span className="block truncate font-display text-lg font-bold leading-tight text-foreground sm:text-xl">
                Rudra <span className="text-primary">Arts</span>
              </span>
              <span className="mt-0.5 block truncate text-[8.5px] font-medium uppercase tracking-[0.14em] text-muted-foreground sm:text-[9.5px] sm:tracking-[0.2em]">
                ART · CRAFT · HERITAGE
              </span>
            </span>
          </InternalLink>

          <nav
            className="glass-nav-pill hidden items-center gap-1 rounded-full p-1.5 shadow-[0_10px_28px_rgba(14,14,16,0.16)] xl:flex"
            aria-label="Main navigation"
          >
            {NAV_ITEMS.map(([to, label]) => {
              const active = path === to || (to === "/portfolio" && path === "/shop");
              return (
                <InternalLink
                  key={to}
                  to={to}
                  className={`relative whitespace-nowrap rounded-full px-3.5 py-2 text-[12.5px] font-medium tracking-[0.02em] transition-all duration-300 2xl:px-4 ${active ? "bg-primary text-primary-foreground shadow-sm" : "text-white/80 hover:bg-white/10 hover:text-white"}`}
                >
                  {label}
                </InternalLink>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <button
              type="button"
              title="Search works"
              aria-label="Search works"
              onClick={() => setSearchOpen((open) => !open)}
              className="grid size-10 place-items-center rounded-full border border-border/80 bg-white/80 text-foreground transition-colors duration-300 hover:border-primary/40 hover:bg-sand/60 hover:text-primary"
            >
              <Icon name="search" size={17} />
            </button>
            <span className="hidden sm:inline-flex">
              <Button
                size="small"
                variant="primary"
                className="shadow-[0_4px_18px_rgba(158,27,50,0.3)]"
                onClick={() => openInquiry("Custom heritage commission")}
              >
                <Icon name="message" size={14} />
                Enquire
              </Button>
            </span>
            <button
              type="button"
              aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((open) => !open)}
              className="grid size-10 place-items-center rounded-full border border-border/80 bg-white/80 text-foreground transition-colors hover:bg-sand/60 xl:hidden"
            >
              <Icon name={mobileMenuOpen ? "close" : "menu"} />
            </button>
          </div>
        </div>

        {searchOpen && (
          <div className="animate-drawer-in border-t border-border bg-white/95 px-4 py-5 shadow-product backdrop-blur-md sm:px-7 lg:px-10">
            <form
              onSubmit={submitSearch}
              className="mx-auto flex max-w-[1440px] items-center gap-3"
            >
              <Icon name="search" className="text-primary" />
              <input
                autoFocus
                aria-label="Search portfolio"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search handcrafted frames, statues, swords, or fort miniatures..."
                className="min-h-11 min-w-0 flex-1 border-b border-input bg-transparent px-1 text-sm outline-none transition-colors focus:border-primary"
              />
              <Button type="submit" size="small">
                Search
              </Button>
            </form>
            <div className="mx-auto mt-3 flex max-w-[1440px] flex-wrap items-center gap-2 text-xs">
              <span className="text-muted-foreground">Popular:</span>
              {quickSearches.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => navigate(`/portfolio?q=${encodeURIComponent(term)}`)}
                  className="rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-foreground transition-colors hover:border-primary/50 hover:text-primary"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        )}

        {mobileMenuOpen && (
          <nav
            className="animate-drawer-in border-t border-border bg-white/95 px-4 py-3 backdrop-blur-md xl:hidden"
            aria-label="Mobile navigation"
          >
            {NAV_ITEMS.map(([to, label]) => (
              <InternalLink
                key={to}
                to={to}
                className={`flex min-h-11 items-center justify-between border-b border-border/70 px-1 text-sm transition-colors ${path === to ? "font-semibold text-primary" : "text-foreground"}`}
              >
                <span>{label}</span>
                <Icon name="chevron" size={15} className="text-muted-foreground" />
              </InternalLink>
            ))}
            <button
              type="button"
              onClick={() => openInquiry("Custom heritage commission")}
              className="flex min-h-11 w-full items-center justify-between px-1 text-left text-sm font-semibold text-primary"
            >
              <span>Enquire / Commission</span>
              <Icon name="message" size={16} />
            </button>
          </nav>
        )}
      </header>
    </>
  );
}

function WorkCard({ product }) {
  const { store, navigate, setQuickProduct, openInquiry } = useRudra();
  const category = store.categories.find((item) => item.id === product.category);

  return (
    <article className="glass-card heritage-card group flex h-full min-w-0 flex-col rounded-2xl p-3 shadow-product sm:p-4">
      <div className="image-lift relative aspect-square overflow-hidden rounded-xl bg-sand/35">
        <button
          type="button"
          aria-label={`View ${product.name}`}
          onClick={() => navigate(`/work/${product.id}`)}
          className="absolute inset-0 z-[1] size-full"
        >
          <StoreImage
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="size-full object-cover"
          />
        </button>
        <div className="absolute right-2.5 top-2.5 z-[3] flex flex-col gap-1.5 sm:hidden">
          <button
            type="button"
            aria-label={`Quick view ${product.name}`}
            title="Quick view"
            onClick={() => setQuickProduct(product)}
            className="grid size-9 place-items-center rounded-full border border-white/60 bg-white/90 text-foreground shadow-xs backdrop-blur-xs transition-all duration-300 hover:border-primary hover:text-primary"
          >
            <Icon name="eye" size={15} />
          </button>
        </div>
        <button
          type="button"
          aria-label={`Quick inspect ${product.name}`}
          onClick={() => setQuickProduct(product)}
          className="absolute bottom-3 left-3 right-3 z-[2] hidden min-h-9 items-center justify-center gap-1.5 rounded-full border border-white/70 bg-white/92 px-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-foreground shadow-sm backdrop-blur-md transition-all duration-300 sm:flex sm:translate-y-2 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100 focus:translate-y-0 focus:opacity-100 hover:border-primary hover:text-primary"
        >
          <Icon name="eye" size={14} />
          Quick view
        </button>
      </div>
      <div className="flex flex-1 flex-col pt-4">
        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-primary">
          {category?.shortName || category?.name || "Heritage art"}
        </p>
        <InternalLink
          to={`/work/${product.id}`}
          className="mt-1.5 block min-h-11 font-display text-[17px] font-bold leading-snug text-foreground transition-colors duration-300 hover:text-primary sm:text-lg"
        >
          {product.name}
        </InternalLink>
        <p className="mt-1 line-clamp-1 text-xs text-muted-foreground">
          {product.material}
          {product.dimensions ? ` · ${product.dimensions}` : ""}
        </p>
        <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
          <Button
            size="small"
            variant="outline"
            className="w-full"
            onClick={() => navigate(`/work/${product.id}`)}
          >
            View work
          </Button>
          <Button
            size="small"
            variant="primary"
            className="w-full"
            onClick={() => openInquiry(product.name)}
          >
            <Icon name="message" size={14} />
            Enquire
          </Button>
        </div>
      </div>
    </article>
  );
}

function WorksGrid({ products, emptyMessage = "No creations match these filters." }) {
  if (products.length === 0)
    return (
      <p className="glass-card rounded-2xl py-14 text-center text-sm text-muted-foreground">
        {emptyMessage}
      </p>
    );
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-6 sm:gap-x-6 sm:gap-y-8 md:grid-cols-3 xl:grid-cols-4">
      {products.map((product, index) => (
        <InView key={product.id} delay={(index % 4) * 70} className="h-full">
          <WorkCard product={product} />
        </InView>
      ))}
    </div>
  );
}

function ProvenanceStrip() {
  const pillars = [
    ["award", "Handcrafted in Kolhapur", "Sculpted & framed in our studio"],
    ["spark", "Museum-Grade Patina", "Multi-stage bronze & brass detailing"],
    ["shield", "Archival Finishes", "Teak joinery & enduring displays"],
    ["layers", "Bespoke Commissions", "Tailored scales for any interior"],
  ];
  return (
    <section
      id="provenance"
      aria-label="Atelier standards"
      className="border-b border-border bg-white/90"
    >
      <div className="mx-auto grid max-w-[1440px] divide-y divide-border/70 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
        {pillars.map(([icon, title, subtitle], index) => (
          <InView key={title} delay={index * 60}>
            <div className="flex items-center gap-4 px-4 py-4 sm:px-7 lg:py-5">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground shadow-sm">
                <Icon name={icon} size={18} />
              </span>
              <div className="min-w-0">
                <p className="font-display text-base font-bold text-foreground">{title}</p>
                <p className="mt-0.5 truncate text-xs text-muted-foreground">{subtitle}</p>
              </div>
            </div>
          </InView>
        ))}
      </div>
    </section>
  );
}

function CollectionsSection({ compact = false }) {
  const { store, navigate } = useRudra();
  const categories = [...store.categories].sort((a, b) => Number(a.order) - Number(b.order));
  return (
    <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-7 sm:py-24 lg:px-10">
      <InView>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            eyebrow="Explore the atelier"
            title="Collections Shaped by"
            accent="History"
            copy="Discover sculptural tributes, handcrafted wall frames, historical replicas, and royal commissions crafted for refined interiors."
          />
          {compact && (
            <InternalLink
              to="/collections"
              className="mb-10 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-white px-4 py-2 text-xs font-semibold text-primary shadow-xs transition-all hover:bg-primary hover:text-primary-foreground"
            >
              View all collections <Icon name="arrow" size={14} />
            </InternalLink>
          )}
        </div>
      </InView>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category, index) => {
          const count = store.products.filter((item) => item.category === category.id).length;
          const featured = index === 0;
          const darkTone = index % 2 === 1;
          const surfaceClass = category.image
            ? "border border-white/15 text-primary-foreground shadow-product"
            : featured
              ? "bg-burgundy-royal border border-antique-gold/40 text-primary-foreground shadow-heritage"
              : darkTone
                ? "bg-charcoal border border-antique-gold/25 text-primary-foreground shadow-product"
                : "glass-card text-foreground shadow-product";
          const eyebrowClass =
            category.image || featured || darkTone ? "text-antique-gold" : "text-primary";
          const copyClass =
            category.image || featured || darkTone ? "text-white/85" : "text-muted-foreground";
          const pillClass =
            category.image || featured || darkTone
              ? "border border-antique-gold/40 bg-charcoal/70 text-primary-foreground backdrop-blur-md"
              : "border border-primary/15 bg-sand/70 text-foreground";
          return (
            <InView
              key={category.id}
              delay={(index % 3) * 80}
              className={featured ? "lg:col-span-2 lg:row-span-2" : ""}
            >
              <button
                type="button"
                onClick={() => navigate(`/portfolio?category=${encodeURIComponent(category.id)}`)}
                className={`heritage-card group relative flex h-full w-full min-h-[260px] flex-col justify-between overflow-hidden rounded-3xl p-6 text-left sm:min-h-[290px] sm:p-7 ${featured ? "lg:min-h-[596px]" : ""} ${surfaceClass}`}
              >
                {category.image && (
                  <>
                    <StoreImage
                      src={category.image}
                      alt={category.name}
                      loading="lazy"
                      className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute inset-0 bg-gradient-to-t from-charcoal/95 via-charcoal/60 to-charcoal/20" />
                  </>
                )}
                <span className="relative z-10 flex w-full items-center justify-between gap-3">
                  <span
                    className={`grid size-11 place-items-center rounded-xl border border-antique-gold/45 ${category.image || featured || darkTone ? "bg-charcoal/55 text-antique-gold backdrop-blur-md" : "bg-primary/10 text-primary"}`}
                  >
                    <Icon name={category.icon || "award"} size={19} />
                  </span>
                  <span
                    className={`rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] ${pillClass}`}
                  >
                    {count > 0 ? `${count} ${count === 1 ? "Work" : "Works"}` : "Curated"}
                  </span>
                </span>
                <span className="relative z-10 mt-8 block">
                  <span
                    className={`mb-2 block text-[10px] font-semibold uppercase tracking-[0.2em] ${eyebrowClass}`}
                  >
                    Collection {String(index + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={`block max-w-md font-display font-bold leading-tight ${featured ? "text-3xl sm:text-4xl" : "text-2xl sm:text-[26px]"}`}
                  >
                    {category.name}
                  </span>
                  <span
                    className={`mt-2.5 block max-w-md text-xs leading-6 sm:text-[13px] ${copyClass}`}
                  >
                    {category.description}
                  </span>
                  <span
                    className={`mt-5 inline-flex items-center gap-2 text-xs font-semibold transition-transform duration-300 group-hover:translate-x-1 ${eyebrowClass}`}
                  >
                    Explore collection <Icon name="arrow" size={14} />
                  </span>
                </span>
              </button>
            </InView>
          );
        })}
      </div>
    </section>
  );
}

function StorySection({ compact = false }) {
  const { store, navigate } = useRudra();
  return (
    <section className="bg-gallery-glow border-y border-border/70">
      <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-4 py-16 sm:px-7 sm:py-24 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16 lg:px-10">
        <InView>
          <div className="relative min-h-[340px] overflow-hidden rounded-3xl border border-primary/15 shadow-heritage sm:min-h-[480px]">
            <StoreImage
              src={RUDRA_IMAGES.artisanCraft}
              alt="An artisan finishing a handcrafted Maratha sculpture"
              loading="lazy"
              className="absolute inset-0 size-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/20 to-transparent" />
            <div className="absolute inset-x-4 bottom-4 flex items-end justify-between rounded-2xl border border-antique-gold/30 bg-charcoal/75 p-4 text-primary-foreground backdrop-blur-md sm:inset-x-6 sm:bottom-6 sm:p-5">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-antique-gold">
                  Kolhapur Atelier
                </p>
                <span className="mt-1 block font-display text-xl font-bold sm:text-2xl">
                  Led by {store.settings.owner}
                </span>
              </div>
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground">
                <Icon name="spark" size={19} />
              </span>
            </div>
          </div>
        </InView>
        <InView delay={90}>
          <div className="max-w-xl">
            <SectionHeading
              eyebrow="A living tradition"
              title={store.homepage.storyHeading}
              copy={store.homepage.storyText}
              divider
            />
            <p className="rounded-r-xl border-l-2 border-primary bg-white/75 px-5 py-4 text-sm leading-7 text-muted-foreground shadow-xs">
              Each piece begins with historical research and reverence, shaped through patient
              artistry and hand-applied patina finishes in Kolhapur, Maharashtra.
            </p>
            <div className="mt-7 grid grid-cols-3 gap-4 border-y border-border/80 py-5">
              <div>
                <p className="font-display text-2xl font-bold text-primary sm:text-3xl">100%</p>
                <p className="mt-1 text-[11px] text-muted-foreground">Hand-finished detail</p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-primary sm:text-3xl">Custom</p>
                <p className="mt-1 text-[11px] text-muted-foreground">Scale & patina options</p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-primary sm:text-3xl">
                  Pan-India
                </p>
                <p className="mt-1 text-[11px] text-muted-foreground">Atelier coordination</p>
              </div>
            </div>
            {!compact && (
              <Button onClick={() => navigate("/about")} className="mt-7">
                Our story <Icon name="arrow" size={16} />
              </Button>
            )}
            {compact && (
              <Button variant="outline" onClick={() => navigate("/about")} className="mt-7">
                Discover our craft <Icon name="arrow" size={16} />
              </Button>
            )}
          </div>
        </InView>
      </div>
    </section>
  );
}

function CraftsmanshipSection() {
  const { store } = useRudra();
  return (
    <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-7 sm:py-24 lg:px-10">
      <InView>
        <SectionHeading
          eyebrow="Why Rudra Arts"
          title="Details Shaped by"
          accent="Discipline"
          copy="From initial sculpting to final bronze patination, every creation is treated as a tribute worth keeping."
          align="center"
          divider
        />
      </InView>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {store.homepage.craftFeatures.map((feature, index) => (
          <InView key={`${feature}-${index}`} delay={index * 70} className="h-full">
            <div className="glass-card heritage-card relative h-full rounded-2xl p-6 shadow-product sm:p-7">
              <div className="flex items-center justify-between">
                <span className="font-display text-2xl font-bold text-antique-gold">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="grid size-11 place-items-center rounded-xl bg-primary text-primary-foreground shadow-sm">
                  <Icon name="spark" size={17} />
                </span>
              </div>
              <h3 className="mt-6 font-display text-xl font-bold leading-snug text-foreground">
                {feature}
              </h3>
              <p className="mt-2.5 text-sm leading-6 text-muted-foreground">
                {CRAFT_DESCRIPTIONS[index % CRAFT_DESCRIPTIONS.length]}
              </p>
            </div>
          </InView>
        ))}
      </div>
    </section>
  );
}

function GallerySection({ compact = false }) {
  const { store, setLightboxItem } = useRudra();
  const entries = compact ? store.gallery.slice(0, 3) : store.gallery;
  return (
    <section className="bg-charcoal text-primary-foreground">
      <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-7 sm:py-24 lg:px-10">
        <InView>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              light
              eyebrow="The gallery"
              title="Atelier Archive &"
              accent="Exhibition"
              copy="Select any creation to examine craft techniques, finishes, and commission guidance."
              divider
            />
            {compact && (
              <InternalLink
                to="/gallery"
                className="mb-10 inline-flex items-center gap-2 rounded-full border border-antique-gold/40 bg-white/5 px-4 py-2 text-xs font-semibold text-antique-gold transition-all hover:bg-antique-gold hover:text-charcoal"
              >
                Enter the gallery <Icon name="arrow" size={14} />
              </InternalLink>
            )}
          </div>
        </InView>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {entries.map((item, index) => (
            <InView
              key={item.id}
              delay={(index % 3) * 75}
              className={index === 0 && !compact ? "lg:col-span-2 lg:row-span-2" : ""}
            >
              <button
                type="button"
                onClick={() => setLightboxItem(item)}
                aria-label={`Inspect ${item.title}`}
                className={`group flex h-full w-full overflow-hidden rounded-2xl border border-white/15 bg-charcoal p-2 transition-all duration-300 hover:-translate-y-1 hover:border-antique-gold/75 ${index === 0 && !compact ? "min-h-[260px] lg:min-h-[536px]" : "aspect-[4/3]"}`}
              >
                <span className="relative flex-1 overflow-hidden rounded-xl bg-charcoal">
                  {item.image ? (
                    <StoreImage
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <span className="flex size-full flex-col justify-between p-5 text-left text-primary-foreground">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-antique-gold">
                        Archive Folio · {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="font-display text-2xl">{item.title}</span>
                    </span>
                  )}
                </span>
              </button>
            </InView>
          ))}
        </div>
      </div>
    </section>
  );
}

function CustomOrderSection() {
  const { store, openInquiry, navigate } = useRudra();
  return (
    <section className="mx-auto max-w-[1440px] px-4 py-12 sm:px-7 lg:px-10">
      <InView>
        <div className="bg-burgundy-royal relative overflow-hidden rounded-3xl px-6 py-12 text-primary-foreground shadow-heritage sm:px-12 sm:py-16">
          <div
            className="pointer-events-none absolute -right-16 -top-16 size-64 rounded-full bg-antique-gold/15 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative flex flex-col items-start justify-between gap-7 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="mb-3 flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-antique-gold">
                <span className="h-px w-6 bg-antique-gold" aria-hidden="true" />
                Made for your space
              </p>
              <h2 className="font-display text-3xl font-bold leading-tight sm:text-5xl">
                Bring Your Heritage <span className="italic text-antique-gold">Vision to Life</span>
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-white/85">
                From handcrafted shadowbox wall frames to ceremonial statues and large-scale
                architectural installations, our Kolhapur studio crafts heirloom works tailored to
                your brief.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button
                variant="gold"
                className="shrink-0 bg-white text-primary hover:bg-white/95"
                onClick={() => openInquiry("Custom heritage commission")}
              >
                Request a custom commission <Icon name="arrow" size={16} />
              </Button>
              <Button
                variant="outlineLight"
                className="shrink-0"
                onClick={() => navigate("/contact")}
              >
                Contact studio
              </Button>
            </div>
            <span className="sr-only">{store.settings.businessName}</span>
          </div>
        </div>
      </InView>
    </section>
  );
}

function TestimonialsSection({ compact = false }) {
  const { store, openReview } = useRudra();
  const reviews = store.testimonials.filter((item) => item.approved);
  const visibleReviews = compact ? reviews.slice(0, 3) : reviews;
  return (
    <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-7 sm:py-24 lg:px-10">
      <InView>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            eyebrow="In their spaces & institutions"
            title="Patron & Collector"
            accent="Reflections"
            copy="Thoughtful works, sculpted to be passed on and remembered."
            divider
          />
          <div className="mb-10 flex flex-wrap items-center gap-3">
            <Button variant="outline" size="small" onClick={openReview}>
              <Icon name="star" size={14} filled className="text-[#C88A1A]" /> Write a review
            </Button>
            {compact && (
              <InternalLink
                to="/testimonials"
                className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-white px-4 py-2 text-xs font-semibold text-primary shadow-xs transition-all hover:bg-primary hover:text-primary-foreground"
              >
                View all testimonials <Icon name="arrow" size={14} />
              </InternalLink>
            )}
          </div>
        </div>
      </InView>
      <div className="grid gap-6 md:grid-cols-3">
        {visibleReviews.map((review, index) => (
          <InView key={review.id} delay={(index % 3) * 80} className="h-full">
            <figure className="glass-card heritage-card relative flex h-full flex-col justify-between rounded-2xl border-t-2 border-t-antique-gold p-6 shadow-product sm:p-7">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <StarRating rating={review.rating} size={15} />
                  <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-primary">
                    Verified Patron
                  </span>
                </div>
                <blockquote className="mt-4 font-display text-xl leading-7 text-foreground">
                  “{review.text}”
                </blockquote>
              </div>
              <figcaption className="mt-6 border-t border-border/70 pt-4 text-xs font-semibold uppercase tracking-[0.12em] text-foreground">
                {review.name}
                <span className="mt-1 block font-normal normal-case tracking-normal text-muted-foreground">
                  {review.product}
                </span>
              </figcaption>
            </figure>
          </InView>
        ))}
        {visibleReviews.length === 0 && (
          <p className="text-sm text-muted-foreground">
            Patron reflections will be shared here soon.
          </p>
        )}
      </div>
    </section>
  );
}

function NewsletterSection() {
  const { store } = useRudra();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setSubscribed(true);
  }

  return (
    <section className="mx-auto max-w-[1440px] px-4 py-12 sm:px-7 sm:py-16 lg:px-10">
      <InView>
        <div className="glass-card relative grid items-center gap-8 overflow-hidden rounded-3xl p-6 shadow-product sm:p-10 lg:grid-cols-2 lg:gap-14 lg:p-14">
          <div>
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              <span className="h-px w-5 bg-antique-gold" aria-hidden="true" />
              Notes from the atelier
            </p>
            <h2 className="mt-2.5 font-display text-3xl font-bold sm:text-4xl">
              {store.homepage.newsletterHeading || "Studio Journal & Exhibition Notes"}
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-7 text-muted-foreground">
              {store.homepage.newsletterText ||
                "Stay informed about upcoming works, historical monographs, and private studio commissions from Kolhapur."}
            </p>
          </div>
          <div className="w-full">
            <form noValidate className="flex flex-col gap-3 sm:flex-row" onSubmit={handleSubmit}>
              <label className="sr-only" htmlFor="newsletter-email">
                Email address
              </label>
              <input
                required
                type="email"
                id="newsletter-email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  if (error) setError("");
                }}
                placeholder="Your email address"
                className="min-h-12 min-w-0 flex-1 rounded-full border border-input bg-background px-5 text-sm outline-none transition-colors focus:border-primary"
                disabled={subscribed}
              />
              <Button type="submit" disabled={subscribed}>
                {subscribed ? "You're on the list" : "Subscribe"}
              </Button>
            </form>
            {error && (
              <p role="alert" className="mt-2 px-2 text-xs text-destructive">
                {error}
              </p>
            )}
            {subscribed && (
              <p role="status" className="mt-2 px-2 text-sm text-primary">
                Thank you for subscribing. We’ll share updates from the atelier.
              </p>
            )}
          </div>
        </div>
      </InView>
    </section>
  );
}

function FramesSpotlightSection() {
  const { store, navigate } = useRudra();
  const frameWorks = [...store.products]
    .filter((item) => item.category === "mural-frames")
    .sort((a, b) => Number(b.popularity || 0) - Number(a.popularity || 0))
    .slice(0, 4);

  if (frameWorks.length === 0) return null;

  return (
    <section
      aria-label="Handcrafted Heritage Frames"
      className="bg-gallery-glow relative overflow-hidden border-b border-border/70"
    >
      <div
        className="pointer-events-none absolute -left-24 top-10 size-72 rounded-full bg-primary/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-10 size-72 rounded-full bg-antique-gold/15 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-[1440px] px-4 py-16 sm:px-7 sm:py-24 lg:px-10">
        <InView>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              eyebrow="New gallery arrivals"
              title="Handcrafted"
              accent="Heritage Frames"
              copy="Recessed teakwood weaponry shadowboxes, royal Jharokha brass-relief frames, and velvet ceremonial mounts finished in Kolhapur."
              divider
            />
            <Button
              variant="outline"
              className="mb-10"
              onClick={() => navigate("/portfolio?category=mural-frames")}
            >
              Explore handcrafted frames <Icon name="arrow" size={16} />
            </Button>
          </div>
        </InView>
        <WorksGrid products={frameWorks} />
      </div>
    </section>
  );
}

function HomePage() {
  const { store, navigate } = useRudra();
  const sections = {
    frames: <FramesSpotlightSection key="frames" />,
    collections: <CollectionsSection key="collections" compact />,
    signature: <SignatureWorksSection key="signature" />,
    story: <StorySection key="story" compact />,
    craftsmanship: <CraftsmanshipSection key="craftsmanship" />,
    gallery: <GallerySection key="gallery" compact />,
    custom: <CustomOrderSection key="custom" />,
    testimonials: <TestimonialsSection key="testimonials" compact />,
    newsletter: <NewsletterSection key="newsletter" />,
  };
  const visibility = store.homepage.sectionVisibility || {};
  const order = store.homepage.sectionOrder || Object.keys(sections);

  return (
    <>
      <section className="relative isolate min-h-[78vh] overflow-hidden bg-charcoal text-primary-foreground lg:min-h-[88vh]">
        <StoreImage
          src={store.banner.image}
          alt="Antique-finish Maratha heritage sculpture in a traditional setting"
          className="animate-slow-zoom absolute inset-0 size-full object-cover object-center"
          fetchPriority="high"
        />
        <div className="hero-overlay absolute inset-0" />
        <div className="hero-top-scrim absolute inset-x-0 top-0 h-44" />
        <div className="hero-vignette absolute inset-0" />
        <div className="relative mx-auto flex min-h-[78vh] max-w-[1440px] items-center px-4 py-20 sm:px-7 lg:min-h-[88vh] lg:px-10">
          <Reveal className="max-w-2xl py-8">
            <p className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-antique-gold">
              <span className="h-px w-8 bg-antique-gold/85" aria-hidden="true" />
              {store.banner.eyebrow}
            </p>
            <h1 className="max-w-2xl font-display text-4xl font-bold leading-[1.05] text-white sm:text-6xl lg:text-[64px]">
              Crafting History.{" "}
              <span className="italic text-antique-gold">Preserving Heritage.</span>
            </h1>
            <p className="mt-6 max-w-xl text-sm leading-7 text-white/88 sm:text-base sm:leading-8">
              {store.banner.subtitle}
            </p>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <Button
                variant="primary"
                className="shadow-[0_10px_28px_rgba(158,27,50,0.45)]"
                onClick={() => navigate(store.banner.ctaLink || "/portfolio")}
              >
                {store.banner.ctaText || "Explore Portfolio"}
                <Icon name="arrow" size={16} />
              </Button>
              <Button
                variant="outlineLight"
                onClick={() => navigate("/portfolio?category=mural-frames")}
              >
                Handcrafted Frames
              </Button>
            </div>
            <p className="mt-12 flex flex-wrap items-center gap-3 text-[10px] font-medium uppercase tracking-[0.2em] text-white/75">
              <span className="h-px w-10 bg-antique-gold" />
              Kolhapur, Maharashtra · Museum-Grade Reliefs · Custom Commissions
            </p>
          </Reveal>
        </div>
        <button
          type="button"
          aria-label="Scroll down to craftsmanship highlights"
          onClick={() =>
            document.getElementById("provenance")?.scrollIntoView({ behavior: "smooth" })
          }
          className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-antique-gold/80 transition hover:text-antique-gold sm:flex"
        >
          <span className="flex h-8 w-5 justify-center rounded-full border border-antique-gold/45 bg-charcoal/45 p-1 backdrop-blur-xs">
            <span className="scroll-dot size-1.5 rounded-full bg-antique-gold" />
          </span>
        </button>
      </section>
      <ProvenanceStrip />
      {order
        .filter((key) => visibility[key] !== false && sections[key])
        .map((key) => sections[key])}
      <div className="sr-only">{navigate ? "Rudra Arts And Handicrafts" : ""}</div>
    </>
  );
}

function SignatureWorksSection() {
  const { store, navigate } = useRudra();
  const featured = store.products.filter((item) => item.featured);
  const works = (featured.length >= 4 ? featured : store.products).slice(0, 4);
  return (
    <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-7 sm:py-24 lg:px-10">
      <InView>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            eyebrow="Chosen with care"
            title="Signature"
            accent="Creations"
            copy="A curated showcase of handcrafted frames, bronze sculptures, and architectural replicas crafted for discerning spaces."
            divider
          />
          <Button variant="outline" className="mb-10" onClick={() => navigate("/portfolio")}>
            View full portfolio <Icon name="arrow" size={16} />
          </Button>
        </div>
      </InView>
      <WorksGrid products={works} />
    </section>
  );
}

function CollectionPage() {
  return (
    <>
      <PageBanner
        eyebrow="Explore the atelier"
        title="Heritage"
        accent="collections"
        image={RUDRA_IMAGES.bannerCollections}
      />
      <CollectionsSection />
    </>
  );
}

function TestimonialsPage() {
  return (
    <>
      <PageBanner
        eyebrow="Client reflections"
        title="Testimonials"
        image={RUDRA_IMAGES.bannerTestimonials}
      />
      <TestimonialsSection />
      <CustomOrderSection />
    </>
  );
}

function PageBanner({ eyebrow, title, accent, image, alt }) {
  return (
    <section className="relative isolate flex min-h-[340px] items-center overflow-hidden bg-charcoal text-primary-foreground sm:min-h-[410px] lg:min-h-[460px]">
      {image && (
        <StoreImage
          src={image}
          alt={alt || `${title}${accent ? ` ${accent}` : ""}`}
          className="animate-slow-zoom absolute inset-0 size-full object-cover object-center"
          fetchPriority="high"
        />
      )}
      <div className="hero-overlay absolute inset-0" />
      <div className="hero-top-scrim absolute inset-x-0 top-0 h-36" />
      <div className="hero-vignette absolute inset-0" />
      <Reveal className="relative mx-auto w-full max-w-[1440px] px-4 py-16 sm:px-7 sm:py-20 lg:px-10">
        <p className="mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-antique-gold">
          <span className="h-px w-8 bg-antique-gold/85" aria-hidden="true" />
          {eyebrow}
        </p>
        <h1 className="max-w-3xl font-display text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
          {title}
          {accent ? (
            <>
              {" "}
              <span className="italic text-antique-gold">{accent}</span>
            </>
          ) : null}
        </h1>
      </Reveal>
    </section>
  );
}

function PortfolioPage() {
  const { store, urlSearch } = useRudra();
  const [search, setSearch] = useState(String(urlSearch.q || ""));
  const [category, setCategory] = useState(String(urlSearch.category || "all"));
  const [sort, setSort] = useState("curated");
  const [limit, setLimit] = useState(8);
  const categories = [...store.categories].sort((a, b) => Number(a.order) - Number(b.order));

  const matchingWorks = useMemo(() => {
    let result = store.products.filter((product) => {
      const categoryMatch = category === "all" || product.category === category;
      const searchMatch =
        `${product.name} ${product.description} ${product.material || ""} ${product.category}`
          .toLowerCase()
          .includes(search.trim().toLowerCase());
      return categoryMatch && searchMatch;
    });
    if (sort === "newest")
      result = [...result].sort((a, b) => String(b.created).localeCompare(String(a.created)));
    else if (sort === "alpha") result = [...result].sort((a, b) => a.name.localeCompare(b.name));
    else if (sort === "curated")
      result = [...result].sort((a, b) => Number(b.popularity || 0) - Number(a.popularity || 0));
    return result;
  }, [store.products, category, search, sort]);

  return (
    <>
      <PageBanner
        eyebrow="The Rudra Archive"
        title="Handcrafted"
        accent="portfolio"
        image={RUDRA_IMAGES.bannerPortfolio}
      />
      <main className="mx-auto max-w-[1440px] px-4 py-12 sm:px-7 sm:py-16 lg:px-10">
        <div
          className="mb-6 flex flex-wrap gap-2"
          role="group"
          aria-label="Quick collection filters"
        >
          <button
            type="button"
            onClick={() => {
              setCategory("all");
              setLimit(8);
            }}
            className={`rounded-full border px-4 py-2 text-xs font-semibold transition-all duration-200 ${category === "all" ? "border-primary bg-primary text-primary-foreground shadow-sm" : "border-border bg-white text-foreground hover:border-primary/40 hover:text-primary"}`}
          >
            All works
          </button>
          {categories.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setCategory(item.id);
                setLimit(8);
              }}
              className={`rounded-full border px-4 py-2 text-xs font-semibold transition-all duration-200 ${category === item.id ? "border-primary bg-primary text-primary-foreground shadow-sm" : "border-border bg-white text-foreground hover:border-primary/40 hover:text-primary"}`}
            >
              {item.shortName || item.name}
            </button>
          ))}
        </div>

        <div className="glass-card mb-8 grid gap-3 rounded-2xl p-4 shadow-product sm:grid-cols-2 lg:grid-cols-[1fr_0.85fr_0.75fr]">
          <label className="block text-xs font-semibold text-muted-foreground">
            Search works
            <span className="mt-1.5 flex min-h-11 items-center gap-2 rounded-xl border border-input bg-background px-3.5">
              <Icon name="search" size={16} />
              <input
                aria-label="Search works"
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setLimit(8);
                }}
                placeholder="Search by title, material, or theme"
                className="min-w-0 flex-1 bg-transparent text-sm text-foreground outline-none"
              />
            </span>
          </label>
          <label className="block text-xs font-semibold text-muted-foreground">
            Collection
            <select
              aria-label="Filter by collection"
              value={category}
              onChange={(event) => {
                setCategory(event.target.value);
                setLimit(8);
              }}
              className="mt-1.5 min-h-11 w-full rounded-xl border border-input bg-background px-3.5 text-sm text-foreground"
            >
              <option value="all">All collections</option>
              {categories.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.shortName || item.name}
                </option>
              ))}
            </select>
          </label>
          <label className="block text-xs font-semibold text-muted-foreground">
            Order by
            <select
              aria-label="Sort portfolio works"
              value={sort}
              onChange={(event) => setSort(event.target.value)}
              className="mt-1.5 min-h-11 w-full rounded-xl border border-input bg-background px-3.5 text-sm text-foreground"
            >
              <option value="curated">Curated spotlight</option>
              <option value="newest">Newest editions</option>
              <option value="alpha">Title: A–Z</option>
            </select>
          </label>
        </div>
        <div className="mb-6 flex items-center justify-between gap-3">
          <p className="text-sm text-muted-foreground">{matchingWorks.length} works</p>
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setCategory("all");
              setSort("curated");
              setLimit(8);
            }}
            className="text-xs font-semibold text-primary hover:underline"
          >
            Clear filters
          </button>
        </div>
        <WorksGrid products={matchingWorks.slice(0, limit)} />
        {matchingWorks.length > limit && (
          <div className="mt-12 text-center">
            <Button variant="outline" onClick={() => setLimit((current) => current + 8)}>
              Load more works
            </Button>
          </div>
        )}
      </main>
    </>
  );
}

function GalleryPage() {
  const { store, setLightboxItem } = useRudra();
  return (
    <>
      <PageBanner eyebrow="From our studio" title="Gallery" image={RUDRA_IMAGES.bannerGallery} />
      <main className="mx-auto max-w-[1440px] px-4 py-12 sm:px-7 sm:py-16 lg:px-10">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {store.gallery.map((item, index) => (
            <InView
              key={item.id}
              delay={(index % 3) * 75}
              className={index === 0 ? "lg:col-span-2 lg:row-span-2" : ""}
            >
              <button
                type="button"
                onClick={() => setLightboxItem(item)}
                aria-label={`Inspect ${item.title}`}
                className={`heritage-card group flex h-full w-full overflow-hidden rounded-2xl border border-primary/10 bg-white p-2.5 shadow-product ${index === 0 ? "min-h-[280px] lg:min-h-[430px]" : "aspect-[4/3]"}`}
              >
                <span className="relative flex-1 overflow-hidden rounded-xl bg-muted">
                  {item.image ? (
                    <StoreImage
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <span className="flex size-full min-h-[210px] flex-col justify-between bg-charcoal p-6 text-left text-primary-foreground">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-antique-gold">
                        Folio {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="font-display text-2xl">{item.title}</span>
                    </span>
                  )}
                </span>
              </button>
            </InView>
          ))}
        </div>
      </main>
    </>
  );
}

function AboutPage() {
  const { store, navigate, openInquiry } = useRudra();
  const [slideIndex, setSlideIndex] = useState(0);
  const studioSlides = [
    { src: RUDRA_IMAGES.galleryCrimsonThroneStudy, label: "Showroom Ceremonial Display" },
    { src: RUDRA_IMAGES.galleryArtisanElder, label: "Kolhapur Patina Finishing Desk" },
    { src: RUDRA_IMAGES.frameWeaponryShadowbox, label: "Armoury Shadowbox Joinery" },
    { src: RUDRA_IMAGES.galleryImperialGallery, label: "Foundry Bronze Inspection" },
  ];
  const missionCards = [
    [
      "spark",
      "Our Mission",
      "To honor India's architectural and warrior heritage through hand-sculpted bronzes, shadowbox wall frames, and historically grounded keepsakes crafted in Kolhapur.",
    ],
    [
      "eye",
      "Our Vision",
      "To become the premier heritage art atelier bridging centuries-old Maratha craftsmanship with contemporary residential, corporate, and institutional interiors.",
    ],
    [
      "shield",
      "Craft Integrity",
      "Every casting, carved teak frame molding, velvet mount, and mineral patina is finished by hand without mass-production shortcuts.",
    ],
  ];
  const guildDisciplines = [
    [
      RUDRA_IMAGES.galleryArtisanElder,
      store.settings.owner || "Satyajeet Arun Vaidya",
      "Founder & Principal Curator",
    ],
    [RUDRA_IMAGES.galleryImperialGallery, "Foundry & Lost-Wax Guild", "Bronze & Antique Patina"],
    [RUDRA_IMAGES.galleryGildedRelief, "Teak & Shadowbox Atelier", "Handcrafted Wall Frames"],
    [
      RUDRA_IMAGES.galleryMarathaArmoury,
      "Ceremonial Armoury Studies",
      "Historic Replica Finishing",
    ],
  ];
  const benefits = [
    [
      "award",
      "Sculpted in Kolhapur",
      "Created inside our dedicated Kolhapur artisan workshop under senior supervision.",
    ],
    [
      "layers",
      "Bespoke Shadowbox Framing",
      "Custom teakwood depth profiles, museum cotton-rag mats, and brass corner brackets.",
    ],
    [
      "spark",
      "Multi-Stage Patina Artistry",
      "Hand-rubbed chiaroscuro bronze tones and subtle gold-leaf accents built to age gracefully.",
    ],
    [
      "shield",
      "Historical Authenticity",
      "Every fort contour, Rajmudra motif, and hilt study draws from historical Maratha references.",
    ],
    [
      "message",
      "Personal Commission Care",
      "Direct studio coordination for scales, pedestals, inscriptions, and space integration.",
    ],
    [
      "check",
      "Pan-India & Global Crating",
      "Custom timber crating and white-glove dispatch for collectors and institutions.",
    ],
  ];
  const highlights = [
    "Hand-Finished Bronzes",
    "Archival Cotton Matting",
    "Seasoned Burhanpur Teak",
    "Custom Patina Finishes",
    "Velvet Display Caskets",
    "Architectural Wall Mounts",
    "Private Studio Appointments",
    "Safe Insured Delivery",
  ];

  return (
    <>
      <section className="relative isolate flex min-h-[70vh] items-center justify-center overflow-hidden bg-charcoal text-center text-primary-foreground lg:min-h-[82vh]">
        <StoreImage
          src={RUDRA_IMAGES.galleryCrimsonThroneStudy}
          alt="Rudra Arts Kolhapur studio ceremonial showcase"
          className="animate-slow-zoom absolute inset-0 size-full object-cover object-center"
        />
        <div className="hero-overlay absolute inset-0" />
        <div className="hero-top-scrim absolute inset-x-0 top-0 h-44" />
        <div className="hero-vignette absolute inset-0" />
        <Reveal className="relative mx-auto max-w-4xl px-4 py-20 sm:px-7">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.26em] text-antique-gold">
            ART · CRAFT · HERITAGE
          </p>
          <h1 className="font-display text-4xl font-bold leading-tight text-white sm:text-6xl lg:text-[68px]">
            About <span className="italic text-antique-gold">Rudra Arts</span>
          </h1>
          <div className="mt-8 flex flex-wrap justify-center gap-3.5">
            <Button
              variant="primary"
              onClick={() => openInquiry("Studio consultation & commission")}
            >
              Commission a piece <Icon name="arrow" size={16} />
            </Button>
            <Button variant="outlineLight" onClick={() => navigate("/portfolio")}>
              Explore portfolio
            </Button>
          </div>
        </Reveal>
      </section>

      <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-7 sm:py-24 lg:px-10">
        <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="relative overflow-hidden rounded-3xl border border-primary/15 shadow-heritage lg:sticky lg:top-28">
            <StoreImage
              src={RUDRA_IMAGES.artisanCraft}
              alt="Artisan finishing a Maratha bronze sculpture in Kolhapur"
              className="h-[340px] w-full object-cover sm:h-[440px] lg:h-[520px]"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/90 via-charcoal/40 to-transparent p-6 text-white">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-antique-gold">
                Established in Kolhapur
              </p>
              <p className="mt-1 font-display text-2xl font-bold">
                Crafting Living Heritage Since Day One
              </p>
            </div>
          </div>
          <div className="space-y-6">
            {missionCards.map(([icon, heading, text], index) => (
              <InView key={heading} delay={index * 80}>
                <article className="glass-card heritage-card rounded-2xl p-6 shadow-product sm:p-8">
                  <span className="grid size-12 place-items-center rounded-xl bg-primary text-primary-foreground shadow-sm">
                    <Icon name={icon} size={20} />
                  </span>
                  <h2 className="mt-5 font-display text-2xl font-bold text-foreground">
                    {heading}
                  </h2>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground sm:text-[15px]">
                    {text}
                  </p>
                </article>
              </InView>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gallery-glow relative overflow-hidden border-y border-border/70">
        <div
          className="pointer-events-none absolute -right-24 top-10 size-72 rounded-full bg-primary/10 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-[1440px] px-4 py-16 sm:px-7 sm:py-24 lg:px-10">
          <InView>
            <SectionHeading
              eyebrow="Meet our atelier"
              title="Curated by"
              accent="Master Artisans"
              copy="Founded by Satyajeet Arun Vaidya in Kolhapur, bringing sculptors, frame-makers, and patina specialists under one roof."
              align="center"
              divider
            />
          </InView>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {guildDisciplines.map(([img, name, role], index) => (
              <InView key={name} delay={index * 70}>
                <div className="group text-center">
                  <div className="aspect-[4/5] overflow-hidden rounded-2xl border border-primary/15 bg-card shadow-heritage">
                    <StoreImage
                      src={img}
                      alt={name}
                      loading="lazy"
                      className="size-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold text-foreground">{name}</h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                    {role}
                  </p>
                </div>
              </InView>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-7 sm:py-24 lg:px-10">
        <InView>
          <SectionHeading
            eyebrow="Why choose Rudra Arts"
            title="Details Shaped for"
            accent="Legacy"
            copy="Six standards guiding every bronze statue, teak shadowbox frame, and ceremonial replica."
            align="center"
            divider
          />
        </InView>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map(([icon, heading, copy], index) => (
            <InView key={heading} delay={(index % 3) * 75} className="h-full">
              <div className="glass-card heritage-card h-full rounded-2xl p-6 shadow-product sm:p-7">
                <span className="grid size-11 place-items-center rounded-xl bg-primary text-primary-foreground shadow-sm">
                  <Icon name={icon} size={18} />
                </span>
                <h3 className="mt-5 font-display text-xl font-bold text-foreground">{heading}</h3>
                <p className="mt-2.5 text-sm leading-6 text-muted-foreground">{copy}</p>
              </div>
            </InView>
          ))}
        </div>
      </section>

      <section className="bg-gallery-glow border-t border-border/70">
        <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-4 py-16 sm:px-7 sm:py-24 lg:grid-cols-2 lg:px-10">
          <InView>
            <div>
              <SectionHeading
                eyebrow="Kolhapur workshop"
                title="Inside Our"
                accent="Creative Space"
                copy="Located on 13th Lane, Rajarampuri in Kolhapur, our studio pairs sculptural clay & wax sculpting desks with precision woodworking and archival framing benches."
              />
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {highlights.map((label) => (
                  <div
                    key={label}
                    className="glass-card flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-foreground shadow-xs"
                  >
                    <span className="size-2 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </InView>
          <InView delay={90}>
            <div className="relative overflow-hidden rounded-3xl bg-charcoal shadow-heritage">
              <div className="relative aspect-[4/3] overflow-hidden">
                <StoreImage
                  src={studioSlides[slideIndex].src}
                  alt={studioSlides[slideIndex].label}
                  className="size-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 p-5 text-white">
                  <p className="font-display text-lg font-semibold">
                    {studioSlides[slideIndex].label}
                  </p>
                  <div className="flex items-center gap-1.5">
                    {studioSlides.map((slide, idx) => (
                      <button
                        key={slide.label}
                        type="button"
                        aria-label={`View studio slide ${idx + 1}`}
                        onClick={() => setSlideIndex(idx)}
                        className={`h-2 rounded-full transition-all ${idx === slideIndex ? "w-7 bg-primary" : "w-2 bg-white/45 hover:bg-white/75"}`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </InView>
        </div>
      </section>

      <CustomOrderSection />
    </>
  );
}

function InquiryForm({ subject = "General enquiry", showTypeTabs = false, onClose }) {
  const { addInquiry } = useRudra();
  const [selectedSubject, setSelectedSubject] = useState(subject);
  const [sent, setSent] = useState(false);
  const inquiryTypes = ["General enquiry", "Custom heritage commission", "Portfolio work enquiry"];

  useEffect(() => {
    setSelectedSubject(subject);
  }, [subject]);

  function submit(event) {
    event.preventDefault();
    const fields = Object.fromEntries(new FormData(event.currentTarget).entries());
    addInquiry({ ...fields, subject: fields.subject || selectedSubject });
    setSent(true);
    event.currentTarget.reset();
  }
  if (sent) {
    return (
      <div
        role="status"
        className="rounded-2xl border border-antique-gold/40 bg-white p-6 shadow-xs sm:p-7"
      >
        <div className="mb-3 inline-flex size-10 items-center justify-center rounded-full border border-antique-gold/40 bg-sand/70 text-primary">
          <Icon name="check" size={18} />
        </div>
        <p className="font-display text-2xl text-foreground">Thank you for reaching out.</p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Our Kolhapur studio has received your message and will be in touch.
        </p>
        <div className="mt-5 flex flex-wrap gap-2.5">
          <Button variant="outline" onClick={() => setSent(false)}>
            Send another message
          </Button>
          {onClose && (
            <Button variant="ghost" onClick={onClose}>
              Close
            </Button>
          )}
        </div>
      </div>
    );
  }
  const hasSpecificSubject = selectedSubject && selectedSubject !== "General enquiry";
  const fieldInputClass =
    "mt-1.5 min-h-10 w-full rounded-xl border px-3.5 text-base outline-none transition placeholder:text-muted-foreground/55 focus:border-primary focus:ring-2 focus:ring-primary/15 sm:min-h-11 sm:text-sm";
  return (
    <form onSubmit={submit} className="grid gap-3 sm:grid-cols-2 sm:gap-4">
      {showTypeTabs && (
        <div className="flex flex-wrap gap-2 sm:col-span-2" role="group" aria-label="Inquiry type">
          {inquiryTypes.map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setSelectedSubject(type)}
              className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition-all ${selectedSubject === type ? "border-primary bg-primary text-primary-foreground shadow-xs" : "border-[#DFD6C7] bg-white text-foreground hover:border-antique-gold"}`}
            >
              {type}
            </button>
          ))}
        </div>
      )}
      <label className="block text-xs font-semibold uppercase tracking-[0.06em] text-foreground/85">
        Your name
        <input
          required
          name="name"
          autoComplete="name"
          placeholder="e.g., Aarav Deshpande"
          className={`${fieldInputClass} border-[#DFD6C7] bg-white font-normal text-foreground`}
        />
      </label>
      <label className="block text-xs font-semibold uppercase tracking-[0.06em] text-foreground/85">
        Email address
        <input
          required
          type="email"
          name="email"
          autoComplete="email"
          placeholder="you@example.com"
          className={`${fieldInputClass} border-[#DFD6C7] bg-white font-normal text-foreground`}
        />
      </label>
      <label className="block text-xs font-semibold uppercase tracking-[0.06em] text-foreground/85">
        Phone number
        <input
          required
          type="tel"
          name="phone"
          autoComplete="tel"
          placeholder="+91 98..."
          className={`${fieldInputClass} border-[#DFD6C7] bg-white font-normal text-foreground`}
        />
      </label>
      <label className="block text-xs font-semibold uppercase tracking-[0.06em] text-foreground/85">
        Subject / Creation
        <input
          required
          name="subject"
          value={selectedSubject}
          onChange={(event) => setSelectedSubject(event.target.value)}
          className={`${fieldInputClass} ${hasSpecificSubject ? "border-antique-gold/60 bg-[#FDF8EE] font-medium text-foreground" : "border-[#DFD6C7] bg-white font-normal text-foreground"}`}
        />
      </label>
      <label className="block text-xs font-semibold uppercase tracking-[0.06em] text-foreground/85 sm:col-span-2">
        How can we help?
        <textarea
          required
          name="message"
          rows="3"
          placeholder="Share dimensions, placement, finish preferences, or timeline notes..."
          className="mt-1.5 w-full rounded-xl border border-[#DFD6C7] bg-white px-3.5 py-2.5 text-base font-normal text-foreground outline-none transition placeholder:text-muted-foreground/55 focus:border-primary focus:ring-2 focus:ring-primary/15 sm:min-h-[104px] sm:py-3 sm:text-sm"
        />
      </label>
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-border/70 pt-3 sm:col-span-2 sm:gap-3">
        <Button type="submit" className="shadow-[0_10px_24px_-8px_rgba(158,27,50,0.45)]">
          Send enquiry <Icon name="arrow" size={16} />
        </Button>
        <span className="text-xs text-muted-foreground">Personal studio reply within 24 hours</span>
      </div>
    </form>
  );
}

function ContactPage() {
  const { store, urlSearch } = useRudra();
  const subject = urlSearch.piece
    ? `Work enquiry: ${String(urlSearch.piece)}`
    : urlSearch.type === "custom"
      ? "Custom heritage commission"
      : urlSearch.type === "work"
        ? "Portfolio work enquiry"
        : "General enquiry";
  const { whatsappUrl, telUrl } = buildContactLinks(store.settings);
  return (
    <>
      <PageBanner
        eyebrow="Talk with our studio"
        title="Contact"
        accent="Rudra Arts"
        image={RUDRA_IMAGES.bannerContact}
      />
      <main className="mx-auto grid max-w-[1440px] gap-10 px-4 py-10 sm:px-7 sm:py-14 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16 lg:px-10">
        <aside className="space-y-6">
          <div className="border border-border/80 bg-card p-6 shadow-product">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-primary">
              Visit or call
            </p>
            <h2 className="mt-3 font-display text-2xl">{store.settings.businessName}</h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">{store.settings.address}</p>
            <div className="mt-5 space-y-3 border-t border-border pt-5">
              <a href={telUrl} className="flex items-center gap-3 text-sm hover:text-primary">
                <Icon name="phone" size={17} className="text-antique-gold" />
                {store.settings.phone}
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-sm hover:text-primary"
              >
                <Icon name="whatsapp" size={17} className="text-[#25d366]" />
                Chat on WhatsApp
              </a>
              <a
                href={`mailto:${store.settings.email}`}
                className="flex items-center gap-3 break-all text-sm hover:text-primary"
              >
                <Icon name="mail" size={17} className="text-antique-gold" />
                {store.settings.email}
              </a>
            </div>
            <p className="mt-5 border-t border-border pt-4 text-xs text-muted-foreground">
              {store.settings.businessHours}
            </p>
          </div>
        </aside>
        <section className="border border-border/80 bg-card p-5 shadow-product sm:p-8">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-primary">
            Send us a message
          </p>
          <h2 className="mb-6 font-display text-2xl">Start a conversation</h2>
          <InquiryForm key={subject} subject={subject} showTypeTabs />
        </section>
      </main>
    </>
  );
}

function WorkDetailPage({ product }) {
  const { store, navigate, openInquiry } = useRudra();
  const [image, setImage] = useState(product?.image || "");
  if (!product)
    return (
      <EmptyState
        title="This creation is not available"
        actionLabel="Return to portfolio"
        action={() => navigate("/portfolio")}
      />
    );
  const sameCategory = store.products
    .filter((item) => item.id !== product.id && item.category === product.category)
    .slice(0, 4);
  const related =
    sameCategory.length > 0
      ? sameCategory
      : store.products.filter((item) => item.id !== product.id && item.featured).slice(0, 4);
  const images = Array.from(
    new Set((product.images?.length ? product.images : [product.image]).filter(Boolean)),
  );
  const { whatsappUrl } = buildContactLinks(
    store.settings,
    `Namaskar! I would like to enquire about "${product.name}" from your portfolio.`,
  );
  return (
    <>
      <main className="mx-auto max-w-[1440px] px-4 py-8 sm:px-7 sm:py-12 lg:px-10">
        <p className="mb-7 text-xs text-muted-foreground">
          <InternalLink to="/portfolio" className="hover:text-primary">
            Portfolio
          </InternalLink>
          <span className="px-2">/</span>
          {product.name}
        </p>
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-14">
          <div
            className={`grid gap-3 lg:sticky lg:top-24 lg:h-fit ${images.length > 1 ? "sm:grid-cols-[76px_1fr]" : ""}`}
          >
            {images.length > 1 && (
              <div className="order-2 flex gap-2 overflow-auto sm:order-1 sm:flex-col">
                {images.map((src, index) => (
                  <button
                    key={`${src}-${index}`}
                    type="button"
                    onClick={() => setImage(src)}
                    aria-label={`View creation image ${index + 1}`}
                    className={`size-[68px] shrink-0 overflow-hidden border transition-all duration-300 ${image === src ? "border-primary ring-1 ring-antique-gold/60" : "border-border hover:border-antique-gold"}`}
                  >
                    <StoreImage src={src} alt="" className="size-full object-cover" />
                  </button>
                ))}
              </div>
            )}
            <div
              className={`image-lift aspect-square overflow-hidden border border-border/80 bg-sand/30 shadow-heritage ${images.length > 1 ? "order-1 sm:order-2" : ""}`}
            >
              <StoreImage
                src={image || product.image}
                alt={product.name}
                className="size-full object-cover"
              />
            </div>
          </div>
          <div className="py-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                {store.categories.find((item) => item.id === product.category)?.name ||
                  "Heritage collection"}
              </p>
              <span className="border border-antique-gold/60 bg-sand/40 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-foreground">
                Commission & Custom Scales
              </span>
            </div>
            <h1 className="mt-3 font-display text-3xl leading-tight sm:text-4xl">{product.name}</h1>
            <p className="mt-5 text-sm leading-7 text-muted-foreground">{product.description}</p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Button variant="primary" onClick={() => openInquiry(product.name)}>
                <Icon name="message" size={16} />
                Enquire about this work
              </Button>
              <Button
                variant="outline"
                onClick={() =>
                  navigate(`/portfolio?category=${encodeURIComponent(product.category)}`)
                }
              >
                Explore collection <Icon name="arrow" size={16} />
              </Button>
            </div>
            <div className="mt-6 grid gap-3 border border-border/80 bg-sand/35 p-4 text-xs sm:grid-cols-2">
              <p className="flex items-center gap-2 text-foreground">
                <Icon name="shield" size={15} className="shrink-0 text-primary" />
                Bespoke dimensions available
              </p>
              <p className="flex items-center gap-2 text-foreground">
                <Icon name="award" size={15} className="shrink-0 text-primary" />
                Hand-finished in Kolhapur
              </p>
            </div>
            <div className="mt-8 border-t border-border pt-5">
              <h2 className="font-display text-xl">Work specifications</h2>
              <dl className="mt-4 grid grid-cols-[115px_1fr] gap-x-4 gap-y-3 text-sm">
                <dt className="text-muted-foreground">Material</dt>
                <dd>{product.material || "Made to brief"}</dd>
                <dt className="text-muted-foreground">Dimensions</dt>
                <dd>{product.dimensions || "Made to order"}</dd>
                <dt className="text-muted-foreground">Weight</dt>
                <dd>{product.weight || "Varies by commission"}</dd>
                <dt className="text-muted-foreground">Craft Notes</dt>
                <dd>{product.specifications || "Hand-finished by our artisans."}</dd>
              </dl>
            </div>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-xs font-semibold text-primary hover:underline"
            >
              <Icon name="whatsapp" size={16} className="text-[#25d366]" />
              Have a question? Ask our studio on WhatsApp
            </a>
          </div>
        </div>
      </main>
      {related.length > 0 && (
        <section className="border-t border-border/70 bg-sand/35">
          <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-7 lg:px-10">
            <SectionHeading eyebrow="Continue exploring" title="Related works" />
            <WorksGrid products={related} />
          </div>
        </section>
      )}
    </>
  );
}

function EmptyState({ title, actionLabel, action, secondaryTo, secondaryLabel }) {
  return (
    <div className="mx-auto flex min-h-[55vh] max-w-xl flex-col items-center justify-center px-4 py-14 text-center">
      <span className="grid size-14 place-items-center border border-antique-gold bg-card text-primary shadow-product">
        <Icon name="crest" size={26} />
      </span>
      <h1 className="mt-5 font-display text-3xl">{title}</h1>
      <p className="mt-3 text-sm leading-6 text-muted-foreground">
        Explore our handcrafted portfolio or speak directly with our Kolhapur studio.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        {action && <Button onClick={action}>{actionLabel || "Continue"}</Button>}
        {secondaryTo && (
          <InternalLink
            to={secondaryTo}
            className="inline-flex min-h-11 items-center border border-primary px-5 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            {secondaryLabel}
          </InternalLink>
        )}
      </div>
    </div>
  );
}

function buildContactLinks(
  settings = {},
  customMessage = "Namaskar! I would like to enquire about Rudra Arts And Handicrafts creations.",
) {
  const phoneRaw = String(settings.phone || "8400456555").trim();
  const phoneDigits = phoneRaw.replace(/\D/g, "");
  const whatsappSource = String(settings.whatsapp || phoneDigits || "918400456555").replace(
    /\D/g,
    "",
  );
  const whatsappDigits = whatsappSource.length === 10 ? `91${whatsappSource}` : whatsappSource;
  const instagramUrl =
    String(settings.instagram || "").trim() || "https://www.instagram.com/rudra_arts.kolhapur/";
  const facebookUrl = String(settings.facebook || "").trim();
  const whatsappUrl = `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(customMessage)}`;
  const telUrl = `tel:${phoneDigits.length === 10 ? `+91${phoneDigits}` : phoneRaw}`;
  return { phoneRaw, instagramUrl, facebookUrl, whatsappUrl, telUrl };
}

function StoreFooter() {
  const { store, navigate } = useRudra();
  const links = [
    ["/portfolio", "Portfolio"],
    ["/collections", "Collections"],
    ["/gallery", "Gallery"],
    ["/testimonials", "Testimonials"],
    ["/about", "Our story"],
    ["/contact", "Contact us"],
  ];
  const categories = [...store.categories]
    .sort((a, b) => Number(a.order) - Number(b.order))
    .slice(0, 6);
  const { phoneRaw, instagramUrl, facebookUrl, whatsappUrl, telUrl } = buildContactLinks(
    store.settings,
  );

  return (
    <footer className="border-t-2 border-t-primary bg-charcoal text-primary-foreground">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-4 py-16 sm:px-7 md:grid-cols-2 lg:grid-cols-[1.35fr_0.75fr_0.85fr_1.15fr] lg:px-10">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-full border border-antique-gold/70 bg-white/5">
              <Icon name="crest" size={22} className="text-antique-gold" />
            </span>
            <div>
              <p className="font-display text-xl font-bold">
                Rudra <span className="text-antique-gold">Arts</span>
              </p>
              <p className="text-[9.5px] tracking-[0.18em] text-white/65">ART · CRAFT · HERITAGE</p>
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2" aria-hidden="true">
            <span className="h-px w-8 bg-white/20" />
            <span className="size-1.5 rounded-full bg-primary" />
            <span className="h-px w-8 bg-white/20" />
          </div>
          <p className="mt-4 max-w-sm text-sm leading-6 text-white/75">
            {store.settings.footerDescription}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            <a
              href={instagramUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              title="Instagram"
              className="fab fab-ig !h-10 !w-10"
            >
              <Icon name="instagram" size={18} />
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
              title="WhatsApp"
              className="fab fab-wa !h-10 !w-10"
            >
              <Icon name="whatsapp" size={18} />
            </a>
            <a
              href={telUrl}
              aria-label={`Call studio at ${phoneRaw}`}
              title={`Call ${phoneRaw}`}
              className="fab fab-call !h-10 !w-10"
            >
              <Icon name="phoneFill" size={17} />
            </a>
            {facebookUrl && (
              <a
                href={facebookUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                title="Facebook"
                className="fab fab-fb !h-10 !w-10"
              >
                <Icon name="facebook" size={18} />
              </a>
            )}
          </div>
        </div>
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-antique-gold">
            Explore
          </h2>
          <nav className="mt-4 grid gap-3">
            {links.map(([to, label]) => (
              <InternalLink
                key={to}
                to={to}
                className="text-sm text-white/75 transition hover:text-antique-gold"
              >
                {label}
              </InternalLink>
            ))}
          </nav>
        </div>
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-antique-gold">
            Collections
          </h2>
          <nav className="mt-4 grid gap-3">
            {categories.map((cat) => (
              <InternalLink
                key={cat.id}
                to={`/portfolio?category=${encodeURIComponent(cat.id)}`}
                className="text-sm text-white/75 transition hover:text-antique-gold"
              >
                {cat.shortName || cat.name}
              </InternalLink>
            ))}
          </nav>
        </div>
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-antique-gold">
            Visit our studio
          </h2>
          <address className="mt-4 space-y-3 not-italic text-sm leading-6 text-white/75">
            <p>{store.settings.address}</p>
            <a className="block hover:text-antique-gold" href={telUrl}>
              {store.settings.phone}
            </a>
            <a
              className="block break-all hover:text-antique-gold"
              href={`mailto:${store.settings.email}`}
            >
              {store.settings.email}
            </a>
          </address>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-3 px-4 py-5 text-[11px] text-white/55 sm:flex-row sm:items-center sm:justify-between sm:px-7 lg:px-10">
          <p>{store.settings.copyright}</p>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="inline-flex w-fit items-center gap-1.5 text-antique-gold transition-colors hover:text-white"
            >
              <span>Back to top</span>
              <Icon name="up" size={13} />
            </button>
            <button
              type="button"
              onClick={() => navigate("/admin/login")}
              className="w-fit text-white/55 underline-offset-2 hover:text-antique-gold hover:underline"
            >
              Studio login
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

const MODAL_BACKDROP_CLASS =
  "fixed inset-0 z-[70] flex items-center justify-center overflow-hidden bg-[#0E0E10]/80 p-3 backdrop-blur-md sm:p-5";
const MODAL_SHELL_CLASS =
  "animate-modal-in relative flex max-h-[calc(100dvh-1.5rem)] w-full flex-col overflow-hidden rounded-2xl border border-antique-gold/35 bg-[#FAF8F5] shadow-[0_32px_90px_-20px_rgba(0,0,0,0.8)] sm:max-h-[90dvh] sm:rounded-3xl";
const MODAL_SCROLL_BODY_CLASS =
  "min-h-0 flex-1 overflow-y-auto overscroll-contain p-4 sm:px-9 sm:py-7";

function useModalBehavior(isOpen, onClose, onKeyDownExtra) {
  const handlersRef = useRef({ onClose, onKeyDownExtra });
  handlersRef.current = { onClose, onKeyDownExtra };

  useEffect(() => {
    if (!isOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function onKeyDown(event) {
      if (event.key === "Escape") {
        handlersRef.current.onClose();
        return;
      }
      handlersRef.current.onKeyDownExtra?.(event);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);
}

function ObsidianModalHeader({ eyebrow, titleId, title, subtitle, closeLabel, onClose }) {
  return (
    <div className="relative shrink-0 overflow-hidden border-b border-antique-gold/35 bg-[#0E0E10] px-5 py-4 pr-14 text-white sm:px-9 sm:py-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 size-36 rounded-full bg-antique-gold/15 blur-2xl sm:size-40"
      />
      <button
        type="button"
        aria-label={closeLabel}
        onClick={onClose}
        className="absolute right-3.5 top-3.5 grid size-9 place-items-center rounded-full border border-white/15 bg-white/10 text-white/85 transition hover:border-antique-gold/60 hover:bg-white/20 hover:text-white sm:right-5 sm:top-5 sm:size-10"
      >
        <Icon name="close" size={18} />
      </button>
      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-antique-gold sm:text-[11px]">
        {eyebrow}
      </p>
      <h2
        id={titleId}
        className="mt-1 font-display text-xl leading-tight text-white sm:mt-1.5 sm:text-3xl"
      >
        {title}
      </h2>
      <p className="mt-1 text-[11px] leading-snug text-white/70 sm:mt-1.5 sm:text-xs sm:leading-relaxed">
        {subtitle}
      </p>
    </div>
  );
}

function GalleryLightbox() {
  const { store, lightboxItem, setLightboxItem, navigate, openInquiry } = useRudra();
  const entries = store.gallery;
  const activeIndex = lightboxItem
    ? entries.findIndex((entry) => entry.id === lightboxItem.id)
    : -1;

  useModalBehavior(
    Boolean(lightboxItem),
    () => setLightboxItem(null),
    (event) => {
      if (event.key === "ArrowRight" && entries.length > 1) {
        setLightboxItem(entries[(activeIndex + 1) % entries.length]);
      }
      if (event.key === "ArrowLeft" && entries.length > 1) {
        setLightboxItem(entries[(activeIndex - 1 + entries.length) % entries.length]);
      }
    },
  );

  if (!lightboxItem) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center overflow-hidden bg-charcoal/90 p-3 backdrop-blur-xs sm:p-5"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) setLightboxItem(null);
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="lightbox-title"
        className="animate-modal-in relative flex max-h-[calc(100dvh-1.5rem)] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-antique-gold/50 bg-charcoal text-primary-foreground shadow-heritage sm:max-h-[90dvh] sm:rounded-3xl md:grid md:grid-cols-[1.25fr_0.75fr]"
      >
        <button
          type="button"
          aria-label="Close gallery view"
          onClick={() => setLightboxItem(null)}
          className="absolute right-3.5 top-3.5 z-10 grid size-9 place-items-center rounded-full border border-antique-gold/50 bg-charcoal/85 text-primary-foreground transition-colors hover:border-antique-gold hover:text-antique-gold sm:right-4 sm:top-4 sm:size-10"
        >
          <Icon name="close" size={18} />
        </button>
        <div className="relative aspect-[4/3] max-h-[36dvh] shrink-0 overflow-hidden bg-burgundy-royal md:aspect-auto md:max-h-none md:min-h-[420px]">
          {lightboxItem.image ? (
            <StoreImage
              src={lightboxItem.image}
              alt={lightboxItem.title}
              className="size-full object-cover"
            />
          ) : (
            <div className="relative flex size-full flex-col justify-between px-12 py-6 text-primary-foreground sm:px-16 sm:py-10">
              <span
                className="pointer-events-none absolute inset-4 border border-antique-gold/35"
                aria-hidden="true"
              />
              <div className="relative z-10 flex items-center justify-between">
                <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-antique-gold">
                  Kolhapur Archive Plate
                </span>
                <span className="grid size-10 place-items-center border border-antique-gold/55 bg-charcoal/40 text-antique-gold">
                  <Icon name="award" size={18} />
                </span>
              </div>
              <div className="relative z-10 my-auto py-4 sm:py-8">
                <p className="text-xs uppercase tracking-[0.18em] text-antique-gold">
                  {lightboxItem.tag}
                </p>
                <p className="mt-3 font-display text-2xl leading-snug sm:text-4xl">
                  {lightboxItem.title}
                </p>
                {lightboxItem.medium && (
                  <p className="mt-4 border-l-2 border-antique-gold pl-4 text-sm leading-6 text-primary-foreground/85">
                    {lightboxItem.medium}
                  </p>
                )}
              </div>
              <p className="relative z-10 text-[10px] uppercase tracking-[0.2em] text-primary-foreground/65">
                Rudra Arts And Handicrafts · Kolhapur
              </p>
            </div>
          )}
          {entries.length > 1 && (
            <div className="absolute inset-x-3 top-1/2 z-20 flex -translate-y-1/2 justify-between">
              <button
                type="button"
                aria-label="Previous gallery piece"
                onClick={() =>
                  setLightboxItem(entries[(activeIndex - 1 + entries.length) % entries.length])
                }
                className="grid size-9 place-items-center rounded-full border border-antique-gold/60 bg-charcoal/80 text-primary-foreground hover:bg-primary sm:size-10"
              >
                <Icon name="chevronLeft" size={18} />
              </button>
              <button
                type="button"
                aria-label="Next gallery piece"
                onClick={() => setLightboxItem(entries[(activeIndex + 1) % entries.length])}
                className="grid size-9 place-items-center rounded-full border border-antique-gold/60 bg-charcoal/80 text-primary-foreground hover:bg-primary sm:size-10"
              >
                <Icon name="chevron" size={18} />
              </button>
            </div>
          )}
        </div>
        <div className="flex min-h-0 flex-1 flex-col justify-between overflow-y-auto overscroll-contain p-5 sm:p-8">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-antique-gold">
              {lightboxItem.tag} · {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(entries.length).padStart(2, "0")}
            </p>
            <h2 id="lightbox-title" className="mt-2 font-display text-2xl sm:mt-3 sm:text-3xl">
              {lightboxItem.title}
            </h2>
            <p className="mt-3 text-sm leading-6 text-primary-foreground/80 sm:mt-4 sm:leading-7">
              Handcrafted in our Kolhapur studio. Available in custom scales and museum-grade
              antique patina finishes for homes, offices, and public institutions.
            </p>
          </div>
          <div className="mt-6 space-y-2.5 sm:mt-8">
            <Button
              variant="gold"
              className="w-full"
              onClick={() => openInquiry(`Commission similar to ${lightboxItem.title}`)}
            >
              Enquire about a similar piece <Icon name="arrow" size={16} />
            </Button>
            <Button
              variant="outlineLight"
              className="w-full"
              onClick={() => {
                setLightboxItem(null);
                navigate("/portfolio");
              }}
            >
              Explore portfolio
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

function QuickViewModal() {
  const { quickProduct, setQuickProduct, navigate, openInquiry } = useRudra();

  useModalBehavior(Boolean(quickProduct), () => setQuickProduct(null));

  if (!quickProduct) return null;
  return (
    <div
      className={MODAL_BACKDROP_CLASS}
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) setQuickProduct(null);
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="quick-view-title"
        className={`${MODAL_SHELL_CLASS} max-w-3xl md:grid md:grid-cols-2`}
      >
        <button
          type="button"
          aria-label="Close quick view"
          onClick={() => setQuickProduct(null)}
          className="absolute right-3.5 top-3.5 z-10 grid size-9 place-items-center rounded-full border border-antique-gold/35 bg-[#0E0E10]/80 text-white backdrop-blur-sm transition hover:border-antique-gold hover:bg-primary hover:text-white sm:right-4 sm:top-4 sm:size-10"
        >
          <Icon name="close" size={18} />
        </button>
        <div className="aspect-[4/3] max-h-[34dvh] shrink-0 overflow-hidden bg-[#0E0E10] md:aspect-auto md:max-h-none md:min-h-[420px]">
          <StoreImage
            src={quickProduct.image}
            alt={quickProduct.name}
            className="size-full object-cover"
          />
        </div>
        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain p-5 sm:p-9">
          <div className="my-auto flex flex-col">
            <p className="inline-flex w-fit rounded-full border border-antique-gold/40 bg-white px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-primary">
              Creation preview
            </p>
            <h2
              id="quick-view-title"
              className="mt-3 font-display text-2xl leading-tight text-foreground sm:mt-4 sm:text-3xl"
            >
              {quickProduct.name}
            </h2>
            <p className="mt-2.5 border-l-2 border-antique-gold/60 pl-3 text-xs leading-5 text-muted-foreground sm:mt-3">
              {quickProduct.material}
              {quickProduct.dimensions ? ` · ${quickProduct.dimensions}` : ""}
            </p>
            <p className="mt-3 text-sm leading-6 text-muted-foreground sm:mt-4">
              {quickProduct.description}
            </p>
            <div className="mt-5 flex flex-col gap-2.5 sm:mt-7">
              <Button
                className="shadow-[0_10px_24px_-8px_rgba(158,27,50,0.45)]"
                onClick={() => openInquiry(quickProduct.name)}
              >
                <Icon name="message" size={16} />
                Enquire about this work
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  const id = quickProduct.id;
                  setQuickProduct(null);
                  navigate(`/work/${id}`);
                }}
              >
                View full details <Icon name="arrow" size={15} />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function InquiryModal() {
  const { inquiryOpen, setInquiryOpen, inquirySubject } = useRudra();

  useModalBehavior(inquiryOpen, () => setInquiryOpen(false));

  if (!inquiryOpen) return null;
  return (
    <div
      className={MODAL_BACKDROP_CLASS}
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) setInquiryOpen(false);
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="custom-inquiry-title"
        className={`${MODAL_SHELL_CLASS} max-w-2xl`}
      >
        <ObsidianModalHeader
          eyebrow="Atelier Commission & Enquiry"
          titleId="custom-inquiry-title"
          title="Tell us about your vision"
          subtitle="Handcrafted sculptures, heritage frames & bespoke commissions from Kolhapur."
          closeLabel="Close custom inquiry"
          onClose={() => setInquiryOpen(false)}
        />
        <div className={MODAL_SCROLL_BODY_CLASS}>
          <InquiryForm
            key={inquirySubject}
            subject={inquirySubject}
            onClose={() => setInquiryOpen(false)}
          />
        </div>
      </section>
    </div>
  );
}

function ReviewModal() {
  const { reviewOpen, setReviewOpen, addTestimonial, store } = useRudra();
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!reviewOpen) {
      setSent(false);
      setRating(5);
      setHoverRating(0);
    }
  }, [reviewOpen]);

  useModalBehavior(reviewOpen, () => setReviewOpen(false));

  if (!reviewOpen) return null;

  function submit(event) {
    event.preventDefault();
    const fields = Object.fromEntries(new FormData(event.currentTarget).entries());
    if (!String(fields.name || "").trim() || !String(fields.text || "").trim()) return;
    addTestimonial({
      name: fields.name,
      product: fields.product,
      rating,
      text: fields.text,
    });
    setSent(true);
    event.currentTarget.reset();
  }

  return (
    <div
      className={MODAL_BACKDROP_CLASS}
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) setReviewOpen(false);
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="review-modal-title"
        className={`${MODAL_SHELL_CLASS} max-w-xl`}
      >
        <ObsidianModalHeader
          eyebrow="Patron Reflections"
          titleId="review-modal-title"
          title="Share your review"
          subtitle="Your note guides future collectors admiring handcrafted Maratha artistry."
          closeLabel="Close review modal"
          onClose={() => setReviewOpen(false)}
        />
        <div className={MODAL_SCROLL_BODY_CLASS}>
          {sent ? (
            <div
              role="status"
              className="rounded-2xl border border-antique-gold/40 bg-white p-6 shadow-xs sm:p-7"
            >
              <div className="mb-3 inline-flex size-10 items-center justify-center rounded-full border border-antique-gold/40 bg-sand/70 text-primary">
                <Icon name="check" size={18} />
              </div>
              <p className="font-display text-2xl text-foreground">
                Thank you for sharing your review.
              </p>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Your reflection has been submitted and is pending studio approval before appearing
                publicly.
              </p>
              <div className="mt-5 flex flex-wrap gap-2.5">
                <Button
                  variant="outline"
                  onClick={() => {
                    setSent(false);
                    setRating(5);
                  }}
                >
                  Write another review
                </Button>
                <Button variant="ghost" onClick={() => setReviewOpen(false)}>
                  Close
                </Button>
              </div>
            </div>
          ) : (
            <form onSubmit={submit} className="grid gap-3 sm:gap-4">
              <div className="rounded-2xl border border-[#DFD6C7] bg-white p-3.5 sm:p-4">
                <span className="block text-xs font-semibold uppercase tracking-[0.06em] text-foreground/85">
                  Your rating
                </span>
                <div
                  className="mt-2 flex flex-wrap items-center gap-1.5 sm:mt-2.5"
                  role="group"
                  aria-label="Rating"
                  onMouseLeave={() => setHoverRating(0)}
                >
                  {[1, 2, 3, 4, 5].map((star) => {
                    const active = star <= (hoverRating || rating);
                    return (
                      <button
                        key={star}
                        type="button"
                        aria-label={`Rate ${star} out of 5 stars`}
                        aria-pressed={rating === star}
                        onMouseEnter={() => setHoverRating(star)}
                        onClick={() => setRating(star)}
                        className={`grid size-10 place-items-center rounded-xl border transition-colors ${
                          active
                            ? "border-[#C88A1A] bg-[#C88A1A]/12 text-[#C88A1A]"
                            : "border-[#DFD6C7] bg-[#FAF8F5] text-muted-foreground/45 hover:border-[#C88A1A]/60"
                        }`}
                      >
                        <svg
                          aria-hidden="true"
                          width="19"
                          height="19"
                          viewBox="0 0 24 24"
                          fill={active ? "currentColor" : "none"}
                          stroke="currentColor"
                          strokeWidth="1.7"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z" />
                        </svg>
                      </button>
                    );
                  })}
                  <span className="ml-2 text-xs font-medium text-foreground/80">
                    {rating} out of 5 stars
                  </span>
                </div>
              </div>
              <label className="block text-xs font-semibold uppercase tracking-[0.06em] text-foreground/85">
                Your name
                <input
                  required
                  name="name"
                  autoComplete="name"
                  placeholder="e.g., Ananya Deshmukh"
                  className="mt-1.5 min-h-10 w-full rounded-xl border border-[#DFD6C7] bg-white px-3.5 text-base font-normal text-foreground outline-none transition placeholder:text-muted-foreground/55 focus:border-primary focus:ring-2 focus:ring-primary/15 sm:min-h-11 sm:text-sm"
                />
              </label>
              <label className="block text-xs font-semibold uppercase tracking-[0.06em] text-foreground/85">
                Creation / Commission (optional)
                <input
                  name="product"
                  list="review-work-suggestions"
                  placeholder="e.g., Chhatrapati Shivaji Maharaj Royal Bronze Statue"
                  className="mt-1.5 min-h-10 w-full rounded-xl border border-[#DFD6C7] bg-white px-3.5 text-base font-normal text-foreground outline-none transition placeholder:text-muted-foreground/55 focus:border-primary focus:ring-2 focus:ring-primary/15 sm:min-h-11 sm:text-sm"
                />
                <datalist id="review-work-suggestions">
                  {store.products.map((item) => (
                    <option key={item.id} value={item.name} />
                  ))}
                </datalist>
              </label>
              <label className="block text-xs font-semibold uppercase tracking-[0.06em] text-foreground/85">
                Your review
                <textarea
                  required
                  name="text"
                  rows="3"
                  placeholder="Share your thoughts on our craftsmanship, finishes, and commission experience."
                  className="mt-1.5 w-full rounded-xl border border-[#DFD6C7] bg-white px-3.5 py-2.5 text-base font-normal text-foreground outline-none transition placeholder:text-muted-foreground/55 focus:border-primary focus:ring-2 focus:ring-primary/15 sm:min-h-[104px] sm:py-3 sm:text-sm"
                />
              </label>
              <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-border/70 pt-3 sm:gap-3">
                <Button type="submit" className="shadow-[0_10px_24px_-8px_rgba(158,27,50,0.45)]">
                  Submit review <Icon name="arrow" size={16} />
                </Button>
                <span className="text-xs text-muted-foreground">Reviewed before publishing</span>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}

function FloatingContactDock() {
  const { store } = useRudra();
  const { phoneRaw, instagramUrl, whatsappUrl, telUrl } = buildContactLinks(store.settings);

  const actions = [
    {
      label: "Instagram",
      ariaLabel: "Follow Rudra Arts on Instagram",
      href: instagramUrl,
      icon: "instagram",
      kind: "ig",
      external: true,
    },
    {
      label: "WhatsApp",
      ariaLabel: "Chat with Rudra Arts on WhatsApp",
      href: whatsappUrl,
      icon: "whatsapp",
      kind: "wa",
      external: true,
    },
    {
      label: "Call us",
      ariaLabel: `Call Rudra Arts at ${phoneRaw}`,
      href: telUrl,
      icon: "phoneFill",
      kind: "call",
      external: false,
    },
  ];

  return (
    <aside aria-label="Quick contact actions" className="fab-stack">
      {actions.map((item) => (
        <a
          key={item.label}
          href={item.href}
          aria-label={item.ariaLabel}
          target={item.external ? "_blank" : undefined}
          rel={item.external ? "noreferrer" : undefined}
          className={`fab fab-${item.kind}`}
        >
          <span className="fab-label" aria-hidden="true">
            {item.label}
          </span>
          <Icon name={item.icon} size={20} />
        </a>
      ))}
    </aside>
  );
}

function ToastBanner() {
  const { toast, setToast } = useRudra();
  if (!toast) return null;
  return (
    <div
      role="status"
      aria-live="polite"
      className="animate-fade-up fixed bottom-5 left-4 z-50 flex max-w-sm items-center gap-3 border border-antique-gold/70 bg-charcoal/95 px-4 py-3 text-xs text-primary-foreground shadow-heritage backdrop-blur-md sm:bottom-7 sm:left-6"
    >
      <Icon name="spark" size={16} className="shrink-0 text-antique-gold" />
      <span className="min-w-0 flex-1 leading-5">{toast}</span>
      <button
        type="button"
        aria-label="Dismiss notification"
        onClick={() => setToast(null)}
        className="shrink-0 text-primary-foreground/70 hover:text-primary-foreground"
      >
        <Icon name="close" size={14} />
      </button>
    </div>
  );
}

function StorefrontPage() {
  const { path, urlSearch, store, navigate } = useRudra();
  const workId = path.startsWith("/work/")
    ? decodeURIComponent(path.slice("/work/".length)).replace(/\/+$/, "")
    : path.startsWith("/product/")
      ? decodeURIComponent(path.slice("/product/".length)).replace(/\/+$/, "")
      : "";
  let page;
  if (path === "/") page = <HomePage />;
  else if (path === "/portfolio" || path === "/shop")
    page = <PortfolioPage key={`${path}-${JSON.stringify(urlSearch)}`} />;
  else if (path === "/collections") page = <CollectionPage />;
  else if (path === "/gallery") page = <GalleryPage />;
  else if (path === "/testimonials") page = <TestimonialsPage />;
  else if (path === "/about") page = <AboutPage />;
  else if (path === "/contact") page = <ContactPage key={`${path}-${JSON.stringify(urlSearch)}`} />;
  else if (workId)
    page = (
      <WorkDetailPage key={workId} product={store.products.find((item) => item.id === workId)} />
    );
  else
    page = (
      <EmptyState
        title="We couldn't find that page"
        actionLabel="Return home"
        action={() => navigate("/")}
        secondaryTo="/portfolio"
        secondaryLabel="Explore portfolio"
      />
    );

  return (
    <>
      <StoreHeader />
      <div className="min-h-[40vh]">{page}</div>
      <StoreFooter />
      <FloatingContactDock />
      <ToastBanner />
      <GalleryLightbox />
      <QuickViewModal />
      <InquiryModal />
      <ReviewModal />
    </>
  );
}

export function RudraApp() {
  const { path } = useRudra();
  if (path.startsWith("/admin")) return <AdminArea />;
  return <StorefrontPage />;
}
