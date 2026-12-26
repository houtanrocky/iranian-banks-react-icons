# Iranian Banks Icons

[![CI](https://github.com/houtanrocky/iranian-banks-react-icons/actions/workflows/ci.yml/badge.svg)](https://github.com/houtanrocky/iranian-banks-react-icons/actions/workflows/ci.yml)
[![npm React](https://img.shields.io/npm/v/@iran-utils/iranian-banks-react-icons?label=React)](https://www.npmjs.com/package/@iran-utils/iranian-banks-react-icons)
[![npm Vue](https://img.shields.io/npm/v/@iran-utils/iranian-banks-vue-icons?label=Vue)](https://www.npmjs.com/package/@iran-utils/iranian-banks-vue-icons)
[![npm Core](https://img.shields.io/npm/v/@iran-utils/iranian-banks-icons-core?label=Core)](https://www.npmjs.com/package/@iran-utils/iranian-banks-icons-core)
[![License: MIT](https://img.shields.io/badge/license-MIT-346d45)](LICENSE)

**SVG icons for Iranian banks and payment providers, for React, Vue 3, and any web framework.** Browse 59 providers and 117 variants: 59 color logos and 58 monochrome logos. SnappPay is color-only.

**[Browse the icon library and live examples →](https://houtanrocky.github.io/iranian-banks-react-icons/)**

[![Iranian Banks Icons: React, Vue, and plain SVG](.github/social-preview.png)](https://houtanrocky.github.io/iranian-banks-react-icons/)

- Named exports with tree shaking in ESM builds.
- TypeScript declarations, CommonJS builds, React refs, and Vue SVG attributes.
- Scalable SVGs with preserved viewBoxes and color or monochrome variants.
- English and Persian search in the live icon browser.
- Includes historical and merged institutions for existing integrations.

## Choose your package

| Framework | Package | Install |
| --- | --- | --- |
| React 16.13.1, 17, 18, 19 | [@iran-utils/iranian-banks-react-icons](packages/react) | `npm i @iran-utils/iranian-banks-react-icons` |
| Vue 3 | [@iran-utils/iranian-banks-vue-icons](packages/vue) | `npm i @iran-utils/iranian-banks-vue-icons` |
| Angular, Svelte, Web Components, plain JavaScript | [@iran-utils/iranian-banks-icons-core](packages/core) | `npm i @iran-utils/iranian-banks-icons-core` |

## React

```tsx
import { MellatColorIcon, MellatIcon } from '@iran-utils/iranian-banks-react-icons';

export function PaymentMethod() {
  return (
    <div>
      <MellatColorIcon size={48} title="Bank Mellat" />
      <MellatIcon size={48} fill="currentColor" aria-hidden="true" />
    </div>
  );
}
```

Components accept `React.SVGProps<SVGSVGElement>` and forward refs to the SVG element. The artwork is fixed, so React `children` and `dangerouslySetInnerHTML` do not replace it.

## Vue 3

```vue
<script setup>
import { MellatColorIcon, MellatIcon } from '@iran-utils/iranian-banks-vue-icons';
</script>

<template>
  <MellatColorIcon :size="48" title="Bank Mellat" />
  <MellatIcon :size="48" color="#146c4a" aria-hidden="true" />
</template>
```

Vue components forward attributes, classes, styles, and event handlers to their root `<svg>`. Slots do not replace the artwork.

## Plain SVG data

```js
import { MellatColorIcon } from '@iran-utils/iranian-banks-icons-core';

// Framework-independent, trusted package data.
const { viewBox, content } = MellatColorIcon;
const svg = `<svg xmlns="http://www.w3.org/2000/svg"
  xmlns:xlink="http://www.w3.org/1999/xlink"
  viewBox="${viewBox}" width="48" height="48" role="img" aria-label="Bank Mellat">
  ${content}
</svg>`;
```

Core exports have the existing `{ viewBox: string, content: string }` contract. When rendering strings, only inject trusted SVG data. Include the `xmlns:xlink` namespace when serializing icons with linked definitions as standalone SVG documents.

## Color, sizing, and accessibility

| Attribute | Behavior |
| --- | --- |
| `size` | Both dimensions, e.g. `32` or `"2em"` |
| `color` | Tint a monochrome icon |
| `title` | Accessible SVG title |
| `idPrefix` | Scope internal references to one instance |
| `width`, `height` | Explicit dimensions such as `48`, `2em`, or `100%` |
| `fill` | Tint monochrome exports such as `MellatIcon`; use `currentColor` to inherit text color |
| `className` (React), `class` (Vue), `style` | Standard SVG styling |
| `role="img"`, `aria-label` | Name meaningful logos for assistive technology |
| `aria-hidden="true"` | Hide decorative logos from assistive technology |
| `ref` (React), event handlers | Access the SVG node and handle interaction |

Use `size` for both dimensions. Explicit `width` and `height` override their respective axes. Omitting all three leaves sizing to the browser. A monochrome icon with `color` uses `fill="currentColor"` unless you supply `fill`. The white reverse `MaskanIcon` needs a dark background.

Decorative icons default to `aria-hidden="true"`. A `title` creates an SVG title element. Supplying a title, `aria-label`, or `aria-labelledby` defaults the role to `img`. Explicit roles and ARIA attributes take precedence. For an icon button, label the button and keep its icon decorative.

React 18+ and Vue 3.5+ scope gradient IDs with framework-generated IDs. For server rendering on older versions, pass a stable, unique `idPrefix` per instance (Vue also accepts `id-prefix`). Use unique prefixes across independent app roots too. Older client-only apps use a counter by default.

Color exports keep their brand palettes. Core exports are raw SVG data. For repeated core logos, use separate image elements or scope each definition and its references.

## Available icons

Use the [searchable icon catalog](https://houtanrocky.github.io/iranian-banks-react-icons/#icons) to copy imports. Choose **Customize** to preview sizes, tint monochrome variants, switch backgrounds and copy React, Vue or Core examples. You can also download the transparent SVG or share a [direct playground link](https://houtanrocky.github.io/iranian-banks-react-icons/#icon/MellatIcon). Each gzip figure measures one minified esbuild ESM entry with the framework excluded. Every provider below exports `[Name]ColorIcon` and `[Name]Icon`, except SnappPay.

| Group | Providers |
| --- | --- |
| Banks (38) | Melli, Mellat, Saderat, Tejarat, Sepah, Keshavarzi, Maskan, Refah, Post, SanatMadan, TaavonEslami, Pasargad, Saman, Parsian, Ayandeh, Karafarin, EghtesadNovin, Sina, Shahr, Gardeshgari, KhavarMianeh, Dey, Caspian, Sarmayeh, Resalat, IranZamin, IranEurope, IranVenezuela, Noor, MehrIran, Melall, Tosee, ToseeSaderat, ToseeTaavon, StandardChartered, BluBank, Bankino, Futurebank |
| Payment platforms (11) | Zarrinpal, PayIr, Payping, NextPay, Idpay, Vandar, Digipay, Zibal, Hesabit, AsanPardakht, SnappPay (color only) |
| PSPs (3) | SamanKish, PasargadPep, Sadad |
| Networks (2) | Shaparak, BankMarkazi |
| Merged institutions (5) | SepahMergedAnsar, SepahMergedGhavamin, SepahMergedHekmat, SepahMergedKosar, SepahMergedMehrEghtesad |

Names are identifiers for included artwork, not a current registry of licensed institutions.

## Bundle size and image optimization

Prefer named ESM imports so bundlers can omit unused icons. A namespace import used dynamically, or a CommonJS import, can retain the entire library. Detailed artwork such as Melli and Sepah is larger than a simple mark; check the icons you actually ship.

The [reproducible SVG audit](reports/image-optimization.md) lists the largest files, gzip sizes, fixes for gradient collisions and monochrome tinting, and visual comparisons against every source SVG. Run `pnpm audit:images` after a build to regenerate it.

## Development and verification

Requires Node.js 22.12+ and pnpm 10.13.1. Use `corepack enable` if pnpm is not installed.

```sh
pnpm install --frozen-lockfile
pnpm build
pnpm docs:dev
```

```sh
pnpm test                   # Build, unit/DOM/SSR, types, SVG rendering, packed consumers
pnpm docs:build             # Static, prerendered GitHub Pages site
pnpm exec playwright install chromium
pnpm test:e2e               # Desktop/mobile interactions, SEO, accessibility
# or run everything:
pnpm test:all
```

The suite checks all 117 exports, React and Vue server rendering, SVG props, events and refs, English/Persian search, SVG ID references, visual similarity at 96/256 px, real tarball installs, CommonJS and native ESM, TypeScript contracts, and tree shaking. CI also installs consumers with React 16–19 and checks Vue 3.0 and current Vue 3.

```text
raw/                  Original artwork (preserved)
scripts/lib/          Shared catalog validation and package generation
packages/core/        Framework-independent SVG data
packages/react/       React components
packages/vue/         Vue 3 components
apps/docs/            Prerendered showcase and searchable gallery
reports/              Image audit and discoverability notes
```

GitHub Pages deployment builds the site after successful tests on `main`, then publishes `apps/docs/dist` with the official Pages artifact and deployment actions. See the [visibility and publishing guide](reports/visibility.md) for repository metadata, social previews, sitemap submission, and release notes.

Stable npm releases run automatically after CI passes on `main` when a changeset requests a version bump. Optional `pkg.pr.new` previews publish core, React, and Vue together for testing individual commits. See the [release and preview setup guide](reports/releases.md) for one-time owner setup, activation, and failure recovery.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). [Report a bug](https://github.com/houtanrocky/iranian-banks-react-icons/issues/new?template=bug-report.yml), [request an icon](https://github.com/houtanrocky/iranian-banks-react-icons/issues/new?template=icon-request.yml), or improve the documentation. Add source SVGs to `raw/` and keep existing export names stable.

## فارسی

کتابخانهٔ آیکون بانک‌ها و سرویس‌های پرداخت ایرانی برای React، Vue و SVG مستقل از فریم‌ورک. شامل ۵۹ ارائه‌دهنده و ۱۱۷ آیکون رنگی و تک‌رنگ، همراه با تایپ‌های TypeScript و جستجوی فارسی در [فهرست آیکون‌ها](https://houtanrocky.github.io/iranian-banks-react-icons/).

## License

[MIT](LICENSE) © [Houtan Rocky](https://github.com/houtanrocky). Names and logos belong to their respective owners. This community project is not affiliated with or endorsed by those institutions.
