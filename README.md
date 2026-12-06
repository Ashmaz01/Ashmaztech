# ashmaz.app

Company website for Ashmaz Technologies. Plain static site, no dependencies.

## Change what the site shows

- `products.json`: one entry per product.
  - `visible`: `true` shows it, `false` hides it
  - `highlight`: `true` puts it in the big spotlight under the hero (one product only)
  - `order`: smaller number shows first
  - `status`: `live`, `beta`, `almost` (Almost ready) or `wip` (In development)
  - `links`: buttons to the product; leave `[]` to show "Ask us about it" only
  - `privacy`: link to the app's privacy policy, or `null`
  - Text fields have `en` and `ms` (Bahasa Melayu) versions
- `site.config.json`: company details, emails, WhatsApp (`visible: false` hides it), founder photo, Cloudflare Analytics token.

Edit either file on GitHub (the mobile app works) and commit. Cloudflare Pages rebuilds in about a minute.

## Build

    node build.mjs

Output goes to `dist/`.

Cloudflare Pages settings: build command `node build.mjs`, output directory `dist`.
