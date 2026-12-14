# outfittami.com

Static marketing and legal site for the Outfittami Android app, built with
[Astro](https://astro.build). No client-side JavaScript is required.

## Pages

| URL | Contents |
| --- | --- |
| `/` | English homepage |
| `/it/` | Italian homepage |
| `/privacy` · `/it/privacy` | Privacy policy |
| `/terms` · `/it/terms` | Terms of service |
| `/delete-account` · `/it/delete-account` | Public account-deletion instructions (required by Google Play) |

All copy lives in `src/i18n/content.ts`.

## Local development

Requires Node 22.12 or newer (see `.nvmrc`).

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
npm run preview
```

## Deploying to Cloudflare Pages

1. Push this repository to GitHub (`PumboZ/outfittami-site`).
2. Cloudflare dashboard → **Workers & Pages → Create → Pages → Connect to Git**.
3. Pick this repository (`PumboZ/outfittami-site`) and use these build settings:
   - **Root directory:** `/` (the repository root)
   - **Framework preset:** Astro
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Add `outfittami.com` (and `www.outfittami.com` with a redirect to the apex)
   as custom domains under **Custom domains**.

Every push to `main` redeploys the site. Static requests and bandwidth are free
on Cloudflare Pages.

## Before launch

- Enable Cloudflare Email Routing so `support@outfittami.com` actually reaches a
  mailbox (the policy and deletion page point there).
- Set the Play Console privacy-policy URL to `https://outfittami.com/privacy/`
  and the account-deletion URL to `https://outfittami.com/delete-account/`.
- `src/i18n/content.ts` currently points the store buttons at the closed-testing
  opt-in URL (`https://play.google.com/apps/testing/com.pumboz.catalog`), and the
  homepage says the Android app is in closed beta. Once the production release is
  live, switch `playStoreUrl` to `productionPlayStoreUrl` and restore the
  “Get it on Google Play” / “available now” copy.
