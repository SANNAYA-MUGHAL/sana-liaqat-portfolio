import rawContent from './content.json';
import type { PortfolioContent } from './types';

export const content: PortfolioContent = rawContent as PortfolioContent;

export function getCaseStudyBySlug(slug: string) {
  return content.caseStudies.find((item) => item.slug === slug);
}

export function getBuiltProductBySlug(slug: string) {
  return content.builtProducts.find((item) => item.slug === slug);
}
