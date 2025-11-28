import 'server-only';

const dictionaries = {
  en: () => import('../dictionaries/en.json').then((module) => module.default),
  ml: () => import('../dictionaries/ml.json').then((module) => module.default),
};

export const getDictionary = async (locale) => dictionaries[locale]();
