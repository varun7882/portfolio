"use client";

import { useState, useEffect, useCallback } from "react";

const phrases = [
  "the web.",
  "fun.",
  "mobile.",
  "myself.",
  "the cloud.",
  "... because what else to do?",
];

function useTypingAnimation(phrases: string[], typingSpeed = 80, deletingSpeed = 40, pauseTime = 2000) {
  const [text, setText] = useState("");
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const tick = useCallback(() => {
    const current = phrases[phraseIndex];

    if (!isDeleting) {
      setText(current.slice(0, text.length + 1));
      if (text.length + 1 === current.length) {
        setTimeout(() => setIsDeleting(true), pauseTime);
        return;
      }
    } else {
      setText(current.slice(0, text.length - 1));
      if (text.length - 1 === 0) {
        setIsDeleting(false);
        setPhraseIndex((phraseIndex + 1) % phrases.length);
        return;
      }
    }
  }, [text, phraseIndex, isDeleting, phrases, pauseTime]);

  useEffect(() => {
    const speed = isDeleting ? deletingSpeed : typingSpeed;
    const timer = setTimeout(tick, speed);
    return () => clearTimeout(timer);
  }, [tick, isDeleting, typingSpeed, deletingSpeed]);

  return text;
}

export function Hero() {
  const animatedText = useTypingAnimation(phrases);

  return (
    <section className="relative flex min-h-screen items-center justify-center px-6 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 -left-32 h-96 w-96 rounded-full bg-accent/8 blur-3xl animate-[drift_12s_ease-in-out_infinite]" />
        <div className="absolute bottom-1/4 -right-32 h-80 w-80 rounded-full bg-indigo-500/6 blur-3xl animate-[drift_15s_ease-in-out_infinite_reverse]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-purple-500/4 blur-3xl animate-[pulse_10s_ease-in-out_infinite]" />
      </div>

      <div className="max-w-2xl">
        <p className="mb-4 font-mono text-sm text-accent">Hi, my name is</p>
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
          Varun Srivastava.
        </h1>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-muted sm:text-5xl">
          I build things for
        </h2>
        <p className="mt-1 text-3xl font-bold tracking-tight text-accent sm:text-5xl">
          {animatedText}
          <span className="animate-[blink_1s_step-end_infinite]">|</span>
        </p>
        <p className="mt-6 max-w-lg text-base leading-relaxed text-muted">
          Software engineer with 9 years of experience building scalable backend
          systems at companies like Google, Amazon, and Wayfair. Currently focused
          on AI agents, distributed systems, and turning complex problems into
          clean solutions.
        </p>
        <div className="mt-10 flex gap-4">
          <a
            href="/work"
            className="rounded-md border border-accent bg-transparent px-6 py-3 text-sm font-medium text-accent transition-colors hover:bg-accent hover:text-white"
          >
            View My Work
          </a>
          <a
            href="/resume.pdf"
            className="rounded-md border border-border px-6 py-3 text-sm font-medium text-muted transition-colors hover:border-foreground hover:text-foreground"
          >
            Resume
          </a>
        </div>
      </div>
    </section>
  );
}
