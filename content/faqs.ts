import type { FaqItem } from "@/types";

/** Homepage FAQs. Every answer is covered by the planning guide on the homepage. */
export const homeFaqs: readonly FaqItem[] = [
  {
    question: "How many slices are in a large pizza?",
    answer:
      "Most pizzerias cut a large (about 14-inch) pizza into 8 to 10 slices. The calculator uses 10 by default, but you can change the slice count to match your pizzeria.",
  },
  {
    question: "How many slices of pizza should I plan per person?",
    answer:
      "A good starting point is 2 to 3 slices per adult when pizza is part of a meal and 3 to 4 when it is the main food. Young children often eat 1 to 2 slices.",
  },
  {
    question: "Are two medium pizzas more than one large pizza?",
    answer:
      "Usually, yes. Two 12-inch pizzas have about 226 square inches of pizza in total, while one 14-inch pizza has about 154. Compare slice counts and sizes rather than size names alone.",
  },
  {
    question: "How much pizza do I need if other food is served?",
    answer:
      "Reduce your estimate by about one slice per person when you are also serving sides, snacks or dessert, then adjust the slices-per-person values in the calculator.",
  },
  {
    question: "Should I order extra pizza for a party?",
    answer:
      "Always round up to the next whole pizza. If pizza is the only food or the event runs through a mealtime, add a slice per person or keep a few leftover slices as a buffer.",
  },
];
