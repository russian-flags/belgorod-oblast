# @russian-flags/belgorod-oblast

[Русская версия](./README.md)

Native ESM collection of SVG city flags and city metadata for Belgorod Oblast, Russia. The package can be used as an npm dependency in JavaScript/TypeScript projects or as a local set of SVG files and lazy loaders.

The [city list](https://ru.wikipedia.org/wiki/Города_Белгородской_области) covers 11 cities. The package includes 11 city and municipal flags. Townships and villages are excluded.

Some entries represent the surrounding municipality. Reconstructions may differ in detail.

Files live at `assets/<slug>/index.svg`, and the build copies them to `dist/flags/<slug>.svg`.

## Coverage

Belgorod has a city flag. Other entries cover municipalities. The district flags shown for Biryuch and Korocha require confirmation after reorganization. The Korocha illustration omits the regional arms mentioned in the description. Novy Oskol uses white fish following the illustration attached to decision 319.

The city names in the preview link to the flag sources. The default image descriptions (`flagAlt`) are in [`src/settlements.ts`](./src/settlements.ts).

## Preview

| City | Flag | SVG size | slug |
| --- | --- | ---: | --- |
| [Alekseyevka](<https://commons.wikimedia.org/wiki/File:Flag_of_Alexeyevsky_rayon.svg>) | <img src="./assets/alekseyevka/index.svg" width="120" alt="Alekseyevka"> | 13.9 kB | `alekseyevka` |
| [Belgorod](<https://commons.wikimedia.org/wiki/File:Flag_of_Belgorod.svg>) | <img src="./assets/belgorod/index.svg" width="120" alt="Belgorod"> | 37.8 kB | `belgorod` |
| [Biryuch](<https://commons.wikimedia.org/wiki/File:Flag_of_Krasnogvardeysky_rayon.svg>) | <img src="./assets/biryuch/index.svg" width="120" alt="Biryuch"> | 8.8 kB | `biryuch` |
| [Valuyki](<https://commons.wikimedia.org/wiki/File:Flag_of_Valuysky_rayon.svg>) | <img src="./assets/valuyki/index.svg" width="120" alt="Valuyki"> | 16.8 kB | `valuyki` |
| [Grayvoron](<https://commons.wikimedia.org/wiki/File:Flag_of_Grayvoronsky_rayon_(Belgorod_oblast).svg>) | <img src="./assets/grayvoron/index.svg" width="120" alt="Grayvoron"> | 2.0 kB | `grayvoron` |
| [Gubkin](<https://commons.wikimedia.org/wiki/File:Flag_of_Gubkin_(Belgorod_oblast).svg>) | <img src="./assets/gubkin/index.svg" width="120" alt="Gubkin"> | 1.1 kB | `gubkin` |
| [Korocha](<https://commons.wikimedia.org/wiki/File:Флаг_муниципального_района_«Корочанский_район».svg>) | <img src="./assets/korocha/index.svg" width="120" alt="Korocha"> | 19.8 kB | `korocha` |
| [Novy Oskol](<https://www.vexillographia.ru/russia/subjects/towns/novoskol.htm>) | <img src="./assets/novy-oskol/index.svg" width="120" alt="Novy Oskol"> | 27.2 kB | `novy-oskol` |
| [Stary Oskol](<https://commons.wikimedia.org/wiki/File:Flag_of_Stary_Oskol_(Belgorod_oblast).png>) | <img src="./assets/stary-oskol/index.svg" width="120" alt="Stary Oskol"> | 19.3 kB | `stary-oskol` |
| [Stroitel](<https://commons.wikimedia.org/wiki/File:Flag_of_Yakovlevsky_rayon.svg>) | <img src="./assets/stroitel/index.svg" width="120" alt="Stroitel"> | 16.1 kB | `stroitel` |
| [Shebekino](<https://commons.wikimedia.org/wiki/File:Flag_of_Shebekino.svg>) | <img src="./assets/shebekino/index.svg" width="120" alt="Shebekino"> | 8.6 kB | `shebekino` |

## Features

- Metadata and SVG flags for 11 cities.
- ESM build with TypeScript types.
- Lazy loaders for every flag.
- Flag lookup by slug, code, Russian/English name, or alias.
- Direct SVG imports through `flags/<slug>` or `svg/<slug>`.

## Installation

Install [the package from npm](https://www.npmjs.com/package/@russian-flags/belgorod-oblast) in your project directory.

```bash
npm install @russian-flags/belgorod-oblast
```

For a local check from a separate consumer project:

```bash
npm install /path/to/belgorod-oblast
```

## Quick Start

```js
import { loadFlag, settlements } from "@russian-flags/belgorod-oblast";

console.log(settlements[0]);
// {
//   "slug": "alekseyevka",
//   "code": "ALEKSEYEVKA",
//   "nameRu": "Алексеевка",
//   "nameEn": "Alekseyevka",
//   "flagAlt": "Флаг: Алексеевский муниципальный округ",
//   "aliases": [
//     "Alekseevka"
//   ]
// }

const image = await loadFlag("belgorod", {
  alt: "Flag of Belgorod",
  className: "flag",
});

document.body.append(image);
```

`loadFlag` is an alias for `loadFlagImage`. It lazily imports the requested flag module, creates an `<img>`, and sets `loading="lazy"` and `decoding="async"` by default.

The image creation APIs target browsers and require a global `Image`/DOM. Metadata and lookup helpers work in Node.js without a DOM.

## Direct SVG Imports

```js
import belgorodFlag from "@russian-flags/belgorod-oblast/flags/belgorod";
import belgorodSvg from "@russian-flags/belgorod-oblast/svg/belgorod";

console.log(belgorodFlag);
console.log(belgorodSvg);
```

The extension variant is supported too:

```js
import belgorodFlag from "@russian-flags/belgorod-oblast/flags/belgorod.svg";
import belgorodSvg from "@russian-flags/belgorod-oblast/svg/belgorod.svg";
```

`flags/<slug>` and `svg/<slug>` point to the same package file:

```text
dist/flags/<slug>.svg
```

Default-importing an SVG returns a URL string and requires a bundler with SVG asset support, such as Vite, webpack, or Parcel. Native Node.js does not import `.svg` files as JavaScript modules; use the metadata API or a regular file path there.

To display a flag in HTML, use the direct SVG URL from UNPKG.

```html
<img src="https://unpkg.com/@russian-flags/belgorod-oblast@0.1.1/dist/flags/belgorod.svg" alt="Flag of Belgorod" />
```

## City Lookup

Most functions accept:

- slug: `"stary-oskol"`;
- code: `"STARY_OSKOL"`;
- Russian name: `"Старый Оскол"`;
- English name: `"Stary Oskol"`;
- alias: `"Staryy Oskol"`.

```js
import {
  resolveSettlementSlug,
  settlementSlugs,
  settlements,
} from "@russian-flags/belgorod-oblast";

console.log(settlements.length); // 11
console.log(settlementSlugs.includes("belgorod")); // true

console.log(resolveSettlementSlug("BELGOROD")); // "belgorod"
console.log(resolveSettlementSlug("Белгород")); // "belgorod"
console.log(resolveSettlementSlug("STARY_OSKOL")); // "stary-oskol"
console.log(resolveSettlementSlug("Staryy Oskol")); // "stary-oskol"
console.log(resolveSettlementSlug("unknown")); // undefined
```

Input is normalized: leading/trailing whitespace is trimmed, case does not matter, `ё` is treated as `е`, and spaces or `_` are replaced with `-`.

## Preload

`preloadFlag` starts loading an SVG module without waiting for it. This is useful on `hover`, `focus`, or before a row enters the viewport.

```js
import { preloadFlag } from "@russian-flags/belgorod-oblast";

button.addEventListener("pointerenter", () => {
  preloadFlag("belgorod");
});
```

Unknown values are ignored and do not throw.

## API

| Export | Description |
| --- | --- |
| `settlements` | Metadata array `{ slug, code, nameRu, nameEn, flagAlt, aliases }`. |
| `settlementSlugs` | Array of all available slugs. |
| `normalizeSettlementInput(input)` | Normalizes user input before lookup. |
| `resolveSettlementSlug(input)` | Returns a slug by slug, code, name, or alias. |
| `getFlagModuleLoader(input)` | Returns a lazy flag module loader or `undefined`. |
| `loadFlagModule(input)` | Lazily imports a flag module and throws for unknown input. |
| `loadFlagImage(input, options)` | Loads a flag in the browser and returns an `HTMLImageElement`; rejects for unknown input. |
| `loadFlag(input, options)` | Alias for `loadFlagImage` with the same behavior. |
| `preloadFlag(input)` | Starts module loading without awaiting it. |
| `createFlagImage(src, defaultAlt, options)` | Creates and configures an `<img>` for an SVG flag. |

## Types

```ts
import type {
  FlagImageOptions,
  FlagImageAttributeValue,
  FlagImageFactory,
  FlagModule,
  SettlementInput,
  SettlementMeta,
  SettlementSlug,
} from "@russian-flags/belgorod-oblast";
```

## Demo

```bash
cd examples
npm install
npm run dev
```

Vite opens the example page in the browser. Unlike the package npm API, the example displays SVG directly from `assets`.

## Development

```bash
npm install
npm run build
npm test
npm run typecheck
npm run pack:dry
npm run release:check
```

Build flow:

1. `scripts/build-source.js` reads `src/settlements.ts`, checks `assets/<slug>/index.svg`, and generates TypeScript sources.
2. `scripts/build.js` builds JavaScript with `esbuild` and copies SVG files to `dist/flags/<slug>.svg`.
3. `tsc -p tsconfig.build.json` emits `.d.ts` files into `dist`.

To update a flag, replace `assets/<slug>/index.svg` and run `npm run build`. Keep the `xmlns="http://www.w3.org/2000/svg"` and `viewBox` attributes for validation and scaling.

The `examples/` directory is excluded from the npm package by `package.json#files` and explicitly by `.npmignore`.

## Repository

- GitHub: <https://github.com/russian-flags/belgorod-oblast>
- Issues: <https://github.com/russian-flags/belgorod-oblast/issues>

## License

Package code is MIT-licensed. The SVG flags depict official municipal symbols and are not licensed under MIT by this package. Use of names, emblems, and official symbols may be regulated separately; see [LICENSE](./LICENSE) for details.
