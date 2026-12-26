"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Spotlight } from "@/components/ui/spotlight";
import { DitheringBackground } from "@/components/ui/hero-dithering-card";
import { smoothScrollTo } from "@/lib/smoothScroll";
import { PROOF_LINE } from "@/lib/site-facts";
import { useFinePointer, useIdleAfterLoad, useReducedMotion } from "@/hooks/useMotionPrefs";

// The first word is the one search engines, screen readers and visitors without JavaScript get
const TITLES = ["Business Operations", "Sales", "Support", "Outreach", "Social Media"];

const WORD = "inline-block bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [titleNumber, setTitleNumber] = useState(0);
  const reducedMotion = useReducedMotion();
  const finePointer = useFinePointer();
  const idle = useIdleAfterLoad();
  // The shader stops drawing (speed 0) once the hero is scrolled out of view
  const heroInView = useInView(sectionRef, { margin: "100px 0px" });

  useEffect(() => {
    if (reducedMotion) return;
    const timeoutId = setTimeout(() => {
      setTitleNumber((prev) => (prev === TITLES.length - 1 ? 0 : prev + 1));
    }, 2000);
    return () => clearTimeout(timeoutId);
  }, [titleNumber, reducedMotion]);

  return (
    <section ref={sectionRef} className="relative z-10 h-screen min-h-[640px]" id="hero" aria-label="GenosAI - AI Automation Agency">
      <Card className="w-full h-full bg-transparent border-0 rounded-none relative overflow-hidden">
        {/* Dithering shader background: subtle violet tint, starts after the page has loaded.
            Touch screens and reduced-motion visitors get a still frame. */}
        {idle && (
          <div className="absolute inset-0 z-0 pointer-events-none mix-blend-screen opacity-[0.18]" aria-hidden="true">
            <DitheringBackground
              colorFront="#6d28d9"
              colorBack="#00000000"
              shape="warp"
              type="4x4"
              speed={finePointer && !reducedMotion && heroInView ? 0.18 : 0}
            />
          </div>
        )}
        {/* Soft radial vignette to focus center */}
        <div
          className="absolute inset-0 z-1 pointer-events-none"
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(ellipse at center, transparent 0%, transparent 40%, rgba(10,10,15,0.55) 100%)",
          }}
        />

        <Spotlight className="z-[2]" size={400} />

        <div className="flex h-full items-center justify-center">
          <div className="max-w-5xl w-full px-6 md:px-12 relative z-10 flex flex-col justify-center items-center text-center mx-auto">
            <span className="hero-rise block text-[0.7rem] font-semibold tracking-[0.2em] uppercase text-violet-300/80 mb-6">
              AI Automation Agency
            </span>

            {/* The h1 is the static headline plus one stable phrase, so search engines and screen readers
                read one clean sentence. The rotating line below it is decorative. */}
            <div className="hero-rise hero-rise-1 font-display text-[clamp(2.5rem,6vw,5.5rem)] font-normal leading-[0.95] tracking-[-0.03em] mb-8 max-w-4xl mx-auto">
              <h1>
                <span className={WORD}>We</span> <span className={WORD}>Build</span> <span className={WORD}>AI</span>{" "}
                <span className={WORD}>Systems</span>{" "}
                <br />
                <span className={WORD}>That</span> <span className={WORD}>Automate</span> <span className={WORD}>Your</span>
                <span className="sr-only"> {TITLES[0]}</span>
              </h1>
              <div aria-hidden="true">
                <span className="relative inline-block h-[1.1em] overflow-hidden align-bottom">
                  {/* Invisible longest word reserves the width; each word is centred inside it */}
                  <span className="invisible">Business Operations</span>
                  {TITLES.map((title, index) => (
                    <motion.span
                      key={title}
                      className="absolute inset-x-0 top-0 text-center"
                      initial={false}
                      transition={{ type: "spring", stiffness: 50 }}
                      animate={
                        titleNumber === index
                          ? { y: 0, opacity: 1 }
                          : {
                              y: titleNumber > index ? "-150%" : "150%",
                              opacity: 0,
                            }
                      }
                    >
                      <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60">{title}</span>
                    </motion.span>
                  ))}
                </span>
              </div>
            </div>

            {/* Width in rem, not ch: ch depends on the font's "0", which differs between the fallback and Satoshi,
                so a ch width made this paragraph re-wrap (and the hero jump) when the font loaded */}
            <p className="hero-rise hero-rise-2 text-[1.05rem] md:text-[1.15rem] leading-[1.7] text-white/70 max-w-[46rem] mx-auto">
              GenosAI builds custom AI chatbots, voice AI agents and workflow automation that run in
              production, not just in demos. Founder-led: {PROOF_LINE}.
            </p>

            <div className="hero-rise hero-rise-3 flex flex-wrap gap-4 mt-10 justify-center">
              <Link
                href="/strategy-call"
                className="inline-block px-8 py-4 text-[0.9rem] font-semibold tracking-[0.06em] uppercase bg-white text-[#0A0A0F] rounded-full transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_40px_rgba(255,255,255,0.15)] motion-reduce:hover:translate-y-0"
              >
                Book a Discovery Call
              </Link>
              <a
                href="#case-studies"
                onClick={smoothScrollTo}
                className="inline-block px-8 py-4 text-[0.9rem] font-semibold tracking-[0.06em] uppercase border border-white/25 text-white/80 rounded-full transition-all hover:border-white/50 hover:text-white"
              >
                See Case Studies
              </a>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div
          aria-hidden="true"
          className="hero-rise hero-rise-4 absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[0.7rem] font-semibold tracking-[0.15em] uppercase text-white/50 z-20"
        >
          <span>Scroll</span>
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="motion-safe:animate-[bounce-scroll_2s_infinite]"
          >
            <path d="M12 5v14M5 12l7 7 7-7" />
          </svg>
        </div>
      </Card>
    </section>
  );
}
