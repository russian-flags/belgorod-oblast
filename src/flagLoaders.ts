import type { FlagModule, SettlementSlug } from "./types.js";

export const flagLoaders = Object.freeze({
  "alekseyevka": () => import("./loaders/alekseyevka.js") as Promise<FlagModule>,
  "belgorod": () => import("./loaders/belgorod.js") as Promise<FlagModule>,
  "biryuch": () => import("./loaders/biryuch.js") as Promise<FlagModule>,
  "valuyki": () => import("./loaders/valuyki.js") as Promise<FlagModule>,
  "grayvoron": () => import("./loaders/grayvoron.js") as Promise<FlagModule>,
  "gubkin": () => import("./loaders/gubkin.js") as Promise<FlagModule>,
  "korocha": () => import("./loaders/korocha.js") as Promise<FlagModule>,
  "novy-oskol": () => import("./loaders/novy-oskol.js") as Promise<FlagModule>,
  "stary-oskol": () => import("./loaders/stary-oskol.js") as Promise<FlagModule>,
  "stroitel": () => import("./loaders/stroitel.js") as Promise<FlagModule>,
  "shebekino": () => import("./loaders/shebekino.js") as Promise<FlagModule>,
}) as Readonly<Record<SettlementSlug, () => Promise<FlagModule>>>;
