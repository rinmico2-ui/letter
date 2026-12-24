import { animate, motion, useMotionValue, useTransform } from "framer-motion";
import { Heart } from "lucide-react";
import { useEffect } from "react";
import { LETTER } from "../content/letter";

export type EnvelopePhase = "sealed" | "opening" | "closing";

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];
const EASE_IN_OUT: [number, number, number, number] = [0.65, 0, 0.35, 1];

/** Tiny specks that scatter ever-so-gently when the seal gives way. */
const BURST_DOTS = Array.from({ length: 7 }, (_, i) => {
  const angle = (i / 7) * Math.PI * 2 - Math.PI / 2;
  return { x: Math.cos(angle) * 44, y: Math.sin(angle) * 36, delay: 0.08 + i * 0.02 };
});

type Props = {
  phase: EnvelopePhase;
  onOpen: () => void;
};

export default function Envelope({ phase, onOpen }: Props) {
  const isOpening = phase === "opening";
  const isSealed = phase === "sealed";
  const isClosing = phase === "closing";

  /* Flap rotation driven by a motion value so its z-index can swap
     at the halfway point (behind the letter once flipped open). */
  const flapRotate = useMotionValue(isClosing ? -180 : 0);
  const flapZ = useTransform(flapRotate, (v) => (v < -90 ? 5 : 30));

  useEffect(() => {
    if (isOpening) {
      const controls = animate(flapRotate, -180, {
        duration: 1,
        delay: 0.4,
        ease: EASE_IN_OUT,
      });
      return () => controls.stop();
    }
    if (isClosing) {
      const controls = animate(flapRotate, 0, {
        duration: 0.9,
        delay: 0.9,
        ease: EASE_IN_OUT,
      });
      return () => controls.stop();
    }
    flapRotate.set(0);
  }, [phase, isOpening, isClosing, flapRotate]);

  return (
    <div className="w-full">
      {/* gentle floating */}
      <motion.div
        animate={{ y: isSealed ? [0, -10, 0] : 0 }}
        transition={
          isSealed
            ? { duration: 5.5, repeat: Infinity, ease: "easeInOut" }
            : { duration: 0.7, ease: "easeOut" }
        }
      >
        <button
          type="button"
          onClick={onOpen}
          disabled={!isSealed}
          aria-label={isSealed ? "Open your letter" : "Opening your letter"}
          aria-expanded={!isSealed}
          className="group relative block w-full touch-manipulation rounded-lg focus-visible:ring-2 focus-visible:ring-gold/70 focus-visible:ring-offset-4 focus-visible:ring-offset-ivory focus-visible:outline-none disabled:cursor-default"
        >
          <div
            className="relative aspect-[16/10] w-full"
            style={{ perspective: 1200 }}
          >
            {/* envelope back */}
            <div className="absolute inset-0 overflow-hidden rounded-md bg-gradient-to-br from-[#f3ddd2] via-blush to-blush-deep shadow-[0_30px_60px_-15px_rgba(87,68,59,0.45)]">
              <div className="paper-grain absolute inset-0 opacity-[0.16] mix-blend-multiply" />
            </div>

            {/* the letter inside — slides up as the flap opens */}
            <motion.div
              initial={{ y: isClosing ? "-58%" : "5%" }}
              animate={
                isOpening
                  ? { y: "-58%" }
                  : { y: "5%" }
              }
              transition={
                isOpening
                  ? { duration: 1.2, delay: 1.05, ease: EASE_OUT }
                  : isClosing
                    ? { duration: 1.05, delay: 0.15, ease: EASE_IN_OUT }
                    : { duration: 0.4 }
              }
              className="absolute top-[6%] right-[4.5%] left-[4.5%] z-10 h-[88%] rounded-[3px] bg-gradient-to-b from-ivory to-cream shadow-[0_10px_30px_rgba(87,68,59,0.25)]"
            >
              <div className="paper-lines absolute inset-0 opacity-60" />
              <div className="relative flex h-full flex-col items-center px-6 pt-[9%]">
                <Heart size={13} className="fill-dusty text-dusty/70" aria-hidden />
                <p className="font-hand mt-1 text-[clamp(1.15rem,3.4vw,1.7rem)] leading-tight text-cocoa/70">
                  {LETTER.heading}
                </p>
                <div className="mt-[4%] w-3/5 space-y-2 opacity-40">
                  <div className="h-[3px] rounded-full bg-cocoa/25" />
                  <div className="h-[3px] w-4/5 rounded-full bg-cocoa/20" />
                  <div className="h-[3px] w-3/5 rounded-full bg-cocoa/15" />
                </div>
              </div>
            </motion.div>

            {/* front pocket — a full panel; the rising letter disappears
                behind it, just like a real envelope */}
            <div className="absolute inset-0 z-20 overflow-hidden rounded-md bg-gradient-to-br from-ivory via-[#f2e7d7] to-blush shadow-[inset_0_-18px_28px_rgba(87,68,59,0.10)]">
              <div className="paper-grain absolute inset-0 opacity-[0.14] mix-blend-multiply" />
              {/* delicate diagonal creases meeting where the flap tip lands */}
              <svg
                aria-hidden
                className="absolute inset-0 h-full w-full"
                viewBox="0 0 100 62.5"
                preserveAspectRatio="none"
              >
                <path
                  d="M0 62.5 L50 35 L100 62.5"
                  fill="none"
                  stroke="rgba(87,68,59,0.12)"
                  strokeWidth="0.7"
                />
                <path
                  d="M0 62.5 L50 35 L100 62.5"
                  fill="none"
                  stroke="rgba(255,255,255,0.35)"
                  strokeWidth="0.35"
                  transform="translate(0 -0.9)"
                />
              </svg>
            </div>

            {/* handwritten address on the pocket */}
            <div className="pointer-events-none absolute inset-x-0 top-[68%] z-[22] text-center">
              <p className="font-hand -rotate-2 text-[clamp(1.35rem,4.5vw,2rem)] leading-none text-cocoa/55">
                {LETTER.envelopeAddress}
              </p>
              <div className="mx-auto mt-2 h-px w-12 bg-gold/50" />
            </div>

            {/* triangular flap */}
            <motion.div
              style={{
                rotateX: flapRotate,
                zIndex: flapZ,
                transformOrigin: "top center",
                transformPerspective: 1100,
                clipPath: "polygon(0 0, 100% 0, 50% 100%)",
              }}
              className="absolute top-0 right-0 left-0 h-[56%] bg-gradient-to-b from-[#eed2c6] via-blush to-blush-deep"
            >
              <div
                className="absolute inset-0"
                style={{
                  clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                  background:
                    "linear-gradient(to bottom, rgba(255,255,255,0.35), rgba(255,255,255,0) 45%, rgba(87,68,59,0.10) 100%)",
                }}
              >
                <div className="paper-grain absolute inset-0 opacity-[0.16] mix-blend-multiply" />
              </div>
            </motion.div>

            {/* wax seal */}
            <motion.div
              initial={isClosing ? { opacity: 0, scale: 0.4, rotate: -14 } : false}
              animate={
                isOpening
                  ? { opacity: 0, scale: 1.3, rotate: 12 }
                  : { opacity: 1, scale: 1, rotate: 0 }
              }
              transition={
                isOpening
                  ? { duration: 0.45, ease: "easeOut" }
                  : isClosing
                    ? { duration: 0.5, delay: 1.65, ease: "easeOut" }
                    : { duration: 0.3 }
              }
              style={{ x: "-50%", y: "-50%" }}
              className="absolute top-[53%] left-1/2 z-40"
            >
              <div className="relative transition-transform duration-300 group-hover:scale-[1.06]">
                {/* soft inviting pulse while sealed */}
                {isSealed && (
                  <motion.span
                    aria-hidden
                    className="absolute inset-0 rounded-full border border-dusty/60"
                    animate={{ scale: [1, 1.45], opacity: [0.55, 0] }}
                    transition={{ duration: 2.4, repeat: Infinity, ease: "easeOut" }}
                  />
                )}
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#dcb3a9,#c99b91_55%,#b08277)] shadow-[0_6px_16px_rgba(87,68,59,0.35),inset_0_2px_3px_rgba(255,255,255,0.45),inset_0_-3px_5px_rgba(87,68,59,0.35)] ring-1 ring-[#a9766b]/40 sm:h-16 sm:w-16">
                  <div className="flex h-[78%] w-[78%] items-center justify-center rounded-full ring-1 ring-white/35 ring-inset">
                    <Heart
                      size={22}
                      strokeWidth={1.5}
                      className="fill-ivory/90 text-ivory drop-shadow-[0_1px_1px_rgba(87,68,59,0.4)]"
                      aria-hidden
                    />
                  </div>
                </div>
              </div>

              {/* gentle burst as the seal breaks */}
              {isOpening &&
                BURST_DOTS.map((d, i) => (
                  <motion.span
                    key={i}
                    aria-hidden
                    className="absolute top-1/2 left-1/2 h-1.5 w-1.5 rounded-full bg-dusty"
                    initial={{ x: 0, y: 0, opacity: 0.9, scale: 1 }}
                    animate={{ x: d.x, y: d.y, opacity: 0, scale: 0.4 }}
                    transition={{ duration: 0.8, delay: d.delay, ease: "easeOut" }}
                  />
                ))}
            </motion.div>
          </div>
        </button>
      </motion.div>

      {/* soft shadow beneath, breathing with the float */}
      <motion.div
        aria-hidden
        className="mx-auto mt-7 h-6 w-3/4 rounded-[50%] bg-cocoa/25 blur-xl"
        animate={
          isSealed
            ? { scaleX: [1, 0.9, 1], opacity: [0.55, 0.4, 0.55] }
            : { scaleX: 0.94, opacity: 0.45 }
        }
        transition={
          isSealed
            ? { duration: 5.5, repeat: Infinity, ease: "easeInOut" }
            : { duration: 0.7 }
        }
      />
    </div>
  );
}
