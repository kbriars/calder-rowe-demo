# Calder & Rowe, demo accountancy site

Demo site for a fictional Stockport accountancy firm, built as outreach
proof-of-capability. Astro 7, static output, single page.

## Re-skinning for a new firm

Three places, nothing else:

1. **`src/data/site.ts`**: every word of content, contact details, reviews,
   towns, plus the Formspree endpoint and Cloudflare Analytics token.
2. **`src/styles/global.css`**: design tokens (accent colours, fonts,
   corner radius) at the top of the file. Headings are self-hosted
   Source Serif 4; UI and body text use the system font stack.
3. **`src/assets/photos/`**: swap the placeholder SVGs for real photos and
   update the `file:` entries in `site.ts`. Pre-scale big photos to about
   1920px wide to keep builds quick. Also regenerate `public/og.png` and
   `public/favicon.svg` for the new brand.

## Commands

| Command                  | Action                                    |
| ------------------------ | ----------------------------------------- |
| `npm install`            | Install dependencies                      |
| `astro dev --background` | Start the dev server (managed background) |
| `npm run build`          | Build the production site to `./dist/`    |
| `npx wrangler deploy`    | Deploy `./dist` to Cloudflare Workers     |

## Go-live checklist

1. Create the GitHub repo first, then push (a `git remote add` alone does
   not create it).
2. Set up a Formspree form and paste the endpoint into `site.ts`. Confirm
   the first submission via the email Formspree sends, or nothing delivers.
3. Create a Cloudflare Web Analytics site and paste the token into
   `site.ts`. The script only renders when a token is set.
4. Update `url` in `site.ts` to the real deployed URL (used by og tags and
   JSON-LD).
5. `npm run build`, then `npx wrangler deploy`. The account's workers.dev
   subdomain already exists from the landscaping demo.
6. If images look stale in the browser after a change, hard-refresh
   (Ctrl+Shift+R) before debugging.
