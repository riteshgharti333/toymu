"use client";

import { motion, type Variants } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

type Props = {
  text: string;
  show?: boolean;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  animationKey?: string | number;
  stagger?: number;
  delay?: number;
  direction?: "left" | "right";
  // 👇 new optional aliases (kept separate so Hero is untouched)
  staggerMs?: number;
  delayMs?: number;
};

export default function WordReveal({
  text,
  show = true,
  className = "",
  direction = "right",
  as = "h2",
  animationKey,
  stagger = 0.025,
  delay = 0.1,
  staggerMs,
  delayMs,
}: Props) {
  const MotionTag = motion[as] as typeof motion.h2;

  // Resolve timing: if *Ms props passed, they win.
  const resolvedStagger = staggerMs !== undefined ? staggerMs / 1000 : stagger;
  const resolvedDelay = delayMs !== undefined ? delayMs / 1000 : delay;

  const container: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: resolvedStagger,
        delayChildren: resolvedDelay,
      },
    },
  };

  // Direction drives the horizontal slide-in axis of each character.
  const enterX = direction === "left" ? 24 : -24;

  const unit: Variants = {
    hidden: { y: "110%", x: enterX, opacity: 0 },
    visible: {
      y: "0%",
      x: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: EASE },
    },
  };

  const words = text.split(" ");

  return (
    <MotionTag
      key={animationKey}
      className={className}
      initial="hidden"
      animate={show ? "visible" : "hidden"}
      variants={container}
    >
      {words.map((word, wi) => (
        <span
          key={`${word}-${wi}`}
          style={{
            display: "inline-block",
            whiteSpace: "nowrap",
            verticalAlign: "bottom",
          }}
        >
          {word.split("").map((char, ci) => (
            <span
              key={`${char}-${ci}`}
              style={{
                display: "inline-block",
                overflow: "hidden",
                verticalAlign: "bottom",
                paddingBottom: "0.14em",
                marginBottom: "-0.1em",
              }}
            >
              <motion.span
                style={{
                  display: "inline-block",
                  transformOrigin: "bottom left",
                }}
                variants={unit}
              >
                {char}
              </motion.span>
            </span>
          ))}
          {wi < words.length - 1 && <span>&nbsp;</span>}
        </span>
      ))}
    </MotionTag>
  );
}
