// Page shell: header, footer, document title and scroll position on navigation.
import { useEffect, type ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { Header } from "@/v2/components/Header";
import { Footer } from "@/v2/components/Footer";

const SITE = "BeFi Facility Services AG, Winterthur";

export function Page({ title, children }: { title?: string; children: ReactNode }) {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    document.title = title ? `${title} | ${SITE}` : `${SITE}: Reinigung, Hauswartung, Gartenunterhalt`;
  }, [title]);

  useEffect(() => {
    const target = hash ? document.getElementById(hash.slice(1)) : null;
    if (target) target.scrollIntoView({ behavior: "auto" });
    else window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname, hash]);

  return (
    <>
      <a
        href="#inhalt"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-[3px] focus:bg-white focus:px-4 focus:py-2 focus:text-navy"
      >
        Zum Inhalt springen
      </a>
      <Header />
      <main id="inhalt">{children}</main>
      <Footer />
    </>
  );
}
