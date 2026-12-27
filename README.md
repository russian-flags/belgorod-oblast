# @russian-flags/belgorod-oblast

[English version](./README.en.md)

ESM-коллекция SVG-флагов городов Белгородской области. Пакет можно использовать как npm-зависимость в JavaScript/TypeScript-проекте или как подключаемый набор SVG-файлов и ленивых загрузчиков.

В [списке городов](https://ru.wikipedia.org/wiki/Города_Белгородской_области) Белгородской области 11 городов. В пакет вошли 11 флагов городов и муниципальных образований. Посёлки и сёла исключены.

Для части городов указан флаг округа или района. Реконструкции могут отличаться от оригиналов в деталях.

Файлы находятся в `assets/<slug>/index.svg`; при сборке их копии попадают в `dist/flags/<slug>.svg`.

## Состав коллекции

Для Белгорода указан городской флаг. Остальные позиции связаны с муниципальными образованиями. Для Бирюча и Корочи показаны районные флаги, их статус после преобразований требует уточнения. У Корочи на опубликованном изображении нет упомянутого в описании герба области. У Нового Оскола рыбы белые по рисунку из приложения к решению № 319.

Названия городов в таблице превью ведут к источникам флагов. Подписи для атрибута `alt` хранятся в поле `flagAlt` в [`src/settlements.ts`](./src/settlements.ts).

## Превью

| Город | Флаг | Размер SVG | slug |
| --- | --- | ---: | --- |
| [Алексеевка](<https://commons.wikimedia.org/wiki/File:Flag_of_Alexeyevsky_rayon.svg>) | <img src="./assets/alekseyevka/index.svg" width="120" alt="Алексеевка"> | 13,9 КБ | `alekseyevka` |
| [Белгород](<https://commons.wikimedia.org/wiki/File:Flag_of_Belgorod.svg>) | <img src="./assets/belgorod/index.svg" width="120" alt="Белгород"> | 37,8 КБ | `belgorod` |
| [Бирюч](<https://commons.wikimedia.org/wiki/File:Flag_of_Krasnogvardeysky_rayon.svg>) | <img src="./assets/biryuch/index.svg" width="120" alt="Бирюч"> | 8,8 КБ | `biryuch` |
| [Валуйки](<https://commons.wikimedia.org/wiki/File:Flag_of_Valuysky_rayon.svg>) | <img src="./assets/valuyki/index.svg" width="120" alt="Валуйки"> | 16,8 КБ | `valuyki` |
| [Грайворон](<https://commons.wikimedia.org/wiki/File:Flag_of_Grayvoronsky_rayon_(Belgorod_oblast).svg>) | <img src="./assets/grayvoron/index.svg" width="120" alt="Грайворон"> | 2,0 КБ | `grayvoron` |
| [Губкин](<https://commons.wikimedia.org/wiki/File:Flag_of_Gubkin_(Belgorod_oblast).svg>) | <img src="./assets/gubkin/index.svg" width="120" alt="Губкин"> | 1,1 КБ | `gubkin` |
| [Короча](<https://commons.wikimedia.org/wiki/File:Флаг_муниципального_района_«Корочанский_район».svg>) | <img src="./assets/korocha/index.svg" width="120" alt="Короча"> | 19,8 КБ | `korocha` |
| [Новый Оскол](<https://www.vexillographia.ru/russia/subjects/towns/novoskol.htm>) | <img src="./assets/novy-oskol/index.svg" width="120" alt="Новый Оскол"> | 27,2 КБ | `novy-oskol` |
| [Старый Оскол](<https://commons.wikimedia.org/wiki/File:Flag_of_Stary_Oskol_(Belgorod_oblast).png>) | <img src="./assets/stary-oskol/index.svg" width="120" alt="Старый Оскол"> | 19,3 КБ | `stary-oskol` |
| [Строитель](<https://commons.wikimedia.org/wiki/File:Flag_of_Yakovlevsky_rayon.svg>) | <img src="./assets/stroitel/index.svg" width="120" alt="Строитель"> | 16,1 КБ | `stroitel` |
| [Шебекино](<https://commons.wikimedia.org/wiki/File:Flag_of_Shebekino.svg>) | <img src="./assets/shebekino/index.svg" width="120" alt="Шебекино"> | 8,6 КБ | `shebekino` |

## Возможности

- Метаданные и SVG-флаги 11 городов.
- ESM-сборка с TypeScript-типами.
- Ленивые загрузчики для каждого флага.
- Поиск флага по slug, коду, русскому/английскому названию или alias.
- Прямой импорт SVG-файлов через `flags/<slug>` или `svg/<slug>`.

## Установка

Установите [пакет из npm](https://www.npmjs.com/package/@russian-flags/belgorod-oblast) в папке проекта.

```bash
npm install @russian-flags/belgorod-oblast
```

Для локальной проверки из другого проекта:

```bash
npm install /path/to/belgorod-oblast
```

## Быстрый старт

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
  alt: "Флаг Белгорода",
  className: "flag",
});

document.body.append(image);
```

`loadFlag` — алиас для `loadFlagImage`. Функция лениво импортирует модуль нужного флага, создаёт `<img>` и по умолчанию задаёт `loading="lazy"` и `decoding="async"`.

API создания изображений (`loadFlag`, `loadFlagImage`, `createFlagImage`) рассчитан на браузер и требует глобальный `Image`/DOM. Метаданные и функции поиска можно использовать в Node.js без DOM.

## Подключение SVG напрямую

```js
import belgorodFlag from "@russian-flags/belgorod-oblast/flags/belgorod";
import belgorodSvg from "@russian-flags/belgorod-oblast/svg/belgorod";

console.log(belgorodFlag);
console.log(belgorodSvg);
```

Вариант с расширением тоже поддерживается:

```js
import belgorodFlag from "@russian-flags/belgorod-oblast/flags/belgorod.svg";
import belgorodSvg from "@russian-flags/belgorod-oblast/svg/belgorod.svg";
```

`flags/<slug>` и `svg/<slug>` указывают на один и тот же файл внутри пакета:

```text
dist/flags/<slug>.svg
```

Default-импорт SVG возвращает URL-строку и требует сборщик с поддержкой SVG-ассетов, например Vite, webpack или Parcel. Нативный Node.js не импортирует `.svg` как JavaScript-модуль; для него используйте API метаданных или обычный путь к файлу.

Чтобы показать флаг в HTML, укажите прямую ссылку на SVG из UNPKG.

```html
<img src="https://unpkg.com/@russian-flags/belgorod-oblast@0.1.1/dist/flags/belgorod.svg" alt="Флаг Белгорода" />
```

## Поиск города

В большинство функций можно передавать:

- slug: `"stary-oskol"`;
- код: `"STARY_OSKOL"`;
- русское название: `"Старый Оскол"`;
- английское название: `"Stary Oskol"`;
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

Ввод нормализуется: пробелы по краям удаляются, регистр не важен, `ё` считается как `е`, пробелы и `_` заменяются на `-`.

## Preload

`preloadFlag` запускает загрузку модуля SVG без ожидания результата. Это удобно на `hover`, `focus` или перед появлением строки во viewport.

```js
import { preloadFlag } from "@russian-flags/belgorod-oblast";

button.addEventListener("pointerenter", () => {
  preloadFlag("belgorod");
});
```

Неизвестные значения игнорируются и не выбрасывают ошибку.

## API

| Экспорт | Описание |
| --- | --- |
| `settlements` | Массив метаданных `{ slug, code, nameRu, nameEn, flagAlt, aliases }`. |
| `settlementSlugs` | Массив всех доступных slug. |
| `normalizeSettlementInput(input)` | Нормализует пользовательский ввод перед поиском. |
| `resolveSettlementSlug(input)` | Возвращает slug по slug, коду, названию или alias. |
| `getFlagModuleLoader(input)` | Возвращает ленивый загрузчик модуля флага или `undefined`. |
| `loadFlagModule(input)` | Лениво импортирует модуль флага. Бросает ошибку для неизвестного значения. |
| `loadFlagImage(input, options)` | В браузере загружает флаг и возвращает `HTMLImageElement`; отклоняет Promise для неизвестного значения. |
| `loadFlag(input, options)` | Алиас для `loadFlagImage` с тем же поведением. |
| `preloadFlag(input)` | Запускает загрузку модуля без ожидания результата. |
| `createFlagImage(src, defaultAlt, options)` | Создаёт и настраивает `<img>` для SVG-флага. |

## Типы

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

## Демо

```bash
cd examples
npm install
npm run dev
```

Vite откроет страницу примера в браузере. В отличие от npm API пакета, пример отображает SVG напрямую из `assets`.

## Разработка

```bash
npm install
npm run build
npm test
npm run typecheck
npm run pack:dry
npm run release:check
```

Сборка:

1. `scripts/build-source.js` читает `src/settlements.ts`, проверяет `assets/<slug>/index.svg` и генерирует TypeScript-исходники.
2. `scripts/build.js` собирает JavaScript через `esbuild` и копирует SVG в `dist/flags/<slug>.svg`.
3. `tsc -p tsconfig.build.json` генерирует `.d.ts` в `dist`.

Чтобы обновить флаг, замените файл `assets/<slug>/index.svg` и запустите `npm run build`. Сохраните у SVG атрибуты `xmlns="http://www.w3.org/2000/svg"` и `viewBox`: они нужны для проверки и масштабирования.

Каталог `examples/` исключён из npm-пакета через поле `files` в `package.json` и дополнительно через `.npmignore`.

## Репозиторий

- GitHub: <https://github.com/russian-flags/belgorod-oblast>
- Issues: <https://github.com/russian-flags/belgorod-oblast/issues>

## Лицензия

Код пакета распространяется по лицензии MIT. SVG-флаги изображают официальные муниципальные символы и не лицензируются этим пакетом на условиях MIT. Использование названий, эмблем и официальных символов может регулироваться отдельно; подробности см. в [LICENSE](./LICENSE).
