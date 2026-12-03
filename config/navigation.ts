import type { NavItem } from "@/types";

export const mainNav: readonly NavItem[] = [
  { title: "Home", href: "/" },
  { title: "Pizza Calculator", href: "/pizza-calculator" },
  { title: "Tools", href: "/tools" },
  { title: "Guides", href: "/#guides" },
  { title: "About Us", href: "/about" },
  { title: "Contact Us", href: "/contact" },
];

/** Primary call to action shown in the header and mobile menu. */
export const headerCta: NavItem = { title: "Calculate Pizzas", href: "/pizza-calculator" };

export const footerNav: readonly { title: string; items: readonly NavItem[] }[] = [
  {
    title: "Company",
    items: [
      { title: "About", href: "/about" },
      { title: "Contact", href: "/contact" },
      { title: "Guides", href: "/#guides" },
    ],
  },
  {
    title: "Legal",
    items: [
      { title: "Privacy Policy", href: "/privacy-policy" },
      { title: "Terms of Service", href: "/terms" },
      { title: "Disclaimer", href: "/disclaimer" },
    ],
  },
];
