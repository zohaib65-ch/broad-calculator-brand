import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/container";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The page you were looking for could not be found.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <Container className="py-24 md:py-32">
      <p className="text-sm text-muted-foreground">404</p>
      <h1 className="mt-2 text-4xl font-bold sm:text-5xl">Page not found</h1>
      <p className="mt-4 text-lg text-body">
        This page doesn&apos;t exist or has moved.{" "}
        <Link href="/" className="text-primary underline underline-offset-4 hover:text-primary-hover">
          Go to the homepage
        </Link>
      </p>
    </Container>
  );
}
