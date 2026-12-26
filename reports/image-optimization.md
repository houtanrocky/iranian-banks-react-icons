# SVG optimization audit

Run `pnpm build && pnpm audit:images` to reproduce. Source artwork is preserved in `raw/`.

- 117 SVG variants for 59 providers; no raster conversion or embedded bitmap assets.
- Source: 1,525,180 bytes. Optimized: 609,673 bytes (60.0% smaller).
- The previous 4-digit build used 832,738 bytes. For files over 15,000 characters, the optimizer also tries 3-digit precision and keeps the smaller result.
- All rendered core exports were compared with the source artwork at 96 and 256 pixels, on white, using Sharp. Maximum mean absolute channel error: 0.2943/255 (saman.svg). The regression limit is 1/255; this is an automated similarity check, not a substitute for review of changed artwork.

## Problems found and addressed

- Five logos use local SVG definitions. File prefixes isolate different logos. React and Vue also scope IDs and references to each instance. For repeated inline core SVGs, supply unique IDs and update their references or use separate image elements.
- Hard-coded black fills overrode the public monochrome `fill` prop. Monochrome black paths now inherit the root fill, while white cutouts and `fill="none"` are retained. `MaskanIcon` is an entirely white reverse logo; its source palette is preserved and the gallery previews it on a dark background.
- Duplicated optimizer plugins, verbose serialization and excessive coordinate precision increased distribution size. The pipeline now validates SVGs, retains viewBox, prefixes IDs and writes compact output.
- The old gallery eagerly bundled all icon data into 1,291,760 bytes of JavaScript (457,270 gzip). The gallery now references separate SVG files with lazy loading and explicit dimensions, so the artwork does not inflate the JavaScript bundle. A user browsing the full collection will still download its images.

## Remaining size considerations

Melli, Sepah, Shaparak and Tejarat contain detailed vector paths. Precision reduction alone cannot make this artwork tiny. Prefer individual named ESM imports, avoid namespace imports in consumers, and do not replace detailed brand artwork with simplified paths without visual review. CommonJS consumers may load the entire data module.

Gzip values below measure each SVG separately; they are not a promise about a consumer's bundle or GitHub Pages compression.

| Largest optimized files | Source bytes | Optimized bytes | Gzip bytes | Max render error / 255 |
| --- | ---: | ---: | ---: | ---: |
| melli-color.svg | 369945 | 91156 | 32511 | 0.2301 |
| melli.svg | 218014 | 50260 | 18359 | 0.2537 |
| sepah-color.svg | 81700 | 32783 | 13390 | 0.1378 |
| sepah.svg | 81563 | 32711 | 13335 | 0.1917 |
| tejarat-color.svg | 68863 | 30541 | 11544 | 0.0845 |
| tejarat.svg | 68830 | 30498 | 11520 | 0.1201 |
| shaparak-color.svg | 78922 | 29351 | 11011 | 0.1090 |
| shaparak.svg | 78794 | 29159 | 10980 | 0.1884 |
| pasargad-color.svg | 36735 | 17339 | 6022 | 0.0513 |
| pasargad-.svg | 36733 | 17312 | 6001 | 0.1110 |
| saman kish-color.svg | 24610 | 11675 | 5067 | 0.0141 |
| saman.svg | 29851 | 10569 | 4722 | 0.2943 |

References: [SVGO ID prefixing](https://svgo.dev/docs/plugins/prefixIds/), [Vite static deployment](https://vite.dev/guide/static-deploy).
