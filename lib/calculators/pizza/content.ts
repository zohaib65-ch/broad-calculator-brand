import type { ContentBlock, FaqItem, StepItem } from "@/types";

export const pizzaCalculatorMeta = {
  title: "Pizza Calculator: How Many Pizzas Do I Need?",
  metaTitle: "Pizza Calculator – How Many Pizzas Do I Need?",
  description:
    "Free pizza party calculator. Enter adults, children and pizza size to see how many pizzas to order, total slices needed and how many slices will be left over.",
  intro:
    "Ordering for a group is easy to get wrong. Order too little and people go hungry; order too much and you are left with boxes of cold leftovers. Enter the number of adults and children, adjust how hungry they are and pick a pizza size. The calculator shows how many pizzas to order and how many slices you can expect to have spare.",
} as const;

export const pizzaSteps: readonly StepItem[] = [
  {
    title: "Enter your guests",
    description:
      "Add the number of adults and children. The total guest count updates automatically.",
  },
  {
    title: "Adjust slices and size",
    description:
      "Set how many slices each adult and child will eat, then choose a pizza size or enter your pizzeria's slice count.",
  },
  {
    title: "Get your order",
    description:
      "See how many pizzas to order, the total slices needed and the slices left over, all updated instantly.",
  },
];

export const pizzaAssumptionNote =
  "Slice counts and appetite estimates are adjustable assumptions, not universal standards. Check the slice count with your pizzeria and adjust the numbers to suit your group.";

export const pizzaFormula = {
  heading: "The formula behind the calculator",
  intro:
    "The calculator uses four simple steps. You can repeat them on paper to check any result.",
  lines: [
    "Slices needed = (adults × slices per adult) + (children × slices per child)",
    "Pizzas to order = slices needed ÷ slices per pizza, rounded up",
    "Slices available = pizzas to order × slices per pizza",
    "Leftover slices = slices available − slices needed",
  ],
  note: "The number of pizzas is always rounded up to the next whole pizza, so you will never be short. Any rounding shows up as leftover slices.",
} as const;

export interface PartyExample {
  title: string;
  scenario: string;
  working: string;
  result: string;
}

export const pizzaExamples: readonly PartyExample[] = [
  {
    title: "Kids' birthday party",
    scenario:
      "12 children and 4 adults. Children eat about 2 slices each, adults about 3. Medium pizzas cut into 8 slices.",
    working: "(12 × 2) + (4 × 3) = 36 slices. 36 ÷ 8 = 4.5, rounded up to 5 pizzas.",
    result: "Order 5 medium pizzas (40 slices) and expect about 4 slices left over.",
  },
  {
    title: "Office lunch",
    scenario:
      "20 adults with a salad on the side, so about 3 slices each. Large pizzas cut into 10 slices.",
    working: "20 × 3 = 60 slices. 60 ÷ 10 = exactly 6 pizzas.",
    result:
      "Order 6 large pizzas (60 slices). Because there is no spare, consider adding one more if appetites are unpredictable.",
  },
  {
    title: "Game night",
    scenario:
      "8 adults, pizza is the main meal and everyone is hungry, so about 4 slices each. Extra-large pizzas cut into 12 slices.",
    working: "8 × 4 = 32 slices. 32 ÷ 12 ≈ 2.67, rounded up to 3 pizzas.",
    result: "Order 3 extra-large pizzas (36 slices) with about 4 slices left over.",
  },
];

export const pizzaUsageTips: readonly string[] = [
  "Start with the defaults (3 slices per adult, 2 per child) and adjust for your group.",
  "Raise slices per person when pizza is the only food or the event runs through a mealtime.",
  "Lower slices per person when you are also serving sides, snacks or dessert.",
  "Pick the size you plan to order. The slice count fills in automatically, and you can change it if your pizzeria cuts differently.",
  "Use the leftover figure to decide whether you are comfortable with the margin or want one more pizza.",
];

/** FAQs shown on /pizza-calculator. Each answer is visible on the page. */
export const pizzaCalculatorFaqs: readonly FaqItem[] = [
  {
    question: "How many pizzas do I need for 10 people?",
    answer:
      "If each of 10 adults eats about 3 slices, you need 30 slices. With large pizzas cut into 10 slices, that is 3 large pizzas. If the group is hungrier or pizza is the only food, plan for 4 slices each, which means 4 large pizzas.",
  },
  {
    question: "How does the calculator work out the number of pizzas?",
    answer:
      "It multiplies the number of adults and children by the slices each group eats, adds the two together, then divides by the slices in one pizza. The result is rounded up to the next whole pizza.",
  },
  {
    question: "Why is the number of pizzas always rounded up?",
    answer:
      "You cannot order part of a pizza, and rounding down would leave some guests without enough food. Rounding up guarantees there are enough slices, and any extra appears as leftover slices.",
  },
  {
    question: "Can I change the number of slices per pizza?",
    answer:
      "Yes. Choosing a size fills in a typical slice count, but you can type any whole number from 1 to 24 if your pizzeria cuts its pizzas differently.",
  },
  {
    question: "How many slices should I plan for each child?",
    answer:
      "Young children often eat 1 to 2 slices, and older children and teenagers may eat 2 to 3 or as much as an adult. The calculator starts at 2 slices per child so you can adjust from there.",
  },
  {
    question: "Is the pizza calculator free to use?",
    answer:
      "Yes. It is free, needs no sign-up and runs entirely in your browser. The numbers you enter are not sent to or stored on our servers.",
  },
];

/** Short callouts shown alongside the planning guide (restating its advice). */
export const pizzaProTips: readonly string[] = [
  "Ask your pizzeria how many slices they cut each size into, then enter that number in the calculator. It has a big effect on the result.",
  "Leftover pizza keeps well, so a few spare slices are usually better than running out before everyone has eaten.",
];

/** Long-form planning guide shown on the homepage. */
export const pizzaPlanningGuide: readonly ContentBlock[] = [
  {
    heading: "How many slices are usually in a pizza?",
    paragraphs: [
      "There is no single standard, but most pizzerias cut a small pizza into about 6 slices, a medium into 8, a large into 8 to 10 and an extra-large into 10 to 12. Some places cut large pizzas into squares, which can mean 12 to 16 smaller pieces.",
      "Because slice counts vary, it is worth asking your pizzeria how they cut each size. Once you know the number, enter it in the calculator. The result depends heavily on this value.",
    ],
  },
  {
    heading: "How pizza size affects the number of slices",
    paragraphs: [
      "A larger pizza is usually cut into more slices, and those slices are often bigger too. Diameter matters more than it seems: pizza area grows with the square of the radius. A 14-inch pizza has about 154 square inches of pizza, while a 12-inch has about 113 and a 10-inch about 79.",
      "That means two medium 12-inch pizzas (about 226 square inches together) give you noticeably more food than one large 14-inch pizza, but less than two large ones. When comparing options, look at the number of slices and the size of each slice, not just the size name.",
    ],
  },
  {
    heading: "How to estimate pizza quantities for a party",
    paragraphs: [
      "Start with how many slices each person will eat, multiply by the number of guests, then divide by the slices in each pizza. Always round up to the next whole pizza.",
      "A common starting point is 2 to 3 slices per adult when pizza is part of a meal, and 3 to 4 when pizza is the main event. Think about the time of day, how long the event lasts and how hungry your guests are likely to be.",
    ],
    list: [
      "Light snack or short event: about 2 slices per adult",
      "Standard meal: about 3 slices per adult",
      "Hungry crowd or pizza-only meal: about 4 slices per adult",
    ],
  },
  {
    heading: "How to account for children and adults",
    paragraphs: [
      "Children usually eat less than adults, so counting them separately avoids over-ordering. Young children often manage 1 to 2 slices, while older children and teenagers can eat as much as adults.",
      "Enter adults and children separately in the calculator and give each group its own slices-per-person value. For a teenage party, simply set the children's value to match the adults'.",
    ],
  },
  {
    heading: "How to plan when other food is being served",
    paragraphs: [
      "If you are also serving salads, sides, snacks or a dessert, guests will eat less pizza. Reducing the estimate by about one slice per person is a reasonable starting point.",
      "On the other hand, if pizza is the only food and the event runs through a mealtime, add a slice per person or keep a comfortable number of leftover slices. Leftover pizza keeps well, so a small surplus is usually better than running out.",
    ],
  },
];
