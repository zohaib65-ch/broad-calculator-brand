import { siteConfig } from "@/config/site";
import type { LegalDocument } from "@/types";

export const disclaimer: LegalDocument = {
  title: "Disclaimer",
  description: `Important information about the estimates provided by ${siteConfig.name}.`,
  updatedAt: "2026-12-03",
  sections: [
    {
      heading: "Estimates, not guarantees",
      paragraphs: [
        "Our calculators give estimates for general planning. The pizza calculator relies on adjustable assumptions, such as the number of slices in a pizza and how many slices each person eats. These are not universal standards and differ between pizzerias, regions and groups of people.",
        "Always check slice counts and sizes with your pizzeria, and use your own judgement about how much food your guests need.",
      ],
    },
    {
      heading: "Dietary and health information",
      paragraphs: [
        "The website does not provide nutritional, dietary or medical advice. If you or your guests have allergies, intolerances or dietary requirements, check ingredients directly with the food provider.",
      ],
    },
    {
      heading: "Accuracy of content",
      paragraphs: [
        "We work to keep our guides and calculators accurate and up to date, but we cannot guarantee that all information is complete or correct for every situation. Typical values such as pizza diameters and slice counts are given for guidance only.",
      ],
    },
    {
      heading: "No professional relationship",
      paragraphs: [
        `${siteConfig.name} is not affiliated with any pizzeria, restaurant or food delivery service unless clearly stated.`,
      ],
    },
    {
      heading: "Advertising",
      paragraphs: [
        "The website may display advertising. Ads are provided by third parties and do not represent an endorsement of any product or service by us.",
      ],
    },
  ],
};
