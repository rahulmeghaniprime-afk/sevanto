# Sevanto — Design system

## Brand overview

Sevanto is a focused menswear storefront for premium Indian wedding, celebration and occasion dressing. Its audience includes grooms, wedding-party members and guests who want expressive Indian craft with confident contemporary tailoring. The experience should feel considered, assured, culturally grounded and fashion-led rather than costume-like or conventionally ornate.

Riyaasat Lifestyle is the experience reference, not a source to copy. Sevanto takes cues from its campaign-led merchandising, clear category and occasion discovery, product storytelling, editorial lookbooks and service reassurance. Sevanto narrows that experience to men's occasion wear and develops its own identity, copy, photography and navigation.

## Design thesis

**Modern Indian ceremonial dressing, composed like a fashion editorial and merchandised with the clarity of a luxury house.**

## Colors

| Name | Value | Token | Role |
|---|---|---|---|
| Ink | `#201B1B` | `--color-ink` | Primary text, strong rules and high-contrast UI |
| Paper | `#F3EEE6` | `--color-paper` | Warm image and alternate section surface |
| Porcelain | `#FCFAF6` | `--color-surface` | Main page surface |
| Deep wine | `#782A3F` | `--color-accent` | Primary action and selective brand emphasis |
| White | `#FFFFFF` | `--color-accent-text` | Text on the deep-wine action |
| Antique brass | `#86683E` | `--color-gold` | Small decorative details only; not small text |
| Muted ink | `#665F59` | `--color-muted` | Secondary copy and metadata |
| Stone line | `#DED6CA` | `--color-border` | Hairlines, fields and separators |
| Success | `#28624A` | `--color-success` | Positive status |
| Critical | `#9B3037` | `--color-critical` | Errors and destructive status |

The merchant controls the named palette in one place. Components consume semantic tokens, not isolated color values. The palette is intentionally restrained; garment and campaign photography carry most of the color.

## Typography

The global font pickers are merchant-controlled. Initial pairing: Shopify's system serif for display headings and Shopify's system sans-serif for body and interface text. Both use classification-matched fallbacks; no third-party font dependency is introduced by the foundation.

| Role | Initial specification | Notes |
|---|---|---|
| Display | Serif, regular 400; fluid 48–88px; line-height 1.0–1.08; slight negative tracking | Campaign headlines and editorial statements |
| Section heading | Serif, regular 400; fluid 32–56px; line-height 1.05–1.12 | Collection and story titles |
| Product title | Body sans, 15–17px; line-height 1.35 | Clear product identification |
| Body | Sans, 16px default; line-height 1.6; comfortable 55–75 character measure | Descriptions and editorial copy |
| UI and metadata | Sans, 11–13px; medium weight; uppercase only where short labels benefit | Navigation labels, price notes, shipping and status |
| Price | Sans, 14–16px; medium weight; tabular figures where available | Commercial clarity over ornament |

Heading and body font pickers, heading scale, body size and body line height are exposed in Theme settings. Any chosen display font must have a serif fallback; body fonts must retain a sans-serif fallback.

## Spacing and composition

- Maximum content width starts at 1520px. Desktop gutters start at 40px; mobile gutters start at 18px.
- Section spacing starts at 88px desktop and 48px mobile. The merchant can tune both globally.
- Product and editorial grids start with a 20px gap. Use consistent grid rails across adjacent sections.
- Product imagery defaults to a 3:4 portrait ratio. Use deliberate crop positions and image sequences; never stretch garments to fill a frame.
- Use generous negative space around campaign headlines and editorial imagery, then denser, highly scannable product grids where comparison matters.
- Avoid rounded-card UI as the default. Card radius starts at 0px; buttons use architectural square corners.
- Borders are thin and quiet. Shadows should be rare and functional, not a default decoration.

## Components

| Component | Foundation contract |
|---|---|
| Announcement bar | Compact, high-contrast utility strip; a single message stays static, while multiple editable announcement blocks rotate automatically with a pause control |
| Header | Wordmark-led masthead, search/account/cart utilities, clear men/occasion navigation; generous desktop whitespace |
| Mega menu | Editorial columns for shop by collection, shop by occasion and ready-to-ship; one optional campaign image; keyboard and focus support |
| Primary button | Deep-wine solid fill, white label, square corners, 48px minimum height, compact uppercase tracking |
| Secondary button | Transparent surface, ink border and ink label; same geometry as primary |
| Product card | Portrait media first, clean title and price hierarchy, compact availability or delivery information; secondary image on hover is optional |
| Collection card | Strong campaign image with concise label and a clear destination; crop is content-led |
| Editorial lookbook | Asymmetric or full-bleed campaign compositions; separate image and text fields, not decorative overlays by default |
| Trust rail | Concise reassurance such as custom sizing, delivery timelines and personal assistance; only show claims the merchant can substantiate |
| Form fields | Square corners, visible labels, quiet stone border, clear focus and error states |
| Footer | Useful service, contact, policy and social navigation with restrained hierarchy |

This file records the system contract. Individual sections and components will be implemented in later theme-development work and must expose content through Shopify editor settings and blocks.

## Dos and Don'ts

### Do

- Lead with real menswear campaign photography and a clear shopping path.
- Organize navigation around men's categories, wedding occasions, groom and guest edits, and ready-to-ship products.
- Show product names, prices, variant choices, sizing guidance and delivery expectations clearly.
- Give every campaign, product image, label and link a merchant-editable source.
- Keep the mobile experience intentional: concise navigation, readable product details and large touch targets.
- Respect keyboard navigation, visible focus, semantic HTML and reduced-motion preferences.

### Don't

- Do not reproduce Riyaasat's logo, copy, photographs, exact layouts or proprietary assets.
- Do not use generic gold-gradient luxury styling, ornamental borders everywhere, or excessive badges.
- Do not use a generic hero-plus-four-grid homepage formula without a clear merchandising reason.
- Do not obscure product details, pricing, availability or purchase actions with editorial decoration.
- Do not introduce remote font dependencies, animation libraries or heavy scripts in the foundation.
- Do not rely on hover alone for navigation or product information.

## Motion philosophy

Motion is quiet, purposeful and subordinate to garment photography. Use the UI easing curve `cubic-bezier(0.16, 1, 0.3, 1)` for micro-interactions and `cubic-bezier(0.32, 0.72, 0, 1)` for larger panels. Target 100–150ms for press feedback, 150–250ms for state changes and 200–350ms for drawers. Exits should be faster than entrances. Prefer opacity and transform; avoid animating layout. Every motion must be interruptible, keyboard-independent and disabled under `prefers-reduced-motion: reduce`.

## Foundation implementation

- `config/settings_schema.json` is the merchant-facing global control surface.
- `config/settings_data.json` defines the initial Sevanto preset and current defaults.
- `snippets/sevanto-theme-tokens.liquid` maps merchant settings to global semantic CSS custom properties and font faces.
- `assets/sevanto-foundation.css` supplies reset, layout rails, accessible interaction states and foundational component primitives.
- `layout/theme.liquid` supplies the document shell, SEO basics, skip link and polite live announcer.

## Store experience architecture

The reference's most useful structural cues are the direct category-led navigation, deep but organized collection discovery, new-arrival merchandising, occasion-led browsing, a wedding lookbook, product edits, trust/service reassurance and physical-store storytelling. Its live homepage uses these patterns alongside New this month, Shop by Occasion, Wedding Lookbook, Shaadi Season Picks, Moments That Matter and a service strip. Sevanto adapts the patterns to a focused men's store; it does not reproduce the mixed-gender navigation or content.

### Primary navigation model

- **New arrivals** — latest drops, new this month and exclusive edits.
- **Sherwanis** — classic, embroidered, achkan and groom sherwani edits.
- **Indo-western** — contemporary sets and statement occasion looks.
- **Kurta sets** — kurta-pyjama, jacket sets, festive and lightweight styles.
- **Jodhpuri & bandhgalas** — structured formal Indian occasion dressing.
- **Jackets & bundi** — Nehru jackets, waistcoats and layered looks.
- **Shop by occasion** — wedding, engagement, mehendi, haldi, sangeet, reception, cocktail and festive.
- **The groom edit** — coordinated wedding looks and styling-led recommendations.
- **Ready to ship** — explicitly available pieces with dispatch clarity.

Mega menus should reveal useful collection links, curated quick links (including price bands where the merchant has matching collections), and one optional campaign image. The menu remains link navigation, not an application menu, and must work on hover, focus and touch.

### Homepage narrative

1. A compact announcement message and utility strip for delivery, appointments or a verified offer.
2. A wordmark-led header with direct men's categories, search, account and cart.
3. A full-bleed, campaign-led wedding hero with one concise proposition and a primary shop action; desktop and mobile imagery are independently selectable.
4. A service reassurance rail with only true store commitments, for example custom sizing, personal video consultation, shipping or on-time dispatch.
5. New arrivals presented as a strong product edit with price and ready-to-ship / made-to-order status visible.
6. A distinctive wedding lookbook or groom editorial feature using a large image composition rather than another generic card grid.
7. Shop by occasion, using specific moments and clear destination collections.
8. Curated product selections such as the groom edit, guest edit, bestsellers and ready-to-ship styles.
9. A craftsmanship / styling story that explains fabric, fit, embroidery or personalization.
10. Store or appointment discovery where the merchant has real locations or a consultation service.
11. A compact social/editorial feed and service-led footer.

This is a merchandising sequence, not a locked homepage template. Each region remains a separate section and can be reordered, removed or replaced by the merchant.

### Collection and product page principles

- Collection pages open with a compact editorial intro, then useful filters, sort and a responsive product grid. Do not bury products beneath long copy.
- Filters should support garment type, occasion, color, size, fabric, availability and price when the catalog has those attributes.
- Product cards show a complete product name, price, sale/compare-at price where relevant, color options when available, and clear made-to-order or ready-to-ship messaging.
- Product pages prioritize a high-quality image gallery, complete product name and price, fit and size guidance, color/size selection, availability or delivery lead-time, and a clear purchase action.
- Tailoring, alteration, custom sizing and appointment features must be offered only when the store's real fulfilment process supports them.

## Semantic color roles — authoritative implementation map

The Theme settings area separates colors by the exact UI region they control. These semantic settings replace the earlier single generic palette for all implementation decisions. Each role has its own editable Shopify color control and maps to one CSS variable.

| Shopify setting | Default | Applied to |
|---|---|---|
| Primary page background | `#FCFAF6` | Main page canvas and default content background |
| Secondary section background | `#F3EEE6` | Alternate editorial bands, section surfaces and media placeholders |
| Card and content background | `#FFFFFF` | Product cards, content panels and white surfaces |
| Overlay and drawer background | `#201B1B` | Dark overlays and panels |
| Primary text | `#201B1B` | Headings, body copy, product names and prices |
| Secondary text | `#665F59` | Descriptions, captions, helper copy and metadata |
| Inverse text | `#FCFAF6` | Text on dark surfaces |
| Text links | `#782A3F` | Inline links and text actions |
| Header background | `#FCFAF6` | Desktop and mobile header |
| Header text and icons | `#201B1B` | Logo fallback, navigation, search, account and cart controls |
| Header divider | `#DED6CA` | Header border and separators |
| Mega menu background | `#FFFFFF` | Navigation dropdown panel |
| Announcement background / text | `#201B1B` / `#FCFAF6` | Announcement strip and its contents |
| Footer background | `#201B1B` | Full footer surface |
| Footer headings | `#FCFAF6` | Footer column headings |
| Footer body text | `#E7DED3` | Footer links and primary copy |
| Footer muted text | `#C7BDB4` | Copyright and secondary notes |
| Footer divider | `#514746` | Footer rules and borders |
| Primary button background / text | `#782A3F` / `#FFFFFF` | Main conversion actions, including Add to cart |
| Primary button hover background / text | `#201B1B` / `#FFFFFF` | Primary button pointer-hover state |
| Secondary button background / text / border | `#F3EEE6` / `#201B1B` / `#201B1B` | Supporting actions and outlined buttons |
| Secondary button hover background / text | `#201B1B` / `#FFFFFF` | Secondary button pointer-hover state |
| Input background / text / border | `#FFFFFF` / `#201B1B` / `#B8ADA0` | Search, contact fields, selectors and quantity controls |
| Keyboard focus outline | `#782A3F` | Visible keyboard focus state |
| Sale / success / error | `#782A3F` / `#28624A` / `#9B3037` | Discount, confirmation and error messaging |
| Decorative antique-gold | `#86683E` | Small decorative rules and icons only, not small text |

**Contrast guidance:** the selected default text/button combinations exceed WCAG AA contrast for normal text. The antique-gold setting is deliberately reserved for decorative detail; do not use it as small text on the light page surface. Merchants can change the colors, so every new combination should be rechecked for contrast before release.

### Component role bindings

- `body` uses `--color-page-background` and `--color-text-primary`.
- Alternate editorial sections use `--color-section-background`; cards use `--color-card-background`.
- Header, navigation, mega menu, announcement bar and footer each use their dedicated surface and foreground tokens. Never reuse page text tokens inside the dark footer.
- Primary buttons use the primary background/text pair and their own hover pair. Secondary buttons use their own background/text/border pair and their own hover pair; they are not transparent versions of the primary button.
- Form controls use the input trio and focus outline. Success, error and sale states use their dedicated status colors.

### Shared component implementation

- The announcement bar is first in the global header group and carries one editable, non-promotional brand message by default.
- The header section is connected to the store's existing `main-menu` Shopify navigation. Its logo uses the global logo setting, with the Sevanto wordmark as a text fallback.
- The footer section is connected to the existing `footer` Shopify navigation and uses the store's contact email and global social URL settings when configured.
- All standard page JSON templates (home, product, collection, all collections, cart, search, page, contact page, blog, article, 404 and password) reference the same simple banner section followed by the shared page-content renderer.
- Legacy customer account Liquid templates and the gift-card Liquid template also render the same simple banner. Header and footer groups are shared through the layout; gift cards render those groups directly because they use their own layout.
- The store currently has no products, so the product and collection renderers are structurally in place but require catalog content to display real merchandise.

## Swiper asset and initialization contract

- Vendor dependency: Swiper **14.5.0**, stored locally as `assets/swiper-bundle.min.js` and `assets/swiper-bundle.min.css`; the MIT notice is retained in `assets/swiper.LICENSE.txt`.
- No Swiper CDN or runtime third-party request is used. Vendor CSS is requested from the theme's own assets in the document head. Vendor JavaScript is requested in the head with `defer`, followed by `assets/sevanto-swiper.js`; execution order is preserved and HTML parsing is not blocked.
- `assets/sevanto-swiper.css` is the Sevanto token-based override layer. Keep vendor CSS separate; do not edit minified vendor files.
- Only elements marked `data-sevanto-swiper` initialize. Each instance needs `.swiper-wrapper` and at least two `.swiper-slide` children. The wrapper containing navigation/pagination controls can use `data-swiper-component`; controls use `data-swiper-prev`, `data-swiper-next` and `data-swiper-pagination`.
- Use `snippets/sevanto-swiper-attributes.liquid` on the Swiper root and pass a real, localized accessible name. It supplies translated carousel, slide, previous, next and pagination labels to Swiper's A11y module.
- Optional per-instance data: `data-swiper-slides-mobile`, `data-swiper-slides-tablet`, `data-swiper-slides-desktop`, `data-swiper-gap`, `data-swiper-gap-tablet`, `data-swiper-gap-desktop`, `data-swiper-speed`, `data-swiper-rewind`, `data-swiper-centered` and `data-swiper-grab`.
- Keyboard navigation is enabled. Navigation and pagination must use real buttons, have visible focus, and remain usable without pointer input. Do not enable autoplay by default; any future auto-advancing carousel needs a visible pause/play control and must fully stop for reduced-motion visitors.
- The initializer is idempotent and listens for Shopify Theme Editor section load/unload events. It disables transition speed when either the browser requests reduced motion or Sevanto's global motion setting is off.

## SEO, accessibility and performance acceptance standards

Apply these requirements to every new section, snippet, template and interaction—not just the initial foundation.

### SEO

- Use one clear page-level `h1`, then logically nested section headings. Never choose heading tags only for their visual size.
- Keep a unique, useful document title and meta description, canonical URL, and appropriate Open Graph metadata. Product, article and collection content should use their Shopify resource titles and descriptions, not repeated generic copy.
- Use crawlable anchor links for navigation and product/collection links. Keep internal link text descriptive; avoid click-only `div`/`span` controls.
- Product and article media need accurate descriptive alt text; purely decorative images use empty alt text. Do not put SEO keyword lists into alt attributes.
- Add structured data only when the relevant real store data is available and keep it consistent with visible product price, availability, breadcrumbs and organization details.
- Preserve Shopify's `content_for_header`, canonical URL and robots behavior. Do not add duplicate title, description or canonical tags in sections.

### Accessibility

- Prefer native landmarks, links, buttons, forms, fieldsets, legends and labels. Every interactive control must work by keyboard and expose a visible focus indicator.
- Do not rely on hover, color alone, placeholder-only form labels, or icon-only controls without accessible names.
- Use the existing global polite live region for non-blocking cart, filter, search and variant updates. Use assertive alerts only for errors that block the current task.
- Associate field hints and errors with their input, set invalid state when applicable, and never steal focus after a routine successful update.
- Maintain at least WCAG AA contrast for text and interactive controls. Use semantic color tokens so the header, footer, buttons, form fields and states remain independently configurable.
- Honor `prefers-reduced-motion` and the global motion setting. Avoid autoplay unless a visible pause control is present and keyboard/touch users can control it.

### Performance

- Keep announcement/header/first-section CSS in render-blocking stylesheets in the document head. Keep global fonts and critical design tokens available before first paint.
- Use local theme assets for libraries; vendor code must not depend on a third-party CDN at runtime. Defer non-critical JavaScript, preserve dependency order, and initialize only components present on the current page.
- Set the first hero image to eager/high priority, use responsive `image_url`/`image_tag` widths, and lazy-load below-the-fold media.
- Prefer CSS transforms and opacity for motion. Avoid layout thrashing, unnecessary observers, duplicated library instances, and page-wide scripts for components that are not present.
