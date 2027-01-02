import { ARTICLES } from '@/data/articles';
import { LOCALES, type Locale } from '@/lib/i18n';

export type Block = { h2: string } | { p: string } | { ul: string[] } | { sets: { set: string; name: string; text: string }[] } | { go: { text: string; label: string; path: string } } | { src: { label: string; url: string }[] };

export interface ArticleText {
  slug: string;
  title: string;
  summary: string;
  body: Block[];
}

export interface Article {
  id: string;
  published: string; // ISO
  updated: string; // ISO
  text: Record<Locale, ArticleText>;
}



export const allArticles = (): Article[] =>
  [...ARTICLES].sort((a, b) => b.published.localeCompare(a.published));

export const findArticleById = (id: string) => ARTICLES.find((a) => a.id === id);

export const findArticleBySlug = (locale: Locale, slug: string) =>
  ARTICLES.find((a) => a.text[locale].slug === slug);

/** Interne paden van een artikel per taal, voor hreflang en de taalkiezer. */
export function articlePaths(a: Article): Record<Locale, string> {
  return Object.fromEntries(LOCALES.map((l) => [l, `/gids/${a.text[l].slug}`])) as Record<Locale, string>;
}

/** Set waarvan de productfoto bij een gids hoort. De foto komt uit de prijsdata, dus hij volgt mee als die wisselt. */
const HERO_SET: Record<string, string> = {
  'when-to-buy': '42206',
  'age-guide': '31387',
  'price-per-piece': '75419',
  'bol-below-rrp-2026-10-19': '43290',
  'new-sets-october-2026': '76348',
  'advent-calendars-2026': '75456',
  'secondhand-buying-guide': '75192',
  'bol-below-rrp-2026-10-26': '72152',
  'new-sets-wednesday-avengers-2026-10-26': '76352',
  'christmas-sets-2026': '10361',
  'bol-below-rrp-2026-11-03': '42172',
  'bol-below-rrp-2026-11-16': '11380',
  'new-sets-november-2026-part-two': '10311',
  'flowers-and-plants-2026-11-13': '10313',
  'adults-black-friday-2026-11-18': '76419',
  'f1-dagdeal-2026-11-20': '42228',
  'technic-gifts-2026-11-20': '42213',
  'black-friday-2026-11-23': '21061',
  'bol-below-rrp-2026-11-23': '75416',
  'saint-nicholas-gifts-by-age-2026-11-27': '42179',
  'bol-below-rrp-2026-11-30': '11504',
  'new-sets-december-2026': '10370',
  'star-wars-2026-12-04': '75455',
  'bol-below-rrp-2026-12-07': '76346',
  'new-sets-disney-january-2027': '43296',
  'harry-potter-2026-12-11': '76466',
  'speed-champions-2026-12-18': '77263',
  'bol-below-rrp-2026-12-14': '76471',
  'new-sets-botanicals-january-2027': '11515',
  'bol-below-rrp-2026-12-21': '43249',
  'ideas-2026-12-25': '21368',
  'bol-below-rrp-2026-12-28': '76473',
  'new-sets-star-wars-january-2027': '75461',
  'icons-2027-01-01': '11383',
};

export const articleHeroSet = (a: Article): string | undefined => HERO_SET[a.id];
