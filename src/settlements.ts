import type { SettlementMeta, SettlementSlug } from "./types.js";

export const settlements = Object.freeze([
  {
    "slug": "alekseyevka",
    "code": "ALEKSEYEVKA",
    "nameRu": "Алексеевка",
    "nameEn": "Alekseyevka",
    "aliases": [
      "Alekseevka"
    ]
  },
  {
    "slug": "belgorod",
    "code": "BELGOROD",
    "nameRu": "Белгород",
    "nameEn": "Belgorod",
    "aliases": []
  },
  {
    "slug": "biryuch",
    "code": "BIRYUCH",
    "nameRu": "Бирюч",
    "nameEn": "Biryuch",
    "aliases": [
      "Birjuch"
    ]
  },
  {
    "slug": "valuyki",
    "code": "VALUYKI",
    "nameRu": "Валуйки",
    "nameEn": "Valuyki",
    "aliases": [
      "Valuiki"
    ]
  },
  {
    "slug": "grayvoron",
    "code": "GRAYVORON",
    "nameRu": "Грайворон",
    "nameEn": "Grayvoron",
    "aliases": [
      "Graivoron"
    ]
  },
  {
    "slug": "gubkin",
    "code": "GUBKIN",
    "nameRu": "Губкин",
    "nameEn": "Gubkin",
    "aliases": []
  },
  {
    "slug": "korocha",
    "code": "KOROCHA",
    "nameRu": "Короча",
    "nameEn": "Korocha",
    "aliases": []
  },
  {
    "slug": "novy-oskol",
    "code": "NOVY_OSKOL",
    "nameRu": "Новый Оскол",
    "nameEn": "Novy Oskol",
    "aliases": [
      "Novyy Oskol"
    ]
  },
  {
    "slug": "stary-oskol",
    "code": "STARY_OSKOL",
    "nameRu": "Старый Оскол",
    "nameEn": "Stary Oskol",
    "aliases": [
      "Staryy Oskol"
    ]
  },
  {
    "slug": "stroitel",
    "code": "STROITEL",
    "nameRu": "Строитель",
    "nameEn": "Stroitel",
    "aliases": [
      "Stroitel’"
    ]
  },
  {
    "slug": "shebekino",
    "code": "SHEBEKINO",
    "nameRu": "Шебекино",
    "nameEn": "Shebekino",
    "aliases": []
  }
]) as readonly SettlementMeta[];

export const settlementSlugs = Object.freeze(settlements.map((settlement) => settlement.slug)) as readonly SettlementSlug[];
