"use client";

import { motion } from "motion/react";
import { ArrowRight, Map } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { PageContainer } from "@/components/layout/PageContainer";
import { HeroBackground } from "./HeroBackground";

interface HeroSectionProps {
  startHref: string;
  lessonCount: number;
  phaseCount: number;
  hours: number;
}

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { delay: 0.1 + i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } }),
};

export function HeroSection({ startHref, lessonCount, phaseCount, hours }: HeroSectionProps) {
  return (
    <section className="relative isolate overflow-hidden pb-20 pt-24 sm:pb-28 sm:pt-32" aria-labelledby="hero-title">
      <HeroBackground />
      <PageContainer className="relative text-center">
        <motion.p custom={0} variants={fadeUp} initial="hidden" animate="show" className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-mist-300 backdrop-blur">
          <span className="size-1.5 animate-pulse-soft rounded-full bg-emerald-400" aria-hidden />
          Free · No sign-up · Project-based
        </motion.p>
        <motion.h1 id="hero-title" custom={1} variants={fadeUp} initial="hidden" animate="show" className="mx-auto mt-6 max-w-4xl text-4xl font-semibold leading-[1.05] sm:text-6xl lg:text-7xl">
          Become an AI Engineer <span className="text-gradient">by Building AI.</span>
        </motion.h1>
        <motion.p custom={2} variants={fadeUp} initial="hidden" animate="show" className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-mist-300 sm:text-xl">
          From your first API call to production-grade AI systems. Learn every concept by building one real-world AI application.
        </motion.p>
        <motion.div custom={3} variants={fadeUp} initial="hidden" animate="show" className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <ButtonLink href={startHref} size="lg">
            Start Learning <ArrowRight className="size-5" aria-hidden />
          </ButtonLink>
          <ButtonLink href="/roadmap" variant="secondary" size="lg">
            <Map className="size-5" aria-hidden /> View Curriculum
          </ButtonLink>
        </motion.div>
        <motion.dl custom={4} variants={fadeUp} initial="hidden" animate="show" className="mx-auto mt-14 grid max-w-xl grid-cols-3 gap-4">
          {[
            [String(phaseCount), "phases"],
            [String(lessonCount), "lessons"],
            [`~${hours}h`, "of guided building"],
          ].map(([value, label]) => (
            <div key={label} className="glass rounded-2xl px-3 py-4">
              <dt className="sr-only">{label}</dt>
              <dd>
                <span className="block font-display text-2xl font-semibold text-mist-100 sm:text-3xl">{value}</span>
                <span className="text-xs text-mist-400 sm:text-sm">{label}</span>
              </dd>
            </div>
          ))}
        </motion.dl>
      </PageContainer>
    </section>
  );
}
