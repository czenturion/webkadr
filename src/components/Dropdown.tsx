"use client";

import { type ReactNode, useEffect, useId, useRef, useState } from "react";

export const dropdownItem =
  "group flex w-full cursor-pointer items-center gap-3 rounded-md px-3 py-2 text-left text-muted transition-colors duration-150 ease-out hover:bg-surface hover:text-foreground aria-pressed:bg-surface aria-pressed:text-foreground aria-[current=page]:bg-surface aria-[current=page]:text-foreground motion-reduce:transition-none";

export function Check() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
      className="invisible size-3.5 shrink-0 group-aria-pressed:visible group-aria-[current=page]:visible"
    >
      <path d="M3 8.5l3 3 7-7" />
    </svg>
  );
}

export function Dropdown({
  label,
  value,
  children,
}: {
  label: string;
  value: ReactNode;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;

    const onPointer = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);

    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div
      ref={rootRef}
      className="relative"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((current) => !current)}
        className="flex h-9 cursor-pointer items-center gap-1.5 rounded-md px-2 text-sm text-muted transition-colors duration-150 ease-out hover:text-foreground aria-expanded:bg-surface aria-expanded:text-foreground motion-reduce:transition-none"
      >
        <span className="sr-only">{label}: </span>
        {value}
        <svg
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden="true"
          className={`size-3 transition-transform duration-200 ease-out motion-reduce:transition-none ${open ? "rotate-180" : ""}`}
        >
          <path d="M4 6l4 4 4-4" />
        </svg>
      </button>
      <div
        id={panelId}
        onClick={(event) => {
          if (!(event.target as Element).closest("a, button")) return;
          setOpen(false);
          buttonRef.current?.focus();
        }}
        className={`absolute top-full right-0 z-30 mt-2 min-w-44 rounded-lg border border-border bg-background p-1 text-sm shadow-card transition-[opacity,translate,visibility] duration-200 ease-out motion-reduce:transition-none ${open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"}`}
      >
        {children}
      </div>
    </div>
  );
}
