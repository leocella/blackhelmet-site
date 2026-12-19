import * as pt from "@/content/site";
import * as en from "@/content/site.en";
import { useLocale, type Locale } from "./locale";

/** Os textos factuais da página no idioma pedido (site.ts em português, site.en.ts em inglês). */
const BUNDLES = {
  pt: {
    PHONE_DISPLAY: pt.PHONE_DISPLAY,
    TRIAL_LABEL: pt.TRIAL_LABEL,
    WA_DEFAULT: pt.WA_DEFAULT,
    WA_INSTAGRAM: pt.WA_INSTAGRAM,
    CREDITS: pt.CREDITS,
    SPONSORS_PHOTO: pt.SPONSORS_PHOTO,
    HOURS: pt.HOURS,
    TITLES: pt.TITLES,
    KIDS_TEAM: pt.KIDS_TEAM,
    AUDIENCES: pt.AUDIENCES,
    STEPS: pt.STEPS,
    OBJECTIONS: pt.OBJECTIONS,
    STRUCTURE: pt.STRUCTURE,
    FAQ: pt.FAQ,
    PHOTOS: pt.PHOTOS,
  },
  en: {
    PHONE_DISPLAY: en.PHONE_DISPLAY_EN,
    TRIAL_LABEL: en.TRIAL_LABEL_EN,
    WA_DEFAULT: en.WA_DEFAULT_EN,
    WA_INSTAGRAM: en.WA_INSTAGRAM_EN,
    CREDITS: en.CREDITS_EN,
    SPONSORS_PHOTO: en.SPONSORS_PHOTO_EN,
    HOURS: en.HOURS_EN,
    TITLES: en.TITLES_EN,
    KIDS_TEAM: en.KIDS_TEAM_EN,
    AUDIENCES: en.AUDIENCES_EN,
    STEPS: en.STEPS_EN,
    OBJECTIONS: en.OBJECTIONS_EN,
    STRUCTURE: en.STRUCTURE_EN,
    FAQ: en.FAQ_EN,
    PHOTOS: en.PHOTOS_EN,
  },
} satisfies Record<Locale, unknown>;

export type Content = (typeof BUNDLES)["pt"];
export const content = (locale: Locale): Content => BUNDLES[locale];
export const useContent = () => content(useLocale().locale);
