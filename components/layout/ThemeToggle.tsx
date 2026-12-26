"use client";

import { useSyncExternalStore } from "react";
import { Monitor, Moon, Sun } from "lucide-react";

type Mode = "auto" | "dark" | "light";

const STORAGE_KEY = "theme";
const listeners = new Set<() => void>();

function readMode(): Mode {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === "dark" || saved === "light" ? saved : "auto";
  } catch {
    return "auto";
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function saveMode(mode: Mode) {
  const root = document.documentElement;
  try {
    if (mode === "auto") {
      root.removeAttribute("data-theme");
      localStorage.removeItem(STORAGE_KEY);
    } else {
      root.setAttribute("data-theme", mode);
      localStorage.setItem(STORAGE_KEY, mode);
    }
  } catch {
    // storage blocked (private mode): the theme still changes for this visit
  }
  listeners.forEach((listener) => listener());
}

const NEXT_MODE: Record<Mode, Mode> = {
  auto: "dark",
  dark: "light",
  light: "auto",
};

const ICON = { auto: Monitor, dark: Moon, light: Sun } as const;

export default function ThemeToggle() {
  const mode = useSyncExternalStore(subscribe, readMode, () => "auto" as Mode);
  const Icon = ICON[mode];

  return (
    <button
      type="button"
      onClick={() => saveMode(NEXT_MODE[mode])}
      aria-label={`Theme: ${mode}. Click to change.`}
      className="inline-flex size-10 items-center justify-center rounded-full border border-outline-variant bg-surface-low text-on-surface hover:border-primary"
    >
      <Icon size={18} aria-hidden="true" />
    </button>
  );
}
