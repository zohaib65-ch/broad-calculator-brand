import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { headerCta } from "@/config/navigation";
import { Container } from "./container";
import { MobileNav } from "./mobile-nav";
import { NavLinks } from "./nav-links";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background">
      <Container className="flex h-16 items-center justify-between gap-6">
        <Logo />
        <nav aria-label="Main" className="hidden flex-1 lg:block">
          <NavLinks />
        </nav>
        <div className="flex items-center gap-2">
          <Button asChild variant="outline" className="hidden hover:border-tomato hover:bg-background sm:inline-flex">
            <Link href={headerCta.href}>{headerCta.title}</Link>
          </Button>
          <MobileNav />
        </div>
      </Container>
    </header>
  );
}
