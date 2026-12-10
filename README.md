# ScaleMart — Front-end website

A connected, multi-page front-end website for ScaleMart, built with semantic HTML, shared CSS and vanilla JavaScript.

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
- `about.html` — About ScaleMart
- `news.html` — Buying guides / insights
- `news-article.html?article=...` — Article detail
- `support.html` — Support and FAQs
- `contact.html` — Contact and enquiries

## Source structure

All pages share `site.css` and `site.js`. The page shell uses a flex-based sticky-footer layout: short pages keep the footer at the viewport bottom, while longer pages let it follow the content. Typography uses Source Sans 3 for reading and Roboto Condensed for headings and compact product labels. A local SVG fallback is in `assets/`; product and hero photography is loaded from the ScaleMart/manufacturer catalogue CDN and therefore requires an internet connection. Curated product summary data is documented in `DATA-CATALOG.json`.

## Scope and production notes

This is a static front-end. The cart stores preview selections in browser storage; it does not process payments, reserve stock, calculate live tax/shipping or create fulfilment orders. Contact forms open a prefilled email in the visitor's email client; no server-side form endpoint is configured. Product prices/configurations can change; confirm them against the corresponding ScaleMart listing before publication. External manufacturer/distributor product photography and image reuse permissions should be confirmed by ScaleMart before production launch. See `IMAGE-SOURCES.md`.

## GitHub Pages

The repository includes a manual GitHub Actions workflow at `.github/workflows/pages.yml`. To publish a live Pages URL, open **Settings → Pages** in this repository and set the build/deployment source to **GitHub Actions**. Then open **Actions → Deploy static website to GitHub Pages → Run workflow**. The connected GitHub integration can push source files but could not enable the Pages site through repository settings.


## Layout and typography

The shared stylesheet implements a viewport-height flex page frame. Short pages let the content region expand so the footer rests at the bottom of the screen; longer pages scroll naturally with the footer after the content. The footer is not fixed over page content. Typography uses Barlow Condensed for display headings and product titles, paired with Source Sans 3 for body text and controls.
