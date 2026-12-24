import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Heart, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import Background from "./components/Background";
import Envelope, { type EnvelopePhase } from "./components/Envelope";
import LetterCard from "./components/LetterCard";
import { LETTER } from "./content/letter";

type Stage = "sealed" | "opening" | "reading" | "closing";

export default function App() {
  const [stage, setStage] = useState<Stage>("sealed");
  const timers = useRef<number[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach((t) => window.clearTimeout(t));
  }, []);

  useEffect(() => {
    if (stage === "reading") {
      scrollRef.current?.scrollTo({ top: 0 });
    }
  }, [stage]);

  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  };

  const handleOpen = () => {
    if (stage !== "sealed") return; // ignore repeats while animating
    setStage("opening");
    // seal breaks → flap lifts → letter rises → fade into reading
    later(() => setStage("reading"), 2300);
  };

  const handleFold = () => {
    if (stage !== "reading") return;
    setStage("closing");
    // letter slips back in → flap folds down → seal is pressed anew
    later(() => setStage("sealed"), 2500);
  };

  const envelopePhase: EnvelopePhase =
    stage === "opening" ? "opening" : stage === "closing" ? "closing" : "sealed";

  return (
    <div className="font-serif relative min-h-[100dvh] overflow-x-clip bg-ivory text-cocoa">
      <Background />

      <p aria-live="polite" className="sr-only">
        {stage === "opening" && "Your letter is opening."}
        {stage === "reading" && "Your letter is open. Take your time reading."}
        {stage === "closing" && "Folding your letter away."}
        {stage === "sealed" && "The envelope is sealed and ready to open."}
      </p>

      <AnimatePresence mode="wait" initial={false}>
        {stage === "reading" ? (
          <motion.main
            key="letter"
            ref={scrollRef}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="letter-scroll relative z-10 h-[100dvh] overflow-y-auto"
          >
            <div className="mx-auto flex min-h-full w-full max-w-[720px] flex-col items-center px-4 py-10 sm:px-6 sm:py-14">
              <div className="my-auto w-full max-w-[680px]">
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.45, duration: 0.7, ease: "easeOut" }}
                  className="font-hand mb-6 flex items-center justify-center gap-2 text-[1.5rem] text-cocoa/60"
                >
                  <Sparkles size={14} className="text-gold" aria-hidden />
                  {LETTER.readingHint}
                  <Heart size={12} className="fill-dusty text-dusty" aria-hidden />
                </motion.p>

                <LetterCard onFold={handleFold} folding={false} />
              </div>
            </div>
          </motion.main>
        ) : (
          <motion.main
            key="envelope"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -14, scale: 0.98 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="relative z-10 flex min-h-[100dvh] flex-col items-center justify-center px-5 py-12 text-center"
          >
            <h1 className="sr-only">A little something for you — open your letter</h1>

            <motion.div
              animate={
                stage === "opening"
                  ? { opacity: 0, y: -16 }
                  : { opacity: 1, y: 0 }
              }
              transition={{ duration: 0.55, ease: "easeOut" }}
            >
              <p className="font-hand text-[2.1rem] leading-tight text-cocoa/85 sm:text-[2.7rem]">
                {LETTER.introLine}
              </p>
              <div
                aria-hidden
                className="mx-auto mt-4 flex max-w-[180px] items-center gap-3"
              >
                <span className="h-px flex-1 bg-gradient-to-r from-transparent to-gold/70" />
                <Heart size={11} className="fill-dusty text-dusty" />
                <span className="h-px flex-1 bg-gradient-to-l from-transparent to-gold/70" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.9, ease: "easeOut" }}
              className="mt-10 w-full max-w-[540px] sm:max-w-[590px]"
            >
              <Envelope phase={envelopePhase} onOpen={handleOpen} />
            </motion.div>

            <motion.div
              animate={
                stage === "opening"
                  ? { opacity: 0, y: 12 }
                  : { opacity: 1, y: 0 }
              }
              transition={{ duration: 0.55, ease: "easeOut" }}
              className="mt-9 flex flex-col items-center gap-4"
            >
              <p className="font-display text-xl text-cocoa/70 italic sm:text-[1.35rem]">
                {LETTER.hintLine}
              </p>
              <motion.span
                aria-hidden
                animate={{ y: [0, 7, 0] }}
                transition={{ duration: 1.9, repeat: Infinity, ease: "easeInOut" }}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/50 bg-white/40 text-dusty shadow-[0_4px_14px_rgba(87,68,59,0.12)] backdrop-blur-sm"
              >
                <ChevronDown size={18} strokeWidth={1.75} />
              </motion.span>
            </motion.div>
          </motion.main>
        )}
      </AnimatePresence>
    </div>
  );
}
