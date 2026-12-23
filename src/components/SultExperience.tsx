"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Instagram,
  MapPin,
  Menu as MenuIcon,
  Phone,
  Sparkles,
  Users,
  Wine,
  X,
} from "lucide-react";
import {
  AWARDS,
  COPY,
  GALLERY_ITEMS,
  type Locale,
  type UnitId,
  UNITS,
} from "@/data/sult";
import { assetUrl } from "@/lib/asset";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export default function SultExperience() {
  const [locale, setLocale] = useState<Locale>("pt");
  const [activeUnit, setActiveUnit] = useState<UnitId>("rio");
  const [activeCategoryId, setActiveCategoryId] = useState<string>(
    UNITS.rio.categories[1].id // Start on Massas & Principais (Lasagna Sult!)
  );
  const [scrolled, setScrolled] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Private Events Concierge Form
  const [eventUnit, setEventUnit] = useState<UnitId>("rio");
  const [eventName, setEventName] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [eventGuests, setEventGuests] = useState("20");
  const [eventOccasionIdx, setEventOccasionIdx] = useState(0);
  const [eventNotes, setEventNotes] = useState("");
  const [eventSubmitted, setEventSubmitted] = useState(false);

  const unit = UNITS[activeUnit];
  const activeCategory =
    unit.categories.find((c) => c.id === activeCategoryId) ??
    unit.categories[0];

  const handleUnitChange = (nextUnit: UnitId) => {
    setActiveUnit(nextUnit);
    // Select signature pasta/mains tab by default on switch so the Lasagna Sult shines
    const preferredIdx = UNITS[nextUnit].categories.length > 1 ? 1 : 0;
    setActiveCategoryId(UNITS[nextUnit].categories[preferredIdx].id);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex]);

  const handleEventSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const targetUnit = UNITS[eventUnit];
    const occasionLabel = COPY.events.form.occasions[locale][eventOccasionIdx];
    const phoneDigits = eventUnit === "rio" ? "5521999223125" : "351910183580";

    const msg =
      locale === "pt"
        ? `Olá, equipe Sult ${targetUnit.city}! Gostaria de solicitar uma proposta de evento privado:\n• Nome/Empresa: ${eventName || "Não informado"}\n• Ocasião: ${occasionLabel}\n• Convidados: ${eventGuests}\n• Data prevista: ${eventDate || "A definir"}${eventNotes ? `\n• Observações: ${eventNotes}` : ""}`
        : `Hello Sult ${targetUnit.city} team! I would like to inquire about a private event:\n• Name/Company: ${eventName || "Not provided"}\n• Occasion: ${occasionLabel}\n• Guests: ${eventGuests}\n• Preferred date: ${eventDate || "Flexible"}${eventNotes ? `\n• Notes: ${eventNotes}` : ""}`;

    const url = `https://wa.me/${phoneDigits}?text=${encodeURIComponent(msg)}`;
    setEventSubmitted(true);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const t = (text: { pt: string; en: string }) => text[locale];

  return (
    <div className="min-h-screen bg-[#13100E] text-[#F6F1E7]">
      {/* =========================================================
          TOP EDITORIAL HEADER (Zero clutter, museum-grade restraint)
         ========================================================= */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#13100E]/92 backdrop-blur-md border-b border-[#B59052]/20 py-3.5"
            : "bg-gradient-to-b from-[#13100E]/85 via-[#13100E]/35 to-transparent py-5"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
          {/* Brand Wordmark */}
          <a
            href="#inicio"
            className="group flex items-center gap-3 focus:outline-none"
            aria-label="Sult Restaurante"
          >
            <span className="font-serif text-[26px] font-medium tracking-[0.26em] text-[#FAF7F1] transition-colors group-hover:text-[#D5B278]">
              SULT
            </span>
            <span className="hidden h-4 w-px bg-[#B59052]/40 sm:inline-block" />
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.22em] text-[#D8CBB8]/80 sm:inline-block">
              RIO · CASCAIS
            </span>
          </a>

          {/* Primary Navigation */}
          <nav
            aria-label="Navegação principal"
            className="hidden items-center gap-7 lg:flex"
          >
            {[
              { href: "#casa", label: COPY.nav.house },
              { href: "#cardapio", label: COPY.nav.menu },
              { href: "#vinhos", label: COPY.nav.wines },
              { href: "#galeria", label: COPY.nav.gallery },
              { href: "#eventos", label: COPY.nav.events },
              { href: "#unidades", label: COPY.nav.units },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[12px] font-medium uppercase tracking-[0.16em] text-[#E9DFD1]/85 transition-colors hover:text-[#FAF7F1]"
              >
                {t(item.label)}
              </a>
            ))}
          </nav>

          {/* Right Controls: Language Switcher + Single Booking CTA */}
          <div className="flex items-center gap-3">
            {/* PT | EN Switcher */}
            <div
              role="group"
              aria-label="Idioma / Language"
              className="flex items-center rounded-full border border-[#F6F1E7]/20 bg-[#13100E]/50 p-0.5 text-[11px] font-mono tracking-[0.12em]"
            >
              <button
                type="button"
                data-testid="lang-pt"
                onClick={() => setLocale("pt")}
                className={`cursor-pointer rounded-full px-2.5 py-1 transition-all ${
                  locale === "pt"
                    ? "bg-[#F6F1E7] font-medium text-[#13100E]"
                    : "text-[#D8CBB8] hover:text-[#FAF7F1]"
                }`}
              >
                PT
              </button>
              <button
                type="button"
                data-testid="lang-en"
                onClick={() => setLocale("en")}
                className={`cursor-pointer rounded-full px-2.5 py-1 transition-all ${
                  locale === "en"
                    ? "bg-[#F6F1E7] font-medium text-[#13100E]"
                    : "text-[#D8CBB8] hover:text-[#FAF7F1]"
                }`}
              >
                EN
              </button>
            </div>

            {/* Primary CTA */}
            <a
              href={unit.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 rounded-full bg-[#9A3420] px-5 py-2.5 text-[12px] font-medium uppercase tracking-[0.14em] text-[#FAF7F1] transition-all hover:bg-[#B23E27] sm:inline-flex"
            >
              <span>{t(COPY.nav.reserve)}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMobileNavOpen((o) => !o)}
              aria-label="Abrir menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#F6F1E7]/20 text-[#FAF7F1] lg:hidden"
            >
              {mobileNavOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <MenuIcon className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileNavOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
              className="overflow-hidden border-t border-[#B59052]/20 bg-[#13100E]/98 lg:hidden"
            >
              <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-6">
                {[
                  { href: "#casa", label: COPY.nav.house },
                  { href: "#cardapio", label: COPY.nav.menu },
                  { href: "#vinhos", label: COPY.nav.wines },
                  { href: "#galeria", label: COPY.nav.gallery },
                  { href: "#eventos", label: COPY.nav.events },
                  { href: "#unidades", label: COPY.nav.units },
                ].map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileNavOpen(false)}
                    className="border-b border-[#F6F1E7]/10 pb-3 font-serif text-2xl text-[#FAF7F1]"
                  >
                    {t(item.label)}
                  </a>
                ))}
                <div className="mt-2 grid grid-cols-2 gap-3">
                  <a
                    href={UNITS.rio.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 rounded-full bg-[#9A3420] px-4 py-3 text-xs font-medium uppercase tracking-[0.12em] text-[#FAF7F1]"
                  >
                    Rio (GetIn)
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={UNITS.cascais.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 rounded-full border border-[#B59052]/50 px-4 py-3 text-xs font-medium uppercase tracking-[0.12em] text-[#FAF7F1]"
                  >
                    Cascais (TheFork)
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* =========================================================
          CHAPTER 1: CINEMATIC FULL-BLEED HERO (Real Sult Dining Room)
         ========================================================= */}
      <section
        id="inicio"
        className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden pt-28 pb-8"
      >
        {/* Real Sult Interior Photograph with subtle Ken Burns motion */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            src={assetUrl("/images/salao-01.jpg")}
            alt="Salão do Sult Restaurante com banquetas terracota e toalhas de linho branco"
            className="animate-ken-burns h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#13100E]/75 via-[#13100E]/42 to-[#13100E]/92" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#13100E]/82 via-[#13100E]/35 to-transparent" />
        </div>

        {/* Center Editorial Copy */}
        <div className="relative z-10 mx-auto my-auto w-full max-w-7xl px-5 py-12 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE_EDITORIAL }}
            className="max-w-3xl"
          >
            {/* Editorial Michelin Crest */}
            <div className="mb-7 inline-flex items-center gap-3 border-l-2 border-[#B59052] pl-3.5">
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#E6C993]">
                {t(COPY.hero.kicker)}
              </span>
            </div>

            <h1 className="font-serif text-[46px] font-light leading-[1.03] tracking-[-0.015em] text-[#FAF7F1] sm:text-[66px] lg:text-[78px]">
              {t(COPY.hero.headlineLine1)}
              <br />
              <span className="italic font-normal text-[#EAD6B3]">
                {t(COPY.hero.headlineLine2)}
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-[15px] leading-[1.75] text-[#EAE2D6]/90 sm:text-[17px]">
              {t(COPY.hero.lead)}
            </p>

            {/* Hero Primary Actions */}
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href={unit.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#9A3420] px-7 py-4 text-[12px] font-medium uppercase tracking-[0.16em] text-[#FAF7F1] shadow-[0_14px_34px_-12px_rgba(154,52,32,0.75)] transition-all hover:bg-[#B23E27]"
              >
                <span>
                  {activeUnit === "rio"
                    ? t(COPY.hero.ctaReserveRio)
                    : t(COPY.hero.ctaReserveCascais)}
                </span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href="#cardapio"
                className="inline-flex items-center gap-2.5 rounded-full border border-[#F6F1E7]/35 bg-[#13100E]/35 px-7 py-4 text-[12px] font-medium uppercase tracking-[0.16em] text-[#FAF7F1] backdrop-blur-sm transition-all hover:border-[#FAF7F1] hover:bg-[#FAF7F1]/10"
              >
                <span>{t(COPY.hero.ctaMenu)}</span>
              </a>
            </div>
          </motion.div>
        </div>

        {/* Bottom Architectural Dual-Unit Selector Strip */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8">
          <div className="grid gap-3 border-t border-[#F6F1E7]/18 pt-6 md:grid-cols-2">
            {(["rio", "cascais"] as UnitId[]).map((id, idx) => {
              const u = UNITS[id];
              const isSelected = activeUnit === id;
              return (
                <button
                  key={id}
                  type="button"
                  data-testid={`hero-unit-${id}`}
                  onClick={() => handleUnitChange(id)}
                  className={`group flex cursor-pointer items-center justify-between rounded-xl border px-5 py-4 text-left backdrop-blur-md transition-all ${
                    isSelected
                      ? "border-[#B59052]/65 bg-[#1B1714]/85"
                      : "border-[#F6F1E7]/14 bg-[#13100E]/45 hover:border-[#F6F1E7]/35"
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-[10px] tracking-[0.2em] text-[#B59052]">
                        0{idx + 1}
                      </span>
                      <span className="font-serif text-xl font-medium text-[#FAF7F1]">
                        Sult {u.city}
                      </span>
                      <span className="hidden rounded-full bg-[#B59052]/15 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-[#E6C993] sm:inline-block">
                        {t(u.badge)}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#D8CBB8]/80">
                      {u.address} · {t(u.neighborhood)}
                    </p>
                  </div>
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all ${
                      isSelected
                        ? "border-[#9A3420] bg-[#9A3420] text-[#FAF7F1]"
                        : "border-[#F6F1E7]/20 text-[#D8CBB8] group-hover:border-[#FAF7F1]"
                    }`}
                  >
                    <Check
                      className={`h-3.5 w-3.5 transition-opacity ${
                        isSelected ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================
          CHAPTER 2: RECOGNITION RIBBON (Warm Linen #F6F1E7)
         ========================================================= */}
      <section className="border-b border-[#1D1815]/10 bg-[#F6F1E7] text-[#1D1815]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-y divide-[#1D1815]/10 px-5 sm:px-8 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
          {AWARDS.map((award) => (
            <div key={award.institution + award.region} className="px-4 py-7 lg:px-7">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9A3420]">
                {award.region}
              </p>
              <p className="mt-1.5 font-serif text-2xl font-medium text-[#1D1815]">
                {t(award.title)}
              </p>
              <p className="mt-0.5 text-xs text-[#635952]">{award.institution}</p>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================
          CHAPTER 3: A CASA / OUR STORY (Warm Linen Editorial Spread)
         ========================================================= */}
      <section
        id="casa"
        className="scroll-mt-20 bg-[#F6F1E7] py-24 text-[#1D1815] sm:py-32"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Story Copy */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, ease: EASE_EDITORIAL }}
            className="lg:col-span-6"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#9A3420]">
              {t(COPY.story.kicker)}
            </p>
            <h2 className="mt-4 font-serif text-4xl font-normal leading-[1.1] text-[#1D1815] sm:text-5xl">
              {t(COPY.story.title)}
            </h2>

            <div className="mt-7 space-y-5 text-[15px] leading-[1.85] text-[#4A413B]">
              <p>{t(COPY.story.p1)}</p>
              <p>{t(COPY.story.p2)}</p>
            </div>

            {/* Editorial Pull-Quote */}
            <blockquote className="mt-9 border-l-2 border-[#9A3420] pl-6">
              <p className="font-serif text-2xl italic leading-[1.35] text-[#1D1815]">
                {t(COPY.story.quote)}
              </p>
              <footer className="mt-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#635952]">
                {t(COPY.story.quoteAuthor)}
              </footer>
            </blockquote>

            {/* Subtle Metrics */}
            <div className="mt-10 grid grid-cols-3 gap-6 border-t border-[#1D1815]/12 pt-8">
              {COPY.story.stats.map((st) => (
                <div key={st.value}>
                  <p className="font-serif text-4xl font-medium text-[#9A3420]">
                    {st.value}
                  </p>
                  <p className="mt-1 text-xs leading-snug text-[#635952]">
                    {t(st.label)}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Overlapping Real Sult Diptych (Architectural SULT Sign + Engraved SULT Board!) */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: EASE_EDITORIAL }}
            className="relative lg:col-span-6"
          >
            <div className="grid grid-cols-12 items-end gap-4 sm:gap-6">
              <div className="col-span-7 overflow-hidden rounded-2xl shadow-[0_28px_60px_-24px_rgba(29,24,21,0.38)]">
                <img
                  src={assetUrl("/images/salao-02.jpg")}
                  alt="Letreiro arquitetônico SULT sobre azulejos ocres"
                  className="aspect-[3/4] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              <div className="col-span-5 -mb-6 overflow-hidden rounded-2xl border-4 border-[#F6F1E7] shadow-[0_28px_60px_-24px_rgba(29,24,21,0.42)]">
                <img
                  src={assetUrl("/images/prato-06.jpg")}
                  alt="Charcutaria italiana servida na tábua de madeira gravada SULT"
                  className="aspect-[3/4] w-full object-cover transition-transform duration-700 hover:scale-[1.04]"
                />
              </div>
            </div>
            <p className="mt-10 font-mono text-[11px] uppercase tracking-[0.18em] text-[#635952]">
              {locale === "pt"
                ? "Assinatura real da casa · Azulejaria e tábua de oliveira gravada Sult"
                : "Authentic house craft · Architectural tilework and engraved Sult olive-wood board"}
            </p>
          </motion.div>
        </div>
      </section>

      {/* =========================================================
          CHAPTER 4: INTERACTIVE DUAL-COUNTRY REAL MENU (Rio R$ | Cascais €)
         ========================================================= */}
      <section
        id="cardapio"
        className="scroll-mt-20 border-y border-[#1D1815]/10 bg-[#FAF7F1] py-24 text-[#1D1815] sm:py-32"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          {/* Header + Dual-Unit Toggle */}
          <div className="flex flex-col justify-between gap-8 border-b border-[#1D1815]/12 pb-10 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#9A3420]">
                {t(COPY.menu.kicker)}
              </p>
              <h2 className="mt-3 font-serif text-4xl font-normal leading-[1.08] text-[#1D1815] sm:text-5xl">
                {t(COPY.menu.title)}
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#574E47]">
                {t(unit.menuNote)}
              </p>
            </div>

            {/* Rio vs Cascais Flagship Menu Switch */}
            <div
              role="tablist"
              aria-label="Selecionar unidade do cardápio"
              className="inline-flex self-start rounded-full border border-[#1D1815]/15 bg-[#EFE9DD] p-1 lg:self-end"
            >
              {(["rio", "cascais"] as UnitId[]).map((id) => {
                const isSelected = activeUnit === id;
                return (
                  <button
                    key={id}
                    role="tab"
                    type="button"
                    data-testid={`menu-unit-${id}`}
                    aria-selected={isSelected}
                    onClick={() => handleUnitChange(id)}
                    className={`cursor-pointer rounded-full px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] transition-all ${
                      isSelected
                        ? "bg-[#1D1815] text-[#FAF7F1] shadow-sm"
                        : "text-[#574E47] hover:text-[#1D1815]"
                    }`}
                  >
                    {id === "rio" ? "Rio de Janeiro (R$)" : "Cascais (€)"}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Category Filter Tabs */}
          <div className="mt-8 flex flex-wrap gap-2.5">
            {unit.categories.map((cat) => {
              const isSelected = cat.id === activeCategory.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  data-testid={`menu-cat-${cat.id}`}
                  onClick={() => setActiveCategoryId(cat.id)}
                  className={`cursor-pointer rounded-full border px-5 py-2 text-xs font-medium uppercase tracking-[0.14em] transition-all ${
                    isSelected
                      ? "border-[#9A3420] bg-[#9A3420] text-[#FAF7F1]"
                      : "border-[#1D1815]/15 bg-transparent text-[#4A413B] hover:border-[#1D1815]/40"
                  }`}
                >
                  {t(cat.label)}
                </button>
              );
            })}
          </div>

          {/* Paper Menu + Sticky Dish Photography */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeUnit}-${activeCategory.id}`}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
              className="mt-12 grid items-start gap-12 lg:grid-cols-12"
            >
              {/* Left: Fine-Dining Menu Sheet */}
              <div className="lg:col-span-7">
                <div className="mb-8 flex items-baseline justify-between border-b border-[#1D1815]/15 pb-4">
                  <div>
                    <h3 className="font-serif text-3xl font-medium text-[#1D1815]">
                      {t(activeCategory.label)}
                    </h3>
                    <p className="mt-1 text-sm text-[#635952]">
                      {t(activeCategory.subtitle)}
                    </p>
                  </div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9A3420]">
                    Sult {unit.city}
                  </span>
                </div>

                <ul className="divide-y divide-[#1D1815]/10">
                  {activeCategory.items.map((dish) => (
                    <li key={dish.id} className="py-6 first:pt-1">
                      <div className="flex items-baseline gap-3">
                        <h4 className="font-serif text-2xl font-medium text-[#1D1815]">
                          {t(dish.name)}
                        </h4>
                        {dish.tag && (
                          <span className="shrink-0 rounded-full bg-[#9A3420]/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#9A3420]">
                            {t(dish.tag)}
                          </span>
                        )}
                        <span className="menu-leader hidden h-4 flex-1 sm:block" />
                        <span className="ml-auto shrink-0 font-mono text-base font-medium text-[#1D1815]">
                          {dish.price}
                        </span>
                      </div>
                      <p className="mt-2 max-w-xl text-sm leading-[1.7] text-[#574E47]">
                        {t(dish.description)}
                      </p>
                    </li>
                  ))}
                </ul>

                <p className="mt-8 font-mono text-[11px] leading-relaxed text-[#7A6F67]">
                  * {t(unit.currencyNote)}
                </p>
              </div>

              {/* Right: Curated Dish Portrait + Direct Table CTA */}
              <div className="lg:sticky lg:top-28 lg:col-span-5">
                <div className="overflow-hidden rounded-2xl bg-[#13100E] shadow-[0_30px_60px_-28px_rgba(29,24,21,0.45)]">
                  <img
                    src={assetUrl(activeCategory.image)}
                    alt={t(activeCategory.imageCaption)}
                    className="aspect-[4/5] w-full object-cover"
                  />
                  <div className="p-6 text-[#F6F1E7]">
                    <p className="font-serif text-lg italic leading-snug text-[#EAD6B3]">
                      {t(activeCategory.imageCaption)}
                    </p>
                    <div className="mt-5 flex items-center justify-between gap-4 border-t border-[#F6F1E7]/12 pt-5">
                      <div>
                        <p className="text-xs text-[#D8CBB8]/80">
                          {t(COPY.menu.reservePrompt)}
                        </p>
                        <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#B59052]">
                          {unit.city} · {unit.bookingPlatform}
                        </p>
                      </div>
                      <a
                        href={unit.bookingUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#9A3420] px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#FAF7F1] transition-colors hover:bg-[#B23E27]"
                      >
                        <span>{t(COPY.menu.reserveAction)}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* =========================================================
          CHAPTER 5: NATURAL WINES & BAR (Candlelit Espresso #13100E)
         ========================================================= */}
      <section
        id="vinhos"
        className="scroll-mt-20 relative overflow-hidden bg-[#13100E] py-24 text-[#F6F1E7] sm:py-32"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-12">
          {/* Moody Candlelit Imagery */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: EASE_EDITORIAL }}
            className="lg:col-span-6"
          >
            <div className="relative overflow-hidden rounded-2xl border border-[#B59052]/20">
              <img
                src={assetUrl("/images/banner-reserva.jpg")}
                alt="Taça de vinho natural e pão artesanal à luz de velas no Sult"
                className="aspect-[16/11] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#13100E]/75 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#13100E]/75 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#E6C993] backdrop-blur-md">
                  <Wine className="h-3.5 w-3.5 text-[#B59052]" />
                  {locale === "pt"
                    ? "Baixa Intervenção · Orgânicos · Biodinâmicos"
                    : "Low-Intervention · Organic · Biodynamic"}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Cellar & Bar Copy */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: EASE_EDITORIAL }}
            className="lg:col-span-6"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#B59052]">
              {t(COPY.wines.kicker)}
            </p>
            <h2 className="mt-4 font-serif text-4xl font-light leading-[1.1] text-[#FAF7F1] sm:text-5xl">
              {t(COPY.wines.title)}
            </h2>
            <p className="mt-6 text-[15px] leading-[1.85] text-[#D8CBB8]/90">
              {t(COPY.wines.description)}
            </p>

            <div className="mt-9 space-y-5 border-t border-[#F6F1E7]/12 pt-8">
              {COPY.wines.highlights.map((hl) => (
                <div key={hl.title.pt} className="flex gap-4">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B59052]" />
                  <div>
                    <h3 className="font-serif text-xl font-medium text-[#FAF7F1]">
                      {t(hl.title)}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#C6B8A6]">
                      {t(hl.text)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* =========================================================
          CHAPTER 6: EDITORIAL VISUAL GALLERY + FULLSCREEN LIGHTBOX
         ========================================================= */}
      <section
        id="galeria"
        className="scroll-mt-20 bg-[#F6F1E7] py-24 text-[#1D1815] sm:py-32"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#9A3420]">
                {t(COPY.gallery.kicker)}
              </p>
              <h2 className="mt-3 font-serif text-4xl font-normal text-[#1D1815] sm:text-5xl">
                {t(COPY.gallery.title)}
              </h2>
            </div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#635952]">
              {t(COPY.gallery.hint)}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {GALLERY_ITEMS.map((item, idx) => (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.06,
                  ease: EASE_EDITORIAL,
                }}
                className="group relative cursor-pointer overflow-hidden rounded-2xl bg-[#1D1815] text-left focus:outline-none focus:ring-2 focus:ring-[#9A3420]"
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={assetUrl(item.src)}
                    alt={t(item.alt)}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#13100E]/85 via-[#13100E]/15 to-transparent opacity-85 transition-opacity group-hover:opacity-95" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-[#FAF7F1]">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#E6C993]">
                    {t(item.location)}
                  </p>
                  <p className="mt-1 font-serif text-lg leading-snug">
                    {t(item.caption)}
                  </p>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          CHAPTER 7: PRIVATE EVENTS & BUYOUTS (High-Ticket Revenue Engine!)
         ========================================================= */}
      <section
        id="eventos"
        className="scroll-mt-20 relative overflow-hidden bg-[#13100E] py-24 text-[#F6F1E7] sm:py-32"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-12">
          {/* Left: Embroidered SULT Napkin Editorial Backdrop + Value Prop */}
          <div className="lg:col-span-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#B59052]">
              {t(COPY.events.kicker)}
            </p>
            <h2 className="mt-4 font-serif text-4xl font-light leading-[1.08] text-[#FAF7F1] sm:text-5xl">
              {t(COPY.events.title)}
            </h2>
            <p className="mt-5 text-[15px] leading-[1.85] text-[#D8CBB8]/90">
              {t(COPY.events.description)}
            </p>

            <ul className="mt-7 space-y-3.5">
              {COPY.events.perks.map((perk) => (
                <li
                  key={perk.pt}
                  className="flex items-center gap-3 text-sm text-[#EAE2D6]"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#1F4536] text-[#E6C993]">
                    <Check className="h-3 w-3" />
                  </span>
                  <span>{t(perk)}</span>
                </li>
              ))}
            </ul>

            <div className="mt-9 overflow-hidden rounded-2xl border border-[#B59052]/20">
              <img
                src={assetUrl("/images/banner-contato.jpg")}
                alt="Guardanapo de linho bordado SULT e talheres sobre mesa iluminada"
                className="aspect-[16/10] w-full object-cover object-bottom"
              />
            </div>
          </div>

          {/* Right: Sleek Concierge Event Inquiry Card */}
          <div className="lg:col-span-6">
            <form
              onSubmit={handleEventSubmit}
              className="rounded-3xl border border-[#B59052]/25 bg-[#1B1714] p-7 shadow-[0_32px_70px_-30px_rgba(0,0,0,0.8)] sm:p-9"
            >
              <div className="flex items-center gap-2.5 text-[#E6C993]">
                <Sparkles className="h-4 w-4" />
                <span className="font-mono text-[11px] uppercase tracking-[0.2em]">
                  Concierge Sult
                </span>
              </div>
              <h3 className="mt-2 font-serif text-3xl font-normal text-[#FAF7F1]">
                {t(COPY.events.form.title)}
              </h3>

              {/* Unit selector */}
              <div className="mt-6">
                <label className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#C6B8A6]">
                  {t(COPY.events.form.unitLabel)}
                </label>
                <div className="mt-2 grid grid-cols-2 gap-2.5">
                  {(["rio", "cascais"] as UnitId[]).map((id) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setEventUnit(id)}
                      className={`cursor-pointer rounded-xl border px-4 py-3 text-left text-xs font-medium transition-all ${
                        eventUnit === id
                          ? "border-[#B59052] bg-[#9A3420]/20 text-[#FAF7F1]"
                          : "border-[#F6F1E7]/12 bg-[#13100E]/60 text-[#C6B8A6] hover:border-[#F6F1E7]/30"
                      }`}
                    >
                      {id === "rio"
                        ? "Rio de Janeiro · Botafogo"
                        : "Portugal · Cascais"}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="event-name"
                    className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#C6B8A6]"
                  >
                    {t(COPY.events.form.nameLabel)}
                  </label>
                  <input
                    id="event-name"
                    type="text"
                    required
                    value={eventName}
                    onChange={(e) => setEventName(e.target.value)}
                    placeholder={t(COPY.events.form.namePlaceholder)}
                    className="mt-2 w-full rounded-xl border border-[#F6F1E7]/15 bg-[#13100E] px-4 py-3 text-sm text-[#FAF7F1] placeholder-[#7A6F67] focus:border-[#B59052] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="event-date"
                    className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#C6B8A6]"
                  >
                    <Calendar className="h-3 w-3 text-[#B59052]" />
                    {t(COPY.events.form.dateLabel)}
                  </label>
                  <input
                    id="event-date"
                    type="date"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    style={{ colorScheme: "dark" }}
                    className="mt-2 w-full rounded-xl border border-[#F6F1E7]/15 bg-[#13100E] px-4 py-3 text-sm text-[#FAF7F1] focus:border-[#B59052] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="event-guests"
                    className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#C6B8A6]"
                  >
                    <Users className="h-3 w-3 text-[#B59052]" />
                    {t(COPY.events.form.guestsLabel)}
                  </label>
                  <select
                    id="event-guests"
                    value={eventGuests}
                    onChange={(e) => setEventGuests(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-[#F6F1E7]/15 bg-[#13100E] px-4 py-3 text-sm text-[#FAF7F1] focus:border-[#B59052] focus:outline-none"
                  >
                    <option value="12–20">12 – 20</option>
                    <option value="20–35">20 – 35</option>
                    <option value="35–60">35 – 60 (Buyout)</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="event-occasion"
                    className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#C6B8A6]"
                  >
                    {t(COPY.events.form.occasionLabel)}
                  </label>
                  <select
                    id="event-occasion"
                    value={eventOccasionIdx}
                    onChange={(e) =>
                      setEventOccasionIdx(Number(e.target.value))
                    }
                    className="mt-2 w-full rounded-xl border border-[#F6F1E7]/15 bg-[#13100E] px-4 py-3 text-sm text-[#FAF7F1] focus:border-[#B59052] focus:outline-none"
                  >
                    {COPY.events.form.occasions[locale].map((occ, i) => (
                      <option key={occ} value={i}>
                        {occ}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="event-notes"
                    className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#C6B8A6]"
                  >
                    {t(COPY.events.form.notesLabel)}
                  </label>
                  <textarea
                    id="event-notes"
                    rows={3}
                    value={eventNotes}
                    onChange={(e) => setEventNotes(e.target.value)}
                    placeholder={t(COPY.events.form.notesPlaceholder)}
                    className="mt-2 w-full resize-none rounded-xl border border-[#F6F1E7]/15 bg-[#13100E] px-4 py-3 text-sm text-[#FAF7F1] placeholder-[#7A6F67] focus:border-[#B59052] focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="mt-6 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#9A3420] px-6 py-4 text-xs font-medium uppercase tracking-[0.16em] text-[#FAF7F1] transition-all hover:bg-[#B23E27]"
              >
                <span>{t(COPY.events.form.submit)}</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>

              {eventSubmitted && (
                <p className="mt-4 rounded-xl border border-[#1F4536] bg-[#1F4536]/30 px-4 py-3 text-xs leading-relaxed text-[#E6C993]">
                  {t(COPY.events.form.success)}
                </p>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* =========================================================
          CHAPTER 8: DUAL-UNIT LOCATIONS, HOURS & RESERVATIONS
         ========================================================= */}
      <section
        id="unidades"
        className="scroll-mt-20 bg-[#F6F1E7] py-24 text-[#1D1815] sm:py-32"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#9A3420]">
              {t(COPY.unitsSection.kicker)}
            </p>
            <h2 className="mt-3 font-serif text-4xl font-normal text-[#1D1815] sm:text-5xl">
              {t(COPY.unitsSection.title)}
            </h2>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            {(["rio", "cascais"] as UnitId[]).map((id) => {
              const u = UNITS[id];
              return (
                <article
                  key={id}
                  className="flex flex-col justify-between rounded-3xl border border-[#1D1815]/12 bg-[#FAF7F1] p-8 shadow-[0_24px_54px_-34px_rgba(29,24,21,0.28)] sm:p-10"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full bg-[#9A3420]/10 px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#9A3420]">
                        {t(u.badge)}
                      </span>
                      <span className="font-mono text-[11px] text-[#7A6F67]">
                        {u.coordinates}
                      </span>
                    </div>

                    <h3 className="mt-5 font-serif text-4xl font-medium text-[#1D1815]">
                      Sult {u.city}
                    </h3>
                    <p className="mt-1 text-sm text-[#635952]">
                      {t(u.neighborhood)}
                    </p>

                    {/* Address & Contact */}
                    <div className="mt-7 space-y-3 border-y border-[#1D1815]/10 py-6 text-sm text-[#3A322D]">
                      <div className="flex items-start gap-3">
                        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#9A3420]" />
                        <div>
                          <p className="font-medium text-[#1D1815]">{u.address}</p>
                          <p className="text-[#635952]">{u.postal}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Phone className="h-4 w-4 shrink-0 text-[#9A3420]" />
                        <span>{u.phone}</span>
                        {u.email && (
                          <span className="text-[#635952]">· {u.email}</span>
                        )}
                      </div>
                      <div className="flex items-center gap-3">
                        <Instagram className="h-4 w-4 shrink-0 text-[#9A3420]" />
                        <a
                          href={u.instagramHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline decoration-[#9A3420]/40 underline-offset-4 transition-colors hover:text-[#9A3420]"
                        >
                          {u.instagramHandle}
                        </a>
                      </div>
                    </div>

                    {/* Exact Opening Hours */}
                    <div className="mt-6">
                      <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#635952]">
                        <Clock className="h-3.5 w-3.5 text-[#9A3420]" />
                        {t(COPY.unitsSection.hoursTitle)}
                      </p>
                      <dl className="mt-3.5 space-y-2 text-sm">
                        {u.hours.map((row) => (
                          <div
                            key={row.days.pt}
                            className="flex items-center justify-between gap-4 border-b border-dashed border-[#1D1815]/10 pb-2 last:border-b-0"
                          >
                            <dt className="text-[#4A413B]">{t(row.days)}</dt>
                            <dd className="font-mono text-xs text-[#1D1815]">
                              {row.time}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  </div>

                  {/* Direct Booking + Maps Actions */}
                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <a
                      href={u.bookingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#9A3420] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.15em] text-[#FAF7F1] transition-colors hover:bg-[#7D2817]"
                    >
                      <span>
                        {t(COPY.unitsSection.bookVia)} {u.bookingPlatform}
                      </span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                    <a
                      href={u.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#1D1815]/20 px-5 py-3.5 text-xs font-medium uppercase tracking-[0.14em] text-[#1D1815] transition-colors hover:border-[#1D1815]"
                    >
                      <span>{t(COPY.unitsSection.directions)}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================
          MINIMAL ARCHITECTURAL FOOTER
         ========================================================= */}
      <footer className="border-t border-[#B59052]/20 bg-[#13100E] py-16 text-[#D8CBB8]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
            <div>
              <p className="font-serif text-4xl font-medium tracking-[0.26em] text-[#FAF7F1]">
                SULT
              </p>
              <p className="mt-2 text-sm text-[#B8A997]">
                {t(COPY.footer.tagline)}
              </p>
              <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#B59052]">
                Guia Michelin · Bib Gourmand · VEJA Rio · 50 Best Discovery
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-xs uppercase tracking-[0.16em]">
              <a
                href={UNITS.rio.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[#FAF7F1]"
              >
                @sult.restaurante
              </a>
              <span className="text-[#B59052]/40">·</span>
              <a
                href={UNITS.cascais.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[#FAF7F1]"
              >
                @sult.cascais
              </a>
              <span className="text-[#B59052]/40">·</span>
              <button
                type="button"
                onClick={() => setLocale(locale === "pt" ? "en" : "pt")}
                className="cursor-pointer font-mono text-[#E6C993] transition-colors hover:text-[#FAF7F1]"
              >
                {locale === "pt" ? "English Version" : "Versão em Português"}
              </button>
            </div>
          </div>

          <div className="mt-12 flex flex-col justify-between gap-3 border-t border-[#F6F1E7]/10 pt-6 font-mono text-[11px] text-[#8E8174] sm:flex-row">
            <p>
              © {new Date().getFullYear()} Sult Restaurante.{" "}
              {t(COPY.footer.rights)}
            </p>
            <p>
              Botafogo, Rio de Janeiro · Rua das Flores, Cascais
            </p>
          </div>
        </div>
      </footer>

      {/* =========================================================
          FULLSCREEN GALLERY LIGHTBOX
         ========================================================= */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#13100E]/95 p-4 backdrop-blur-md sm:p-8"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Fechar"
              className="absolute right-5 top-5 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#F6F1E7]/20 text-[#FAF7F1] transition-colors hover:bg-[#FAF7F1]/10"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex(
                  (lightboxIndex - 1 + GALLERY_ITEMS.length) %
                    GALLERY_ITEMS.length
                );
              }}
              aria-label="Anterior"
              className="absolute left-4 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#F6F1E7]/20 text-[#FAF7F1] transition-colors hover:bg-[#FAF7F1]/10 sm:left-8"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl text-center"
            >
              <img
                src={assetUrl(GALLERY_ITEMS[lightboxIndex].src)}
                alt={t(GALLERY_ITEMS[lightboxIndex].alt)}
                className="max-h-[76vh] w-auto rounded-xl object-contain shadow-2xl"
              />
              <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-[#B59052]">
                {t(GALLERY_ITEMS[lightboxIndex].location)}
              </p>
              <p className="mt-1 font-serif text-xl italic text-[#FAF7F1]">
                {t(GALLERY_ITEMS[lightboxIndex].caption)}
              </p>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex((lightboxIndex + 1) % GALLERY_ITEMS.length);
              }}
              aria-label="Próxima"
              className="absolute right-4 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#F6F1E7]/20 text-[#FAF7F1] transition-colors hover:bg-[#FAF7F1]/10 sm:right-8"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
