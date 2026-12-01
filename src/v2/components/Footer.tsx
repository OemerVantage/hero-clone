import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import { smallCls, wrap } from "@/v2/components/primitives";
import { company } from "@/v2/data/befi";

const SERVICES: [string, string][] = [
  ["Reinigung", "/dienstleistungen#reinigung"],
  ["Hauswartung und Technik", "/dienstleistungen#hauswartung"],
  ["Gartenunterhalt", "/dienstleistungen/gartenunterhalt"],
  ["Winterdienst", "/dienstleistungen/winterdienst"],
  ["Dachrinnenreinigung", "/dienstleistungen/dachrinnenreinigung"],
];

const COMPANY: [string, string][] = [
  ["Über uns", "/ueber-uns"],
  ["Referenzen", "/referenzen"],
  ["BeFi Soft", "/befi-soft"],
  ["Karriere", "/karriere"],
  ["Kontakt", "/kontakt"],
  ["Impressum", "/impressum"],
];

const headCls = "mb-4 text-[0.9375rem] font-semibold text-white";
const linkCls = "text-white/75 no-underline hover:text-white hover:underline";

export function Footer() {
  return (
    <footer className={cn(smallCls, "bg-navy-deep text-white/75")}>
      <div className={cn(wrap, "grid gap-x-12 gap-y-10 py-[clamp(48px,6vw,72px)] sm:grid-cols-2 lg:grid-cols-[minmax(0,1.4fr)_repeat(3,minmax(0,1fr))]")}>
        <div>
          <Link to="/" aria-label="BeFi Facility Services AG, zur Startseite">
            <img src="/images/befi-logo-white.png" alt="BeFi Facility Services AG" width={270} height={256} loading="lazy" className="h-[68px] w-auto" />
          </Link>
          <p className="mt-5 max-w-[30ch]">Reinigung, Hauswartung und Gartenunterhalt für Liegenschaften in Winterthur und Umgebung.</p>
        </div>

        <div>
          <h2 className={headCls}>Kontakt</h2>
          <address className="not-italic">
            {company.name}
            <br />
            {company.street}
            <br />
            {company.city}
          </address>
          <p className="mt-3">
            <a href={company.phoneHref} className={linkCls}>
              {company.phone}
            </a>
            <br />
            <a href={company.emailHref} className={linkCls}>
              {company.email}
            </a>
          </p>
        </div>

        <div>
          <h2 className={headCls}>Dienstleistungen</h2>
          <ul className="space-y-2">
            {SERVICES.map(([label, to]) => (
              <li key={to}>
                <Link to={to} className={linkCls}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className={headCls}>Unternehmen</h2>
          <ul className="space-y-2">
            {COMPANY.map(([label, to]) => (
              <li key={to}>
                <Link to={to} className={linkCls}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className={cn(wrap, "flex flex-wrap justify-between gap-x-8 gap-y-1 py-5 text-[0.875rem] text-white/60")}>
          <span>
            © {new Date().getFullYear()} {company.name}
          </span>
          <span>UID {company.uid}</span>
        </div>
      </div>
    </footer>
  );
}
