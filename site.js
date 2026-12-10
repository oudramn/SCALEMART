(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const params = new URLSearchParams(location.search);
  const money = n => Number(n || 0).toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2 });
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fallback = "assets/scale-fallback.svg";

  const PRODUCTS = [
    { slug:"pennsylvania-7600-50hr", title:"Pennsylvania 7600-50HR Counting Scale", sku:"7600-50HR", category:"counting-scales", brand:"Pennsylvania Scale Company", price:"$997.50", priceValue:997.5, was:"$1,315.00", tag:"Featured", capacity:"50 lb", platform:"12 × 14 in", desc:"A bench counting scale for parts counting, warehouse inventory, stockrooms, hardware and small manufacturing. This listed model is not legal for trade.", image:"https://cdn11.bigcommerce.com/s-errhy7umuu/images/stencil/1920w/products/12132/29882/pennsylvania-scale-7600-100-ao-bench-counting-scale-w-analog-output-factory-installed-100-lb-x-0.01-lb-ntep-class-iii__38380.1649966216.jpg?c=2", official:"https://scalemart.com/product/pennsylvania-7600-50hr-7600-series-bench-count-weigh-scale-12-x-14/", notes:"ScaleMart lists the 7600-50HR at $997.50 (reduced from $1,315.00); listed capacity is 50 lb and platform size is 12 × 14 inches." },
    { slug:"pennsylvania-7600-20hr-eo", title:"Pennsylvania 7600-20HR EO Counting Scale", sku:"7600-20HR EO", category:"counting-scales", brand:"Pennsylvania Scale Company", price:"$1,098.90", priceValue:1098.9, tag:"Network option", capacity:"20 lb / 0.001 lb", platform:"12 × 14 in", desc:"A Pennsylvania 7600 counting scale configuration with a wired Ethernet communication option for networked weighing workflows.", image:"https://cdn11.bigcommerce.com/s-errhy7umuu/images/stencil/1280x1280/products/16513/63254/pennsylvania-scale-7600-150hr-bench-scale-150-lb-x-0.01-lb__24820.1730499000.jpg?c=2", official:"https://scalemart.com/product/pennsylvania-7600-20hr-eo-wired-ethernet-option-wired-ethernet-communication-port-fully-networked-configurable-with-bulkhead-rj45-connector-includes-software-utility-for-setup-and-configu/", notes:"ScaleMart listing provides 20 lb / 0.001 lb capacity-resolution, 12 × 14 inch platform, and wired Ethernet option." },
    { slug:"pennsylvania-7600-20hr-wifi", title:"Pennsylvania 7600-20HR Wi-Fi Counting Scale", sku:"7600-20HR WIFI", category:"counting-scales", brand:"Pennsylvania Scale Company", price:"$1,131.90", priceValue:1131.9, tag:"Wireless option", capacity:"20 lb / 0.001 lb", platform:"12 × 14 in", desc:"A network-ready Pennsylvania 7600 model with a Wi-Fi option and wireless Ethernet communication for connected weighing environments.", image:"https://cdn11.bigcommerce.com/s-errhy7umuu/images/stencil/1280x1280/products/16513/63254/pennsylvania-scale-7600-150hr-bench-scale-150-lb-x-0.01-lb__24820.1730499000.jpg?c=2", official:"https://scalemart.com/product/pennsylvania-7600-20hr-wifi-wi-fi-option-wireless-ethernet-communication-with-bulkhead-mounted-antenna-fully-networked-configurable-includes-software-utility-for-setup-and-configuration/", notes:"ScaleMart listing provides 20 lb / 0.001 lb capacity-resolution, 12 × 14 inch platform and Wi-Fi option." },
    { slug:"health-o-meter-500kl", title:"Health o meter 500KL Eye-Level Digital Scale", sku:"500KL", category:"medical-scales", brand:"Health o meter", price:"$431.00 – $624.00", priceValue:431, tag:"Medical", capacity:"550 lb × 0.2 lb", platform:"Integrated height rod", desc:"An eye-level digital medical scale with an integrated height rod, designed for clinical weighing and routine patient measurement.", image:"https://cdn11.bigcommerce.com/s-odmr0803lr/images/stencil/1280x1280/products/121/469/500KL3__13661.1546980194.jpg?c=2", official:"https://scalemart.com/product/healthometer-500kl-eye-level-digital-scale/", notes:"ScaleMart lists the 500KL at $431–$624. Manufacturer brochure data identifies 550 lb × 0.2 lb (250 kg × 0.1 kg) capacity/resolution." },
    { slug:"health-o-meter-499kl", title:"Health o meter 499KL Digital Waist-High Scale", sku:"499KL", category:"medical-scales", brand:"Health o meter", price:"$326.00 – $439.00", priceValue:326, tag:"Medical", capacity:"See configured options", platform:"Waist-high digital display", desc:"A digital waist-high scale for medical and healthcare environments. Confirm the available configuration and price option before ordering.", image:"https://cdn11.bigcommerce.com/s-odmr0803lr/images/stencil/1280x1280/products/122/472/499KLa__00992.1546980194.jpg?c=2", official:"https://scalemart.com/product/healthometer-499kl-digital-waist-high-scale/", notes:"ScaleMart lists the 499KL at $326–$439; confirm current configuration and price." },
    { slug:"pennsylvania-ss6600-floor-scale", title:"Pennsylvania SS6600 Stainless Steel Floor Scale", sku:"SS6600 Series", category:"floor-scales", brand:"Pennsylvania Scale Company", price:"Request pricing", priceValue:0, tag:"Industrial", capacity:"Multiple capacities and deck sizes", platform:"Stainless steel platform", desc:"Heavy-duty floor-scale configurations for industrial weighing. Select deck dimensions and capacity to match the application.", image:"https://cdn11.bigcommerce.com/s-errhy7umuu/images/stencil/1280x1280/products/15708/60541/pennsylvania-scale-ss6600-max-lt-floor-scale-4-x-4-5000-lb-x-1-lb__96690.1716237100.jpg?c=2", official:"https://scalemart.com/product-category/industrial-scales/", notes:"ScaleMart lists SS6600 stainless-steel floor scale configurations; pricing varies by model." },
    { slug:"pennsylvania-m6600-4848-5k", title:"Pennsylvania M6600-4848-5K Heavy-Duty Base", sku:"M6600-4848-5K", category:"floor-scales", brand:"Pennsylvania Scale Company", price:"$1,895.00", priceValue:1895, tag:"Industrial", capacity:"5,000 lb", platform:"48 × 48 in base", desc:"A 6600-series heavy-duty base for industrial floor weighing. The listed configuration is a 5,000 lb capacity model.", image:"https://cdn4.volusion.store/qwwkd-vqzem/v/vspfiles/photos/PA-4x4-2.jpg?v-cache=1611136299", official:"https://scalemart.com/product-category/industrial-scales/", notes:"ScaleMart category page lists the Pennsylvania M6600-4848-5K 5,000 lb heavy-duty base at $1,895.00." },
    { slug:"pennsylvania-m64-curbside-checkin", title:"Pennsylvania M64 Curbside Check-In Scale System", sku:"M64CS-1824-1K", category:"shipping-scales", brand:"Pennsylvania Scale Company", price:"$1,679.70", priceValue:1679.7, tag:"Shipping", capacity:"1,000 lb", platform:"18 × 24 in base", desc:"A curbside check-in scale system that includes a battery-powered 7600EXP indicator, M6400 base with stainless-steel platform cover, 36-inch column and caster-wheel kit.", image:"https://interweighsystems.ca/cdn/shop/files/M64BaggageScale.png?v=1706889163", official:"https://scalemart.com/product-category/shipping-scales/", notes:"ScaleMart shipping category lists this M64 curbside check-in system at $1,679.70; image is representative." },
    { slug:"adam-1010017689", title:"Adam 1010017689 Precision Weighing Scale", sku:"1010017689", category:"precision-balances", brand:"Adam Equipment", price:"$2,211.95", priceValue:2211.95, tag:"Precision", capacity:"See manufacturer configuration", platform:"Precision instrument", desc:"A precision weighing scale listed by ScaleMart for professional weighing applications. Ask ScaleMart to confirm the exact configuration and compatibility for your task.", image:"https://static.grainger.com/rp/s/is/image/Grainger/f318347e59dc666ce982c0e1d6c1e__EXEI_v2", official:"https://scalemart.com/product/adam-1010017689/", notes:"ScaleMart lists Adam 1010017689 at $2,211.95; confirm exact configuration on the live listing." },
    { slug:"adam-shs-crane-scale", title:"Adam SHS Crane Scale", sku:"SHS Series", category:"crane-hanging-scales", brand:"Adam Equipment", price:"Request pricing", priceValue:0, tag:"Industrial", capacity:"Model dependent", platform:"Suspended weighing", desc:"A hanging scale for suspended-load weighing in industrial operations. Confirm the model capacity and accessories for your lifting workflow.", image:"https://www.ourweigh.co.uk/user/products/large/adam-shs-300-shs-crane-scales-2.jpg", official:"https://scalemart.com/shop/", notes:"ScaleMart catalogue includes crane/hanging scales; confirm current capacity and availability." },
    { slug:"ravas-pallet-jack-scale", title:"RAVAS Integrated Pallet Truck Scale", sku:"RAVAS Series", category:"specialty-scales", brand:"RAVAS", price:"Request pricing", priceValue:0, tag:"Warehouse", capacity:"Model dependent", platform:"Integrated pallet weighing", desc:"A pallet truck with integrated weighing for warehouse and distribution workflows where loads can be weighed while being moved.", image:"https://www.source4industries.com/cdn/shop/articles/RAVAS-520-2_a3b20e9c-81d5-4cd4-ba1f-9c3856513896.jpg?v=1755713357&width=1700", official:"https://scalemart.com/brand/ravas/", notes:"ScaleMart lists RAVAS as a brand; image is a representative product-family image." },
    { slug:"adam-eab-analytical-balance", title:"Adam Equipment Analytical Balance", sku:"EAB Series", category:"precision-balances", brand:"Adam Equipment", price:"Explore options", priceValue:0, tag:"Laboratory", capacity:"Model dependent", platform:"Analytical balance with draft shield", desc:"Adam analytical balances support laboratory applications requiring precise measurements. Available capacities, readability and calibration options vary by model.", image:"https://static.grainger.com/rp/s/is/image/Grainger/f318347e59dc666ce982c0e1d6c1e__EXEI_v2", official:"https://scalemart.com/brand/adam-equipment/", notes:"Enquire for available ScaleMart models and pricing." },
    { slug:"adam-cpwplus-parcel-scale", title:"Adam CPWplus Parcel Scale", sku:"CPWplus Series", category:"shipping-scales", brand:"Adam Equipment", price:"Request pricing", priceValue:0, tag:"Shipping", capacity:"Model dependent", platform:"Stainless-steel platform", desc:"A parcel and platform weighing scale family for shipping, dispatch and general industrial weighing. Confirm the exact capacity and platform configuration.", image:"https://www.scalesmart.com/pub/media/catalog/product/c/p/cpwplus6_1_1_1.png", official:"https://scalemart.com/shop/", notes:"Contact ScaleMart for currently stocked model options." },
    { slug:"adam-retail-price-computing-scale", title:"Adam SWZ-6Da Price Computing Retail Scale", sku:"SWZ-6Da", category:"retail-scales", brand:"Adam Equipment", price:"Request pricing", priceValue:0, tag:"Retail", capacity:"Model dependent", platform:"Price-computing retail scale", desc:"A price-computing retail scale family suitable for checkout, market and food-service weighing. Verify current availability and legal-for-trade configuration before purchase.", image:"https://www.scalesgalore.com/global/images/product_2/alt/alt_14503.jpg", official:"https://scalemart.com/shop/", notes:"Confirm current ScaleMart stock and price." },
    { slug:"pennsylvania-56731a-column", title:"Pennsylvania 56731A Powder-Coated Column", sku:"56731A", category:"load-cells-components", brand:"Pennsylvania Scale Company", price:"$288.75", priceValue:288.75, tag:"Accessory", capacity:"Fits M6400 base sizes", platform:"36 in column", desc:"A 36-inch powder-coated column for Pennsylvania M6400 base sizes. Includes mounting hardware, cable clamps and a bottom-mounted leveling foot.", image:"https://cdn11.bigcommerce.com/s-errhy7umuu/images/stencil/1920w/products/1755/45434/pennsylvania-scale-7600exp-digital-indicator-ntep__34103.1665793167.jpg?c=2", official:"https://scalemart.com/product/pennsylvania-56731a/", notes:"ScaleMart lists the 56731A at $288.75; confirm compatibility with the specific base." }
  ];

  const CATEGORIES = [
    ["bench-counting-scales","Bench Counting Scales","Bench-mounted scales designed for piece counting and stockroom tasks","counting"],
    ["checkweigh-scales","Checkweigh Scales","Checkweighing for quality control, production and portion checks","bench"],
    ["counting-scales","Counting Scales","Count parts, fasteners and components with repeatable piece-counting workflows","counting"],
    ["crane-hanging-scales","Crane / Hanging Scales","Weigh suspended loads in industrial lifting and handling","crane"],
    ["floor-scales","Floor Scales","Heavy-duty floor platforms for warehouse, production and receiving","floor"],
    ["indicators","Indicators","Weighing indicators, terminals and display/control components","indicator"],
    ["industrial-scales","Industrial Scales","Rugged commercial and industrial weighing systems","floor"],
    ["load-cells-components","Load Cells & Components","Components and accessories for weighing systems","accessory"],
    ["medical-scales","Medical Scales","Professional scales for clinical, patient and healthcare use","medical"],
    ["portable-scales","Portable Scales","Portable weighing equipment for flexible applications","portable"],
    ["precision-balances","Precision Balances","Analytical and precision weighing for laboratory work","precision"],
    ["shipping-scales","Shipping Scales","Parcel, dispatch and shipping-room weighing equipment","shipping"],
    ["specialty-scales","Specialty Scales","Special-purpose equipment for unique weighing workflows","specialty"],
    ["stainless-steel-scales","Stainless Steel Scales","Stainless-steel designs for demanding and washdown environments","washdown"],
    ["washdown-scales","Washdown Scales","Scales designed for wet cleaning and hygiene-sensitive environments","washdown"],
    ["baker-dough-scales","Baker Dough Scales","Scales for bakery production and dough portioning","retail"],
    ["bench-scales","Bench Scales","Compact scales for production benches, retail and general commercial use","bench"],
    ["hanging-scales","Hanging Scales","Suspended load weighing for commercial and industrial settings","crane"],
    ["ingredient-scales","Ingredient Scales","Ingredient weighing for food preparation and batching","retail"],
    ["portion-scales","Portion Scales","Portion-control weighing for food service and production","retail"],
    ["price-computing-scales","Price Computing Scales","Calculate product pricing at point of sale","retail"],
    ["retail-pos-logistics","Retail POS / Logistics","Retail and point-of-sale weighing for checkout and dispatch","retail"],
    ["retail-scales","Retail Scales","Retail, grocery, deli and food-service weighing","retail"]
  ];
  const CATEGORY_MAP = {
    "bench-counting-scales":["counting-scales"], "checkweigh-scales":["floor-scales","counting-scales"],
    "industrial-scales":["floor-scales","crane-hanging-scales","load-cells-components"],
    "stainless-steel-scales":["floor-scales","washdown-scales"], "bench-scales":["counting-scales","medical-scales"],
    "hanging-scales":["crane-hanging-scales"], "portable-scales":["shipping-scales"],
    "indicators":["load-cells-components"], "baker-dough-scales":["retail-scales"],
    "ingredient-scales":["retail-scales"], "portion-scales":["retail-scales"],
    "price-computing-scales":["retail-scales"], "retail-pos-logistics":["retail-scales"]
  };
  const INDUSTRIES = [
    ["warehouse","Warehousing & inventory","Counting, floor and shipping scales for receiving, inventory control, parts and dispatch.",["Parts counting","Pallet and floor weighing","Parcel and shipping workflows"],"counting"],
    ["manufacturing","Manufacturing & production","Bench, floor, checkweigh and indicator solutions for production, batching and quality control.",["Production weighing","Checkweighing","Process indicators"],"floor"],
    ["healthcare","Healthcare & medical","Professional medical scales for patient weighing and clinical workflows.",["Physician scales","Wheelchair and chair scales","Height and weight measurement"],"medical"],
    ["retail-food","Retail & food service","Price-computing and portion scales for grocery, deli, markets and food service.",["Price computing","Portion control","Ingredient weighing"],"retail"],
    ["laboratory","Laboratory & research","Analytical and precision balances for repeatable laboratory measurement.",["Analytical balances","Precision balances","Calibration options"],"precision"],
    ["shipping","Shipping & logistics","Parcel, pallet and shipping-room weighing for dispatch and freight workflows.",["Parcel scales","Pallet truck scales","Shipping accessories"],"shipping"],
    ["food-processing","Food processing","Washdown and stainless-steel equipment designed for hygiene-sensitive operations.",["Washdown scales","Stainless platforms","Portion and ingredient scales"],"washdown"],
    ["industrial","Industrial operations","Industrial floor, crane and component systems for demanding environments.",["Floor platforms","Crane/hanging scales","Load cells and indicators"],"floor"]
  ];
  const ARTICLES = [
    {slug:"why-meat-processing-plants-need-washdown-scales",title:"Why Meat Processing Plants Need Washdown Scales",type:"Application guide",desc:"Cleanability and durability matter when weighing equipment is exposed to water, sanitizers and food residue.",body:["In meat processing plants, cleanliness and durability are just as important as accuracy. Scales are exposed to water, sanitizers, and constant cleaning. That is why washdown scales are a practical choice for hygiene-sensitive operations.","Look at the whole installation: platform materials, load-cell protection, indicator enclosure, cable routing and the way water drains from the weighing area. Stainless steel alone does not describe the protection level of a complete system.","Before selecting a model, match the equipment to the cleaning routine, chemicals, load range, platform size and operator workflow. Contact ScaleMart with those details to narrow the options."]},
    {slug:"accurate-cannabis-scales",title:"Why Accurate Cannabis Scales Are Essential for Cultivation and Dispensaries",type:"Industry insight",desc:"In regulated weighing environments, capacity, readability, approved configurations and reliable records all matter.",body:["Scale selection should begin with the exact weighing task: sample preparation, packaging, inventory or point-of-sale transactions. Each task can require a different capacity and readability.","For transactions subject to weights-and-measures rules, confirm the specific model and configuration are approved for the intended use. Do not assume every scale in a product family is legal for trade.","ScaleMart can help identify a suitable product path when you provide your intended application, capacity, readability and operating environment."]},
    {slug:"why-buying-scales-direct-beats-amazon",title:"Why Buying Scales Direct Beats Amazon Every Time",type:"Buying guide",desc:"A business-critical scale purchase often needs more than a product listing: product fit, compatibility, service and warranty support matter.",body:["Industrial, medical and laboratory scales are not interchangeable commodities. A product needs to match the application, capacity, readability, platform dimensions and operating environment.","ScaleMart’s published guidance emphasizes product expertise, transparent pricing, manufacturer warranty support and direct help with scale selection.","Before ordering, share what you weigh or count, the maximum load, the environment and any connectivity or compliance requirements. That context can help prevent selecting the wrong configuration."]}
  ];
  const BRANDS = [
    ["Pennsylvania Scale Company","Counting scales, heavy-duty platforms and weighing systems"],
    ["Adam Equipment","Laboratory, bench, industrial, parcel and specialty scales"],
    ["Health o meter","Professional medical and patient weighing equipment"],
    ["Cardinal Detecto","Commercial, industrial and medical weighing equipment"],
    ["Doran","Industrial and medical weighing scales"],
    ["Doran Medical","Medical weighing equipment"],
    ["Fairbanks","Industrial weighing systems"],
    ["RAVAS","Mobile weighing and pallet truck scale systems"],
    ["CAS","Commercial and industrial weighing equipment"]
  ];

  const categoryBySlug = slug => CATEGORIES.find(x => x[0] === slug);
  const productBySlug = slug => PRODUCTS.find(x => x.slug === slug);
  const articleBySlug = slug => ARTICLES.find(x => x.slug === slug);
  const industryBySlug = slug => INDUSTRIES.find(x => x[0] === slug);
  const cartKey = "scalemartPreviewCart";
  const readCart = () => { try { return JSON.parse(localStorage.getItem(cartKey) || "[]"); } catch { return []; } };
  const saveCart = cart => { try { localStorage.setItem(cartKey, JSON.stringify(cart)); } catch {} };
  const showToast = message => {
    let toast = $("#toast");
    if (!toast) { toast = document.createElement("div"); toast.id = "toast"; toast.className = "toast"; toast.setAttribute("role","status"); document.body.append(toast); }
    toast.textContent = message; toast.classList.add("show");
    clearTimeout(window.__scaleMartToast); window.__scaleMartToast = setTimeout(() => toast.classList.remove("show"), 2300);
  };
  const updateCartCount = () => {
    const count = readCart().reduce((sum, item) => sum + (Number(item.qty) || 0), 0);
    $$("[data-cart-count]").forEach(el => el.textContent = count);
  };
  const addToCart = slug => {
    const product = productBySlug(slug); if (!product) return;
    const cart = readCart(), found = cart.find(x => x.slug === slug);
    if (found) found.qty++; else cart.push({slug, qty:1});
    saveCart(cart); updateCartCount(); showToast(product.title + " added to your preview cart");
  };
  const categoryImage = key => {
    const product = PRODUCTS.find(p => p.category === key) || PRODUCTS[0];
    return product.image || fallback;
  };
  const productCard = p => '<article class="product-card" data-product-card data-category="' + esc(p.category) + '" data-brand="' + esc(p.brand) + '">' +
    '<a class="product-photo" href="product-detail.html?product=' + encodeURIComponent(p.slug) + '"><span class="tag">' + esc(p.tag) + '</span><img src="' + esc(p.image) + '" alt="' + esc(p.title) + '" loading="lazy" onerror="this.onerror=null;this.src=\'' + fallback + '\'"></a>' +
    '<div class="product-body"><span class="product-brand">' + esc(p.brand) + '</span><a class="product-title" href="product-detail.html?product=' + encodeURIComponent(p.slug) + '">' + esc(p.title) + '</a>' +
    '<div class="product-meta"><span>' + esc(p.capacity) + '</span><span>' + esc(p.platform) + '</span></div><div class="product-price">' + esc(p.price) + (p.was ? ' <del>' + esc(p.was) + '</del>' : '') + '</div>' +
    '<div class="product-actions"><a class="btn btn-outline btn-small" href="product-detail.html?product=' + encodeURIComponent(p.slug) + '">Details</a><button class="btn btn-primary btn-small" type="button" data-add-cart="' + esc(p.slug) + '">Add to cart</button></div></div></article>';
  const categoryCard = c => '<a class="category-card" href="product-category.html?category=' + encodeURIComponent(c[0]) + '"><div class="category-visual"><img src="' + esc(categoryImage(c[3] === "counting" ? "counting-scales" : c[3] === "medical" ? "medical-scales" : c[3] === "precision" ? "precision-balances" : c[3] === "shipping" ? "shipping-scales" : c[3] === "retail" ? "retail-scales" : c[3] === "crane" ? "crane-hanging-scales" : "floor-scales")) + '" alt="' + esc(c[1]) + '" loading="lazy" onerror="this.onerror=null;this.src=\'' + fallback + '\'"></div><div class="category-copy"><h3>' + esc(c[1]) + '</h3><p>' + esc(c[2]) + '</p><span class="category-arrow">Explore category →</span></div></a>';
  const articleCard = a => '<article class="article-card"><div class="article-image">' + (a.type === "Application guide" ? "01" : a.type === "Industry insight" ? "02" : "03") + '</div><div class="article-copy"><small>' + esc(a.type) + '</small><h3>' + esc(a.title) + '</h3><p>' + esc(a.desc) + '</p><a href="news-article.html?article=' + encodeURIComponent(a.slug) + '">Read the guide →</a></div></article>';
  const industryCard = i => '<article class="app-card"><div class="app-image"><img src="' + esc(categoryImage(i[4] === "counting" ? "counting-scales" : i[4] === "medical" ? "medical-scales" : i[4] === "precision" ? "precision-balances" : i[4] === "shipping" ? "shipping-scales" : "floor-scales")) + '" alt="' + esc(i[1]) + '" loading="lazy" onerror="this.onerror=null;this.src=\'' + fallback + '\'"></div><div class="app-card-copy"><h3>' + esc(i[1]) + '</h3><p>' + esc(i[2]) + '</p><a href="industry-detail.html?industry=' + encodeURIComponent(i[0]) + '">Explore application →</a></div></article>';
  const brandCard = b => '<a class="brand-card" href="products.html?brand=' + encodeURIComponent(b[0]) + '"><strong>' + esc(b[0]) + '</strong><span>' + esc(b[1]) + '</span><span class="text-link">Browse products →</span></a>';

  // Populate all data-driven sections before initializing the carousels.
  if ($("[data-category-track]")) $("[data-category-track]").innerHTML = CATEGORIES.slice(0, 16).map(categoryCard).join("");
  if ($("[data-featured-track]")) $("[data-featured-track]").innerHTML = [PRODUCTS[0],PRODUCTS[1],PRODUCTS[3],PRODUCTS[5],PRODUCTS[7],PRODUCTS[9],PRODUCTS[11],PRODUCTS[13]].map(productCard).join("");
  if ($("[data-blog-track]")) $("[data-blog-track]").innerHTML = ARTICLES.map(articleCard).join("");
  if ($("[data-home-apps]")) $("[data-home-apps]").innerHTML = INDUSTRIES.slice(0,4).map(industryCard).join("");
  if ($("[data-home-brand-grid]")) $("[data-home-brand-grid]").innerHTML = BRANDS.slice(0,6).map(brandCard).join("");
  if ($("[data-industries-grid]")) $("[data-industries-grid]").innerHTML = INDUSTRIES.map(industryCard).join("");
  if ($("[data-brand-grid]")) $("[data-brand-grid]").innerHTML = BRANDS.map(brandCard).join("");
  if ($("[data-article-grid]")) $("[data-article-grid]").innerHTML = ARTICLES.map(articleCard).join("");

  // Native scroll-snap carousels; previous/next buttons, direct dots, and live status.
  $$("[data-carousel]").forEach(carousel => {
    const track = $("[data-category-track], [data-featured-track], [data-blog-track], [data-carousel-track]", carousel);
    if (!track) return;
    const items = () => Array.from(track.children);
    const prev = $("[data-prev]", carousel), next = $("[data-next]", carousel);
    const dots = $("[data-dots]", carousel), status = $("[data-status]", carousel);
    let timer = 0;
    const activeIndex = () => {
      if (!items().length) return 0;
      const center = track.scrollLeft + track.clientWidth / 2;
      let best = 0, distance = Infinity;
      items().forEach((item, index) => {
        const d = Math.abs(item.offsetLeft + item.offsetWidth / 2 - center);
        if (d < distance) { distance = d; best = index; }
      });
      return best;
    };
    const refresh = () => {
      const index = activeIndex();
      if (dots) {
        dots.innerHTML = items().map((_, n) => '<button type="button" aria-label="Go to slide ' + (n+1) + '" aria-current="' + (n===index) + '"></button>').join("");
        $$("button", dots).forEach((button, n) => button.addEventListener("click", () => items()[n]?.scrollIntoView({behavior:"smooth", block:"nearest", inline:"start"})));
      }
      if (status) status.textContent = items().length ? "Showing item " + (index+1) + " of " + items().length : "";
    };
    const step = direction => { const all = items(); if (!all.length) return; const target = (activeIndex() + direction + all.length) % all.length; all[target].scrollIntoView({behavior:"smooth", block:"nearest", inline:"start"}); };
    prev?.addEventListener("click", () => step(-1));
    next?.addEventListener("click", () => step(1));
    track.addEventListener("scroll", () => { clearTimeout(timer); timer = setTimeout(refresh, 170); }, {passive:true});
    refresh();
  });

  // Product filters and URL-preserved search/category/brand.
  if ($("[data-product-grid]")) {
    const grid = $("[data-product-grid]"), search = $("[data-filter-search]");
    const brand = $("[data-filter-brand]"), category = $("[data-filter-category]");
    const sort = $("[data-filter-sort]"), count = $("[data-count]");
    BRANDS.forEach(b => { const option = document.createElement("option"); option.value = b[0]; option.textContent = b[0]; brand?.append(option); });
    CATEGORIES.forEach(c => { const option = document.createElement("option"); option.value = c[0]; option.textContent = c[1]; category?.append(option); });
    grid.innerHTML = PRODUCTS.map(productCard).join("");
    if (params.get("search") && search) search.value = params.get("search");
    if (params.get("brand") && brand) brand.value = params.get("brand");
    if (params.get("category") && category) category.value = params.get("category");
    const apply = () => {
      const term = (search?.value || "").trim().toLowerCase();
      const b = brand?.value || "all", c = category?.value || "all";
      let cards = $$("[data-product-card]", grid);
      cards.forEach(card => {
        const product = PRODUCTS.find(p => p.slug === card.querySelector("[data-add-cart]")?.dataset.addCart);
        const match = (!term || card.textContent.toLowerCase().includes(term)) &&
          (b === "all" || product?.brand === b) && (c === "all" || product?.category === c);
        card.hidden = !match;
      });
      if (sort?.value === "price-low" || sort?.value === "price-high") {
        cards.sort((a,b) => {
          const pa = PRODUCTS.find(p => p.slug === a.querySelector("[data-add-cart]")?.dataset.addCart);
          const pb = PRODUCTS.find(p => p.slug === b.querySelector("[data-add-cart]")?.dataset.addCart);
          const va = pa?.priceValue || 999999, vb = pb?.priceValue || 999999;
          return sort.value === "price-low" ? va-vb : vb-va;
        }).forEach(card => grid.append(card));
      }
      const visible = cards.filter(card => !card.hidden).length;
      if (count) count.textContent = "Showing " + visible + " of " + cards.length + " products";
      $("#empty-products")?.classList.toggle("show", visible === 0);
    };
    [search,brand,category,sort].filter(Boolean).forEach(el => el.addEventListener(el === search ? "input" : "change", apply));
    apply();
  }

  if ($("[data-category-root]")) {
    const requested = params.get("category") || "counting-scales";
    const cat = categoryBySlug(requested) || CATEGORIES[0];
    $("#category-title").textContent = cat[1]; $("#category-desc").textContent = cat[2]; $("#category-crumb").textContent = cat[1];
    const matches = CATEGORY_MAP[requested] || [requested];
    const found = PRODUCTS.filter(p => matches.includes(p.category));
    $("[data-category-products]").innerHTML = found.length ? found.map(productCard).join("") :
      '<div class="empty-state show" style="grid-column:1/-1"><h3>Ask us about this category</h3><p>We can help confirm the right product family, configuration and current availability.</p><a class="btn btn-primary" href="contact.html?category=' + encodeURIComponent(cat[1]) + '">Ask ScaleMart →</a></div>';
    $("#category-help")?.setAttribute("href","contact.html?category=" + encodeURIComponent(cat[1]));
    document.title = cat[1] + " | ScaleMart";
  }

  if ($("#product-detail-root")) {
    const product = productBySlug(params.get("product")) || PRODUCTS[0];
    const catName = categoryBySlug(product.category)?.[1] || "Products";
    document.title = product.title + " | ScaleMart";
    $("#detail-title").textContent = product.title; $("#detail-brand").textContent = product.brand; $("#detail-sku").textContent = product.sku;
    $("#detail-category").textContent = catName; $("#detail-brand-meta").textContent = product.brand; $("#detail-category-meta").textContent = catName;
    $("#detail-overview-copy").textContent = product.desc; $("#detail-desc").textContent = product.desc;
    $("#detail-image").src = product.image; $("#detail-image").alt = product.title; $("#detail-thumb").src = product.image;
    $("#detail-price").textContent = product.price; $("#detail-was").textContent = product.was ? "List " + product.was : "";
    $("#detail-capacity").textContent = product.capacity || "Confirm with ScaleMart"; $("#detail-platform").textContent = product.platform || "Model dependent";
    $("#detail-link").href = product.official; $("#detail-add").dataset.addCart = product.slug;
    $("#detail-contact").href = "contact.html?product=" + encodeURIComponent(product.title);
    $("#detail-category-link").href = "product-category.html?category=" + encodeURIComponent(product.category);
    $("#detail-sku-row").textContent = product.sku; $("#detail-spec-capacity").textContent = product.capacity;
    $("#detail-spec-platform").textContent = product.platform; $("#detail-spec-brand").textContent = product.brand;
    $("#detail-notes").textContent = product.notes;
  }

  if ($("#industry-detail-root")) {
    const industry = industryBySlug(params.get("industry")) || INDUSTRIES[0];
    $("#industry-title").textContent = industry[1]; $("#industry-desc").textContent = industry[2];
    $("#industry-points").innerHTML = industry[3].map(text => "<li>" + esc(text) + "</li>").join("");
    const matchCat = industry[4] === "counting" ? "counting-scales" : industry[4] === "medical" ? "medical-scales" :
      industry[4] === "precision" ? "precision-balances" : industry[4] === "shipping" ? "shipping-scales" :
      industry[4] === "retail" ? "retail-scales" : industry[4] === "washdown" ? "washdown-scales" :
      industry[4] === "crane" ? "crane-hanging-scales" : "floor-scales";
    $("#industry-products-link").href = "products.html?category=" + encodeURIComponent(matchCat);
    $("#industry-contact-link").href = "contact.html?industry=" + encodeURIComponent(industry[1]);
    document.title = industry[1] + " | ScaleMart";
  }

  if ($("#article-root")) {
    const article = articleBySlug(params.get("article")) || ARTICLES[0];
    $("#article-type").textContent = article.type; $("#article-title").textContent = article.title; $("#article-lead").textContent = article.desc;
    $("#article-content").innerHTML = article.body.map((text, i) => i === 1 ? "<blockquote>" + esc(text) + "</blockquote>" : "<p>" + esc(text) + "</p>").join("");
    document.title = article.title + " | ScaleMart Blog";
  }

  // Product preview cart uses localStorage only; payment and fulfilment stay on the official store.
  function renderCart() {
    const root = $("#cart-lines"); if (!root) return;
    const cart = readCart();
    if (!cart.length) {
      root.innerHTML = '<div class="cart-empty"><h3>Your preview cart is empty</h3><p>Add items from the catalogue to see them here.</p><a class="btn btn-primary" href="products.html">Browse products</a></div>';
      $("#cart-subtotal").textContent = "$0.00"; $("#cart-total-note").textContent = ""; return;
    }
    let subtotal = 0;
    root.innerHTML = cart.map(item => {
      const product = productBySlug(item.slug); if (!product) return "";
      const amount = (product.priceValue || 0) * item.qty; subtotal += amount;
      return '<div class="cart-line"><img src="' + esc(product.image) + '" alt="' + esc(product.title) + '" onerror="this.onerror=null;this.src=\'' + fallback + '\'"><div><h3>' + esc(product.title) + '</h3><small>' + esc(product.sku) + ' · ' + esc(product.price) + '</small><div class="cart-line-actions"><label class="visually-hidden" for="qty-' + product.slug + '">Quantity</label><input class="qty" id="qty-' + product.slug + '" type="number" min="1" max="99" value="' + item.qty + '" data-qty="' + product.slug + '"><button class="remove" type="button" data-remove="' + product.slug + '">Remove</button><a class="text-link" href="' + esc(product.official) + '" target="_blank" rel="noopener">Live listing ↗</a></div></div><strong>' + (product.priceValue ? money(amount) : "Price to confirm") + '</strong></div>';
    }).join("");
    $("#cart-subtotal").textContent = money(subtotal);
    $("#cart-total-note").textContent = cart.some(item => !productBySlug(item.slug)?.priceValue) ? "Some selected items require a confirmed quotation." : "";
  }
  renderCart();

  // Shared navigation, cart actions, tabs, search and contact form.
  document.addEventListener("click", event => {
    const add = event.target.closest("[data-add-cart]");
    if (add) { addToCart(add.dataset.addCart); return; }
    const remove = event.target.closest("[data-remove]");
    if (remove) { saveCart(readCart().filter(item => item.slug !== remove.dataset.remove)); renderCart(); updateCartCount(); return; }
    const toggle = event.target.closest("[data-mobile-toggle]");
    if (toggle) { const nav = $("#mobile-nav"); const open = nav.classList.toggle("open"); toggle.setAttribute("aria-expanded", String(open)); }
  });
  document.addEventListener("change", event => {
    const input = event.target.closest("[data-qty]"); if (!input) return;
    const quantity = Math.max(1, Math.min(99, Number(input.value) || 1));
    const cart = readCart(), item = cart.find(x => x.slug === input.dataset.qty);
    if (item) item.qty = quantity; saveCart(cart); renderCart(); updateCartCount();
  });
  $$("[data-detail-tab]").forEach(tab => tab.addEventListener("click", () => {
    const key = tab.dataset.detailTab;
    $$("[data-detail-tab]").forEach(x => x.setAttribute("aria-selected", String(x === tab)));
    $$("[data-detail-panel]").forEach(panel => panel.hidden = panel.dataset.detailPanel !== key);
  }));
  const globalSearch = $("#global-search");
  if (globalSearch) {
    globalSearch.value = params.get("search") || "";
    globalSearch.addEventListener("keydown", event => {
      if (event.key === "Enter" && globalSearch.value.trim()) location.href = "products.html?search=" + encodeURIComponent(globalSearch.value.trim());
    });
  }
  const form = $("#contact-form");
  form?.addEventListener("submit", event => {
    event.preventDefault(); if (!form.reportValidity()) return;
    const data = new FormData(form);
    const message = [
      "Hello Scale Mart International Ltd,",
      "",
      "Name: " + data.get("name"),
      "Email: " + (data.get("email") || "Not provided"),
      "Phone: " + (data.get("phone") || "Not provided"),
      "Enquiry: " + (data.get("topic") || "Product question"),
      "Product / application: " + (data.get("interest") || "Not specified"),
      "",
      data.get("message")
    ].join("\n");
    const whatsappUrl = "https://wa.me/256776455072?text=" + encodeURIComponent(message);
    const opened = window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    if (!opened) location.href = whatsappUrl;
    const note = $("#whatsapp-note");
    if (note) note.hidden = false;
  });
  $$("[data-year]").forEach(el => el.textContent = new Date().getFullYear());
  updateCartCount();
})();