"use client";

import { useSyncExternalStore } from "react";
import { X } from "lucide-react";

import {
  DEMO_BANNER_DISMISSED_ATTR,
  DEMO_BANNER_STORAGE_KEY,
  DEMO_BUILDER,
} from "@/src/config/site";

const listeners = new Set<() => void>();
let sessionDismissed = false;

function readDismissed() {
  if (sessionDismissed) {
    return true;
  }

  try {
    return window.localStorage.getItem(DEMO_BANNER_STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function dismiss() {
  try {
    window.localStorage.setItem(DEMO_BANNER_STORAGE_KEY, "1");
  } catch {
    // Storage can be blocked (private mode, strict settings): hide for this visit only.
  }
  sessionDismissed = true;
  document.documentElement.setAttribute(DEMO_BANNER_DISMISSED_ATTR, "");
  listeners.forEach((listener) => listener());
}

export function DemoBanner() {
  const dismissed = useSyncExternalStore(subscribe, readDismissed, () => false);

  if (dismissed) {
    return null;
  }

  return (
    <div
      aria-label="Demo website notice"
      className="demo-banner bg-ink text-mist relative z-50 text-xs sm:text-sm"
      role="region"
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-3 px-5 py-2 sm:px-8 lg:px-10">
        <p className="max-w-none leading-5">
          Demo website by {DEMO_BUILDER.name} · sample content, not a real
          brokerage.{" "}
          <a
            className="text-brass hover:text-sand focus-visible:outline-brass font-medium whitespace-nowrap underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2"
            href={DEMO_BUILDER.url}
            rel="noopener"
            target="_blank"
          >
            Get a site like this
          </a>
        </p>
        <button
          aria-label="Dismiss demo notice"
          className="text-mist hover:bg-sand/10 hover:text-sand focus-visible:outline-brass -my-2 inline-flex size-11 shrink-0 items-center justify-center rounded-full focus-visible:outline-2"
          onClick={dismiss}
          type="button"
        >
          <X aria-hidden="true" className="size-4" />
        </button>
      </div>
    </div>
  );
}
