import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { getCalculator } from "@/config/calculators";
import { footerNav } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import type { NavItem } from "@/types";
import { Container } from "./container";

/** Cached so the year can be prerendered (Cache Components); refreshed on revalidation. */
async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

const linkClass =
  "inline-flex min-h-11 items-center rounded-sm text-sm text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring md:min-h-8";

function FooterColumn({ title, items }: { title: string; items: readonly NavItem[] }) {
  const id = `footer-${title.toLowerCase()}`;
  return (
    <nav aria-labelledby={id}>
      <h2 id={id} className="font-sans text-sm font-semibold tracking-normal">
        {title}
      </h2>
      <ul className="mt-3">
        {items.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className={linkClass}>
              {item.title}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function Footer() {
  const pizza = getCalculator("pizza-calculator");
  const calculatorLinks = [
    { title: "All calculators", href: "/tools" },
    { title: pizza.title, href: pizza.href },
  ];
  return (
    <footer className="mt-auto border-t bg-subtle">
      <Container className="py-12">
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-[2fr_1fr_1fr_1fr]">
          <div className="max-w-xs">
            <Logo />
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{siteConfig.tagline}</p>
          </div>
          <FooterColumn title="Calculators" items={calculatorLinks} />
          {footerNav.map((group) => (
            <FooterColumn key={group.title} title={group.title} items={group.items} />
          ))}
        </div>
        <div className="mt-10 flex flex-col gap-1 border-t pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CopyrightYear /> {siteConfig.name}
          </p>
          {/* Plain anchor: the sitemap is an XML file, not an app route. */}
          <a href="/sitemap.xml" className={linkClass}>
            Sitemap
          </a>
        </div>
      </Container>
    </footer>
  );
}
