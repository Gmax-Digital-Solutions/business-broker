# Palmgate Business Advisors: demo business-brokerage website built by GMAX Digital Solutions

Palmgate Business Advisors is a **fictional** firm. This site is a portfolio demo of a
business-brokerage website for Southwest Florida (buy a business, sell a business,
franchise opportunities, commercial real estate and investor-visa inquiries).

> **All content is sample data.** Listings, properties, figures, testimonials and contact
> details (`(555) 010-0199`, `hello@example.com`) are invented for demonstration. Nothing
> on the site is a real business for sale or a real client. A banner at the top of every
> page and a "Sample listing" badge on every listing say so.

## Stack

- [Next.js 16](https://nextjs.org) (App Router, Server Actions) with React 19 and TypeScript
- Tailwind CSS 4 with shadcn/ui and Base UI components
- Prisma 7 on PostgreSQL (`@prisma/adapter-pg`), seeded with `@faker-js/faker`
- Zod and React Hook Form for validation, nuqs for URL search params
- Resend for optional email notifications (off by default, see Demo mode)
- Vitest for unit tests, ESLint for linting

## Run locally

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env` and set `DATABASE_URL` to a PostgreSQL connection
   string. `DIRECT_URL` is optional and is used by Prisma CLI commands when set.

3. Create the tables (first run only), then load the sample data:

   ```bash
   npx prisma migrate deploy --config prisma.config.ts
   npm run seed
   ```

   The seed is deterministic (`faker.seed(42)`) and idempotent. It deletes only records
   whose IDs start with the `PGA-` prefix (and the legacy `BBW-` prefix from before the
   rebrand) before inserting the sample businesses, commercial properties and franchise
   opportunities.

4. Start the dev server and open <http://localhost:3000>:

   ```bash
   npm run dev
   ```

Other scripts: `npm run lint`, `npx vitest run`, `npm run build`.

## Demo mode and email

`DEMO_MODE=true` (the default in `.env.example`) keeps the demo from sending real email.
The contact, valuation, franchise and investor-visa forms still validate input, save it
to the database and show their normal success message, but the notification is only
logged to the server console.

Email is sent through Resend only when `DEMO_MODE` is not `true` **and**
`RESEND_API_KEY`, `RESEND_FROM_EMAIL` and `LEAD_NOTIFICATION_EMAIL` are all set. If
`RESEND_API_KEY` is missing, the forms behave as in demo mode.

## Branding

The firm name, short name and the sample contact details live in
`src/config/site.ts`. The header and footer use the text wordmark in
`src/components/wordmark.tsx`; there is no logo image.
