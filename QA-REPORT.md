# QA report

- Front-end pages: 13
- Shared stylesheet: `site.css`
- Shared interaction script: `site.js`
- Local assets: `assets/scalemart-warehouse-hero.webp`, `assets/scale-fallback.svg`
- Product records: 15 curated products
- Product categories: 23
- Applications: 8
- Brand records: 9
- Buying guides: 3
- Internal page links were checked against the project page set; page templates use query parameters for product, category, application and article details.

## Functional scope

- Product catalogue search, brand/category filters and price sorting.
- Category and product detail routes.
- Application/industry directory and contextual detail pages.
- Brand directory and linked catalogue search.
- Article listing and query-specific article pages.
- Interactive CSS scroll-snap carousels with previous/next and markers.
- Local browser-storage cart preview.
- Contact form validation and prefilled email handoff.
- Responsive mobile navigation and reduced-motion styles.

## Production limitations

The cart is a preview only; no payment, live inventory, tax/shipping or order submission is integrated. The contact form opens WhatsApp with the enquiry prefilled for +256 776 455072; the user must review and send it. Product photos are externally hosted catalogue images and need internet access. Image reuse permissions and product data should be confirmed with ScaleMart before production launch.


## Layout and typography refinement

- Short-page footer position uses a viewport-height flex layout: the main content region expands to fill available height.
- Footer remains in normal document flow; it is not fixed over the content.
- Long pages continue to grow naturally and push the footer below the content.
- Display headings and product titles use Barlow Condensed.
- Body copy and form controls use Source Sans 3.
- The shared stylesheet is used by all 13 HTML pages.


## Scale Mart International Ltd contact verification

- Confirmed call link: `tel:+256706317841` (displayed as 0706 317841).
- Confirmed WhatsApp link: `https://wa.me/256776455072` (displayed as +256 776 455072).
- Kampala areas displayed: Wilson Road / Zaid Complex near Arua Park; Natete along Nalukolongo Road near Shell.
- X and Instagram handles displayed as `@scale_mart`.
- Official website displayed as `https://scalemartint.com/`.
- All 13 HTML pages were checked for old US contact phone, email, and Palatine address references; none remain.
- A floating Chat on WhatsApp shortcut is present across all 13 pages.
- Contact form handoff uses WhatsApp rather than the previous US email address.
