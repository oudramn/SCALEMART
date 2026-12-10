# Scale Mart International Ltd — front-end website

A connected, multi-page front-end website for Scale Mart International Ltd, built with semantic HTML, shared CSS and vanilla JavaScript.

## Run locally

Open `index.html` in a modern browser. For the best development experience, use VS Code Live Server or run `python -m http.server 8000` and visit `http://localhost:8000`.

## Pages

- `index.html` — Home
- `products.html` — Product catalogue
- `product-category.html?category=...` — Category view
- `product-detail.html?product=...` — Product detail
- `brands.html` — Brand directory
- `cart.html` — Browser-local cart preview
- `industries.html` — Applications / industries
- `industry-detail.html?industry=...` — Application detail
- `about.html` — About Scale Mart International Ltd
- `news.html` — Buying guides / insights
- `news-article.html?article=...` — Article detail
- `support.html` — Support and FAQs
- `contact.html` — Contact and enquiries

## Source structure

All pages share `site.css` and `site.js`. The page shell uses a flex-based sticky-footer layout: short pages keep the footer at the viewport bottom, while longer pages let it follow the content. Typography uses Source Sans 3 for body text and Barlow Condensed for display headings and product labels. A local SVG fallback is in `assets/`; product and hero photography is loaded from the manufacturer/distributor catalogue image sources and therefore requires an internet connection. Curated product summary data is documented in `DATA-CATALOG.json`.

## Scope and production notes

This is a static front-end. The cart stores preview selections in browser storage; it does not process payments, reserve stock, calculate live tax/shipping or create fulfilment orders. The contact form validates the enquiry and opens WhatsApp with a prefilled message to +256 776 455072. The visitor reviews and sends it in WhatsApp; no enquiry is stored on a server. Product prices/configurations can change; confirm them against the company-confirmed inventory and pricing before publication. External manufacturer/distributor product photography and image reuse permissions should be confirmed by Scale Mart International Ltd before production launch. See `IMAGE-SOURCES.md`.

## GitHub Pages

The repository includes a manual GitHub Actions workflow at `.github/workflows/pages.yml`. To publish a live Pages URL, open **Settings → Pages** in this repository and set the build/deployment source to **GitHub Actions**. Then open **Actions → Deploy static website to GitHub Pages → Run workflow**. The connected GitHub integration can push source files but could not enable the Pages site through repository settings.


## Layout and typography

The shared stylesheet implements a viewport-height flex page frame. Short pages let the content region expand so the footer rests at the bottom of the screen; longer pages scroll naturally with the footer after the content. The footer is not fixed over page content. Typography uses Barlow Condensed for display headings and product titles, paired with Source Sans 3 for body text and controls.


## Current Uganda contact information

- Main phone: **0706 317841**
- WhatsApp: **+256 776 455072**
- Locations: **Wilson Road / Zaid Complex near Arua Park, Kampala** and **Natete along Nalukolongo Road near Shell, Kampala**
- X and Instagram: **@scale_mart**
- Website: **https://scalemartint.com/**

The site header and footer show the Kampala contact points on all pages. The enquiry form hands the enquiry to WhatsApp.

**Production data warning:** the product cards and demonstration catalogue have not yet been reconciled to Scale Mart International Ltd's actual Uganda stock, local prices, images or product specifications. Confirm or replace the legacy catalogue before accepting orders.
