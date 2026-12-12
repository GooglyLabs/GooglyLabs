import type { LocaleCode } from '../config/seoConfig';
import type { LocaleDictionary } from './types';
import { enDictionary, enInDictionary } from './en_enIn';
import { hiDictionary, mrDictionary } from './indic';
import { esDictionary, frDictionary, ptDictionary, deDictionary } from './european';
import { zhDictionary, arDictionary, idDictionary } from './asiaMena';

export const LOCALE_DICTIONARIES: Record<LocaleCode, LocaleDictionary> = {
  en: enDictionary,
  'en-in': enInDictionary,
  hi: hiDictionary,
  mr: mrDictionary,
  es: esDictionary,
  zh: zhDictionary,
  ar: arDictionary,
  fr: frDictionary,
  pt: ptDictionary,
  de: deDictionary,
  id: idDictionary,
};

export function getDictionary(locale: LocaleCode): LocaleDictionary {
  return LOCALE_DICTIONARIES[locale] || enDictionary;
}
