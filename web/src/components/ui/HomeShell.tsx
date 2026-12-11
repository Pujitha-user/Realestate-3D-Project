"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { SceneFrame } from "@/components/scene/SceneFrame";
import { Button } from "@/components/ui/Button";
import { LightingSwitch } from "@/components/ui/LightingSwitch";
import { Logo } from "@/components/ui/Logo";
import { useAppStore } from "@/store/useAppStore";

export function HomeShell() {
  const lighting = useAppStore((state) => state.lighting);
  const bookingOpen = useAppStore((state) => state.bookingOpen);
  const setBookingOpen = useAppStore((state) => state.setBookingOpen);

  useEffect(() => {
    document.documentElement.dataset.theme = lighting;
  }, [lighting]);

  return (
    <main id="home" className="relative isolate min-h-screen overflow-hidden bg-bg text-fg">
      <SceneFrame />
      <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-bg/65 via-transparent to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-48 bg-gradient-to-t from-bg/70 to-transparent" />

      <motion.header
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="absolute inset-x-0 top-0 z-10 flex items-center justify-between px-6 py-6 sm:px-10 lg:px-16"
      >
        <Logo />
        <nav className="hidden items-center gap-9 text-[10px] font-medium uppercase tracking-[0.18em] md:flex">
          <a className="transition-opacity hover:opacity-60" href="#about">
            About
          </a>
          <button
            type="button"
            className="transition-opacity hover:opacity-60"
            onClick={() => setBookingOpen(true)}
          >
            Contact
          </button>
        </nav>
        <div className="flex items-center gap-2 sm:gap-4">
          <LightingSwitch />
          <Button
            className="hidden px-5 sm:inline-flex"
            onClick={() => setBookingOpen(true)}
          >
            Book a viewing <span aria-hidden="true">↗</span>
          </Button>
          <button
            type="button"
            className="grid size-10 place-items-center rounded-full border border-current/20 sm:hidden"
            aria-label="Book a viewing"
            onClick={() => setBookingOpen(true)}
          >
            ↗
          </button>
        </div>
      </motion.header>

      <motion.section
        id="about"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.15, ease: "easeOut" }}
        className="pointer-events-none absolute bottom-12 left-6 z-[2] max-w-xl sm:bottom-16 sm:left-10 lg:bottom-20 lg:left-16"
      >
        <p className="mb-4 text-[9px] font-semibold uppercase tracking-[0.3em] text-fg/65">
          An elevated address · Hyderabad
        </p>
        <h1 className="display-heading text-6xl leading-[0.88] sm:text-7xl lg:text-8xl">
          A life
          <br />
          <span className="italic">well above.</span>
        </h1>
        <div className="mt-7 flex items-center gap-4">
          <span className="h-px w-9 bg-accent" />
          <p className="text-[10px] font-medium uppercase tracking-[0.23em]">
            Live above the skyline.
          </p>
        </div>
      </motion.section>

      <div className="absolute bottom-8 right-7 z-[2] hidden items-center gap-3 text-[9px] uppercase tracking-[0.2em] text-fg/65 md:flex">
        <span className="grid size-7 place-items-center rounded-full border border-current/30">
          ↻
        </span>
        Drag to explore
      </div>
      {bookingOpen && (
        <div
          className="absolute inset-0 z-30 grid place-items-center bg-teal/45 p-5 backdrop-blur-sm"
          onClick={() => setBookingOpen(false)}
        >
          <section
            aria-labelledby="booking-title"
            aria-modal="true"
            className="glass-panel relative w-full max-w-md rounded-3xl p-8 text-fg shadow-2xl sm:p-10"
            role="dialog"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close booking information"
              className="absolute right-5 top-5 grid size-8 place-items-center rounded-full border border-current/20"
              onClick={() => setBookingOpen(false)}
            >
              ×
            </button>
            <p className="mb-4 text-[9px] uppercase tracking-[0.25em] text-fg/60">
              A private introduction
            </p>
            <h2 id="booking-title" className="display-heading text-4xl">
              Make room for a better view.
            </h2>
            <p id="contact" className="mt-4 text-sm leading-6 text-fg/75">
              Our residence team is preparing a personal preview of Pujitha
              Constructions. Enquiries and appointments will open soon.
            </p>
            <Button
              className="mt-7"
              onClick={() => setBookingOpen(false)}
              type="button"
            >
              Continue exploring
            </Button>
          </section>
        </div>
      )}
      <div className="film-grain" aria-hidden="true" />
    </main>
  );
}
