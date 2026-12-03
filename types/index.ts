export interface NavItem {
  title: string;
  href: string;
}

export interface BreadcrumbEntry {
  name: string;
  href: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface StepItem {
  title: string;
  description: string;
}

export interface ContentBlock {
  heading: string;
  paragraphs: readonly string[];
  list?: readonly string[];
}

export interface LegalDocument {
  title: string;
  description: string;
  updatedAt: string;
  /** Optional notice shown prominently at the top of the document. */
  notice?: string;
  sections: readonly ContentBlock[];
}
