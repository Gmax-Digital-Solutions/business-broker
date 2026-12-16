import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Roll } from "@/src/components/motion/roll";

export default function BusinessListingNotFound() {
  return (
    <main className="bg-sand flex min-h-[70vh] flex-1 items-center justify-center px-5 py-16">
      <div className="border-border bg-card w-full max-w-xl rounded-lg border p-8 text-center">
        <p className="label-mono text-brass-deep">
          Business opportunity
        </p>
        <h1 className="type-display-sm font-heading text-ink mt-3">
          This listing is no longer available
        </h1>
        <p className="text-stone mt-3 text-sm leading-6">
          It may have sold, been withdrawn, or the address may be incorrect.
          Browse active opportunities to see what is currently available.
        </p>
        <Link
          data-magnetic
          className="bg-ink text-primary-foreground hover:bg-ink/90 focus-visible:outline-brass-deep mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-4 font-semibold focus-visible:outline-2 focus-visible:outline-offset-2"
          href="/businesses-for-sale"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          <Roll>Browse businesses for sale</Roll>
        </Link>
      </div>
    </main>
  );
}
