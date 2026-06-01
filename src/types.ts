/**
 * types.ts
 * Type definitions for Ceylon Premium Moringa Brand landing page and content toolkit.
 */

export interface FAQItem {
  id: string;
  category: "retail" | "wholesale" | "sustainability";
  question: string;
  answer: string;
  tags: string[];
}

export interface HeadlineOption {
  id: string;
  category: "luxury" | "nutritional" | "heritage" | "export";
  headline: string;
  rationale: string;
}

export interface SubheadlineOption {
  id: string;
  category: string;
  subheadline: string;
  rationale: string;
}

export interface CtaOption {
  id: string;
  text: string;
  type: "retail" | "export";
}

export interface SectionCopy {
  sectionId: string;
  title: string;
  subtitle?: string;
  body: string[];
  keyBulletPoints?: string[];
  metaLabel?: string;
}

export interface BrandCopyDeck {
  positioningStatement: {
    title: string;
    description: string;
    corePillars: { title: string; content: string }[];
    audienceAlignment: { retail: string; wholesale: string };
  };
  headlines: HeadlineOption[];
  subheadlines: SubheadlineOption[];
  ctas: CtaOption[];
  sections: SectionCopy[];
  faqs: FAQItem[];
}

export interface WholesaleQuoteConfig {
  volumeKg: number;
  packagingType: "standard-kraft" | "vacuum-foil" | "fiber-drum" | "private-label-jar";
  shippingTerm: "FOB" | "CIF";
  destinationPort: string;
  certificationsNeeded: string[];
  customLabeling: boolean;
}

export interface RetailOrderConfig {
  packSize: 100 | 500 | 1000;
  quantity: number;
  destinationCountry: string;
}
