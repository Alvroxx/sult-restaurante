"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Award,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Expand,
  Flame,
  Instagram,
  MapPin,
  Menu as MenuIcon,
  Phone,
  Sparkles,
  Users,
  UtensilsCrossed,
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
const EASE_CURTAIN = [0.76, 0, 0.24, 1] as const;

function getUnitLiveStatus(
  unitId: UnitId,
  locale: Locale
): { isOpen: boolean; label: string } {
  try {
    const now = new Date();
    const tz = unitId === "rio" ? "America/Sao_Paulo" : "Europe/Lisbon";
    const formatter = new Intl.DateTimeFormat("en-US", {
      timeZone: tz,
      weekday: "short",
      hour: "numeric",
      minute: "numeric",
      hour12: false,
    });
    const parts = formatter.formatToParts(now);
    const weekday = parts.find((p) => p.type === "weekday")?.value ?? "Tue";
    const hour = Number(parts.find((p) => p.type === "hour")?.value ?? 19);
    const minute = Number(parts.find((p) => p.type === "minute")?.value ?? 0);
    const timeVal = hour + minute / 60;

    if (unitId === "rio") {
      if (weekday === "Mon") {
        return {
          isOpen: false,
          label:
            locale === "pt"
              ? "Rio · Abre terça às 12h"
              : "Rio · Opens Tue at 12:00",
        };
      }
      if (weekday === "Sun") {
        const open = timeVal >= 12 && timeVal < 17;
        return {
          isOpen: open,
          label: open
            ? locale === "pt"
              ? "Botafogo · Aberto agora até 17h"
              : "Botafogo · Open now until 17:00"
            : locale === "pt"
              ? "Botafogo · Dom 12h–17h"
              : "Botafogo · Sun 12:00–17:00",
        };
      }
      const isWeekend = weekday === "Fri" || weekday === "Sat";
      const dinnerClose = isWeekend ? 24 : 23;
      const open =
        (timeVal >= 12 && timeVal < 16) ||
        (timeVal >= 19 && timeVal < dinnerClose);
      return {
        isOpen: open,
        label: open
          ? locale === "pt"
            ? `Botafogo · Aberto agora até ${isWeekend ? "00h" : "23h"}`
            : `Botafogo · Open now until ${isWeekend ? "00:00" : "23:00"}`
          : locale === "pt"
            ? "Botafogo · Almoço 12h · Jantar 19h"
            : "Botafogo · Lunch 12:00 · Dinner 19:00",
      };
    }

    const isSat = weekday === "Sat";
    const isSun = weekday === "Sun";
    const isFri = weekday === "Fri";
    const open = isSat
      ? timeVal >= 12 && timeVal < 23
      : isSun
        ? timeVal >= 12 && timeVal < 22.5
        : (timeVal >= 12 && timeVal < 15) ||
          (timeVal >= 19 && timeVal < (isFri ? 23 : 22.5));

    return {
      isOpen: open,
      label: open
        ? locale === "pt"
          ? "Cascais · Aberto agora"
          : "Cascais · Open now"
        : locale === "pt"
          ? "Cascais · Almoço 12h · Jantar 19h"
          : "Cascais · Lunch 12:00 · Dinner 19:00",
    };
  } catch {
    return {
      isOpen: true,
      label: unitId === "rio" ? "Botafogo · 12h–00h" : "Cascais · 12h–23h",
    };
  }
}

/** Kinetic masked word-by-word reveal for cinematic headlines */
function KineticLine({
  text,
  baseDelay = 0,
  className = "",
  wordClassName = "",
}: {
  text: string;
  baseDelay?: number;
  className?: string;
  wordClassName?: string;
}) {
  const words = text.split(" ");
  return (
    <span className={`block ${className}`}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className="mr-[0.23em] inline-block overflow-hidden pb-[0.08em] align-bottom last:mr-0"
        >
          <motion.span
            className={`inline-block ${wordClassName}`}
            initial={{ y: "115%", opacity: 0, rotateZ: 1.8 }}
            animate={{ y: "0%", opacity: 1, rotateZ: 0 }}
            transition={{
              duration: 0.85,
              delay: baseDelay + idx * 0.07,
              ease: EASE_EDITORIAL,
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

export default function SultExperience() {
  const [locale, setLocale] = useState<Locale>("pt");
  const [activeUnit, setActiveUnit] = useState<UnitId>("rio");
  const [activeCategoryId, setActiveCategoryId] = useState<string>(
    UNITS.rio.categories[1].id
  );
  const [scrolled, setScrolled] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [showCurtain, setShowCurtain] = useState(true);
  const [liveStatus, setLiveStatus] = useState<{
    isOpen: boolean;
    label: string;
  } | null>(null);

  // Private Events Concierge Form
  const [eventUnit, setEventUnit] = useState<UnitId>("rio");
  const [eventName, setEventName] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [eventGuests, setEventGuests] = useState("20–35");
  const [eventOccasionIdx, setEventOccasionIdx] = useState(0);
  const [eventNotes, setEventNotes] = useState("");
  const [eventSubmitted, setEventSubmitted] = useState(false);

  // Scroll-linked motion refs
  const heroRef = useRef<HTMLElement | null>(null);
  const storyRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress: pageProgress } = useScroll();
  const smoothProgress = useSpring(pageProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroVideoY = useTransform(heroScroll, [0, 1], ["0%", "18%"]);
  const heroVideoScale = useTransform(heroScroll, [0, 1], [1.02, 1.14]);
  const heroContentY = useTransform(heroScroll, [0, 1], ["0%", "22%"]);
  const heroContentOpacity = useTransform(heroScroll, [0, 0.75], [1, 0.12]);

  const { scrollYProgress: storyScroll } = useScroll({
    target: storyRef,
    offset: ["start end", "end start"],
  });
  const storyImgLeftY = useTransform(storyScroll, [0, 1], [24, -24]);
  const storyImgRightY = useTransform(storyScroll, [0, 1], [-18, 28]);

  const unit = UNITS[activeUnit];
  const activeCategory =
    unit.categories.find((c) => c.id === activeCategoryId) ??
    unit.categories[0];

  const handleUnitChange = (nextUnit: UnitId) => {
    setActiveUnit(nextUnit);
    const preferredIdx = UNITS[nextUnit].categories.length > 1 ? 1 : 0;
    setActiveCategoryId(UNITS[nextUnit].categories[preferredIdx].id);
  };

  // Swift luxury opening curtain (~0.85s) so first visit feels theatrical without ever delaying UX
  useEffect(() => {
    const timer = window.setTimeout(() => setShowCurtain(false), 850);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    setLiveStatus(getUnitLiveStatus(activeUnit, locale));
    document.documentElement.lang = locale === "pt" ? "pt-BR" : "en";
  }, [activeUnit, locale]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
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
    <div className="min-h-screen bg-[#0D0B0A] text-[#F4EFE6]">
      {/* =========================================================
          THEATRICAL OPENING CURTAIN (Parts upward smoothly at 0.85s)
         ========================================================= */}
      <AnimatePresence>
        {showCurtain && (
          <motion.div
            aria-hidden="true"
            initial={{ y: "0%" }}
            exit={{
              y: "-100%",
              transition: { duration: 0.85, ease: EASE_CURTAIN },
            }}
            className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-[#0D0B0A]"
          >
            <div className="overflow-hidden">
              <motion.p
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
                className="font-serif text-5xl font-medium tracking-[0.36em] text-[#E5C78B] sm:text-6xl"
              >
                SULT
              </motion.p>
            </div>
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.65, delay: 0.15, ease: EASE_EDITORIAL }}
              className="mt-5 h-px w-44 origin-center bg-gradient-to-r from-transparent via-[#C8A25B] to-transparent"
            />
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 0.85, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25, ease: EASE_EDITORIAL }}
              className="mt-4 font-mono text-[10px] uppercase tracking-[0.34em] text-[#F4EFE6]/75"
            >
              RIO DE JANEIRO · CASCAIS
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* =========================================================
          TOP GOLD READING PROGRESS HAIRLINE
         ========================================================= */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: smoothProgress }}
        className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-[#A63A24] via-[#C8A25B] to-[#FFF2D3]"
      />

      {/* =========================================================
          TOP EDITORIAL HEADER (Obsidian Glass + Champagne Brass)
         ========================================================= */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-[#C8A25B]/20 bg-[#0D0B0A]/92 py-3.5 backdrop-blur-md shadow-[0_12px_36px_rgba(0,0,0,0.45)]"
            : "bg-gradient-to-b from-[#0D0B0A]/88 via-[#0D0B0A]/40 to-transparent py-5"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
          <a
            href="#inicio"
            className="group flex items-center gap-3.5 focus:outline-none"
            aria-label="Sult Restaurante"
          >
            <span className="font-serif text-[27px] font-medium tracking-[0.28em] text-[#F4EFE6] transition-colors group-hover:text-[#E5C78B]">
              SULT
            </span>
            <span className="hidden h-4 w-px bg-[#C8A25B]/40 sm:inline-block" />
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.26em] text-[#C8A25B] sm:inline-block">
              RIO · CASCAIS
            </span>
          </a>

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
                className="relative py-1 text-[11px] font-medium uppercase tracking-[0.2em] text-[#F4EFE6]/78 transition-colors hover:text-[#E5C78B] after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-[#C8A25B] after:transition-transform after:duration-300 hover:after:scale-x-100"
              >
                {t(item.label)}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <div
              role="group"
              aria-label="Idioma / Language"
              className="flex items-center rounded-full border border-[#C8A25B]/30 bg-[#0D0B0A]/65 p-0.5 text-[11px] font-mono tracking-[0.14em]"
            >
              <button
                type="button"
                data-testid="lang-pt"
                onClick={() => setLocale("pt")}
                className={`cursor-pointer rounded-full px-2.5 py-1 transition-all ${
                  locale === "pt"
                    ? "bg-[#C8A25B] font-semibold text-[#0D0B0A]"
                    : "text-[#F4EFE6]/72 hover:text-[#F4EFE6]"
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
                    ? "bg-[#C8A25B] font-semibold text-[#0D0B0A]"
                    : "text-[#F4EFE6]/72 hover:text-[#F4EFE6]"
                }`}
              >
                EN
              </button>
            </div>

            <a
              href={unit.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 rounded-full bg-[#C8A25B] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0D0B0A] shadow-[0_8px_28px_rgba(200,162,91,0.28)] transition-all hover:scale-[1.02] hover:bg-[#E5C78B] sm:inline-flex"
            >
              <span>{t(COPY.nav.reserve)}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileNavOpen((o) => !o)}
              aria-label="Abrir menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C8A25B]/30 text-[#F4EFE6] lg:hidden"
            >
              {mobileNavOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <MenuIcon className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileNavOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
              className="overflow-hidden border-t border-[#C8A25B]/20 bg-[#0D0B0A]/98 lg:hidden"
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
                    className="border-b border-[#F4EFE6]/10 pb-3 font-serif text-2xl text-[#F4EFE6]"
                  >
                    {t(item.label)}
                  </a>
                ))}
                <div className="mt-2 grid grid-cols-2 gap-3">
                  <a
                    href={UNITS.rio.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 rounded-full bg-[#C8A25B] px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#0D0B0A]"
                  >
                    Rio (GetIn)
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={UNITS.cascais.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 rounded-full border border-[#C8A25B]/50 px-4 py-3 text-xs font-medium uppercase tracking-[0.14em] text-[#E5C78B]"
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
          CHAPTER 1: CINEMATIC FULL-BLEED VIDEO HERO + KINETIC TYPE
         ========================================================= */}
      <section
        id="inicio"
        ref={heroRef}
        className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden"
      >
        {/* Looping Real Sult Cinema Background Video with Scroll Parallax */}
        <motion.div
          style={{ y: heroVideoY, scale: heroVideoScale }}
          className="pointer-events-none absolute inset-0 overflow-hidden will-change-transform"
        >
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster={assetUrl("/images/salao-01.jpg")}
            className="h-full w-full object-cover object-center"
          >
            <source
              src={assetUrl("/videos/sult-hero-reel.mp4")}
              type="video/mp4"
            />
          </video>

          {/* Warm Candlelight Breathing Glow + Directional Cinema Vignette */}
          <div className="animate-candle-breathe absolute -right-24 top-1/4 h-[520px] w-[520px] rounded-full bg-[#C8A25B]/18 blur-[140px]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0D0B0A]/94 via-[#0D0B0A]/64 to-[#0D0B0A]/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D0B0A] via-transparent to-[#0D0B0A]/68" />
          <div className="cinema-vignette absolute inset-0" />
        </motion.div>

        <div className="h-24 sm:h-28" />

        {/* Kinetic Center Editorial Copy with Scroll Parallax */}
        <motion.div
          style={{ y: heroContentY, opacity: heroContentOpacity }}
          className="relative z-10 mx-auto my-auto w-full max-w-7xl px-5 py-10 sm:px-8 lg:px-12"
        >
          <div className="max-w-4xl">
            {/* Animated Michelin Crest */}
            <motion.div
              initial={{ opacity: 0, y: 14, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.65, ease: EASE_EDITORIAL }}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#C8A25B]/42 bg-[#0D0B0A]/72 px-4 py-1.5 backdrop-blur-md"
            >
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#E5C78B]" />
              <span className="font-mono text-[10px] font-medium uppercase tracking-[0.24em] text-[#E5C78B] sm:text-[11px]">
                {t(COPY.hero.kicker)}
              </span>
            </motion.div>

            {/* Kinetic Word-by-Word Masked Headline (re-triggers smoothly on PT/EN toggle!) */}
            <h1
              key={`hero-h1-${locale}`}
              className="mt-7 font-serif text-[46px] font-light leading-[0.98] tracking-[-0.015em] text-[#F4EFE6] sm:text-[66px] lg:text-[84px]"
            >
              <KineticLine
                text={t(COPY.hero.headlineLine1)}
                baseDelay={0.75}
              />
              <KineticLine
                text={t(COPY.hero.headlineLine2)}
                baseDelay={1.15}
                className="mt-1 italic font-normal"
                wordClassName="text-gold-shimmer"
              />
            </h1>

            {/* Sweeping Gold Accent Rule */}
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.95, delay: 1.35, ease: EASE_EDITORIAL }}
              className="mt-6 h-px w-36 origin-left bg-gradient-to-r from-[#C8A25B] via-[#E5C78B] to-transparent"
            />

            <motion.p
              key={`hero-lead-${locale}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 1.42, ease: EASE_EDITORIAL }}
              className="mt-6 max-w-xl text-[15px] font-light leading-[1.8] text-[#F4EFE6]/86 sm:text-[17px]"
            >
              {t(COPY.hero.lead)}
            </motion.p>

            {/* Primary Actions — Single Clean Row on Desktop with Gold Sheen */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 1.58, ease: EASE_EDITORIAL }}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <a
                href={unit.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold-sheen group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-[#C8A25B] px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0D0B0A] shadow-[0_14px_40px_rgba(200,162,91,0.34)] transition-all duration-300 hover:scale-[1.02] hover:bg-[#E5C78B]"
              >
                <span className="relative z-10">
                  {activeUnit === "rio"
                    ? t(COPY.hero.ctaReserveRio)
                    : t(COPY.hero.ctaReserveCascais)}
                </span>
                <ArrowUpRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href="#cardapio"
                className="inline-flex items-center gap-2 rounded-full border border-[#F4EFE6]/32 bg-[#0D0B0A]/55 px-5 py-3.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#F4EFE6] backdrop-blur-sm transition-all duration-300 hover:scale-[1.02] hover:border-[#C8A25B] hover:text-[#E5C78B]"
              >
                <span>{t(COPY.hero.ctaMenu)}</span>
                <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
              </a>

              <a
                href="#eventos"
                className="inline-flex items-center gap-2 rounded-full border border-[#C8A25B]/40 bg-[#0D0B0A]/55 px-5 py-3.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#E5C78B] backdrop-blur-sm transition-all duration-300 hover:scale-[1.02] hover:border-[#E5C78B] hover:bg-[#C8A25B]/15"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>{t(COPY.nav.events)}</span>
              </a>
            </motion.div>
          </div>
        </motion.div>

        {/* Bottom Architectural Dual-Unit & Live Status Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 1.7, ease: EASE_EDITORIAL }}
          className="relative z-10 border-t border-[#C8A25B]/20 bg-[#0D0B0A]/82 backdrop-blur-md"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-4 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-12">
            <div className="flex flex-wrap items-center gap-3">
              {(["rio", "cascais"] as UnitId[]).map((id, idx) => {
                const u = UNITS[id];
                const selected = activeUnit === id;
                return (
                  <button
                    key={id}
                    type="button"
                    data-testid={`hero-unit-${id}`}
                    onClick={() => handleUnitChange(id)}
                    className={`flex cursor-pointer items-center gap-2.5 rounded-full border px-4 py-2 text-left transition-all duration-300 ${
                      selected
                        ? "border-[#C8A25B] bg-[#C8A25B]/18 text-[#F4EFE6] shadow-[0_0_20px_rgba(200,162,91,0.16)]"
                        : "border-[#F4EFE6]/14 bg-transparent text-[#F4EFE6]/65 hover:border-[#C8A25B]/45 hover:text-[#F4EFE6]"
                    }`}
                  >
                    <span className="font-mono text-[10px] tracking-[0.18em] text-[#C8A25B]">
                      0{idx + 1}
                    </span>
                    <span className="text-xs font-medium">Sult {u.city}</span>
                    <span className="hidden text-[11px] text-[#F4EFE6]/55 sm:inline">
                      · {u.address}
                    </span>
                  </button>
                );
              })}
            </div>

            {liveStatus && (
              <div className="inline-flex items-center gap-2.5 text-xs font-medium text-[#E5C78B]">
                <span className="relative flex h-2.5 w-2.5">
                  {liveStatus.isOpen && (
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  )}
                  <span
                    className={`relative inline-flex h-2.5 w-2.5 rounded-full ${
                      liveStatus.isOpen ? "bg-emerald-400" : "bg-[#C8A25B]"
                    }`}
                  />
                </span>
                <span>{liveStatus.label}</span>
              </div>
            )}
          </div>
        </motion.div>
      </section>

      {/* =========================================================
          CHAPTER 2: INTERNATIONAL ACCOLADES (Staggered Cascade)
         ========================================================= */}
      <section className="relative border-b border-[#C8A25B]/15 bg-[#14100E] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: EASE_EDITORIAL }}
            className="mb-8 flex items-center gap-4"
          >
            <Award className="h-4 w-4 text-[#C8A25B]" />
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.28em] text-[#C8A25B]">
              {locale === "pt"
                ? "Reconhecimento Internacional & Nacional"
                : "International & National Accolades"}
            </p>
            <div className="hairline-brass flex-1 opacity-60" />
          </motion.div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {AWARDS.map((award, idx) => (
              <motion.div
                key={award.institution + award.region}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.7,
                  delay: idx * 0.09,
                  ease: EASE_EDITORIAL,
                }}
                whileHover={{ y: -5 }}
                className="group rounded-xl border border-[#F4EFE6]/10 bg-[#0D0B0A]/70 p-6 transition-colors duration-300 hover:border-[#C8A25B]/50 hover:bg-[#171210] hover:shadow-[0_18px_40px_-20px_rgba(200,162,91,0.28)]"
              >
                <p className="font-mono text-[10px] font-medium uppercase tracking-[0.24em] text-[#C8A25B]">
                  {award.region}
                </p>
                <p className="mt-2 font-serif text-3xl font-normal text-[#F4EFE6] transition-colors group-hover:text-[#E5C78B]">
                  {t(award.title)}
                </p>
                <p className="mt-2 text-xs text-[#F4EFE6]/65">
                  {award.institution}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          CHAPTER 3: A CASA / MANIFESTO (Opposing Scroll Parallax)
         ========================================================= */}
      <section
        id="casa"
        ref={storyRef}
        className="scroll-mt-20 bg-[#F4EFE6] py-24 text-[#1A1512] sm:py-32"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: EASE_EDITORIAL }}
            className="lg:col-span-6"
          >
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.28em] text-[#A63A24]">
              {t(COPY.story.kicker)}
            </p>
            <h2 className="mt-4 font-serif text-4xl font-normal leading-[1.08] text-[#1A1512] sm:text-5xl">
              {t(COPY.story.title)}
            </h2>

            <div className="mt-7 space-y-5 text-[15px] leading-[1.85] text-[#4A4039]">
              <p>{t(COPY.story.p1)}</p>
              <p>{t(COPY.story.p2)}</p>
            </div>

            <blockquote className="mt-9 border-l-2 border-[#A63A24] pl-6">
              <p className="font-serif text-2xl italic leading-[1.35] text-[#1A1512]">
                {t(COPY.story.quote)}
              </p>
              <footer className="mt-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#6B5D52]">
                {t(COPY.story.quoteAuthor)}
              </footer>
            </blockquote>

            <div className="mt-10 grid grid-cols-3 gap-6 border-t border-[#1A1512]/14 pt-8">
              {COPY.story.stats.map((st, idx) => (
                <motion.div
                  key={st.value}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.65,
                    delay: idx * 0.1,
                    ease: EASE_EDITORIAL,
                  }}
                >
                  <p className="font-serif text-4xl font-medium text-[#A63A24]">
                    {st.value}
                  </p>
                  <p className="mt-1 text-xs leading-snug text-[#5A4F46]">
                    {t(st.label)}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Opposing Parallax Real Sult Diptych */}
          <div className="relative lg:col-span-6">
            <div className="grid grid-cols-12 items-end gap-4 sm:gap-5">
              <motion.div
                style={{ y: storyImgLeftY }}
                className="col-span-7 overflow-hidden rounded-2xl shadow-[0_28px_60px_-20px_rgba(26,21,18,0.34)] will-change-transform"
              >
                <img
                  src={assetUrl("/images/salao-02.jpg")}
                  alt="Letreiro arquitetônico SULT sobre azulejos ocres"
                  className="aspect-[3/4] w-full object-cover transition-transform duration-700 hover:scale-[1.04]"
                />
              </motion.div>
              <motion.div
                style={{ y: storyImgRightY }}
                className="col-span-5 -mb-5 overflow-hidden rounded-2xl border-4 border-[#F4EFE6] shadow-[0_28px_60px_-20px_rgba(26,21,18,0.42)] will-change-transform"
              >
                <img
                  src={assetUrl("/images/prato-06.jpg")}
                  alt="Charcutaria italiana servida na tábua de madeira gravada SULT"
                  className="aspect-[3/4] w-full object-cover transition-transform duration-700 hover:scale-[1.05]"
                />
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.75, ease: EASE_EDITORIAL }}
              className="mt-10 rounded-2xl border border-[#1A1512]/10 bg-[#EAE2D4] p-5 shadow-md"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-[#A63A24]">
                  {locale === "pt"
                    ? "Direção Gastronômica · Brasil & Portugal"
                    : "Culinary Direction · Brazil & Portugal"}
                </p>
                <div className="flex items-center gap-3 text-xs font-medium text-[#7D5E24]">
                  <a
                    href={UNITS.rio.instagramHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline"
                  >
                    @sult.restaurante
                  </a>
                  <span>·</span>
                  <a
                    href={UNITS.cascais.instagramHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline"
                  >
                    @sult.cascais
                  </a>
                </div>
              </div>
              <p className="mt-2 font-serif text-xl font-medium text-[#1A1512]">
                Nelson Soares & Júlia Lottus
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#5A4F46]">
                {locale === "pt"
                  ? "Fundador à frente da expansão internacional em Cascais e chef sócia eleita Chef Revelação comandando a cozinha carioca em Botafogo."
                  : "Founder leading international expansion in Cascais alongside partner-chef Júlia Lottus commanding the Rio de Janeiro flagship."}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =========================================================
          CHAPTER 4: DARK HAUTE-GASTRONOMIE DUAL-COUNTRY MENU
         ========================================================= */}
      <section
        id="cardapio"
        className="scroll-mt-20 relative overflow-hidden bg-[#0D0B0A] py-24 text-[#F4EFE6] sm:py-32"
      >
        <div
          aria-hidden="true"
          className="animate-candle-breathe pointer-events-none absolute -top-24 right-0 h-[440px] w-[440px] rounded-full bg-[#A63A24]/16 blur-[150px]"
        />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, ease: EASE_EDITORIAL }}
            className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end"
          >
            <div className="max-w-2xl">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.28em] text-[#C8A25B]">
                {t(COPY.menu.kicker)}
              </p>
              <h2 className="mt-4 font-serif text-4xl font-light leading-[1.06] text-[#F4EFE6] sm:text-5xl lg:text-[3.4rem]">
                {t(COPY.menu.title)}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#F4EFE6]/72 sm:text-[15px]">
                {t(unit.menuNote)}
              </p>
            </div>

            {/* Spring-Sliding Dual Country Switcher */}
            <div
              role="tablist"
              aria-label="Selecionar unidade do cardápio"
              className="relative inline-flex self-start rounded-full border border-[#C8A25B]/35 bg-[#171311] p-1 lg:self-end"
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
                    className={`relative cursor-pointer rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] transition-colors duration-300 ${
                      isSelected
                        ? "text-[#0D0B0A]"
                        : "text-[#F4EFE6]/70 hover:text-[#F4EFE6]"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="activeUnitPill"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                        className="absolute inset-0 rounded-full bg-[#C8A25B] shadow-[0_0_24px_rgba(200,162,91,0.34)]"
                      />
                    )}
                    <span className="relative z-10">
                      {id === "rio" ? "Rio de Janeiro (R$)" : "Cascais (€)"}
                    </span>
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Spring-Sliding Category Filter Tabs */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#F4EFE6]/12 pb-5">
            <div className="flex flex-wrap gap-2 sm:gap-3">
              {unit.categories.map((cat) => {
                const isSelected = cat.id === activeCategory.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    data-testid={`menu-cat-${cat.id}`}
                    onClick={() => setActiveCategoryId(cat.id)}
                    className={`relative cursor-pointer rounded-full px-5 py-2.5 text-xs font-medium uppercase tracking-[0.18em] transition-colors duration-300 ${
                      isSelected
                        ? "font-semibold text-[#0D0B0A]"
                        : "border border-[#F4EFE6]/15 bg-[#171311]/75 text-[#F4EFE6]/75 hover:border-[#C8A25B]/45 hover:text-[#F4EFE6]"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="activeCategoryPill"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                        className="absolute inset-0 rounded-full bg-[#C8A25B] shadow-[0_0_24px_rgba(200,162,91,0.28)]"
                      />
                    )}
                    <span className="relative z-10">{t(cat.label)}</span>
                  </button>
                );
              })}
            </div>

            <a
              href={unit.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#C8A25B]/35 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#E5C78B] transition-colors hover:border-[#E5C78B] hover:bg-[#C8A25B]/10"
            >
              <UtensilsCrossed className="h-3.5 w-3.5" />
              <span>
                {unit.city} · {unit.bookingPlatform}
              </span>
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>

          {/* Two-Column Dark Haute-Gastronomie Showcase */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeUnit}-${activeCategory.id}`}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4, ease: EASE_EDITORIAL }}
              className="mt-12 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12"
            >
              <div className="lg:sticky lg:top-28 lg:col-span-5">
                <div className="overflow-hidden rounded-2xl border border-[#C8A25B]/25 bg-[#171311] shadow-[0_32px_70px_-24px_rgba(0,0,0,0.8)]">
                  <div className="relative aspect-[4/4.6] w-full overflow-hidden">
                    <motion.img
                      initial={{ scale: 1.07 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.9, ease: EASE_EDITORIAL }}
                      src={assetUrl(activeCategory.image)}
                      alt={t(activeCategory.imageCaption)}
                      className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#171311] via-[#171311]/15 to-transparent" />
                    <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-[#C8A25B]/40 bg-[#0D0B0A]/78 px-3.5 py-1.5 backdrop-blur-md">
                      <Flame className="h-3.5 w-3.5 text-[#C8A25B]" />
                      <span className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-[#F4EFE6]">
                        {t(activeCategory.label)}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 sm:p-7">
                    <p className="font-serif text-xl italic leading-snug text-[#E5C78B]">
                      {t(activeCategory.imageCaption)}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[#F4EFE6]/68">
                      {t(COPY.menu.reservePrompt)}
                    </p>
                    <a
                      href={unit.bookingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#C8A25B] px-5 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0D0B0A] transition-all hover:scale-[1.01] hover:bg-[#E5C78B]"
                    >
                      <span>
                        {t(COPY.menu.reserveAction)} · {unit.city}
                      </span>
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="mb-6 flex flex-col gap-1 border-b border-[#C8A25B]/25 pb-4 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <h3 className="font-serif text-3xl font-normal text-[#F4EFE6]">
                      {t(activeCategory.label)}
                    </h3>
                    <p className="mt-1 text-xs italic text-[#F4EFE6]/62">
                      {t(activeCategory.subtitle)}
                    </p>
                  </div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#C8A25B]">
                    Sult {unit.city}
                  </span>
                </div>

                <ul className="divide-y divide-[#F4EFE6]/10">
                  {activeCategory.items.map((dish, idx) => (
                    <motion.li
                      key={dish.id}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.45,
                        delay: idx * 0.055,
                        ease: EASE_EDITORIAL,
                      }}
                      className="group py-5 pl-0 transition-all duration-300 first:pt-1 hover:pl-2"
                    >
                      <div className="flex items-baseline gap-3">
                        <h4 className="font-serif text-2xl font-normal text-[#F4EFE6] transition-colors group-hover:text-[#E5C78B]">
                          {t(dish.name)}
                        </h4>
                        {dish.tag && (
                          <span className="shrink-0 rounded-full border border-[#C8A25B]/35 bg-[#C8A25B]/12 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#E5C78B]">
                            {t(dish.tag)}
                          </span>
                        )}
                        <span className="menu-leader-dark hidden h-4 flex-1 sm:block" />
                        <span className="ml-auto shrink-0 font-mono text-[15px] font-semibold text-[#E5C78B]">
                          {dish.price}
                        </span>
                      </div>
                      <p className="mt-2 max-w-xl text-sm leading-[1.7] text-[#F4EFE6]/68">
                        {t(dish.description)}
                      </p>
                    </motion.li>
                  ))}
                </ul>

                <p className="mt-8 rounded-xl border border-[#F4EFE6]/10 bg-[#171311]/75 px-4 py-3.5 font-mono text-[11px] leading-relaxed text-[#F4EFE6]/62">
                  * {t(unit.currencyNote)}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* =========================================================
          CHAPTER 5: NATURAL WINES & COQUETELARIA (Candlelit Espresso)
         ========================================================= */}
      <section
        id="vinhos"
        className="scroll-mt-20 relative overflow-hidden border-t border-[#C8A25B]/15 bg-[#14100E] py-24 text-[#F4EFE6] sm:py-32"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, ease: EASE_EDITORIAL }}
            className="lg:col-span-6"
          >
            <div className="group relative overflow-hidden rounded-2xl border border-[#C8A25B]/25 shadow-[0_28px_70px_-24px_rgba(0,0,0,0.8)]">
              <img
                src={assetUrl("/images/banner-reserva.jpg")}
                alt="Taça de vinho natural e pão artesanal à luz de velas no Sult"
                className="aspect-[16/11] w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D0B0A]/80 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#C8A25B]/35 bg-[#0D0B0A]/78 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#E5C78B] backdrop-blur-md">
                  <Wine className="h-3.5 w-3.5 text-[#C8A25B]" />
                  {locale === "pt"
                    ? "Baixa Intervenção · Orgânicos · Biodinâmicos"
                    : "Low-Intervention · Organic · Biodynamic"}
                </span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, ease: EASE_EDITORIAL }}
            className="lg:col-span-6"
          >
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.28em] text-[#C8A25B]">
              {t(COPY.wines.kicker)}
            </p>
            <h2 className="mt-4 font-serif text-4xl font-light leading-[1.08] text-[#F4EFE6] sm:text-5xl">
              {t(COPY.wines.title)}
            </h2>
            <p className="mt-6 text-[15px] leading-[1.85] text-[#F4EFE6]/76">
              {t(COPY.wines.description)}
            </p>

            <div className="mt-9 space-y-5 border-t border-[#C8A25B]/20 pt-8">
              {COPY.wines.highlights.map((hl, idx) => (
                <motion.div
                  key={hl.title.pt}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.6,
                    delay: idx * 0.1,
                    ease: EASE_EDITORIAL,
                  }}
                  className="flex gap-4"
                >
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C8A25B]" />
                  <div>
                    <h3 className="font-serif text-2xl font-normal text-[#F4EFE6]">
                      {t(hl.title)}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#F4EFE6]/68">
                      {t(hl.text)}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* =========================================================
          CHAPTER 6: ASYMMETRIC EDITORIAL MAGAZINE GALLERY (Dark)
         ========================================================= */}
      <section
        id="galeria"
        className="scroll-mt-20 border-t border-[#C8A25B]/15 bg-[#0D0B0A] py-24 text-[#F4EFE6] sm:py-32"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: EASE_EDITORIAL }}
            className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end"
          >
            <div className="max-w-2xl">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.28em] text-[#C8A25B]">
                {t(COPY.gallery.kicker)}
              </p>
              <h2 className="mt-4 font-serif text-4xl font-light leading-[1.08] text-[#F4EFE6] sm:text-5xl">
                {t(COPY.gallery.title)}
              </h2>
            </div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#C8A25B]/85">
              {t(COPY.gallery.hint)}
            </p>
          </motion.div>

          <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-12">
            {GALLERY_ITEMS[0] && (
              <motion.button
                type="button"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.75, ease: EASE_EDITORIAL }}
                onClick={() => setLightboxIndex(0)}
                className="group relative block aspect-[16/10] w-full cursor-pointer overflow-hidden rounded-2xl border border-[#F4EFE6]/10 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A25B] md:col-span-8"
              >
                <img
                  src={assetUrl(GALLERY_ITEMS[0].src)}
                  alt={t(GALLERY_ITEMS[0].alt)}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D0B0A]/90 via-[#0D0B0A]/20 to-transparent" />
                <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-[#F4EFE6]/25 bg-[#0D0B0A]/65 text-[#F4EFE6] opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                  <Expand className="h-4 w-4" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#E5C78B]">
                    {t(GALLERY_ITEMS[0].location)}
                  </p>
                  <p className="mt-1.5 font-serif text-2xl font-normal text-[#F4EFE6] sm:text-3xl">
                    {t(GALLERY_ITEMS[0].caption)}
                  </p>
                </div>
              </motion.button>
            )}

            {GALLERY_ITEMS[1] && (
              <motion.button
                type="button"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.75, delay: 0.1, ease: EASE_EDITORIAL }}
                onClick={() => setLightboxIndex(1)}
                className="group relative block aspect-[4/5] w-full cursor-pointer overflow-hidden rounded-2xl border border-[#F4EFE6]/10 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A25B] md:col-span-4 md:aspect-auto md:h-full"
              >
                <img
                  src={assetUrl(GALLERY_ITEMS[1].src)}
                  alt={t(GALLERY_ITEMS[1].alt)}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D0B0A]/90 via-[#0D0B0A]/20 to-transparent" />
                <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-[#F4EFE6]/25 bg-[#0D0B0A]/65 text-[#F4EFE6] opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                  <Expand className="h-4 w-4" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#E5C78B]">
                    {t(GALLERY_ITEMS[1].location)}
                  </p>
                  <p className="mt-1.5 font-serif text-2xl font-normal text-[#F4EFE6]">
                    {t(GALLERY_ITEMS[1].caption)}
                  </p>
                </div>
              </motion.button>
            )}

            {[2, 3, 5].map((idx, col) => {
              const item = GALLERY_ITEMS[idx];
              if (!item) return null;
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.7,
                    delay: col * 0.09,
                    ease: EASE_EDITORIAL,
                  }}
                  onClick={() => setLightboxIndex(idx)}
                  className="group relative block aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-2xl border border-[#F4EFE6]/10 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A25B] md:col-span-4"
                >
                  <img
                    src={assetUrl(item.src)}
                    alt={t(item.alt)}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D0B0A]/90 via-[#0D0B0A]/20 to-transparent" />
                  <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-[#F4EFE6]/25 bg-[#0D0B0A]/65 text-[#F4EFE6] opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                    <Expand className="h-4 w-4" />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#E5C78B]">
                      {t(item.location)}
                    </p>
                    <p className="mt-1 font-serif text-xl font-normal leading-snug text-[#F4EFE6]">
                      {t(item.caption)}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================
          CHAPTER 7: PRIVATE EVENTS & BUYOUTS (High-Ticket Engine)
         ========================================================= */}
      <section
        id="eventos"
        className="scroll-mt-20 relative overflow-hidden border-t border-[#C8A25B]/15 bg-[#14100E] py-24 text-[#F4EFE6] sm:py-32"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: EASE_EDITORIAL }}
            className="lg:col-span-6"
          >
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.28em] text-[#C8A25B]">
              {t(COPY.events.kicker)}
            </p>
            <h2 className="mt-4 font-serif text-4xl font-light leading-[1.08] text-[#F4EFE6] sm:text-5xl">
              {t(COPY.events.title)}
            </h2>
            <p className="mt-5 text-[15px] leading-[1.85] text-[#F4EFE6]/76">
              {t(COPY.events.description)}
            </p>

            <ul className="mt-7 space-y-3.5">
              {COPY.events.perks.map((perk) => (
                <li
                  key={perk.pt}
                  className="flex items-center gap-3 text-sm text-[#F4EFE6]/88"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#C8A25B]/45 bg-[#C8A25B]/12 text-[#E5C78B]">
                    <Check className="h-3 w-3" />
                  </span>
                  <span>{t(perk)}</span>
                </li>
              ))}
            </ul>

            <div className="group mt-9 overflow-hidden rounded-2xl border border-[#C8A25B]/25 shadow-2xl">
              <img
                src={assetUrl("/images/banner-contato.jpg")}
                alt="Guardanapo de linho bordado SULT e talheres sobre mesa iluminada"
                className="aspect-[16/10] w-full object-cover object-bottom transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, delay: 0.1, ease: EASE_EDITORIAL }}
            className="lg:col-span-6"
          >
            <form
              onSubmit={handleEventSubmit}
              className="rounded-3xl border border-[#C8A25B]/28 bg-[#0D0B0A] p-7 shadow-[0_32px_70px_-30px_rgba(0,0,0,0.85)] sm:p-9"
            >
              <div className="flex items-center gap-2.5 text-[#E5C78B]">
                <Sparkles className="h-4 w-4 text-[#C8A25B]" />
                <span className="font-mono text-[11px] uppercase tracking-[0.22em]">
                  Concierge Sult
                </span>
              </div>
              <h3 className="mt-2 font-serif text-3xl font-normal text-[#F4EFE6]">
                {t(COPY.events.form.title)}
              </h3>

              <div className="mt-6">
                <label className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#C8A25B]/85">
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
                          ? "border-[#C8A25B] bg-[#C8A25B]/15 text-[#F4EFE6]"
                          : "border-[#F4EFE6]/12 bg-[#14100E] text-[#F4EFE6]/68 hover:border-[#C8A25B]/45"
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
                    className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#C8A25B]/85"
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
                    className="mt-2 w-full rounded-xl border border-[#F4EFE6]/15 bg-[#14100E] px-4 py-3 text-sm text-[#F4EFE6] placeholder-[#7C7168] focus:border-[#C8A25B] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="event-date"
                    className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#C8A25B]/85"
                  >
                    <Calendar className="h-3 w-3 text-[#C8A25B]" />
                    {t(COPY.events.form.dateLabel)}
                  </label>
                  <input
                    id="event-date"
                    type="date"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    style={{ colorScheme: "dark" }}
                    className="mt-2 w-full rounded-xl border border-[#F4EFE6]/15 bg-[#14100E] px-4 py-3 text-sm text-[#F4EFE6] focus:border-[#C8A25B] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="event-guests"
                    className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#C8A25B]/85"
                  >
                    <Users className="h-3 w-3 text-[#C8A25B]" />
                    {t(COPY.events.form.guestsLabel)}
                  </label>
                  <select
                    id="event-guests"
                    value={eventGuests}
                    onChange={(e) => setEventGuests(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-[#F4EFE6]/15 bg-[#14100E] px-4 py-3 text-sm text-[#F4EFE6] focus:border-[#C8A25B] focus:outline-none"
                  >
                    <option value="12–20">12 – 20</option>
                    <option value="20–35">20 – 35</option>
                    <option value="35–60">35 – 60 (Buyout)</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="event-occasion"
                    className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#C8A25B]/85"
                  >
                    {t(COPY.events.form.occasionLabel)}
                  </label>
                  <select
                    id="event-occasion"
                    value={eventOccasionIdx}
                    onChange={(e) =>
                      setEventOccasionIdx(Number(e.target.value))
                    }
                    className="mt-2 w-full rounded-xl border border-[#F4EFE6]/15 bg-[#14100E] px-4 py-3 text-sm text-[#F4EFE6] focus:border-[#C8A25B] focus:outline-none"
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
                    className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#C8A25B]/85"
                  >
                    {t(COPY.events.form.notesLabel)}
                  </label>
                  <textarea
                    id="event-notes"
                    rows={3}
                    value={eventNotes}
                    onChange={(e) => setEventNotes(e.target.value)}
                    placeholder={t(COPY.events.form.notesPlaceholder)}
                    className="mt-2 w-full resize-none rounded-xl border border-[#F4EFE6]/15 bg-[#14100E] px-4 py-3 text-sm text-[#F4EFE6] placeholder-[#7C7168] focus:border-[#C8A25B] focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="btn-gold-sheen relative mt-6 flex w-full cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full bg-[#C8A25B] px-6 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#0D0B0A] shadow-[0_12px_36px_rgba(200,162,91,0.28)] transition-all hover:scale-[1.01] hover:bg-[#E5C78B]"
              >
                <span className="relative z-10">
                  {t(COPY.events.form.submit)}
                </span>
                <ArrowUpRight className="relative z-10 h-4 w-4" />
              </button>

              {eventSubmitted && (
                <p className="mt-4 rounded-xl border border-[#C8A25B]/35 bg-[#C8A25B]/10 px-4 py-3 text-xs leading-relaxed text-[#E5C78B]">
                  {t(COPY.events.form.success)}
                </p>
              )}
            </form>
          </motion.div>
        </div>
      </section>

      {/* =========================================================
          CHAPTER 8: DUAL-UNIT LOCATIONS & RESERVATIONS (Warm Parchment)
         ========================================================= */}
      <section
        id="unidades"
        className="scroll-mt-20 bg-[#F4EFE6] py-24 text-[#1A1512] sm:py-32"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: EASE_EDITORIAL }}
            className="max-w-2xl"
          >
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.28em] text-[#A63A24]">
              {t(COPY.unitsSection.kicker)}
            </p>
            <h2 className="mt-3 font-serif text-4xl font-normal text-[#1A1512] sm:text-5xl">
              {t(COPY.unitsSection.title)}
            </h2>
          </motion.div>

          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            {(["rio", "cascais"] as UnitId[]).map((id, idx) => {
              const u = UNITS[id];
              return (
                <motion.article
                  key={id}
                  initial={{ opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.75,
                    delay: idx * 0.12,
                    ease: EASE_EDITORIAL,
                  }}
                  whileHover={{ y: -4 }}
                  className="flex flex-col justify-between rounded-3xl border border-[#1A1512]/12 bg-[#FAF7F1] p-8 shadow-[0_24px_54px_-34px_rgba(26,21,18,0.24)] transition-shadow hover:shadow-[0_32px_68px_-28px_rgba(26,21,18,0.34)] sm:p-10"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full bg-[#A63A24]/10 px-3.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A63A24]">
                        {t(u.badge)}
                      </span>
                      <span className="font-mono text-[11px] text-[#7A6F67]">
                        {u.coordinates}
                      </span>
                    </div>

                    <h3 className="mt-5 font-serif text-4xl font-medium text-[#1A1512]">
                      Sult {u.city}
                    </h3>
                    <p className="mt-1 text-sm text-[#5A4F46]">
                      {t(u.neighborhood)}
                    </p>

                    <div className="mt-7 space-y-3 border-y border-[#1A1512]/10 py-6 text-sm text-[#3A322D]">
                      <div className="flex items-start gap-3">
                        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#A63A24]" />
                        <div>
                          <p className="font-medium text-[#1A1512]">
                            {u.address}
                          </p>
                          <p className="text-[#5A4F46]">{u.postal}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Phone className="h-4 w-4 shrink-0 text-[#A63A24]" />
                        <span>{u.phone}</span>
                        {u.email && (
                          <span className="text-[#5A4F46]">· {u.email}</span>
                        )}
                      </div>
                      <div className="flex items-center gap-3">
                        <Instagram className="h-4 w-4 shrink-0 text-[#A63A24]" />
                        <a
                          href={u.instagramHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline decoration-[#A63A24]/40 underline-offset-4 transition-colors hover:text-[#A63A24]"
                        >
                          {u.instagramHandle}
                        </a>
                      </div>
                    </div>

                    <div className="mt-6">
                      <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#5A4F46]">
                        <Clock className="h-3.5 w-3.5 text-[#A63A24]" />
                        {t(COPY.unitsSection.hoursTitle)}
                      </p>
                      <dl className="mt-3.5 space-y-2 text-sm">
                        {u.hours.map((row) => (
                          <div
                            key={row.days.pt}
                            className="flex items-center justify-between gap-4 border-b border-dashed border-[#1A1512]/10 pb-2 last:border-b-0"
                          >
                            <dt className="text-[#4A4039]">{t(row.days)}</dt>
                            <dd className="font-mono text-xs text-[#1A1512]">
                              {row.time}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <a
                      href={u.bookingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#1A1512] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#E5C78B] transition-all hover:bg-[#2B231E]"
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
                      className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#1A1512]/25 px-5 py-3.5 text-xs font-medium uppercase tracking-[0.14em] text-[#1A1512] transition-colors hover:border-[#1A1512]"
                    >
                      <span>{t(COPY.unitsSection.directions)}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================
          MINIMAL ARCHITECTURAL FOOTER (Obsidian + Brass)
         ========================================================= */}
      <footer className="border-t border-[#C8A25B]/20 bg-[#0D0B0A] py-16 text-[#D8CBB8]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
            <div>
              <p className="font-serif text-4xl font-medium tracking-[0.28em] text-[#F4EFE6]">
                SULT
              </p>
              <p className="mt-2 text-sm text-[#B8A997]">
                {t(COPY.footer.tagline)}
              </p>
              <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-[#C8A25B]">
                Guia Michelin · Bib Gourmand · VEJA Rio · 50 Best Discovery
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-xs uppercase tracking-[0.16em]">
              <a
                href={UNITS.rio.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[#E5C78B]"
              >
                @sult.restaurante
              </a>
              <span className="text-[#C8A25B]/40">·</span>
              <a
                href={UNITS.cascais.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[#E5C78B]"
              >
                @sult.cascais
              </a>
              <span className="text-[#C8A25B]/40">·</span>
              <button
                type="button"
                onClick={() => setLocale(locale === "pt" ? "en" : "pt")}
                className="cursor-pointer font-mono text-[#E5C78B] transition-colors hover:text-[#F4EFE6]"
              >
                {locale === "pt" ? "English Version" : "Versão em Português"}
              </button>
            </div>
          </div>

          <div className="mt-12 flex flex-col justify-between gap-3 border-t border-[#F4EFE6]/10 pt-6 font-mono text-[11px] text-[#8E8174] sm:flex-row">
            <p>
              © {new Date().getFullYear()} Sult Restaurante.{" "}
              {t(COPY.footer.rights)}
            </p>
            <p>Botafogo, Rio de Janeiro · Rua das Flores, Cascais</p>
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
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0A0807]/95 p-4 backdrop-blur-md sm:p-8"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Fechar"
              className="absolute right-5 top-5 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#F4EFE6]/20 bg-[#0D0B0A]/80 text-[#F4EFE6] transition-colors hover:border-[#C8A25B] hover:text-[#E5C78B]"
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
              className="absolute left-4 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#F4EFE6]/20 bg-[#0D0B0A]/80 text-[#F4EFE6] transition-colors hover:border-[#C8A25B] hover:text-[#E5C78B] sm:left-8"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div
              onClick={(e) => e.stopPropagation()}
              className="max-w-5xl text-center"
            >
              <img
                src={assetUrl(GALLERY_ITEMS[lightboxIndex].src)}
                alt={t(GALLERY_ITEMS[lightboxIndex].alt)}
                className="max-h-[76vh] w-auto rounded-2xl border border-[#C8A25B]/25 object-contain shadow-2xl"
              />
              <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.22em] text-[#C8A25B]">
                {t(GALLERY_ITEMS[lightboxIndex].location)}
              </p>
              <p className="mt-1 font-serif text-2xl italic text-[#F4EFE6]">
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
              className="absolute right-4 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#F4EFE6]/20 bg-[#0D0B0A]/80 text-[#F4EFE6] transition-colors hover:border-[#C8A25B] hover:text-[#E5C78B] sm:right-8"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
