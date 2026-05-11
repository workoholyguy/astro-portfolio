/**
 * Content selector for location pages
 * Selects unique content combinations based on city/service hash
 */

import { createLocationHash, selectByHash, selectMultipleByHash } from './hash';
import introsData from '../data/content-pools/intros.json';
import benefitsData from '../data/content-pools/benefits.json';
import faqsData from '../data/content-pools/faqs.json';

// Type definitions
interface FAQ {
  question: string;
  answer: string;
}

type ServiceKey = keyof typeof introsData;
type StringPool = Record<string, string[]>;
type FAQPool = Record<string, FAQ[]>;

const DEFAULT_SERVICE_KEY: ServiceKey = 'website-design';

const FALLBACK_INTROS = [
  'Serving businesses in {city} and across Georgia, we build practical websites and marketing systems designed to support steady growth.',
];

const FALLBACK_BENEFITS = [
  'Clear messaging tailored to your {city} audience',
  'A faster, more trustworthy web presence for your business',
  'Mobile-friendly pages that make it easier for customers to contact you',
  'A cleaner digital foundation for search visibility and lead generation',
  'Practical guidance without bloated retainers or generic packages',
];

const FALLBACK_FAQS: FAQ[] = [
  {
    question: 'Do you work with businesses in {city} even if you are not based in the city?',
    answer:
      'Yes. We serve businesses in {city} remotely and structure projects around calls, email, shared feedback, and clear milestones.',
  },
  {
    question: 'Can you tailor this service to my {city} business goals?',
    answer:
      'Yes. Every project is scoped around your business model, priorities, and the type of customers you want to reach in {city}.',
  },
  {
    question: 'How do projects usually start?',
    answer:
      'We begin with a discovery call, review your current website or marketing setup, and recommend the most practical next step for your business.',
  },
  {
    question: 'Do you only work with businesses in Georgia?',
    answer:
      'No. We serve Georgia businesses often, but we also work with companies in other markets when the fit is right.',
  },
  {
    question: 'Will I get a clear scope and price before work starts?',
    answer:
      'Yes. We outline the recommended scope, timeline, and pricing before implementation so you can make a clean decision.',
  },
  {
    question: 'What happens after launch or delivery?',
    answer:
      'If needed, we can continue with updates, support, measurement, and follow-on improvements after the initial project is complete.',
  },
];

/**
 * Replaces {city} placeholder with actual city name
 */
function replaceCityPlaceholder(text: string, cityName: string): string {
  return text.replace(/\{city\}/g, cityName);
}

function getStringPool(
  pool: StringPool,
  serviceKey: string,
  fallbackItems: string[]
): string[] {
  const primaryItems = pool[serviceKey];
  if (Array.isArray(primaryItems) && primaryItems.length > 0) {
    return primaryItems;
  }

  const defaultItems = pool[DEFAULT_SERVICE_KEY];
  if (Array.isArray(defaultItems) && defaultItems.length > 0) {
    return defaultItems;
  }

  return fallbackItems;
}

function getFaqPool(pool: FAQPool, serviceKey: string, fallbackItems: FAQ[]): FAQ[] {
  const primaryItems = pool[serviceKey];
  if (Array.isArray(primaryItems) && primaryItems.length > 0) {
    return primaryItems;
  }

  const defaultItems = pool[DEFAULT_SERVICE_KEY];
  if (Array.isArray(defaultItems) && defaultItems.length > 0) {
    return defaultItems;
  }

  return fallbackItems;
}

/**
 * Gets a unique intro paragraph for a city-service combination
 */
export function getIntro(citySlug: string, cityName: string, serviceSlug: string): string {
  const hash = createLocationHash(citySlug, serviceSlug);
  const intros = getStringPool(introsData as StringPool, serviceSlug, FALLBACK_INTROS);
  const intro = selectByHash(intros, hash);
  return replaceCityPlaceholder(intro, cityName);
}

/**
 * Gets unique benefits for a city-service combination
 */
export function getBenefits(
  citySlug: string,
  cityName: string,
  serviceSlug: string,
  count: number = 5
): string[] {
  const hash = createLocationHash(citySlug, serviceSlug);
  const benefits = getStringPool(benefitsData as StringPool, serviceSlug, FALLBACK_BENEFITS);
  const selected = selectMultipleByHash(benefits, hash, count);
  return selected.map(benefit => replaceCityPlaceholder(benefit, cityName));
}

/**
 * Gets unique FAQs for a city-service combination
 */
export function getFAQs(
  citySlug: string,
  cityName: string,
  serviceSlug: string,
  count: number = 6
): FAQ[] {
  const hash = createLocationHash(citySlug, serviceSlug);
  const faqs = getFaqPool(faqsData as FAQPool, serviceSlug, FALLBACK_FAQS);
  const selected = selectMultipleByHash(faqs, hash, count);
  return selected.map(faq => ({
    question: replaceCityPlaceholder(faq.question, cityName),
    answer: replaceCityPlaceholder(faq.answer, cityName),
  }));
}

/**
 * Gets all location content for a city-service page
 */
export function getLocationContent(
  citySlug: string,
  cityName: string,
  serviceSlug: string
) {
  return {
    intro: getIntro(citySlug, cityName, serviceSlug),
    benefits: getBenefits(citySlug, cityName, serviceSlug, 5),
    faqs: getFAQs(citySlug, cityName, serviceSlug, 6),
  };
}
