# outfittami.com

Static marketing and legal site for the Outfittami Android app, built with
[Astro](https://astro.build). Pages render without client-side JavaScript; the
only script is the closed-beta waitlist form on the homepage.

## Pages

| URL | Contents |
| --- | --- |
| `/` | English homepage |
| `/it/` | Italian homepage |
| `/privacy` · `/it/privacy` | Privacy policy |
| `/terms` · `/it/terms` | Terms of service |
| `/delete-account` · `/it/delete-account` | Public account-deletion instructions (required by Google Play) |

## Closed-beta waitlist

While the app is in closed testing on Google Play, the homepage CTA collects
emails instead of linking to the (still private) store listing. Submissions
are posted to `POST /api/waitlist` on the API, which stores them for the
batch export described in the backend's `docs/deployment.md`.

- `src/components/WaitlistForm.astro` renders the form (EN/IT copy lives in
  `src/i18n/content.ts` under `home[locale].waitlist`) and handles success,
  validation and rate-limit states inline.
- With JavaScript disabled, the form hides itself and offers a `mailto:`
  fallback so nobody hits a dead end.
- Set `PUBLIC_API_URL` at build time when the API host changes (see
  `.env.example`). It defaults to `https://outfittami.viewdns.net`.
- The Play testing link is no longer linked from the site; it is only sent in
  the invite email after a signup is added to the tester list.

## Commands

```bash
npm install
npm run dev      # local dev server
npm run build    # static output in dist/
npm run preview  # serve the built site
```
