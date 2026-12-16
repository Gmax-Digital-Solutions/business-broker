import { readFileSync } from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, ChevronRight } from "lucide-react";

import { SplitHeading } from "@/src/components/motion/split-heading";
import { Reveal } from "@/src/components/motion/reveal";
import { SiteFooter } from "@/src/components/site-footer";
import { SiteHeader } from "@/src/components/site-header";

export const metadata: Metadata = {
  title: "Photo credits | Palmgate Business Advisors",
  description:
    "Credits for the illustrative sample photos used on this demo website.",
};

type CreditRow = {
  file: string;
  photographer: string;
  url: string;
};

/**
 * Reads the credits table from public/sample/PHOTO-CREDITS.md so the markdown
 * file stays the single source of truth. fs.readFileSync completes during
 * prerender, so this page is fully static.
 */
function readCredits(): CreditRow[] {
  const markdown = readFileSync(
    path.join(process.cwd(), "public", "sample", "PHOTO-CREDITS.md"),
    "utf8",
  );

  return markdown
    .split(/\r?\n/)
    .filter((line) => line.trim().startsWith("|"))
    .map((line) =>
      line
        .trim()
        .replace(/^\||\|$/g, "")
        .split("|")
        .map((cell) => cell.trim()),
    )
    .filter(
      (cells) =>
        cells.length >= 3 &&
        cells[0] !== "File" &&
        !/^-+$/.test(cells[0].replace(/:/g, "")),
    )
    .map(([file, photographer, url]) => ({ file, photographer, url }));
}

const credits = readCredits();

export default function CreditsPage() {
  return (
    <>
      <SiteHeader />
      <main className="bg-sand flex-1 pb-24">
        <section className="border-line bg-sand border-b">
          <div className="mx-auto max-w-[1440px] px-5 pt-7 pb-10 sm:px-8 sm:pt-10 sm:pb-12 lg:px-10 lg:pb-14">
            <nav aria-label="Breadcrumb" className="text-stone mb-7 text-sm">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <Link
                    className="hover:text-ink focus-visible:outline-brass-deep rounded-sm focus-visible:outline-2"
                    href="/"
                  >
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">
                  <ChevronRight className="size-4" />
                </li>
                <li aria-current="page" className="text-ink font-semibold">
                  Photo credits
                </li>
              </ol>
            </nav>
            <Reveal after={0.3} as="p" className="label-mono text-brass-deep">Sample imagery</Reveal>
            <SplitHeading as="h1" play="load" className="type-display-sm font-heading text-ink mt-5 max-w-4xl">
              Photo credits
            </SplitHeading>
            <Reveal after={0.45} as="p" className="text-stone mt-5 max-w-3xl text-base leading-7 sm:text-lg">
              Listing photos on this demo are from Unsplash, used under the{" "}
              <a
                className="text-ink hover:text-brass-deep focus-visible:outline-brass-deep rounded-sm underline underline-offset-4 focus-visible:outline-2"
                href="https://unsplash.com/license"
                rel="noopener"
                target="_blank"
              >
                Unsplash License
              </a>
              . They are illustrative only and do not show the listed
              businesses.
            </Reveal>
          </div>
        </section>

        <section className="mx-auto max-w-[1440px] px-5 pt-12 sm:px-8 lg:px-10">
          <div className="border-line bg-paper overflow-x-auto rounded-[14px] border">
            <table className="w-full min-w-[36rem] text-left text-sm">
              <caption className="sr-only">
                Sample listing photos, photographers and Unsplash sources
              </caption>
              <thead className="border-line border-b">
                <tr>
                  <th className="label-mono text-stone px-6 py-4" scope="col">
                    File
                  </th>
                  <th className="label-mono text-stone px-6 py-4" scope="col">
                    Photographer
                  </th>
                  <th className="label-mono text-stone px-6 py-4" scope="col">
                    Unsplash photo
                  </th>
                </tr>
              </thead>
              <tbody className="divide-line divide-y">
                {credits.map((credit) => (
                  <tr key={credit.file}>
                    <td className="text-ink px-6 py-3.5 font-mono text-[0.8rem]">
                      {credit.file}
                    </td>
                    <td className="text-ink px-6 py-3.5">
                      {credit.photographer}
                    </td>
                    <td className="px-6 py-3.5">
                      <a
                        className="text-ink hover:text-brass-deep focus-visible:outline-brass-deep inline-flex min-h-11 items-center gap-1.5 rounded-sm underline underline-offset-4 focus-visible:outline-2"
                        href={credit.url}
                        rel="noopener"
                        target="_blank"
                      >
                        {credit.url.replace(/^https?:\/\//, "")}
                        <ArrowUpRight aria-hidden="true" className="size-3.5" />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-stone mt-5 text-xs leading-5">
            Source: public/sample/PHOTO-CREDITS.md. Each photo is cropped to
            16:10.
          </p>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
