# Janelix Tech

Janelix Tech’s product and software development website. The homepage follows the requested sequence from the product-led hero through the project inquiry. Janelix Products features the existing QuizCraft AI and Neacres app listings. Janelix Solutions describes the company’s custom engineering services.

## Run locally

Use Node.js 22.12+ and the pnpm version pinned in package.json.

- Run `pnpm install --frozen-lockfile`.
- Run `pnpm dev` and open http://127.0.0.1:3000.
- Run `pnpm check` for TypeScript and `pnpm test` for the inquiry endpoint integration test.
- Run `pnpm build` for browser bundles, prerendered pages, sitemap, robots file and the Express server.
- Run `pnpm start` to serve the production build with Express. Set `PORT` to override 3000.
- Run `npm exec --yes --package=oxlint@1.50.0 -- oxlint client/src/App.tsx client/src/main.tsx client/src/components/site client/src/contexts/ThemeContext.tsx client/src/pages client/src/data server shared api vite.config.ts` to lint the redesigned source files.

## Architecture

The original project used React, TypeScript, Tailwind, Vite and an Express/Nodemailer inquiry endpoint. The website had a single landing route, Manus-hosted art references, inline portfolio content and placeholder analytics settings. The checkout contains no application database, login flow, configured analytics credentials, or prior Vercel project linkage.

The redesign keeps React/Vite and the existing `POST /api/inquiries` endpoint. The API is shared by Vite development, the standalone Express server and the Vercel function. Inquiry data goes to the configured mailbox. The app creates no database records.

- `client/src/components/site` holds the shared navigation, footer, section headings, hero visuals, homepage sections, galleries and form.
- `client/src/data/services.ts` configures the services and capabilities.
- `shared/work.ts` is the catalog for products and portfolio case studies, including attribution, status, preview type and optional external URL.
- `shared/site.ts` and `shared/metadata.ts` define the domain, public routes and page metadata. A product or project added to the catalog automatically receives its detail route and sitemap entry.
- `server/prerender.tsx` writes the HTML for the public pages and custom 404. The React client hydrates the pages and loads the form validation library on demand.
- `shared/inquiry-options.ts` and `shared/inquiry.ts` define the form choices and validation. `server/inquiry-app.ts` accepts inquiries and `server/inquiry.ts` delivers email.

The project previews are labeled interface mockups. Keep ownership, client or academic attribution, release status and project technology details limited to what the company can verify. Use a live demo label only after confirming that a public demo works. Add LinkedIn, Instagram or GitHub links when official account URLs are available.

## Email setup

Copy `.env.example` to `.env` for local use. Add the same settings as server-side environment variables for each Vercel environment that should accept inquiries.

| Variable                   | Value                                                                                  |
| -------------------------- | -------------------------------------------------------------------------------------- |
| `SMTP_HOST`                | SMTP hostname                                                                          |
| `SMTP_PORT`                | Provider port, typically 587 for STARTTLS or 465 for implicit TLS                      |
| `SMTP_SECURE`              | Set to `true` for implicit TLS and `false` for STARTTLS                                |
| `SMTP_USER`                | SMTP login                                                                             |
| `SMTP_PASS`                | Newly issued SMTP password or app password                                             |
| `SMTP_FROM`                | Optional authenticated sender address. Defaults to `SMTP_USER`.                        |
| `MAIL_TO`                  | Optional recipient. Defaults to `janelixtech1212@gmail.com`.                           |
| `SITE_URL`                 | Optional build-time canonical origin. Defaults to `https://janelixtech.vercel.app`.    |
| `GOOGLE_SITE_VERIFICATION` | Optional build-time value from the Google Search Console HTML tag verification method. |

Revoke the previous example SMTP value if it was ever active. Keep the replacement in a local environment file or the hosting dashboard.

The API confirms success only after the mail provider accepts the recipient. The test uses a mocked transport to verify acceptance and rejection without sending mail. After configuring the real provider, submit a test from the deployed contact page and verify that it arrives at the expected mailbox. The in-process limiter allows five attempts per IP per ten minutes. On Vercel, that limit applies per warm instance.

## Vercel deployment

Connect this project root to the existing Vercel project. `vercel.json` selects Vite, runs `pnpm build`, serves `dist/public` with extensionless URLs and exposes the inquiry handler from `api/inquiries.ts`. Set the Node.js runtime, SMTP settings and `SITE_URL` in Vercel, then deploy a preview. Verify a deep link, an unknown URL, `/sitemap.xml` and the inquiry email before promoting the preview to production.

For a Node.js host, run the same build and start the server with `pnpm start`. Put it behind an HTTPS proxy. The Vercel configuration applies response headers to both the static pages and API. The standalone server applies the same headers to its responses.

The privacy and terms pages describe the site as implemented. Confirm the business’s policies and third-party services before publishing them.

## Google Search Console

Set `SITE_URL` to the public production origin. Add that URL as a URL-prefix property in Google Search Console. For HTML tag verification, set `GOOGLE_SITE_VERIFICATION` in the hosting build settings to the tag’s `content` value, then deploy and verify ownership in Search Console. Keep the value configured on future builds so verification persists.

After verification, submit `/sitemap.xml` in Search Console and request indexing for the homepage through URL Inspection. The sitemap, canonical URLs, and homepage structured data use `SITE_URL`.
