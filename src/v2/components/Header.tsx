// Sticky header: logo, navigation with services menu, phone and enquiry button.
import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ChevronDown, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button, PhoneLink, smallCls, wrap } from "@/v2/components/primitives";
import { categories, getServicesByCategory, type ServiceCategory } from "@/v2/data/befi";

const NAV: { label: string; to: string }[] = [
  { label: "Über uns", to: "/ueber-uns" },
  { label: "Referenzen", to: "/referenzen" },
  { label: "BeFi Soft", to: "/befi-soft" },
  { label: "Karriere", to: "/karriere" },
  { label: "Kontakt", to: "/kontakt" },
];

const MENU_ORDER: ServiceCategory[] = ["reinigung", "hauswartung"];

const navItem = ({ isActive }: { isActive: boolean }) =>
  cn(
    "relative py-2 text-[0.97rem] font-medium no-underline transition-colors hover:text-navy",
    isActive ? "text-navy after:absolute after:inset-x-0 after:-bottom-[1px] after:h-[2px] after:bg-teal-light" : "text-ink",
  );

export function Header() {
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white">
      <div className={cn(wrap, "flex h-[76px] items-center justify-between gap-6")}>
        <Link to="/" aria-label="BeFi Facility Services AG, zur Startseite" className="shrink-0">
          <img src="/images/befi-logo.png" alt="BeFi Facility Services AG" width={270} height={256} className="h-[52px] w-auto" />
        </Link>

        <nav aria-label="Hauptnavigation" className="hidden items-center gap-7 lg:flex">
          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) setServicesOpen(false);
            }}
          >
            <span className="flex items-center gap-0.5">
              <NavLink to="/dienstleistungen" className={navItem}>
                Dienstleistungen
              </NavLink>
              <button
                type="button"
                aria-label="Dienstleistungen aufklappen"
                aria-expanded={servicesOpen}
                onClick={() => setServicesOpen((o) => !o)}
                className="p-1 text-ink"
              >
                <ChevronDown size={16} strokeWidth={1.75} className={cn("transition-transform", servicesOpen && "rotate-180")} />
              </button>
            </span>

            {servicesOpen && (
              <div className="absolute -left-6 top-full pt-[18px]">
                <div className="grid w-[600px] grid-cols-2 gap-x-10 rounded-[3px] border border-line bg-white p-7 shadow-[0_12px_32px_rgba(17,26,46,0.10)]">
                  {MENU_ORDER.map((key) => (
                    <div key={key}>
                      <Link
                        to={`/dienstleistungen#${key}`}
                        className={cn(smallCls, "mb-3 block border-b border-line pb-3 font-semibold text-ink no-underline hover:text-navy")}
                      >
                        {categories[key].label}
                      </Link>
                      <ul>
                        {getServicesByCategory(key).map((s) => (
                          <li key={s.slug}>
                            <Link
                              to={`/dienstleistungen/${s.slug}`}
                              className="block py-[5px] text-[0.97rem] text-body no-underline hover:text-navy hover:underline"
                            >
                              {s.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} className={navItem}>
              {n.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-6 lg:flex">
          <PhoneLink className="max-[1180px]:hidden" />
          <Button to="/kontakt" className="h-11 px-5">
            Offerte anfragen
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((o) => !o)}
          aria-label={mobileOpen ? "Menü schliessen" : "Menü öffnen"}
          aria-expanded={mobileOpen}
          className="-mr-2 p-2 text-ink lg:hidden"
        >
          {mobileOpen ? <X size={26} strokeWidth={1.75} /> : <Menu size={26} strokeWidth={1.75} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="fixed inset-x-0 bottom-0 top-[77px] overflow-y-auto bg-white lg:hidden">
          <nav aria-label="Hauptnavigation" className={cn(wrap, "flex flex-col pb-10 pt-2")}>
            {[{ label: "Dienstleistungen", to: "/dienstleistungen" }, ...NAV].map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setMobileOpen(false)}
                className="border-b border-line py-4 text-[1.2rem] font-medium text-ink no-underline"
              >
                {n.label}
              </Link>
            ))}
            <div className="mt-8 flex flex-col gap-5">
              <Button to="/kontakt" onClick={() => setMobileOpen(false)}>
                Offerte anfragen
              </Button>
              <PhoneLink className="justify-center text-[1.1rem]" />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
