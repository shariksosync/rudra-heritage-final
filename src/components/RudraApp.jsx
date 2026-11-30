import { useEffect, useMemo, useState } from "react";
import { AdminArea } from "@/components/AdminArea.jsx";
import { Button, Icon, StoreImage } from "@/components/StoreUI.jsx";
import { useRudra } from "@/context/RudraContext.jsx";
import { RUDRA_IMAGES } from "@/data/mock-data.js";

const NAV_ITEMS = [
  ["/", "Home"],
  ["/portfolio", "Portfolio"],
  ["/collections", "Collections"],
  ["/gallery", "Heritage Gallery"],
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

function InternalLink({ to, className = "", children, ...props }) {
  const { navigate } = useRudra();
  return (
    <a
      href={to}
      className={className}
      onClick={(event) => {
        if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        navigate(to);
      }}
      {...props}
    >
      {children}
    </a>
  );
}

function SectionHeading({ eyebrow, title, copy, align = "left", light = false }) {
  return (
    <div className={`mb-10 ${align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}`}>
      {eyebrow && (
        <p className={`mb-3 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-antique-gold ${align === "center" ? "justify-center" : ""}`}>
          <span className="h-px w-6 bg-antique-gold/75" aria-hidden="true" />
          <span>{eyebrow}</span>
          {align === "center" && <span className="h-px w-6 bg-antique-gold/75" aria-hidden="true" />}
        </p>
      )}
      <h2 className={`font-display text-3xl leading-tight sm:text-4xl ${light ? "text-primary-foreground" : "text-foreground"}`}>{title}</h2>
      {copy && <p className={`mt-3 text-sm leading-7 sm:text-[15px] ${light ? "text-primary-foreground/80" : "text-muted-foreground"}`}>{copy}</p>}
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
  const quickSearches = ["Shivaji", "Sword", "Fort", "Mural"];

  function submitSearch(event) {
    event.preventDefault();
    const value = query.trim();
    navigate(value ? `/portfolio?q=${encodeURIComponent(value)}` : "/portfolio");
  }

  return (
    <>
      <div className="bg-burgundy-royal border-b border-antique-gold/35 px-4 py-2 text-center text-[10px] font-medium uppercase tracking-[0.18em] text-primary-foreground sm:text-[11px]">
        <span className="mx-2 text-antique-gold" aria-hidden="true">◆</span>
        {store.banner.announcement}
        <span className="mx-2 text-antique-gold" aria-hidden="true">◆</span>
      </div>
      <header className="sticky top-0 z-40 border-b border-border/80 bg-background/92 shadow-[0_2px_20px_rgba(36,32,29,0.06)] backdrop-blur-md transition-shadow duration-300">
        <div className="mx-auto flex min-h-[80px] max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-7 lg:px-10">
          <InternalLink to="/" className="group flex min-w-0 items-center gap-2.5 sm:gap-3.5" aria-label="Rudra Arts And Handicrafts home">
            <span className="relative grid size-10 shrink-0 place-items-center border border-antique-gold/85 bg-card/80 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground sm:size-12">
              <span className="pointer-events-none absolute inset-1 border border-antique-gold/30" aria-hidden="true" />
              <Icon name="crest" size={24} />
            </span>
            <span className="min-w-0">
              <span className="block truncate font-display text-base leading-tight sm:text-lg">Rudra Arts</span>
              <span className="mt-1 block truncate text-[8.5px] font-medium uppercase tracking-[0.09em] text-muted-foreground sm:text-[10px] sm:tracking-[0.18em]">And Handicrafts</span>
            </span>
          </InternalLink>

          <nav className="hidden items-center gap-5 xl:flex 2xl:gap-7" aria-label="Main navigation">
            {NAV_ITEMS.map(([to, label]) => {
              const active = path === to || (to === "/portfolio" && path === "/shop");
              return (
                <InternalLink
                  key={to}
                  to={to}
                  className={`relative whitespace-nowrap border-b-2 py-2.5 text-[12.5px] font-medium tracking-[0.03em] transition-all duration-300 ${active ? "border-primary text-primary" : "border-transparent text-foreground/80 hover:border-antique-gold hover:text-primary"}`}
                >
                  {label}
                </InternalLink>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
            <button type="button" title="Search works" aria-label="Search works" onClick={() => setSearchOpen((open) => !open)} className="grid size-10 place-items-center rounded-full text-foreground transition-colors duration-300 hover:bg-sand/60 hover:text-primary"><Icon name="search" /></button>
            <Button size="small" variant="primary" className="hidden sm:inline-flex" onClick={() => openInquiry("Custom heritage commission")}>
              <Icon name="message" size={14} />Enquire
            </Button>
            <button type="button" aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"} aria-expanded={mobileMenuOpen} onClick={() => setMobileMenuOpen((open) => !open)} className="grid size-10 place-items-center rounded-full text-foreground transition-colors hover:bg-sand/60 xl:hidden"><Icon name={mobileMenuOpen ? "close" : "menu"} /></button>
          </div>
        </div>

        {searchOpen && (
          <div className="animate-drawer-in border-t border-border bg-card/95 px-4 py-5 shadow-product sm:px-7 lg:px-10">
            <form onSubmit={submitSearch} className="mx-auto flex max-w-[1440px] items-center gap-3">
              <Icon name="search" className="text-primary" />
              <input autoFocus aria-label="Search portfolio" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search statues, fort miniatures, swords, or murals..." className="min-h-11 min-w-0 flex-1 border-b border-input bg-transparent px-1 text-sm outline-none transition-colors focus:border-primary" />
              <Button type="submit" size="small">Search</Button>
            </form>
            <div className="mx-auto mt-3 flex max-w-[1440px] flex-wrap items-center gap-2 text-xs">
              <span className="text-muted-foreground">Popular:</span>
              {quickSearches.map((term) => (
                <button key={term} type="button" onClick={() => navigate(`/portfolio?q=${encodeURIComponent(term)}`)} className="border border-border bg-background px-2.5 py-1 text-xs font-medium text-foreground transition-colors hover:border-antique-gold hover:text-primary">{term}</button>
              ))}
            </div>
          </div>
        )}

        {mobileMenuOpen && (
          <nav className="animate-drawer-in border-t border-border bg-card px-4 py-2 xl:hidden" aria-label="Mobile navigation">
            {NAV_ITEMS.map(([to, label]) => (
              <InternalLink key={to} to={to} className={`flex min-h-11 items-center justify-between border-b border-border/70 text-sm transition-colors ${path === to ? "font-semibold text-primary" : "text-foreground"}`}>
                <span>{label}</span>
                <Icon name="chevron" size={15} className="text-muted-foreground" />
              </InternalLink>
            ))}
            <button type="button" onClick={() => openInquiry("Custom heritage commission")} className="flex min-h-11 w-full items-center justify-between text-left text-sm font-semibold text-primary">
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
    <article className="heritage-card group flex min-w-0 flex-col border border-border/80 bg-card p-2.5 shadow-product sm:p-3.5">
      <div className="relative aspect-square overflow-hidden bg-sand/35 image-lift">
        <button type="button" aria-label={`View ${product.name}`} onClick={() => navigate(`/work/${product.id}`)} className="absolute inset-0 z-[1] size-full">
          <StoreImage src={product.image} alt={product.name} loading="lazy" className="size-full object-cover" />
        </button>
        <div className="absolute right-2.5 top-2.5 z-[3] flex flex-col gap-1.5 sm:hidden">
          <button
            type="button"
            aria-label={`Quick view ${product.name}`}
            title="Quick view"
            onClick={() => setQuickProduct(product)}
            className="grid size-9 place-items-center rounded-full border border-border/80 bg-background/95 text-foreground shadow-xs backdrop-blur-xs transition-all duration-300 hover:border-antique-gold hover:text-primary"
          >
            <Icon name="eye" size={15} />
          </button>
        </div>
        <button
          type="button"
          aria-label={`Quick inspect ${product.name}`}
          onClick={() => setQuickProduct(product)}
          className="absolute bottom-2.5 left-2.5 right-2.5 z-[2] hidden min-h-9 items-center justify-center gap-1.5 border border-antique-gold/50 bg-background/95 px-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-foreground backdrop-blur-xs transition-all duration-300 sm:flex sm:translate-y-2 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100 focus:translate-y-0 focus:opacity-100 hover:border-primary hover:text-primary"
        >
          <Icon name="eye" size={14} />Quick view
        </button>
      </div>
      <div className="flex flex-1 flex-col pt-3.5">
        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-primary/80">{category?.shortName || category?.name || "Heritage art"}</p>
        <InternalLink to={`/work/${product.id}`} className="mt-1.5 block min-h-11 font-display text-[15px] leading-snug text-foreground transition-colors duration-300 hover:text-primary sm:text-base">{product.name}</InternalLink>
        <p className="mt-1.5 line-clamp-1 text-xs text-muted-foreground">{product.material}{product.dimensions ? ` · ${product.dimensions}` : ""}</p>
        <div className="mt-3.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
          <Button size="small" variant="outline" className="w-full" onClick={() => navigate(`/work/${product.id}`)}>
            View work
          </Button>
          <Button size="small" variant="primary" className="w-full" onClick={() => openInquiry(product.name)}>
            <Icon name="message" size={14} />Enquire
          </Button>
        </div>
      </div>
    </article>
  );
}

function WorksGrid({ products, emptyMessage = "No creations match these filters." }) {
  if (products.length === 0) return <p className="border-y border-border bg-card/60 py-14 text-center text-sm text-muted-foreground">{emptyMessage}</p>;
  return <div className="grid grid-cols-2 gap-x-3.5 gap-y-6 sm:gap-x-6 sm:gap-y-8 md:grid-cols-3 xl:grid-cols-4">{products.map((product) => <WorkCard key={product.id} product={product} />)}</div>;
}

function ProvenanceStrip() {
  const pillars = [
    ["award", "Handcrafted in Kolhapur", "Sculpted & finished in our studio"],
    ["spark", "Museum-Grade Patina", "Multi-stage bronze & gold detailing"],
    ["shield", "Archival Finishes", "Built for enduring architectural display"],
    ["layers", "Bespoke Commissions", "Tailored dimensions for any space"],
  ];
  return (
    <section aria-label="Atelier standards" className="border-b border-border bg-card">
      <div className="mx-auto grid max-w-[1440px] divide-y divide-border/70 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
        {pillars.map(([icon, title, subtitle]) => (
          <div key={title} className="flex items-center gap-3.5 px-4 py-4 sm:px-7 lg:py-5">
            <span className="grid size-10 shrink-0 place-items-center border border-antique-gold/55 bg-sand/40 text-primary">
              <Icon name={icon} size={18} />
            </span>
            <div className="min-w-0">
              <p className="font-display text-sm font-medium text-foreground">{title}</p>
              <p className="mt-0.5 truncate text-xs text-muted-foreground">{subtitle}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function CollectionsSection({ compact = false }) {
  const { store, navigate } = useRudra();
  const categories = [...store.categories].sort((a, b) => Number(a.order) - Number(b.order));
  return (
    <section className="mx-auto max-w-[1440px] px-4 py-14 sm:px-7 sm:py-20 lg:px-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeading eyebrow="Explore the atelier" title="Collections shaped by history" copy="Discover sculptural tributes, finely finished replicas, and heritage pieces crafted for refined spaces." />
        {compact && <InternalLink to="/collections" className="mb-10 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-antique-gold">View all collections <Icon name="arrow" size={16} /></InternalLink>}
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category, index) => {
          const count = store.products.filter((item) => item.category === category.id).length;
          const featured = index === 0;
          const darkTone = index % 2 === 1;
          const surfaceClass = category.image
            ? "border border-border/70 text-primary-foreground shadow-product"
            : featured
              ? "bg-burgundy-royal border border-antique-gold/55 text-primary-foreground shadow-heritage"
              : darkTone
                ? "bg-charcoal border border-antique-gold/35 text-primary-foreground shadow-product"
                : "bg-card border border-border/90 text-foreground shadow-product hover:border-antique-gold";
          const eyebrowClass = category.image || featured || darkTone ? "text-antique-gold" : "text-primary";
          const copyClass = category.image || featured || darkTone ? "text-primary-foreground/82" : "text-muted-foreground";
          const pillClass = category.image || featured || darkTone
            ? "border border-antique-gold/45 bg-charcoal/55 text-primary-foreground"
            : "border border-antique-gold/55 bg-sand/50 text-foreground";
          return (
            <button
              key={category.id}
              type="button"
              onClick={() => navigate(`/portfolio?category=${encodeURIComponent(category.id)}`)}
              className={`heritage-card group relative flex min-h-[250px] flex-col justify-between overflow-hidden p-6 text-left sm:min-h-[280px] sm:p-7 ${featured ? "lg:col-span-2 lg:row-span-2 lg:min-h-[576px]" : ""} ${surfaceClass}`}
            >
              {category.image && (
                <>
                  <StoreImage src={category.image} alt={category.name} loading="lazy" className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <span className="absolute inset-0 bg-gradient-to-t from-charcoal/95 via-charcoal/65 to-charcoal/20" />
                </>
              )}
              <span className="pointer-events-none absolute inset-3 border border-antique-gold/25 transition-colors duration-300 group-hover:border-antique-gold/70" aria-hidden="true" />
              <span className="relative z-10 flex w-full items-center justify-between gap-3">
                <span className={`grid size-10 place-items-center border border-antique-gold/50 ${category.image || featured || darkTone ? "bg-charcoal/40 text-antique-gold" : "bg-sand/55 text-primary"}`}>
                  <Icon name={category.icon || "award"} size={18} />
                </span>
                <span className={`px-2.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.16em] ${pillClass}`}>
                  {count > 0 ? `${count} ${count === 1 ? "Work" : "Works"}` : "Curated"}
                </span>
              </span>
              <span className="relative z-10 mt-8 block">
                <span className={`mb-2 block text-[10px] font-semibold uppercase tracking-[0.18em] ${eyebrowClass}`}>
                  Collection {String(index + 1).padStart(2, "0")}
                </span>
                <span className={`block max-w-md font-display leading-tight ${featured ? "text-3xl sm:text-4xl" : "text-2xl sm:text-[26px]"}`}>{category.name}</span>
                <span className={`mt-2.5 block max-w-md text-xs leading-6 sm:text-[13px] ${copyClass}`}>{category.description}</span>
                <span className={`mt-5 inline-flex items-center gap-2 text-xs font-semibold transition-transform duration-300 group-hover:translate-x-1 ${eyebrowClass}`}>
                  Explore collection <Icon name="arrow" size={14} />
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}

function StorySection({ compact = false }) {
  const { store, navigate } = useRudra();
  return (
    <section className="border-y border-border/70 bg-sand/45">
      <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-4 py-14 sm:px-7 sm:py-20 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16 lg:px-10">
        <div className="relative min-h-[320px] overflow-hidden border border-antique-gold/40 shadow-heritage sm:min-h-[450px]">
          <StoreImage src={RUDRA_IMAGES.artisanCraft} alt="An artisan finishing a handcrafted Maratha sculpture" loading="lazy" className="absolute inset-0 size-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/15 to-transparent" />
          <div className="absolute inset-x-4 bottom-4 flex items-end justify-between border border-antique-gold/35 bg-charcoal/75 p-4 text-primary-foreground backdrop-blur-xs sm:inset-x-6 sm:bottom-6 sm:p-5">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-antique-gold">Kolhapur Atelier</p>
              <span className="mt-1 block font-display text-xl sm:text-2xl">Led by {store.settings.owner}</span>
            </div>
            <span className="grid size-11 shrink-0 place-items-center border border-antique-gold/70 bg-primary/40"><Icon name="spark" size={20} className="text-antique-gold" /></span>
          </div>
        </div>
        <div className="max-w-xl">
          <SectionHeading eyebrow="A living tradition" title={store.homepage.storyHeading} copy={store.homepage.storyText} />
          <p className="border-l-2 border-antique-gold pl-4 text-sm leading-7 text-muted-foreground">Each piece begins with historical research and reverence, shaped through patient artistry and hand-applied patina finishes in Kolhapur, Maharashtra.</p>
          <div className="mt-7 grid grid-cols-3 gap-4 border-y border-border/80 py-5">
            <div><p className="font-display text-xl text-primary sm:text-2xl">100%</p><p className="mt-1 text-[11px] text-muted-foreground">Hand-finished detail</p></div>
            <div><p className="font-display text-xl text-primary sm:text-2xl">Custom</p><p className="mt-1 text-[11px] text-muted-foreground">Scale & patina options</p></div>
            <div><p className="font-display text-xl text-primary sm:text-2xl">Pan-India</p><p className="mt-1 text-[11px] text-muted-foreground">Atelier coordination</p></div>
          </div>
          {!compact && <Button onClick={() => navigate("/about")} className="mt-7">Our story <Icon name="arrow" size={16} /></Button>}
          {compact && <Button variant="outline" onClick={() => navigate("/about")} className="mt-7">Discover our craft <Icon name="arrow" size={16} /></Button>}
        </div>
      </div>
    </section>
  );
}

function CraftsmanshipSection() {
  const { store } = useRudra();
  return (
    <section className="mx-auto max-w-[1440px] px-4 py-14 sm:px-7 sm:py-20 lg:px-10">
      <SectionHeading eyebrow="Why Rudra Arts" title="Details shaped by discipline" copy="From initial sculpting to final bronze patination, every creation is treated as a tribute worth keeping." />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {store.homepage.craftFeatures.map((feature, index) => (
          <div key={`${feature}-${index}`} className="heritage-card relative border border-border/80 border-t-2 border-t-antique-gold bg-card p-6 shadow-product sm:p-7">
            <div className="flex items-center justify-between">
              <span className="font-display text-2xl text-antique-gold">{String(index + 1).padStart(2, "0")}</span>
              <span className="grid size-9 place-items-center border border-border bg-sand/40 text-primary"><Icon name="spark" size={16} /></span>
            </div>
            <h3 className="mt-6 font-display text-xl leading-snug text-foreground">{feature}</h3>
            <p className="mt-2.5 text-sm leading-6 text-muted-foreground">{CRAFT_DESCRIPTIONS[index % CRAFT_DESCRIPTIONS.length]}</p>
          </div>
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
      <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-7 sm:py-20 lg:px-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading light eyebrow="The heritage gallery" title="Atelier archive & discipline" copy="Select any creation to examine craft techniques, finishes, and commission guidance." />
          {compact && <InternalLink to="/gallery" className="mb-10 inline-flex items-center gap-2 text-sm font-semibold text-antique-gold transition-colors hover:text-primary-foreground">Enter the gallery <Icon name="arrow" size={16} /></InternalLink>}
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {entries.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxItem(item)}
              aria-label={`Inspect ${item.title}`}
              className={`group flex w-full overflow-hidden border border-primary-foreground/20 bg-charcoal p-2 transition-colors duration-300 hover:border-antique-gold/75 ${index === 0 && !compact ? "min-h-[260px] lg:col-span-2 lg:row-span-2 lg:min-h-[536px]" : "aspect-[4/3]"}`}
            >
              <span className="relative flex-1 overflow-hidden bg-charcoal">
                {item.image ? (
                  <StoreImage src={item.image} alt={item.title} loading="lazy" className="size-full object-cover transition-transform duration-700 group-hover:scale-105" />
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
          ))}
        </div>
      </div>
    </section>
  );
}

function CustomOrderSection() {
  const { store, openInquiry } = useRudra();
  return (
    <section className="bg-burgundy-royal relative overflow-hidden text-primary-foreground">
      <div className="pointer-events-none absolute inset-3 hidden border border-antique-gold/25 sm:block lg:inset-5" aria-hidden="true" />
      <div className="relative mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-7 px-4 py-14 sm:px-7 sm:py-16 lg:flex-row lg:items-center lg:px-12">
        <div className="max-w-2xl">
          <p className="mb-3 flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-antique-gold">
            <span className="h-px w-6 bg-antique-gold" aria-hidden="true" />Made for your space
          </p>
          <h2 className="font-display text-3xl leading-tight sm:text-4xl">Bring your heritage vision to life</h2>
          <p className="mt-4 max-w-xl text-sm leading-7 text-primary-foreground/82">From bespoke sculptures to large-scale institutional and architectural heritage installations, our Kolhapur studio crafts heirloom works tailored to your brief.</p>
        </div>
        <Button variant="outlineGold" className="shrink-0" onClick={() => openInquiry("Custom heritage commission")}>Request a custom commission <Icon name="arrow" size={16} /></Button>
        <span className="sr-only">{store.settings.businessName}</span>
      </div>
    </section>
  );
}

function TestimonialsSection({ compact = false }) {
  const { store, openReview } = useRudra();
  const reviews = store.testimonials.filter((item) => item.approved);
  const visibleReviews = compact ? reviews.slice(0, 3) : reviews;
  return (
    <section className="mx-auto max-w-[1440px] px-4 py-14 sm:px-7 sm:py-20 lg:px-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeading eyebrow="In their spaces & institutions" title="Patron & collector reflections" copy="Thoughtful works, sculpted to be passed on and remembered." />
        <div className="mb-10 flex flex-wrap items-center gap-4">
          <Button variant="outline" size="small" onClick={openReview}><Icon name="star" size={14} /> Write a review</Button>
          {compact && <InternalLink to="/testimonials" className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-antique-gold">View all testimonials <Icon name="arrow" size={16} /></InternalLink>}
        </div>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {visibleReviews.map((review) => (
          <figure key={review.id} className="heritage-card relative flex flex-col justify-between border border-border/80 border-t-2 border-t-antique-gold bg-card p-6 shadow-product sm:p-7">
            <div>
              <div className="flex items-center justify-between gap-2">
                <div aria-label={`${review.rating} out of 5 stars`} className="flex gap-1 text-antique-gold">{Array.from({ length: review.rating }, (_, index) => <Icon key={index} name="star" size={14} />)}</div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-primary/75">Verified Patron</span>
              </div>
              <blockquote className="mt-4 font-display text-lg leading-7 text-foreground">“{review.text}”</blockquote>
            </div>
            <figcaption className="mt-6 border-t border-border/70 pt-4 text-xs font-semibold uppercase tracking-[0.12em] text-foreground">{review.name}<span className="mt-1 block font-normal normal-case tracking-normal text-muted-foreground">{review.product}</span></figcaption>
          </figure>
        ))}
        {visibleReviews.length === 0 && <p className="text-sm text-muted-foreground">Patron reflections will be shared here soon.</p>}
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
    <section className="border-y border-border bg-sand/50">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-4 py-14 sm:px-7 lg:flex-row lg:items-center lg:justify-between lg:px-10">
        <div>
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary"><span className="h-px w-5 bg-antique-gold" aria-hidden="true" />Notes from the atelier</p>
          <h2 className="mt-2.5 font-display text-2xl sm:text-3xl">{store.homepage.newsletterHeading || "Studio Journal & Exhibition Notes"}</h2>
          <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">{store.homepage.newsletterText || "Stay informed about upcoming works, historical monographs, and private studio commissions from Kolhapur."}</p>
        </div>
        <div className="w-full max-w-lg">
          <form noValidate className="flex flex-col gap-2 sm:flex-row" onSubmit={handleSubmit}>
            <label className="sr-only" htmlFor="newsletter-email">Email address</label>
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
              className="min-h-12 min-w-0 flex-1 border border-input bg-card px-4 text-sm outline-none transition-colors focus:border-primary"
              disabled={subscribed}
            />
            <Button type="submit" disabled={subscribed}>{subscribed ? "You're on the list" : "Subscribe"}</Button>
          </form>
          {error && <p role="alert" className="mt-2 text-xs text-destructive">{error}</p>}
          {subscribed && <p role="status" className="mt-2 text-sm text-primary">Thank you for subscribing. We’ll share updates from the atelier.</p>}
        </div>
      </div>
    </section>
  );
}

function HomePage() {
  const { store, navigate } = useRudra();
  const sections = {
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
      <section className="relative isolate min-h-[600px] overflow-hidden bg-charcoal text-primary-foreground sm:min-h-[680px] lg:min-h-[740px]">
        <StoreImage src={store.banner.image} alt="Antique-finish Maratha heritage sculpture in a traditional setting" className="animate-slow-zoom absolute inset-0 size-full object-cover object-center" fetchPriority="high" />
        <div className="hero-overlay absolute inset-0" />
        <div className="hero-vignette absolute inset-0" />
        <div className="pointer-events-none absolute inset-4 hidden border border-antique-gold/25 sm:block lg:inset-6" aria-hidden="true" />
        <div className="relative mx-auto flex min-h-[600px] max-w-[1440px] items-center px-4 py-16 sm:min-h-[680px] sm:px-7 lg:min-h-[740px] lg:px-10">
          <div className="animate-fade-up max-w-2xl py-10">
            <p className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-antique-gold"><span className="h-px w-8 bg-antique-gold/85" aria-hidden="true" />{store.banner.eyebrow}</p>
            <h1 className="max-w-2xl font-display text-4xl leading-[1.06] sm:text-6xl">{store.banner.heading}</h1>
            <p className="mt-6 max-w-xl text-sm leading-7 text-primary-foreground/88 sm:text-base sm:leading-8">{store.banner.subtitle}</p>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <Button variant="gold" onClick={() => navigate(store.banner.ctaLink || "/portfolio")}>{store.banner.ctaText || "Explore Portfolio"}<Icon name="arrow" size={16} /></Button>
              <Button variant="outlineLight" onClick={() => navigate(store.banner.secondaryLink || "/about")}>{store.banner.secondaryText || "Discover Our Craft"}</Button>
            </div>
            <p className="mt-12 flex flex-wrap items-center gap-3 text-[10px] font-medium uppercase tracking-[0.18em] text-primary-foreground/75"><span className="h-px w-10 bg-antique-gold" />Kolhapur, Maharashtra · Handcrafted Legacy · Custom Commissions</p>
          </div>
        </div>
      </section>
      <ProvenanceStrip />
      {order.filter((key) => visibility[key] !== false && sections[key]).map((key) => sections[key])}
      <div className="sr-only">{navigate ? "Rudra Arts And Handicrafts" : ""}</div>
    </>
  );
}

function SignatureWorksSection() {
  const { store, navigate } = useRudra();
  const featured = store.products.filter((item) => item.featured);
  const works = (featured.length >= 4 ? featured : store.products).slice(0, 4);
  return (
    <section className="bg-sand/35">
      <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-7 sm:py-20 lg:px-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading eyebrow="Chosen with care" title="Signature creations" copy="A curated showcase of sculptures, architectural replicas, and heritage keepsakes crafted for discerning spaces." />
          <Button variant="outline" className="mb-10" onClick={() => navigate("/portfolio")}>View full portfolio <Icon name="arrow" size={16} /></Button>
        </div>
        <WorksGrid products={works} />
      </div>
    </section>
  );
}

function CollectionPage() {
  return <><PageBanner eyebrow="Explore the atelier" title="Heritage collections" copy="Explore a considered range of Maratha-inspired sculptures, historical replicas, and bespoke commissions." /><CollectionsSection /></>;
}

function TestimonialsPage() {
  return (
    <>
      <PageBanner eyebrow="Client reflections" title="Testimonials" copy="Reflections from private collectors, families, architects, and cultural institutions across India." />
      <TestimonialsSection />
      <CustomOrderSection />
    </>
  );
}

function PageBanner({ eyebrow, title, copy }) {
  return (
    <section className="relative border-b border-border bg-sand/50">
      <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-7 sm:py-16 lg:px-10">
        <p className="mb-3 flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-primary"><span className="h-px w-6 bg-antique-gold" aria-hidden="true" />{eyebrow}</p>
        <h1 className="font-display text-4xl leading-tight sm:text-5xl">{title}</h1>
        {copy && <p className="mt-4 max-w-2xl text-sm leading-7 text-muted-foreground">{copy}</p>}
      </div>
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
      const searchMatch = `${product.name} ${product.description} ${product.material || ""} ${product.category}`.toLowerCase().includes(search.trim().toLowerCase());
      return categoryMatch && searchMatch;
    });
    if (sort === "newest") result = [...result].sort((a, b) => String(b.created).localeCompare(String(a.created)));
    else if (sort === "alpha") result = [...result].sort((a, b) => a.name.localeCompare(b.name));
    else if (sort === "curated") result = [...result].sort((a, b) => Number(b.popularity || 0) - Number(a.popularity || 0));
    return result;
  }, [store.products, category, search, sort]);

  return (
    <>
      <PageBanner eyebrow="The Rudra Archive" title="Handcrafted portfolio" copy="Discover statues, fort dioramas, ceremonial armoury, and carved heritage murals sculpted in Kolhapur." />
      <main className="mx-auto max-w-[1440px] px-4 py-10 sm:px-7 sm:py-14 lg:px-10">
        <div className="mb-5 flex flex-wrap gap-2" role="group" aria-label="Quick collection filters">
          <button type="button" onClick={() => { setCategory("all"); setLimit(8); }} className={`border px-3.5 py-2 text-xs font-semibold transition-all duration-200 ${category === "all" ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-foreground hover:border-antique-gold hover:text-primary"}`}>
            All works
          </button>
          {categories.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => { setCategory(item.id); setLimit(8); }}
              className={`border px-3.5 py-2 text-xs font-semibold transition-all duration-200 ${category === item.id ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-foreground hover:border-antique-gold hover:text-primary"}`}
            >
              {item.shortName || item.name}
            </button>
          ))}
        </div>

        <div className="mb-8 grid gap-3 border border-border/80 bg-card p-4 shadow-product sm:grid-cols-2 lg:grid-cols-[1fr_0.85fr_0.75fr]">
          <label className="block text-xs font-semibold text-muted-foreground">Search works
            <span className="mt-1 flex min-h-11 items-center gap-2 border border-input bg-background px-3"><Icon name="search" size={16} /><input aria-label="Search works" value={search} onChange={(event) => { setSearch(event.target.value); setLimit(8); }} placeholder="Search by title, material, or theme" className="min-w-0 flex-1 bg-transparent text-sm text-foreground outline-none" /></span>
          </label>
          <label className="block text-xs font-semibold text-muted-foreground">Collection
            <select aria-label="Filter by collection" value={category} onChange={(event) => { setCategory(event.target.value); setLimit(8); }} className="mt-1 min-h-11 w-full border border-input bg-background px-3 text-sm text-foreground"><option value="all">All collections</option>{categories.map((item) => <option key={item.id} value={item.id}>{item.shortName || item.name}</option>)}</select>
          </label>
          <label className="block text-xs font-semibold text-muted-foreground">Order by
            <select aria-label="Sort portfolio works" value={sort} onChange={(event) => setSort(event.target.value)} className="mt-1 min-h-11 w-full border border-input bg-background px-3 text-sm text-foreground"><option value="curated">Curated spotlight</option><option value="newest">Newest editions</option><option value="alpha">Title: A–Z</option></select>
          </label>
        </div>
        <div className="mb-5 flex items-center justify-between gap-3"><p className="text-sm text-muted-foreground">{matchingWorks.length} works</p><button type="button" onClick={() => { setSearch(""); setCategory("all"); setSort("curated"); setLimit(8); }} className="text-xs font-semibold text-primary hover:underline">Clear filters</button></div>
        <WorksGrid products={matchingWorks.slice(0, limit)} />
        {matchingWorks.length > limit && <div className="mt-10 text-center"><Button variant="outline" onClick={() => setLimit((current) => current + 8)}>Load more works</Button></div>}
      </main>
    </>
  );
}

function GalleryPage() {
  const { store, setLightboxItem } = useRudra();
  return (
    <>
      <PageBanner eyebrow="From our studio" title="Heritage gallery" copy="Visual studies and process moments from our Kolhapur sculpture and heritage studio." />
      <main className="mx-auto max-w-[1440px] px-4 py-10 sm:px-7 sm:py-14 lg:px-10">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {store.gallery.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxItem(item)}
              aria-label={`Inspect ${item.title}`}
              className={`heritage-card group flex w-full overflow-hidden border border-border/80 bg-card p-2.5 shadow-product ${index === 0 ? "min-h-[280px] lg:col-span-2 lg:row-span-2 lg:min-h-[420px]" : "aspect-[4/3]"}`}
            >
              <span className="relative flex-1 overflow-hidden bg-muted">
                {item.image ? (
                  <StoreImage src={item.image} alt={item.title} loading="lazy" className="size-full object-cover transition-transform duration-700 group-hover:scale-105" />
                ) : (
                  <span className="flex size-full min-h-[210px] flex-col justify-between bg-charcoal p-6 text-left text-primary-foreground">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-antique-gold">Folio {String(index + 1).padStart(2, "0")}</span>
                    <span className="font-display text-2xl">{item.title}</span>
                  </span>
                )}
              </span>
            </button>
          ))}
        </div>
      </main>
    </>
  );
}

function AboutPage() {
  const { store, navigate } = useRudra();
  return (
    <>
      <PageBanner eyebrow="Our story" title="Crafted in Kolhapur, inspired by a legacy" copy={store.homepage.storyText} />
      <StorySection />
      <main className="mx-auto max-w-[1440px] px-4 py-14 sm:px-7 sm:py-20 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1fr] lg:gap-20">
          <div><p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">The work we do</p><h2 className="mt-3 font-display text-3xl">Heritage art with a place in the present</h2></div>
          <div className="space-y-5 text-sm leading-7 text-muted-foreground"><p>{store.settings.businessName} designs and crafts museum-grade Chhatrapati Shivaji Maharaj statues, historical replicas, traditional Maratha weaponry studies, mural frames, and customized heritage decor.</p><p>Founded by {store.settings.owner}, our Kolhapur studio brings together a deep respect for India's history and a careful eye for architectural and heirloom commissions.</p><p>Every commission is approached with care—from the first conversation about scale and finish to the final details that make a work belong in its setting.</p><Button onClick={() => navigate("/contact")}>Speak with our studio <Icon name="arrow" size={16} /></Button></div>
        </div>
      </main>
      <CraftsmanshipSection />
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
  if (sent) return <div role="status" className="border border-antique-gold bg-sand/50 p-6"><p className="font-display text-2xl">Thank you for reaching out.</p><p className="mt-2 text-sm leading-6 text-muted-foreground">Our Kolhapur studio has received your message and will be in touch.</p><div className="mt-5 flex flex-wrap gap-2"><Button variant="outline" onClick={() => setSent(false)}>Send another message</Button>{onClose && <Button variant="ghost" onClick={onClose}>Close</Button>}</div></div>;
  return (
    <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
      {showTypeTabs && (
        <div className="flex flex-wrap gap-2 sm:col-span-2" role="group" aria-label="Inquiry type">
          {inquiryTypes.map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setSelectedSubject(type)}
              className={`border px-3 py-1.5 text-xs font-semibold transition-colors ${selectedSubject === type ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background text-foreground hover:border-antique-gold"}`}
            >
              {type}
            </button>
          ))}
        </div>
      )}
      <label className="text-xs font-semibold">Your name<input required name="name" autoComplete="name" className="mt-1.5 min-h-11 w-full border border-input bg-background px-3 text-sm font-normal" /></label>
      <label className="text-xs font-semibold">Email address<input required type="email" name="email" autoComplete="email" className="mt-1.5 min-h-11 w-full border border-input bg-background px-3 text-sm font-normal" /></label>
      <label className="text-xs font-semibold">Phone number<input required type="tel" name="phone" autoComplete="tel" className="mt-1.5 min-h-11 w-full border border-input bg-background px-3 text-sm font-normal" /></label>
      <label className="text-xs font-semibold">Subject / Creation<input required name="subject" value={selectedSubject} onChange={(event) => setSelectedSubject(event.target.value)} className="mt-1.5 min-h-11 w-full border border-input bg-background px-3 text-sm font-normal" /></label>
      <label className="text-xs font-semibold sm:col-span-2">How can we help?<textarea required name="message" rows="4" className="mt-1.5 w-full border border-input bg-background px-3 py-3 text-sm font-normal" /></label>
      <div className="sm:col-span-2"><Button type="submit">Send enquiry <Icon name="arrow" size={16} /></Button></div>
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
      <PageBanner eyebrow="Talk with our studio" title="Contact Rudra Arts" copy="Whether you have a question about a work in our portfolio or a vision for a custom commission, our team would be glad to hear from you." />
      <main className="mx-auto grid max-w-[1440px] gap-10 px-4 py-10 sm:px-7 sm:py-14 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16 lg:px-10">
        <aside className="space-y-6">
          <div className="border border-border/80 bg-card p-6 shadow-product">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-primary">Visit or call</p>
            <h2 className="mt-3 font-display text-2xl">{store.settings.businessName}</h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">{store.settings.address}</p>
            <div className="mt-5 space-y-3 border-t border-border pt-5">
              <a href={telUrl} className="flex items-center gap-3 text-sm hover:text-primary"><Icon name="phone" size={17} className="text-antique-gold" />{store.settings.phone}</a>
              <a href={whatsappUrl} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-sm hover:text-primary"><Icon name="whatsapp" size={17} className="text-[#25d366]" />Chat on WhatsApp</a>
              <a href={`mailto:${store.settings.email}`} className="flex items-center gap-3 break-all text-sm hover:text-primary"><Icon name="mail" size={17} className="text-antique-gold" />{store.settings.email}</a>
            </div>
            <p className="mt-5 border-t border-border pt-4 text-xs text-muted-foreground">{store.settings.businessHours}</p>
          </div>
        </aside>
        <section className="border border-border/80 bg-card p-5 shadow-product sm:p-8"><p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-primary">Send us a message</p><h2 className="mb-6 font-display text-2xl">Start a conversation</h2><InquiryForm key={subject} subject={subject} showTypeTabs /></section>
      </main>
    </>
  );
}

function WorkDetailPage({ product }) {
  const { store, navigate, openInquiry } = useRudra();
  const [image, setImage] = useState(product?.image || "");
  if (!product) return <EmptyState title="This creation is not available" actionLabel="Return to portfolio" action={() => navigate("/portfolio")} />;
  const sameCategory = store.products.filter((item) => item.id !== product.id && item.category === product.category).slice(0, 4);
  const related = sameCategory.length > 0 ? sameCategory : store.products.filter((item) => item.id !== product.id && item.featured).slice(0, 4);
  const images = Array.from(new Set((product.images?.length ? product.images : [product.image]).filter(Boolean)));
  const { whatsappUrl } = buildContactLinks(store.settings, `Namaskar! I would like to enquire about "${product.name}" from your portfolio.`);
  return (
    <>
      <main className="mx-auto max-w-[1440px] px-4 py-8 sm:px-7 sm:py-12 lg:px-10">
        <p className="mb-7 text-xs text-muted-foreground"><InternalLink to="/portfolio" className="hover:text-primary">Portfolio</InternalLink><span className="px-2">/</span>{product.name}</p>
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-14">
          <div className={`grid gap-3 lg:sticky lg:top-24 lg:h-fit ${images.length > 1 ? "sm:grid-cols-[76px_1fr]" : ""}`}>
            {images.length > 1 && <div className="order-2 flex gap-2 overflow-auto sm:order-1 sm:flex-col">{images.map((src, index) => <button key={`${src}-${index}`} type="button" onClick={() => setImage(src)} aria-label={`View creation image ${index + 1}`} className={`size-[68px] shrink-0 overflow-hidden border transition-all duration-300 ${image === src ? "border-primary ring-1 ring-antique-gold/60" : "border-border hover:border-antique-gold"}`}><StoreImage src={src} alt="" className="size-full object-cover" /></button>)}</div>}
            <div className={`image-lift aspect-square overflow-hidden border border-border/80 bg-sand/30 shadow-heritage ${images.length > 1 ? "order-1 sm:order-2" : ""}`}><StoreImage src={image || product.image} alt={product.name} className="size-full object-cover" /></div>
          </div>
          <div className="py-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">{store.categories.find((item) => item.id === product.category)?.name || "Heritage collection"}</p>
              <span className="border border-antique-gold/60 bg-sand/40 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-foreground">Commission & Custom Scales</span>
            </div>
            <h1 className="mt-3 font-display text-3xl leading-tight sm:text-4xl">{product.name}</h1>
            <p className="mt-5 text-sm leading-7 text-muted-foreground">{product.description}</p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Button variant="primary" onClick={() => openInquiry(product.name)}><Icon name="message" size={16} />Enquire about this work</Button>
              <Button variant="outline" onClick={() => navigate(`/portfolio?category=${encodeURIComponent(product.category)}`)}>Explore collection <Icon name="arrow" size={16} /></Button>
            </div>
            <div className="mt-6 grid gap-3 border border-border/80 bg-sand/35 p-4 text-xs sm:grid-cols-2">
              <p className="flex items-center gap-2 text-foreground"><Icon name="shield" size={15} className="shrink-0 text-primary" />Bespoke dimensions available</p>
              <p className="flex items-center gap-2 text-foreground"><Icon name="award" size={15} className="shrink-0 text-primary" />Hand-finished in Kolhapur</p>
            </div>
            <div className="mt-8 border-t border-border pt-5">
              <h2 className="font-display text-xl">Work specifications</h2>
              <dl className="mt-4 grid grid-cols-[115px_1fr] gap-x-4 gap-y-3 text-sm"><dt className="text-muted-foreground">Material</dt><dd>{product.material || "Made to brief"}</dd><dt className="text-muted-foreground">Dimensions</dt><dd>{product.dimensions || "Made to order"}</dd><dt className="text-muted-foreground">Weight</dt><dd>{product.weight || "Varies by commission"}</dd><dt className="text-muted-foreground">Craft Notes</dt><dd>{product.specifications || "Hand-finished by our artisans."}</dd></dl>
            </div>
            <a href={whatsappUrl} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 text-xs font-semibold text-primary hover:underline">
              <Icon name="whatsapp" size={16} className="text-[#25d366]" />Have a question? Ask our studio on WhatsApp
            </a>
          </div>
        </div>
      </main>
      {related.length > 0 && <section className="border-t border-border/70 bg-sand/35"><div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-7 lg:px-10"><SectionHeading eyebrow="Continue exploring" title="Related works" /><WorksGrid products={related} /></div></section>}
    </>
  );
}

function EmptyState({ title, actionLabel, action, secondaryTo, secondaryLabel }) {
  return <div className="mx-auto flex min-h-[55vh] max-w-xl flex-col items-center justify-center px-4 py-14 text-center"><span className="grid size-14 place-items-center border border-antique-gold bg-card text-primary shadow-product"><Icon name="crest" size={26} /></span><h1 className="mt-5 font-display text-3xl">{title}</h1><p className="mt-3 text-sm leading-6 text-muted-foreground">Explore our handcrafted portfolio or speak directly with our Kolhapur studio.</p><div className="mt-6 flex flex-wrap justify-center gap-3">{action && <Button onClick={action}>{actionLabel || "Continue"}</Button>}{secondaryTo && <InternalLink to={secondaryTo} className="inline-flex min-h-11 items-center border border-primary px-5 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground">{secondaryLabel}</InternalLink>}</div></div>;
}

function buildContactLinks(settings = {}, customMessage = "Namaskar! I would like to enquire about Rudra Arts And Handicrafts creations.") {
  const phoneRaw = String(settings.phone || "8400456555").trim();
  const phoneDigits = phoneRaw.replace(/\D/g, "");
  const whatsappSource = String(settings.whatsapp || phoneDigits || "918400456555").replace(/\D/g, "");
  const whatsappDigits = whatsappSource.length === 10 ? `91${whatsappSource}` : whatsappSource;
  const instagramUrl = String(settings.instagram || "").trim() || "https://www.instagram.com/rudra_arts.kolhapur/";
  const facebookUrl = String(settings.facebook || "").trim();
  const whatsappUrl = `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(customMessage)}`;
  const telUrl = `tel:${phoneDigits.length === 10 ? `+91${phoneDigits}` : phoneRaw}`;
  return { phoneRaw, instagramUrl, facebookUrl, whatsappUrl, telUrl };
}

function StoreFooter() {
  const { store, navigate } = useRudra();
  const links = [["/portfolio", "Portfolio"], ["/collections", "Collections"], ["/gallery", "Heritage gallery"], ["/testimonials", "Testimonials"], ["/about", "Our story"], ["/contact", "Contact us"]];
  const categories = [...store.categories].sort((a, b) => Number(a.order) - Number(b.order)).slice(0, 6);
  const { phoneRaw, instagramUrl, facebookUrl, whatsappUrl, telUrl } = buildContactLinks(store.settings);

  return (
    <footer className="bg-charcoal text-primary-foreground">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-4 py-14 sm:px-7 md:grid-cols-2 lg:grid-cols-[1.35fr_0.75fr_0.85fr_1.15fr] lg:px-10">
        <div>
          <div className="flex items-center gap-3"><span className="grid size-11 place-items-center border border-antique-gold"><Icon name="crest" size={24} className="text-antique-gold" /></span><div><p className="font-display text-lg">Rudra Arts</p><p className="text-[10px] tracking-[0.16em] text-primary-foreground/65">AND HANDICRAFTS</p></div></div>
          <p className="mt-5 max-w-sm text-sm leading-6 text-primary-foreground/75">{store.settings.footerDescription}</p>
          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <a href={instagramUrl} target="_blank" rel="noreferrer" aria-label="Instagram" title="Instagram" className="fab fab-ig !h-10 !w-10">
              <Icon name="instagram" size={18} />
            </a>
            <a href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="WhatsApp" title="WhatsApp" className="fab fab-wa !h-10 !w-10">
              <Icon name="whatsapp" size={18} />
            </a>
            <a href={telUrl} aria-label={`Call studio at ${phoneRaw}`} title={`Call ${phoneRaw}`} className="fab fab-call !h-10 !w-10">
              <Icon name="phoneFill" size={17} />
            </a>
            {facebookUrl && (
              <a href={facebookUrl} target="_blank" rel="noreferrer" aria-label="Facebook" title="Facebook" className="fab fab-fb !h-10 !w-10">
                <Icon name="facebook" size={18} />
              </a>
            )}
          </div>
        </div>
        <div><h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-antique-gold">Explore</h2><nav className="mt-4 grid gap-3">{links.map(([to, label]) => <InternalLink key={to} to={to} className="text-sm text-primary-foreground/75 transition hover:text-antique-gold">{label}</InternalLink>)}</nav></div>
        <div><h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-antique-gold">Collections</h2><nav className="mt-4 grid gap-3">{categories.map((cat) => <InternalLink key={cat.id} to={`/portfolio?category=${encodeURIComponent(cat.id)}`} className="text-sm text-primary-foreground/75 transition hover:text-antique-gold">{cat.shortName || cat.name}</InternalLink>)}</nav></div>
        <div><h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-antique-gold">Visit our studio</h2><address className="mt-4 space-y-3 not-italic text-sm leading-6 text-primary-foreground/75"><p>{store.settings.address}</p><a className="block hover:text-antique-gold" href={telUrl}>{store.settings.phone}</a><a className="block break-all hover:text-antique-gold" href={`mailto:${store.settings.email}`}>{store.settings.email}</a></address></div>
      </div>
      <div className="border-t border-primary-foreground/15"><div className="mx-auto flex max-w-[1440px] flex-col gap-3 px-4 py-4 text-[10px] text-primary-foreground/55 sm:flex-row sm:items-center sm:justify-between sm:px-7 lg:px-10"><p>{store.settings.copyright}</p><button type="button" onClick={() => navigate("/admin/login")} className="w-fit text-primary-foreground/55 underline-offset-2 hover:text-antique-gold hover:underline">Studio login</button></div></div>
    </footer>
  );
}

function GalleryLightbox() {
  const { store, lightboxItem, setLightboxItem, navigate, openInquiry } = useRudra();
  const entries = store.gallery;
  const activeIndex = lightboxItem ? entries.findIndex((entry) => entry.id === lightboxItem.id) : -1;

  useEffect(() => {
    if (!lightboxItem) return undefined;
    function onKeyDown(event) {
      if (event.key === "Escape") setLightboxItem(null);
      if (event.key === "ArrowRight" && entries.length > 1) {
        setLightboxItem(entries[(activeIndex + 1) % entries.length]);
      }
      if (event.key === "ArrowLeft" && entries.length > 1) {
        setLightboxItem(entries[(activeIndex - 1 + entries.length) % entries.length]);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxItem, activeIndex, entries, setLightboxItem]);

  if (!lightboxItem) return null;

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-charcoal/90 p-4 backdrop-blur-xs" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setLightboxItem(null); }}>
      <section role="dialog" aria-modal="true" aria-labelledby="lightbox-title" className="animate-modal-in relative grid max-h-[92vh] w-full max-w-4xl overflow-auto border border-antique-gold/50 bg-charcoal text-primary-foreground shadow-heritage md:grid-cols-[1.25fr_0.75fr]">
        <button type="button" aria-label="Close gallery view" onClick={() => setLightboxItem(null)} className="absolute right-3 top-3 z-10 grid size-10 place-items-center border border-antique-gold/50 bg-charcoal/85 text-primary-foreground transition-colors hover:border-antique-gold hover:text-antique-gold"><Icon name="close" /></button>
        <div className="relative aspect-square bg-burgundy-royal md:aspect-auto md:min-h-[420px]">
          {lightboxItem.image ? (
            <StoreImage src={lightboxItem.image} alt={lightboxItem.title} className="size-full object-cover" />
          ) : (
            <div className="relative flex size-full flex-col justify-between px-14 py-8 text-primary-foreground sm:px-16 sm:py-10">
              <span className="pointer-events-none absolute inset-4 border border-antique-gold/35" aria-hidden="true" />
              <div className="relative z-10 flex items-center justify-between">
                <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-antique-gold">Kolhapur Archive Plate</span>
                <span className="grid size-10 place-items-center border border-antique-gold/55 bg-charcoal/40 text-antique-gold"><Icon name="award" size={18} /></span>
              </div>
              <div className="relative z-10 my-auto py-8">
                <p className="text-xs uppercase tracking-[0.18em] text-antique-gold">{lightboxItem.tag}</p>
                <p className="mt-3 font-display text-3xl leading-snug sm:text-4xl">{lightboxItem.title}</p>
                {lightboxItem.medium && <p className="mt-4 border-l-2 border-antique-gold pl-4 text-sm leading-6 text-primary-foreground/85">{lightboxItem.medium}</p>}
              </div>
              <p className="relative z-10 text-[10px] uppercase tracking-[0.2em] text-primary-foreground/65">Rudra Arts And Handicrafts · Kolhapur</p>
            </div>
          )}
          {entries.length > 1 && (
            <div className="absolute inset-x-3 top-1/2 z-20 flex -translate-y-1/2 justify-between">
              <button type="button" aria-label="Previous gallery piece" onClick={() => setLightboxItem(entries[(activeIndex - 1 + entries.length) % entries.length])} className="grid size-10 place-items-center rounded-full border border-antique-gold/60 bg-charcoal/80 text-primary-foreground hover:bg-primary"><Icon name="chevronLeft" size={18} /></button>
              <button type="button" aria-label="Next gallery piece" onClick={() => setLightboxItem(entries[(activeIndex + 1) % entries.length])} className="grid size-10 place-items-center rounded-full border border-antique-gold/60 bg-charcoal/80 text-primary-foreground hover:bg-primary"><Icon name="chevron" size={18} /></button>
            </div>
          )}
        </div>
        <div className="flex flex-col justify-between p-6 sm:p-8">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-antique-gold">{lightboxItem.tag} · {String(activeIndex + 1).padStart(2, "0")} / {String(entries.length).padStart(2, "0")}</p>
            <h2 id="lightbox-title" className="mt-3 font-display text-2xl sm:text-3xl">{lightboxItem.title}</h2>
            <p className="mt-4 text-sm leading-7 text-primary-foreground/80">Handcrafted in our Kolhapur studio. Available in custom scales and museum-grade antique patina finishes for homes, offices, and public institutions.</p>
          </div>
          <div className="mt-8 space-y-2.5">
            <Button variant="gold" className="w-full" onClick={() => openInquiry(`Commission similar to ${lightboxItem.title}`)}>Enquire about a similar piece <Icon name="arrow" size={16} /></Button>
            <Button variant="outlineLight" className="w-full" onClick={() => { setLightboxItem(null); navigate("/portfolio"); }}>Explore portfolio</Button>
          </div>
        </div>
      </section>
    </div>
  );
}

function QuickViewModal() {
  const { quickProduct, setQuickProduct, navigate, openInquiry } = useRudra();
  if (!quickProduct) return null;
  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-charcoal/75 p-4 backdrop-blur-xs" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setQuickProduct(null); }}>
      <section role="dialog" aria-modal="true" aria-labelledby="quick-view-title" className="animate-modal-in relative grid max-h-[90vh] w-full max-w-3xl overflow-auto border border-antique-gold/40 bg-background shadow-heritage md:grid-cols-2">
        <button type="button" aria-label="Close quick view" onClick={() => setQuickProduct(null)} className="absolute right-3 top-3 z-10 grid size-10 place-items-center border border-border bg-background/95 transition-colors hover:border-antique-gold hover:text-primary"><Icon name="close" /></button>
        <StoreImage src={quickProduct.image} alt={quickProduct.name} className="aspect-square size-full object-cover" />
        <div className="flex flex-col justify-center p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">Creation preview</p>
          <h2 id="quick-view-title" className="mt-3 font-display text-2xl">{quickProduct.name}</h2>
          <p className="mt-3 text-xs text-muted-foreground">{quickProduct.material}{quickProduct.dimensions ? ` · ${quickProduct.dimensions}` : ""}</p>
          <p className="mt-4 text-sm leading-6 text-muted-foreground">{quickProduct.description}</p>
          <Button className="mt-6" onClick={() => openInquiry(quickProduct.name)}><Icon name="message" size={16} />Enquire about this work</Button>
          <Button variant="outline" className="mt-2" onClick={() => { const id = quickProduct.id; setQuickProduct(null); navigate(`/work/${id}`); }}>View full details <Icon name="arrow" size={15} /></Button>
        </div>
      </section>
    </div>
  );
}

function InquiryModal() {
  const { inquiryOpen, setInquiryOpen, inquirySubject } = useRudra();
  if (!inquiryOpen) return null;
  return <div className="fixed inset-0 z-[70] flex items-center justify-center bg-charcoal/75 p-4 backdrop-blur-xs" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setInquiryOpen(false); }}><section role="dialog" aria-modal="true" aria-labelledby="custom-inquiry-title" className="animate-modal-in relative max-h-[90vh] w-full max-w-2xl overflow-auto border border-antique-gold/40 bg-background p-5 shadow-heritage sm:p-8"><button type="button" aria-label="Close custom inquiry" onClick={() => setInquiryOpen(false)} className="absolute right-3 top-3 grid size-10 place-items-center text-muted-foreground transition-colors hover:text-primary"><Icon name="close" /></button><p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">Atelier Commission & Enquiry</p><h2 id="custom-inquiry-title" className="mb-6 mt-2 font-display text-2xl">Tell us about your vision</h2><InquiryForm key={inquirySubject} subject={inquirySubject} onClose={() => setInquiryOpen(false)} /></section></div>;
}

function ReviewModal() {
  const { reviewOpen, setReviewOpen, addTestimonial, store } = useRudra();
  const [rating, setRating] = useState(5);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!reviewOpen) {
      setSent(false);
      setRating(5);
      return;
    }
    function onKeyDown(event) {
      if (event.key === "Escape") setReviewOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [reviewOpen, setReviewOpen]);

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
      className="fixed inset-0 z-[70] flex items-center justify-center bg-charcoal/75 p-4 backdrop-blur-xs"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) setReviewOpen(false);
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="review-modal-title"
        className="animate-modal-in relative max-h-[90vh] w-full max-w-xl overflow-auto border border-antique-gold/40 bg-background p-5 shadow-heritage sm:p-8"
      >
        <button
          type="button"
          aria-label="Close review modal"
          onClick={() => setReviewOpen(false)}
          className="absolute right-3 top-3 grid size-10 place-items-center text-muted-foreground transition-colors hover:text-primary"
        >
          <Icon name="close" />
        </button>
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">Patron Reflections</p>
        <h2 id="review-modal-title" className="mb-6 mt-2 font-display text-2xl">
          Share your review
        </h2>
        {sent ? (
          <div role="status" className="border border-antique-gold bg-sand/50 p-6">
            <p className="font-display text-2xl">Thank you for sharing your review.</p>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              Your reflection has been submitted and is pending studio approval before appearing publicly.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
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
          <form onSubmit={submit} className="grid gap-4">
            <div className="text-xs font-semibold">
              <span className="block">Your rating</span>
              <div className="mt-2 flex flex-wrap items-center gap-1.5" role="group" aria-label="Rating">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    aria-label={`Rate ${star} out of 5 stars`}
                    aria-pressed={rating === star}
                    onClick={() => setRating(star)}
                    className={`grid size-9 place-items-center border transition-colors ${
                      star <= rating
                        ? "border-antique-gold bg-antique-gold/15 text-antique-gold"
                        : "border-border bg-background text-muted-foreground hover:border-antique-gold/60"
                    }`}
                  >
                    <svg
                      aria-hidden="true"
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill={star <= rating ? "currentColor" : "none"}
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z" />
                    </svg>
                  </button>
                ))}
                <span className="ml-2 text-xs font-normal text-muted-foreground">
                  {rating} out of 5 stars
                </span>
              </div>
            </div>
            <label className="text-xs font-semibold">
              Your name
              <input
                required
                name="name"
                autoComplete="name"
                placeholder="e.g., Ananya Deshmukh"
                className="mt-1.5 min-h-11 w-full border border-input bg-background px-3 text-sm font-normal"
              />
            </label>
            <label className="text-xs font-semibold">
              Creation / Commission (optional)
              <input
                name="product"
                list="review-work-suggestions"
                placeholder="e.g., Chhatrapati Shivaji Maharaj Royal Bronze Statue"
                className="mt-1.5 min-h-11 w-full border border-input bg-background px-3 text-sm font-normal"
              />
              <datalist id="review-work-suggestions">
                {store.products.map((item) => (
                  <option key={item.id} value={item.name} />
                ))}
              </datalist>
            </label>
            <label className="text-xs font-semibold">
              Your review
              <textarea
                required
                name="text"
                rows="4"
                placeholder="Share your thoughts on our craftsmanship, finishes, and commission experience."
                className="mt-1.5 w-full border border-input bg-background px-3 py-3 text-sm font-normal"
              />
            </label>
            <div>
              <Button type="submit">
                Submit review <Icon name="arrow" size={16} />
              </Button>
            </div>
          </form>
        )}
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
          <span className="fab-label" aria-hidden="true">{item.label}</span>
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
    <div role="status" aria-live="polite" className="animate-fade-up fixed bottom-5 left-4 z-50 flex max-w-sm items-center gap-3 border border-antique-gold/70 bg-charcoal/95 px-4 py-3 text-xs text-primary-foreground shadow-heritage backdrop-blur-md sm:bottom-7 sm:left-6">
      <Icon name="spark" size={16} className="shrink-0 text-antique-gold" />
      <span className="min-w-0 flex-1 leading-5">{toast}</span>
      <button type="button" aria-label="Dismiss notification" onClick={() => setToast(null)} className="shrink-0 text-primary-foreground/70 hover:text-primary-foreground"><Icon name="close" size={14} /></button>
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
  else if (path === "/portfolio" || path === "/shop") page = <PortfolioPage key={`${path}-${JSON.stringify(urlSearch)}`} />;
  else if (path === "/collections") page = <CollectionPage />;
  else if (path === "/gallery") page = <GalleryPage />;
  else if (path === "/testimonials") page = <TestimonialsPage />;
  else if (path === "/about") page = <AboutPage />;
  else if (path === "/contact") page = <ContactPage key={`${path}-${JSON.stringify(urlSearch)}`} />;
  else if (workId) page = <WorkDetailPage key={workId} product={store.products.find((item) => item.id === workId)} />;
  else page = <EmptyState title="We couldn't find that page" actionLabel="Return home" action={() => navigate("/")} secondaryTo="/portfolio" secondaryLabel="Explore portfolio" />;

  return <><StoreHeader /><div className="min-h-[40vh]">{page}</div><StoreFooter /><FloatingContactDock /><ToastBanner /><GalleryLightbox /><QuickViewModal /><InquiryModal /><ReviewModal /></>;
}

export function RudraApp() {
  const { path } = useRudra();
  if (path.startsWith("/admin")) return <AdminArea />;
  return <StorefrontPage />;
}
