import { motion } from "framer-motion";
import { Heart, Mail } from "lucide-react";
import { LETTER } from "../content/letter";

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

function Divider() {
  return (
    <div aria-hidden className="mx-auto flex max-w-[230px] items-center gap-3">
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-gold/70 to-gold/70" />
      <Heart size={12} className="fill-dusty text-dusty" />
      <span className="h-px flex-1 bg-gradient-to-l from-transparent via-gold/70 to-gold/70" />
    </div>
  );
}

type Props = {
  onFold: () => void;
  folding: boolean;
};

export default function LetterCard({ onFold, folding }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 44, scale: 0.96, rotateX: 5 }}
      animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
      exit={{
        opacity: 0,
        y: 30,
        scale: 0.95,
        rotateX: -4,
        transition: { duration: 0.55, ease: EASE_OUT },
      }}
      transition={{ duration: 0.9, ease: EASE_OUT }}
      style={{ transformPerspective: 1200 }}
      className="w-full"
    >
      <article
        aria-label="Your letter"
        className="relative overflow-hidden rounded-[5px] bg-gradient-to-b from-ivory via-[#fbf7ee] to-cream shadow-[0_35px_80px_-18px_rgba(87,68,59,0.4),0_12px_28px_rgba(87,68,59,0.16)]"
      >
        {/* paper texture + edge shading for depth */}
        <div aria-hidden className="paper-lines pointer-events-none absolute inset-0 opacity-70" />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.5),transparent_18%,transparent_82%,rgba(87,68,59,0.07))]"
        />
        {/* fine gold inner border, like good stationery */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-3 rounded-[3px] border border-gold/35 sm:inset-4"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-[18px] rounded-[2px] border border-gold/15 sm:inset-6"
        />

        <div className="relative px-7 pt-12 pb-11 sm:px-14 sm:pt-16 sm:pb-14 lg:px-16">
          <div className="mx-auto max-w-[560px]">
            {/* tiny ornament */}
            <div className="mx-auto mb-5 flex h-9 w-9 items-center justify-center rounded-full border border-gold/50 bg-cream/60">
              <Heart size={14} className="fill-dusty text-dusty" aria-hidden />
            </div>

            <h1 className="font-display text-center text-4xl leading-tight font-semibold tracking-wide text-cocoa sm:text-[2.9rem]">
              {LETTER.heading}
            </h1>

            <div className="mt-5">
              <Divider />
            </div>

            <p className="font-hand mt-9 text-[1.85rem] leading-snug text-cocoa sm:text-[2rem]">
              {LETTER.greeting}
            </p>

            <div className="mt-4 space-y-5">
              {LETTER.paragraphs.map((paragraph, i) => (
                <p
                  key={i}
                  className={
                    paragraph === "Thank you for being you."
                      ? "text-[1.18rem] leading-[1.8] font-medium text-cocoa italic sm:text-[1.22rem]"
                      : "text-[1.08rem] leading-[1.85] text-cocoa/90 sm:text-[1.15rem]"
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* signature */}
            <div className="mt-11">
              <p className="font-display text-xl text-cocoa/85 italic sm:text-[1.35rem]">
                {LETTER.closingLine}
              </p>
              <p className="font-hand mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[1.9rem] leading-[1.15] text-cocoa sm:text-[2.15rem]">
                <span>{LETTER.signature}</span>
                <motion.span
                  aria-hidden
                  animate={{ scale: [1, 1.18, 1] }}
                  transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
                  className="inline-flex"
                >
                  <Heart size={19} className="mt-1 fill-dusty text-dusty" />
                </motion.span>
              </p>
            </div>

            <div className="mt-11">
              <Divider />
            </div>

            <p className="font-display mt-7 text-center text-[1.08rem] leading-relaxed text-cocoa/70 italic sm:text-[1.15rem]">
              {LETTER.finalMessage}{" "}
              <Heart
                size={13}
                aria-hidden
                className="mb-0.5 inline fill-dusty text-dusty"
              />
            </p>
          </div>
        </div>
      </article>

      {/* fold back into the envelope */}
      <div className="mt-8 text-center">
        <button
          type="button"
          onClick={onFold}
          disabled={folding}
          className="group inline-flex items-center gap-2.5 rounded-full border border-cocoa/20 bg-white/55 px-6 py-3 font-serif text-[1.05rem] text-cocoa shadow-[0_6px_18px_rgba(87,68,59,0.12)] backdrop-blur-sm transition-all duration-300 hover:border-gold/70 hover:bg-white/85 hover:shadow-[0_10px_24px_rgba(87,68,59,0.18)] focus-visible:ring-2 focus-visible:ring-gold/70 focus-visible:ring-offset-2 focus-visible:ring-offset-ivory focus-visible:outline-none active:scale-[0.97] disabled:opacity-60"
        >
          <Mail
            size={16}
            aria-hidden
            className="text-dusty transition-transform duration-300 group-hover:-rotate-6"
          />
          {LETTER.foldButtonLabel}
        </button>
      </div>
    </motion.div>
  );
}
