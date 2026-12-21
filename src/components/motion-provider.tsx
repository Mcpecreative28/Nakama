"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function MotionProvider({ children }: Readonly<{ children: React.ReactNode }>) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      autoRaf: false,
      duration: 1.05,
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.05
    });

    const tick = (time: number) => lenis.raf(time * 1000);
    const update = () => ScrollTrigger.update();
    lenis.on("scroll", update);
    gsap.ticker.add(tick);

    const media = gsap.matchMedia();
    media.add("(min-width: 900px)", () => {
      const context = gsap.context(() => {
        gsap.to(".spotlight-image", {
          yPercent: -9,
          ease: "none",
          scrollTrigger: {
            trigger: ".spotlight-section",
            start: "top top+=112",
            end: "bottom bottom",
            scrub: 0.8
          }
        });

        ScrollTrigger.create({
          trigger: ".spotlight-section",
          start: "top top+=112",
          end: "bottom bottom",
          pin: ".spotlight-visual",
          pinSpacing: false
        });
      });

      return () => context.revert();
    });

    return () => {
      media.revert();
      lenis.off("scroll", update);
      gsap.ticker.remove(tick);
      lenis.destroy();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return children;
}
