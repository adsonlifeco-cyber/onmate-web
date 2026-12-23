// Small helpers shared by the Blog index, the article template and the Blog hero.
import { groupMeta } from './lib.mjs';
import { articles } from './data-articles.mjs';

const words = article => article.sections.flat().join(' ').split(/\s+/).filter(Boolean).length + article.excerpt.split(/\s+/).length;
export const readingMinutes = article => Math.max(2, Math.round(words(article) / 200));
export const fold = text => text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/đ/g, 'd');
export const accentOf = article => groupMeta[article.categoryId]?.accent || 'ads';
export const categories = [...new Map(articles.map(a => [a.categoryId, a.category])).entries()].map(([id, label]) => ({ id, label, count: articles.filter(a => a.categoryId === id).length }));
