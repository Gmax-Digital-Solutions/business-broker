"use client";

import Link from "next/link";
import { parseAsString, useQueryStates } from "nuqs";
import { ArrowRight, Compass } from "lucide-react";

import { Reveal } from "@/src/components/motion/reveal";
import { franchisePathways } from "@/src/features/franchise/types";
import { Roll } from "@/src/components/motion/roll";

const diagnosticParsers = {
  goal: parseAsString.withDefault("existing"),
  operatingStyle: parseAsString.withDefault("hands-on"),
  growth: parseAsString.withDefault("single"),
};

const selectClassName =
  "border-input bg-sand text-ink focus-visible:border-brass-deep focus-visible:ring-brass-deep mt-3 min-h-11 w-full rounded-full border px-4 text-sm font-normal focus-visible:ring-2 focus-visible:outline-none";

export function recommendFranchisePathway(
  goal: string,
  operatingStyle: string,
  growth: string,
) {
  if (goal === "convert") return "CONVERSION";
  if (goal === "advice") return "CONSULTING";
  if (goal === "develop") {
    return growth === "regional" ? "MASTER_FRANCHISE" : "AREA_DEVELOPMENT";
  }
  if (goal === "existing") return "RESALE";
  if (operatingStyle === "multi-unit" && growth === "regional") {
    return "AREA_DEVELOPMENT";
  }
  return "SINGLE_UNIT";
}

export function FranchiseDiagnostic() {
  const [answers, setAnswers] = useQueryStates(diagnosticParsers, {
    history: "replace",
    shallow: true,
    scroll: false,
  });
  const recommended = recommendFranchisePathway(
    answers.goal,
    answers.operatingStyle,
    answers.growth,
  );
  const recommendation = franchisePathways.find(
    (option) => option.value === recommended,
  );
  const recommendationHref = `/franchise-opportunities?pathway=${recommended}#franchise-opportunities`;

  const stepNumber =
    "text-brass-deep text-[2rem] leading-none font-semibold tabular-nums";
  const stepLabel = "text-ink mt-3 block text-[0.95rem] font-medium";

  return (
    <Reveal
      aria-labelledby="franchise-diagnostic-heading"
      as="section"
      className="border-line bg-paper overflow-hidden rounded-[14px] border"
      id="franchise-diagnostic"
    >
      <div className="border-line border-b p-6 sm:p-8">
        <p className="eyebrow text-brass-deep inline-flex items-center gap-2">
          <Compass aria-hidden="true" className="size-4" />
          Find your starting point
        </p>
        <h2
          className="type-h2 text-ink mt-4 max-w-2xl"
          id="franchise-diagnostic-heading"
        >
          A pathway that starts with your <em className="accent-word">goals</em>.
        </h2>
        <p className="text-stone mt-4 max-w-2xl text-sm leading-6">
          Answer a few questions for a discussion prompt—not a recommendation
          about a specific brand, investment, or expected result.
        </p>
      </div>

      <ol className="divide-line grid divide-y md:grid-cols-3 md:divide-x md:divide-y-0">
        <li className="p-6 sm:p-8">
          <span aria-hidden="true" className={stepNumber}>
            01
          </span>
          <label className={stepLabel} htmlFor="franchise-diagnostic-goal">
            What are you exploring?
            <select
              className={selectClassName}
              id="franchise-diagnostic-goal"
              onChange={(event) =>
                void setAnswers({ goal: event.target.value })
              }
              value={answers.goal}
            >
              <option value="existing">An existing franchise business</option>
              <option value="new">A new franchise location</option>
              <option value="develop">Developing a territory</option>
              <option value="convert">Converting an existing business</option>
              <option value="advice">Help comparing franchise models</option>
            </select>
          </label>
        </li>

        <li className="p-6 sm:p-8">
          <span aria-hidden="true" className={stepNumber}>
            02
          </span>
          <label className={stepLabel} htmlFor="franchise-diagnostic-style">
            How would you like to be involved?
            <select
              className={selectClassName}
              id="franchise-diagnostic-style"
              onChange={(event) =>
                void setAnswers({ operatingStyle: event.target.value })
              }
              value={answers.operatingStyle}
            >
              <option value="hands-on">Hands-on owner / operator</option>
              <option value="manager">Owner with a management team</option>
              <option value="multi-unit">Multi-unit development</option>
              <option value="undecided">Still deciding</option>
            </select>
          </label>
        </li>

        <li className="p-6 sm:p-8">
          <span aria-hidden="true" className={stepNumber}>
            03
          </span>
          <label className={stepLabel} htmlFor="franchise-diagnostic-growth">
            What scale are you considering?
            <select
              className={selectClassName}
              id="franchise-diagnostic-growth"
              onChange={(event) =>
                void setAnswers({ growth: event.target.value })
              }
              value={answers.growth}
            >
              <option value="single">One location or territory</option>
              <option value="multi">Several locations over time</option>
              <option value="regional">A broader regional territory</option>
            </select>
          </label>
        </li>
      </ol>

      {recommendation ? (
        <div
          aria-live="polite"
          className="bg-ink text-sand flex flex-col gap-6 p-6 sm:p-8 md:flex-row md:items-end md:justify-between"
        >
          <div className="flex gap-5">
            <span
              aria-hidden="true"
              className="text-brass text-[2rem] leading-none font-semibold tabular-nums"
            >
              04
            </span>
            <div>
              <p className="eyebrow text-mist">
                A starting point to discuss
              </p>
              <h3 className="font-heading text-sand mt-2 text-[1.9rem] leading-tight">
                {recommendation.label}
              </h3>
              <p className="text-mist mt-2 max-w-2xl text-sm leading-6">
                {recommendation.description}
              </p>
            </div>
          </div>
          <Link
            data-magnetic
            className="bg-brass text-ink focus-visible:outline-brass inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full px-6 font-medium transition-colors hover:bg-[#c29b58] focus-visible:outline-2 focus-visible:outline-offset-2"
            href={recommendationHref}
          >
            <Roll>Explore matching opportunities</Roll>
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      ) : null}
    </Reveal>
  );
}
