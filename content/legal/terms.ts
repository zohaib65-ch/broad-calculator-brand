import { siteConfig } from "@/config/site";
import type { LegalDocument } from "@/types";

export const termsOfService: LegalDocument = {
  title: "Terms of Service",
  description: `The terms that apply when you use ${siteConfig.name} and its calculators.`,
  updatedAt: "2026-12-03",
  notice:
    "These terms are a starting template. Have them reviewed and adapted to your business and the laws that apply to you before publication. They are not legal advice.",
  sections: [
    {
      heading: "Acceptance of these terms",
      paragraphs: [
        `By using ${siteConfig.name} (the "website"), you agree to these terms. If you do not agree, please do not use the website.`,
      ],
    },
    {
      heading: "Use of the calculators",
      paragraphs: [
        "Our calculators are free tools that provide estimates for general planning purposes. Results depend on the values you enter and on assumptions (such as slices per pizza and slices per person) that vary in real life.",
        "You are responsible for checking results and for any decisions you make based on them, including how much food to order.",
      ],
    },
    {
      heading: "Acceptable use",
      paragraphs: ["When using the website, you agree not to:"],
      list: [
        "use it in any way that breaks applicable laws or regulations;",
        "attempt to disrupt, overload or gain unauthorised access to the website or its systems;",
        "send spam, abusive or unlawful content through the contact form;",
        "copy or republish substantial parts of the website's content without permission.",
      ],
    },
    {
      heading: "Intellectual property",
      paragraphs: [
        `The website's text, design, logo and code are owned by ${siteConfig.name} or its licensors and are protected by intellectual property laws. You may use the website and share links to it for personal, non-commercial purposes.`,
      ],
    },
    {
      heading: "Third-party links and advertising",
      paragraphs: [
        "The website may contain links to other websites and may display advertising from third parties. We are not responsible for the content, products or practices of third-party websites or advertisers.",
      ],
    },
    {
      heading: "No warranty",
      paragraphs: [
        'The website and its calculators are provided "as is" and "as available", without warranties of any kind. We do not guarantee that the website will always be available, error-free or that results will be accurate for your situation.',
      ],
    },
    {
      heading: "Limitation of liability",
      paragraphs: [
        `To the fullest extent permitted by law, ${siteConfig.name} is not liable for any indirect, incidental or consequential loss arising from your use of the website or reliance on its results.`,
      ],
    },
    {
      heading: "Changes",
      paragraphs: [
        "We may update these terms from time to time. Continued use of the website after changes are published means you accept the updated terms.",
      ],
    },
    {
      heading: "Contact",
      paragraphs: [`Questions about these terms? Use our contact page or email ${siteConfig.contactEmail}.`],
    },
  ],
};
