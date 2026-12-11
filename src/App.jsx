import React, { useCallback, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { RotateCcw } from "lucide-react";
import { GoldDivider } from "./components/GoldOrnament";

const PETAL_SLOTS = [
  { left: "28%", delay: 0.3, drift: -18, scale: 0.95 },
  { left: "36%", delay: 1.5, drift: 16, scale: 1.1 },
  { left: "44%", delay: 0.8, drift: -12, scale: 0.85 },
  { left: "53%", delay: 2.1, drift: 20, scale: 1.05 },
  { left: "61%", delay: 0.5, drift: -16, scale: 0.9 },
  { left: "69%", delay: 1.8, drift: 14, scale: 1.0 },
  { left: "40%", delay: 2.7, drift: 12, scale: 0.8 },
  { left: "58%", delay: 3.1, drift: -14, scale: 0.92 }
];

const SPARKLE_SLOTS = [
  { left: "34%", top: "24%", delay: 0.4 },
  { left: "64%", top: "28%", delay: 1.2 },
  { left: "38%", top: "48%", delay: 0.9 },
  { left: "62%", top: "54%", delay: 1.7 },
  { left: "42%", top: "70%", delay: 0.6 },
  { left: "59%", top: "74%", delay: 2.0 }
];

function App() {
  const stageRef = useRef(null);
  const roadRef = useRef(null);
  const carRef = useRef(null);
  const timelineRef = useRef(null);
  const [carSrc, setCarSrc] = useState("/images/decorated-wedding-car-clean.png");

  const playFilm = useCallback(() => {
    const stage = stageRef.current;
    const road = roadRef.current;
    const car = carRef.current;
    if (!stage || !road || !car) return undefined;

    if (timelineRef.current) {
      timelineRef.current.kill();
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const quoteOne = stage.querySelector(".quote-one");
    const quoteTwo = stage.querySelector(".quote-two");
    const finaleItems = stage.querySelectorAll(".finale-reveal");
    const finaleWrap = stage.querySelector(".finale-overlay");
    const petals = stage.querySelectorAll(".floating-petal");
    const sparkles = stage.querySelectorAll(".gold-sparkle");

    const stageHeight = stage.getBoundingClientRect().height || 800;
    const carHeight = car.getBoundingClientRect().height || 260;

    gsap.killTweensOf([
      road,
      car,
      quoteOne,
      quoteTwo,
      finaleWrap,
      finaleItems,
      petals,
      sparkles
    ]);

    if (reducedMotion) {
      gsap.set(road, { scale: 1 });
      gsap.set(car, { autoAlpha: 0 });
      gsap.set([quoteOne, quoteTwo], { autoAlpha: 0 });
      gsap.set(finaleWrap, { autoAlpha: 1 });
      gsap.set(finaleItems, { y: 0, autoAlpha: 1 });
      gsap.set([petals, sparkles], { autoAlpha: 0 });
      return undefined;
    }

    // Initial state: quiet golden-hour empty wedding road
    gsap.set(road, { scale: 1.07, transformOrigin: "50% 42%" });
    gsap.set(car, {
      xPercent: -50,
      y: -carHeight * 0.92,
      scale: 0.54,
      rotation: 0,
      autoAlpha: 0,
      transformOrigin: "50% 50%"
    });
    gsap.set(quoteOne, { y: 18, autoAlpha: 0 });
    gsap.set(quoteTwo, { y: 18, autoAlpha: 0 });
    gsap.set(finaleWrap, { autoAlpha: 0 });
    gsap.set(finaleItems, { y: 16, autoAlpha: 0 });
    gsap.set(petals, { y: -24, autoAlpha: 0 });
    gsap.set(sparkles, { scale: 0.4, autoAlpha: 0 });

    const tl = gsap.timeline({ defaults: { ease: "power2.out" } });

    // Subtle cinematic camera pull-back across the whole journey
    tl.to(
      road,
      {
        scale: 1,
        duration: 13.5,
        ease: "sine.inOut"
      },
      0
    );

    // 1. Short cinematic pause on empty road, then Quote 1 fades in
    tl.to(quoteOne, { y: 0, autoAlpha: 1, duration: 1.0, ease: "power2.out" }, 0.9)
      .to(quoteOne, { y: -10, autoAlpha: 0, duration: 0.85, ease: "power2.in" }, 3.8);

    // 2. BMW enters from distant background and gradually approaches foreground with perspective scaling
    tl.to(car, { autoAlpha: 1, duration: 0.9, ease: "sine.out" }, 1.2)
      .to(
        car,
        {
          y: stageHeight * 1.12,
          scale: 1.24,
          duration: 8.6,
          ease: "power1.inOut"
        },
        1.25
      )
      // Subtle organic road glide micro-tilt as the car travels down the marble path
      .to(
        car,
        {
          keyframes: [
            { rotation: -0.6, duration: 2.1, ease: "sine.inOut" },
            { rotation: 0.6, duration: 2.3, ease: "sine.inOut" },
            { rotation: -0.4, duration: 2.1, ease: "sine.inOut" },
            { rotation: 0, duration: 2.0, ease: "sine.inOut" }
          ]
        },
        1.3
      )
      .to(car, { autoAlpha: 0, duration: 0.55, ease: "sine.in" }, 9.3);

    // 3. Quote 2 enters gracefully in the sunlit upper road behind the approaching BMW
    tl.to(quoteTwo, { y: 0, autoAlpha: 1, duration: 0.95, ease: "power2.out" }, 5.05)
      .to(quoteTwo, { y: -10, autoAlpha: 0, duration: 0.85, ease: "power2.in" }, 7.35);

    // 4. Final wedding reveal unfolds smoothly as the BMW sweeps through the foreground
    tl.to(finaleWrap, { autoAlpha: 1, duration: 0.7 }, 8.05)
      .to(".finale-save", { y: 0, autoAlpha: 1, duration: 0.85 }, 8.15)
      .to(".finale-date", { y: 0, autoAlpha: 1, duration: 0.8 }, 8.85)
      .to(".finale-divider-top", { y: 0, autoAlpha: 1, duration: 0.55 }, 9.35)
      .to(".finale-celebration", { y: 0, autoAlpha: 1, duration: 0.75 }, 9.65)
      .to(
        ".finale-couple",
        { y: 0, autoAlpha: 1, duration: 1.0, ease: "power3.out" },
        10.25
      )
      .to(".finale-divider-bottom", { y: 0, autoAlpha: 1, duration: 0.55 }, 10.85)
      .to(
        ".finale-tagline",
        { y: 0, autoAlpha: 0.94, duration: 0.9, ease: "power2.out" },
        11.2
      );

    // Continuous gentle floating petals
    petals.forEach((petal, idx) => {
      const slot = PETAL_SLOTS[idx % PETAL_SLOTS.length];
      gsap.fromTo(
        petal,
        { y: -30, x: 0, autoAlpha: 0, rotation: idx * 32, scale: slot.scale },
        {
          y: stageHeight * 0.96,
          x: slot.drift,
          rotation: idx % 2 === 0 ? 220 : -200,
          duration: 7.5 + (idx % 3) * 1.3,
          delay: slot.delay,
          repeat: -1,
          ease: "none",
          keyframes: [
            { autoAlpha: 0.82, duration: 1.1 },
            { autoAlpha: 0.76, duration: 5.0 },
            { autoAlpha: 0, duration: 1.4 }
          ]
        }
      );
    });

    // Soft golden-hour ambient light sparkles along the floral borders
    sparkles.forEach((sparkle, idx) => {
      const slot = SPARKLE_SLOTS[idx % SPARKLE_SLOTS.length];
      gsap.to(sparkle, {
        autoAlpha: 0.72,
        scale: 1,
        duration: 1.8 + (idx % 2) * 0.7,
        delay: slot.delay,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });
    });

    timelineRef.current = tl;
    return () => tl.kill();
  }, []);

  useEffect(() => {
    const cleanup = playFilm();
    return () => {
      if (cleanup) cleanup();
      if (timelineRef.current) timelineRef.current.kill();
    };
  }, [playFilm]);

  return (
    <main className="opening">
      <section
        className="opening-stage"
        ref={stageRef}
        aria-label="Aarav and Ananya — Save the Date"
      >
        <div className="road-backdrop-blur" aria-hidden="true" />

        <div className="road-camera" ref={roadRef}>
          <img
            className="road-artwork"
            src="/images/road.jpg"
            alt="Royal Indian wedding ivory marble pathway lined with roses, jasmine, marigolds, and brass diyas"
            loading="eager"
          />
        </div>

        {/* Golden-hour sunlight & warm cinematic vignette */}
        <div className="golden-hour-wash" aria-hidden="true" />

        {/* Ambient golden sparkles & floating rose/marigold petals */}
        <div className="ambient-layer" aria-hidden="true">
          {SPARKLE_SLOTS.map((slot, idx) => (
            <span
              key={`sp-${idx}`}
              className="gold-sparkle"
              style={{ left: slot.left, top: slot.top }}
            />
          ))}
          {PETAL_SLOTS.map((slot, idx) => (
            <span
              key={`pt-${idx}`}
              className={`floating-petal ${idx % 3 === 0 ? "petal-marigold" : ""}`}
              style={{ left: slot.left }}
            />
          ))}
        </div>

        {/* BMW 7 Series Wedding Car */}
        <div className="moving-car" ref={carRef} aria-hidden="true">
          <img
            className="car-artwork"
            src={carSrc}
            alt=""
            loading="eager"
            onError={() => setCarSrc("/images/decorated-wedding-car.png")}
          />
        </div>

        {/* Timed Journey Quotes */}
        <p className="journey-quote quote-one">
          SOME JOURNEYS ARE
          <br />
          WRITTEN IN DESTINY...
        </p>

        <p className="journey-quote quote-two">
          AND SOME BEGIN WITH
          <br />
          A BEAUTIFUL YES.
        </p>

        {/* Final Save-the-Date Reveal */}
        <div className="finale-overlay">
          <p className="finale-save finale-reveal">SAVE THE DATE</p>
          <p className="finale-date finale-reveal">2nd February 2027</p>

          <div className="finale-divider finale-divider-top finale-reveal" aria-hidden="true">
            <GoldDivider className="gold-divider-svg" />
          </div>

          <p className="finale-celebration finale-reveal">
            For The Wedding Celebration Of
          </p>

          <h1 className="finale-couple finale-reveal">AARAV &amp; ANANYA</h1>

          <div className="finale-divider finale-divider-bottom finale-reveal" aria-hidden="true">
            <GoldDivider className="gold-divider-svg" />
          </div>

          <p className="finale-tagline finale-reveal">
            MOHABBAT KI GAADI CHAL PADI HAI...
          </p>
        </div>

        <button
          type="button"
          className="replay-button"
          onClick={playFilm}
          aria-label="Replay wedding road film"
          title="Replay"
        >
          <RotateCcw size={14} strokeWidth={2} />
        </button>
      </section>
    </main>
  );
}

export default App;
