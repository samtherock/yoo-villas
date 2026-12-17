"use client";

import { useEffect } from "react";

interface ToastProps {
  title: string;
  description?: string;
  onDone: () => void;
}

export function Toast({ title, description, onDone }: ToastProps) {
  useEffect(() => {
    const timer = window.setTimeout(onDone, 4200);
    return () => window.clearTimeout(timer);
  }, [onDone]);

  return (
    <div
      role="status"
      className="fixed right-4 bottom-4 z-[120] max-w-sm border border-border bg-warm-light px-5 py-4 text-stone shadow-[0_18px_40px_-20px_rgba(0,0,0,0.45)]"
    >
      <div className="font-serif text-lg">{title}</div>
      {description ? (
        <p className="mt-1 text-sm leading-relaxed text-stone/70">{description}</p>
      ) : null}
    </div>
  );
}
