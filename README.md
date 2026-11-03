# FIXNBUY Website

**Fix it. Buy it. Done.**

A static, six-page website for FIXNBUY: plain HTML, CSS and JavaScript. No frameworks, no build step, no dependencies. Edit everything in VS Code.

## Current status

- **Current business focus:** home services (electrical, plumbing, supported home maintenance).
- **Future expansion:** electrical supplies, plumbing products, household essentials. Clearly labelled "Coming in the future". No store, prices, cart or checkout.
- **WhatsApp is NOT connected.** There is no WhatsApp number, link, QR code or chat on the site. The primary "Get Started" button goes to the Services page.
- No contact details are invented. Placeholders stay empty until you add real ones.

## Project structure

```
FIXNBUY/
├── index.html                 Home
├── pages/
│   ├── services.html
│   ├── how-it-works.html
│   ├── about.html
│   ├── future-products.html
│   └── contact.html
├── css/
│   ├── style.css              Brand colours (CSS variables), layout, header, footer
│   ├── pages.css              Hero, timeline, product cards, FAQ, contact
│   └── animations.css         All animations + reduced-motion rules
├── js/
│   ├── config.js              Future integrations (WhatsApp, contact details, legal links)
│   └── main.js                Mobile menu, scroll reveal, config hooks
├── assets/images/
│   └── fixnbuy-logo.png       Official logo (unmodified)
└── README.md
```

## How to run locally

Option A: open `index.html` directly in a browser.

Option B (recommended): in VS Code install the **Live Server** extension, right-click `index.html`, choose **Open with Live Server**.

Option C: from the project folder run `python -m http.server 8000` and visit `http://localhost:8000`. (All paths are relative, so nothing depends on localhost.)

## How to edit

| What | Where |
|---|---|
| Brand colours | `:root` block at the top of `css/style.css` |
| Page text, service descriptions, product categories | The matching `.html` file (each section is commented) |
| Contact email / phone / address / service area | `contact` block in `js/config.js` (shown automatically on the Contact page) |
| Privacy Policy / Terms links | `legal` block in `js/config.js` (links appear on the Contact page once filled in) |
| Animations | `css/animations.css` |
| Hero house illustration | Inline SVG in `index.html` (search for `house-svg`) |

The header and footer are repeated in each HTML file. If you change the navigation, update all six files.

**Logo:** keep it at `assets/images/fixnbuy-logo.png`. It is shown uncropped and unmodified on a white badge, because the original image has a light background.

**Adding a real product catalogue later:** on `pages/future-products.html`, each category is an `<article class="card product-card">`. Add product cards with the same structure, or generate them from a data file with JavaScript.

## Connecting WhatsApp later

Everything is isolated in `js/config.js`:

1. Fill in `whatsapp.businessNumber` (digits with country code) and `whatsapp.clickToChatBase` (the click-to-chat base address from WhatsApp's business documentation).
2. Adjust `whatsapp.prefilledMessage` if needed.
3. Set `whatsapp.enabled` to `true`.
4. Add the attribute `data-whatsapp-cta` to the buttons that should open WhatsApp (for example the hero "Get Started" button in `index.html`) and update their labels.
5. The automated conversation (flows, voice-message handling) is set up with your WhatsApp Business provider. Note its details in `whatsapp.automation`. Never put secrets or API keys in this file, because the site is public.
6. Update the wording on the How It Works page from "planned" to the live behaviour.

Until then the site works completely without WhatsApp.

## Deploying (public static hosting)

Upload the whole `FIXNBUY` folder, keeping the structure, to any static host (for example Netlify, Vercel, GitHub Pages, Cloudflare Pages, or ordinary web hosting). Set `index.html` as the entry page. Because all paths are relative, no extra configuration is needed. If hosting under a sub-folder, keep the folder structure intact.

## Accessibility and SEO included

Semantic HTML, skip link, keyboard-accessible mobile menu (Escape closes it), visible focus states, descriptive alt text, unique titles and meta descriptions, and `prefers-reduced-motion` support.

## Testing note

Links, image paths and the no-WhatsApp rules were checked with a script during development (see the delivery message). The site has not been deployed, and it has not been tested on real devices or in every browser. Please preview it on your own phone and desktop before publishing.
