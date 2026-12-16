"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronDown, Menu } from "lucide-react";

import { Button, buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { Wordmark } from "@/src/components/wordmark";
import { FIRM_NAME } from "@/src/config/site";
import { Roll } from "@/src/components/motion/roll";

const menus = [
  {
    id: "buy",
    label: "Buy",
    description: "Confidential guidance for business buyers.",
    links: [
      { label: "Businesses for sale", href: "/businesses-for-sale" },
      { label: "Buyer advisory", href: "/businesses-for-sale" },
      { label: "Acquisition process", href: "/businesses-for-sale" },
    ],
  },
  {
    id: "sell",
    label: "Sell",
    description: "Principal-led support for a confidential business sale.",
    links: [
      { label: "Seller advisory", href: "/sell-a-business" },
      { label: "Request a valuation", href: "/sell-a-business" },
      { label: "Our process", href: "/sell-a-business" },
    ],
  },
  {
    id: "advisory",
    label: "Advisory",
    description: "Property, franchise and cross-border investor decisions.",
    links: [
      { label: "Commercial real estate", href: "/commercial-real-estate" },
      { label: "Franchise opportunities", href: "/franchise-opportunities" },
      { label: "Investor visas", href: "/investor-visas" },
    ],
  },
];

const simpleLinks = [
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

type SiteHeaderProps = {
  /** Transparent header over a dark hero until the page scrolls. */
  overlay?: boolean;
};

export function SiteHeader({ overlay = false }: SiteHeaderProps) {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  // Quick nav: "top" (normal), "hidden" (scrolling down past the hero),
  // "pill" (scrolling up past the hero).
  const [mode, setMode] = useState<"top" | "hidden" | "pill">("top");
  const sentinelRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      // "After the hero": past the first viewport on the home page, or past
      // the page header (~480px) elsewhere.
      const threshold = overlay ? window.innerHeight * 0.9 : 480;
      const delta = y - lastY;
      if (y < threshold) setMode("top");
      else if (delta > 4) setMode("hidden");
      else if (delta < -4) setMode("pill");
      if (Math.abs(delta) > 4) lastY = y;

      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [overlay]);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(([entry]) =>
      setScrolled(!entry.isIntersecting),
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setOpenMenu(null);
    }
    function handlePointerDown(event: PointerEvent) {
      if (!navRef.current?.contains(event.target as Node)) setOpenMenu(null);
    }

    window.addEventListener("keydown", handleEscape);
    window.addEventListener("pointerdown", handlePointerDown);
    return () => {
      window.removeEventListener("keydown", handleEscape);
      window.removeEventListener("pointerdown", handlePointerDown);
    };
  }, []);

  function closeMenus() {
    setOpenMenu(null);
    setMobileOpen(false);
  }

  // Light text only while sitting transparent over the dark hero.
  const pill = mode === "pill";
  const onDark = overlay && !scrolled && openMenu === null && mode === "top";
  const navLinkClass = cn(
    "inline-flex min-h-11 items-center gap-1 rounded-full px-3.5 text-[0.92rem] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2",
    onDark
      ? "text-sand/90 hover:text-sand focus-visible:outline-brass"
      : "text-ink/80 hover:text-ink focus-visible:outline-brass-deep",
  );

  return (
    <>
      <div aria-hidden="true" className="h-px" ref={sentinelRef} />
      <header
        className={cn(
          // Constant 76px box in every mode, so switching never shifts layout.
          "sticky top-0 z-40 h-[76px] border-b transition-[transform,background-color,border-color] duration-500 [transition-timing-function:var(--eo)]",
          mode === "hidden" && "-translate-y-[120%]",
          onDark || pill
            ? "border-transparent bg-transparent"
            : "border-line bg-sand/90 backdrop-blur-md",
        )}
        data-overlay={overlay ? "" : undefined}
        data-quicknav={mode}
      >
        <div
          className={cn(
            "relative mx-auto grid grid-cols-[1fr_auto] items-center gap-4 lg:grid-cols-[1fr_auto_1fr]",
            pill
              ? "border-line bg-sand/90 mt-2 h-[60px] max-w-[1120px] rounded-full border pr-2 pl-4 shadow-[0_18px_40px_-24px_rgb(14_42_35/0.45)] backdrop-blur-md mx-2 sm:mx-4 lg:mx-auto"
              : "h-[76px] max-w-[1440px] px-5 sm:px-8 lg:px-10",
          )}
        >
          {/* 2px brass reading-progress line (visible in the pill). */}
          <span
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-x-6 bottom-0 h-0.5 overflow-hidden rounded-full transition-opacity duration-300",
              pill ? "opacity-100" : "opacity-0",
            )}
          >
            <span
              className="bg-brass block h-full w-full origin-left"
              ref={progressRef}
              style={{ transform: "scaleX(0)" }}
            />
          </span>
          <Link
            aria-label={`${FIRM_NAME} home`}
            className={cn(
              "inline-flex min-h-11 items-center justify-self-start rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4",
              onDark ? "focus-visible:outline-brass" : "focus-visible:outline-brass-deep",
            )}
            href="/"
            onClick={closeMenus}
          >
            <Wordmark compact={pill} tone={onDark ? "light" : "dark"} />
          </Link>

          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-1 lg:flex"
            ref={navRef}
          >
            {menus.map((menu) => (
              <div className="relative" key={menu.id}>
                <button
                  aria-controls={`${menu.id}-menu`}
                  aria-expanded={openMenu === menu.id}
                  className={navLinkClass}
                  id={`${menu.id}-trigger`}
                  onClick={() =>
                    setOpenMenu(openMenu === menu.id ? null : menu.id)
                  }
                  type="button"
                >
                  {menu.label}
                  <ChevronDown
                    aria-hidden="true"
                    className={cn(
                      "size-3.5 opacity-70 transition-transform",
                      openMenu === menu.id && "rotate-180",
                    )}
                  />
                </button>
                <div
                  aria-labelledby={`${menu.id}-trigger`}
                  className="border-line bg-paper absolute top-full left-1/2 z-50 mt-3 w-[min(26rem,calc(100vw-2rem))] -translate-x-1/2 rounded-[14px] border p-5 shadow-[0_24px_60px_-30px_rgb(14_42_35/0.45)]"
                  hidden={openMenu !== menu.id}
                  id={`${menu.id}-menu`}
                >
                  <p className="label-mono text-brass-deep">{menu.label}</p>
                  <p className="font-heading text-ink mt-2 text-2xl leading-tight">
                    {menu.description}
                  </p>
                  <ul className="border-line mt-4 border-t pt-2">
                    {menu.links.map((link) => (
                      <li key={link.href + link.label}>
                        <Link
                          className="text-ink hover:text-brass-deep focus-visible:outline-brass-deep flex min-h-11 items-center justify-between gap-3 rounded-md px-1 text-[0.95rem] transition-colors focus-visible:outline-2"
                          href={link.href}
                          onClick={closeMenus}
                          prefetch={false}
                        >
                          {link.label}
                          <ArrowUpRight
                            aria-hidden="true"
                            className="text-brass-deep size-4 shrink-0"
                          />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
            {simpleLinks.map((link) => (
              <Link
                className={navLinkClass}
                href={link.href}
                key={link.href}
                onClick={closeMenus}
                prefetch={false}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center justify-self-end gap-2">
            {/* A real link (not role="button"), styled as the brass button. */}
            <Link
              className={buttonVariants({
                variant: "brass",
                className: pill ? "px-4 sm:px-5" : "hidden sm:inline-flex",
              })}
              data-magnetic
              href="/sell-a-business"
              prefetch={false}
            >
              <Roll>Request a valuation</Roll>
            </Link>
            <Button
              aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
              className={cn(
                "lg:hidden",
                onDark
                  ? "border-sand/30 text-sand hover:bg-sand/10 focus-visible:outline-brass"
                  : "",
              )}
              onClick={() => setMobileOpen(true)}
              size="icon"
              variant="outline"
            >
              <Menu aria-hidden="true" />
            </Button>
          </div>
        </div>
      </header>

      <Sheet onOpenChange={setMobileOpen} open={mobileOpen}>
        <SheetContent
          data-lenis-prevent
          aria-describedby={undefined}
          className="bg-sand gap-0 overflow-y-auto p-0"
          side="left"
        >
          <SheetHeader className="border-line border-b px-5 py-5">
            <SheetTitle>
              <span className="sr-only">{FIRM_NAME}</span>
              <Wordmark />
            </SheetTitle>
          </SheetHeader>
          <nav aria-label="Mobile navigation" className="px-5 py-4">
            <Link
              className="font-heading text-ink hover:text-brass-deep focus-visible:outline-brass-deep flex min-h-11 items-center rounded-md text-2xl focus-visible:outline-2"
              href="/"
              onClick={closeMenus}
            >
              Home
            </Link>
            {menus.map((menu) => (
              <section className="border-line border-b py-4" key={menu.id}>
                <h2 className="label-mono text-brass-deep mb-2">
                  {menu.label}
                </h2>
                <ul className="space-y-1">
                  {menu.links.map((link) => (
                    <li key={link.href + link.label}>
                      <Link
                        className="text-ink hover:text-brass-deep focus-visible:outline-brass-deep flex min-h-11 items-center justify-between gap-3 rounded-md font-medium focus-visible:outline-2"
                        href={link.href}
                        onClick={closeMenus}
                        prefetch={false}
                      >
                        {link.label}
                        <ArrowUpRight
                          aria-hidden="true"
                          className="text-brass-deep size-4"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
            <ul className="border-line space-y-1 border-b py-4">
              {simpleLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    className="text-ink hover:text-brass-deep focus-visible:outline-brass-deep flex min-h-11 items-center rounded-md font-medium focus-visible:outline-2"
                    href={link.href}
                    onClick={closeMenus}
                    prefetch={false}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              data-magnetic
              className="bg-brass text-ink focus-visible:outline-brass-deep mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-full px-4 font-medium focus-visible:outline-2 focus-visible:outline-offset-2"
              href="/sell-a-business"
              onClick={closeMenus}
              prefetch={false}
            >
              <Roll>Request a valuation</Roll>
            </Link>
          </nav>
        </SheetContent>
      </Sheet>

      <nav
        aria-label="Quick actions"
        className="border-line bg-sand/95 fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] backdrop-blur sm:hidden"
      >
        <Link
          data-magnetic
          className="border-ink/20 text-ink focus-visible:outline-brass-deep inline-flex min-h-11 items-center justify-center rounded-full border px-3 text-center text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2"
          href="/businesses-for-sale"
          prefetch={false}
        >
          <Roll>Browse listings</Roll>
        </Link>
        <Link
          data-magnetic
          className="bg-brass text-ink focus-visible:outline-brass-deep inline-flex min-h-11 items-center justify-center rounded-full px-3 text-center text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2"
          href="/sell-a-business"
          prefetch={false}
        >
          <Roll>Request a valuation</Roll>
        </Link>
      </nav>
    </>
  );
}
