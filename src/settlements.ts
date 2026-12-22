import type { SettlementMeta, SettlementSlug } from "./types.js";

export const settlements = Object.freeze([
  {
    "slug": "alekseyevka",
    "code": "ALEKSEYEVKA",
    "nameRu": "Алексеевка",
    "nameEn": "Alekseyevka",
    "flagAlt": "Флаг: Алексеевский муниципальный округ",
    "aliases": [
      "Alekseevka"
    ]
  },
  {
    "slug": "belgorod",
    "code": "BELGOROD",
    "nameRu": "Белгород",
    "nameEn": "Belgorod",
    "flagAlt": "Флаг: Город Белгород",
    "aliases": []
  },
  {
    "slug": "biryuch",
    "code": "BIRYUCH",
    "nameRu": "Бирюч",
    "nameEn": "Biryuch",
    "flagAlt": "Флаг: Красногвардейский район",
    "aliases": [
      "Birjuch"
    ]
  },
  {
    "slug": "valuyki",
    "code": "VALUYKI",
    "nameRu": "Валуйки",
    "nameEn": "Valuyki",
    "flagAlt": "Флаг: Валуйский муниципальный округ",
    "aliases": [
      "Valuiki"
    ]
  },
  {
    "slug": "grayvoron",
    "code": "GRAYVORON",
    "nameRu": "Грайворон",
    "nameEn": "Grayvoron",
    "flagAlt": "Флаг: Грайворонский муниципальный округ",
    "aliases": [
      "Graivoron"
    ]
  },
  {
    "slug": "gubkin",
    "code": "GUBKIN",
    "nameRu": "Губкин",
    "nameEn": "Gubkin",
    "flagAlt": "Флаг: Губкинский городской округ",
    "aliases": []
  },
  {
    "slug": "korocha",
    "code": "KOROCHA",
    "nameRu": "Короча",
    "nameEn": "Korocha",
    "flagAlt": "Флаг: Корочанский район",
    "aliases": []
  },
  {
    "slug": "novy-oskol",
    "code": "NOVY_OSKOL",
    "nameRu": "Новый Оскол",
    "nameEn": "Novy Oskol",
    "flagAlt": "Флаг: Новооскольский муниципальный округ",
    "aliases": [
      "Novyy Oskol"
    ]
  },
  {
    "slug": "stary-oskol",
    "code": "STARY_OSKOL",
    "nameRu": "Старый Оскол",
    "nameEn": "Stary Oskol",
    "flagAlt": "Флаг: Старооскольский городской округ",
    "aliases": [
      "Staryy Oskol"
    ]
  },
  {
    "slug": "stroitel",
    "code": "STROITEL",
    "nameRu": "Строитель",
    "nameEn": "Stroitel",
    "flagAlt": "Флаг: Яковлевский округ",
    "aliases": [
      "Stroitel’"
    ]
  },
  {
    "slug": "shebekino",
    "code": "SHEBEKINO",
    "nameRu": "Шебекино",
    "nameEn": "Shebekino",
    "flagAlt": "Флаг: Шебекинский муниципальный округ",
    "aliases": []
  }
]) as readonly SettlementMeta[];

export const settlementSlugs = Object.freeze(settlements.map((settlement) => settlement.slug)) as readonly SettlementSlug[];
