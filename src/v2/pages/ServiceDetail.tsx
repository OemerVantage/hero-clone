import { Link, Navigate, useParams } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Page } from "@/v2/components/Page";
import {
  Button,
  ContactBand,
  PageHeader,
  Photo,
  Section,
  h2Cls,
  h3Cls,
  leadCls,
  smallCls,
} from "@/v2/components/primitives";
import { categories, company, getServiceBySlug, getServicesByCategory } from "@/v2/data/befi";

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = getServiceBySlug(slug);
  if (!service) return <Navigate to="/dienstleistungen" replace />;

  const category = categories[service.category];
  const others = getServicesByCategory(service.category).filter((s) => s.slug !== service.slug);

  return (
    <Page title={service.title}>
      <PageHeader
        trail={[
          { label: "Startseite", href: "/" },
          { label: "Dienstleistungen", href: "/dienstleistungen" },
          { label: service.title },
        ]}
        title={service.title}
        lead={service.short}
      />

      <Section>
        <div className="grid gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div>
            <p className={cn(leadCls, "max-w-[58ch] text-ink")}>{service.description}</p>

            <h2 className={cn(h3Cls, "mb-4 mt-12")}>Das gehört dazu</h2>
            <ul className="grid gap-x-10 border-t border-ink/80 sm:grid-cols-2">
              {service.scope.map((item) => (
                <li key={item} className="border-b border-line py-3.5 text-ink">
                  {item}
                </li>
              ))}
            </ul>
            <p className={cn(smallCls, "mt-4 text-muted")}>
              Den genauen Umfang legen wir nach der Besichtigung in der Offerte fest.
            </p>
          </div>

          <aside className="space-y-8">
            {service.image && <Photo src={service.image} alt={service.imageAlt ?? ""} ratio="aspect-[4/3]" eager />}
            <div className="rounded-[3px] border border-line p-7">
              <h2 className={h3Cls}>Fragen zu dieser Leistung?</h2>
              <p className="mt-2">
                {company.managingDirector} und das Büro in Winterthur geben Ihnen gerne Auskunft.
              </p>
              <p className="mt-5">
                <a href={company.phoneHref} className="text-[1.35rem] font-semibold text-ink no-underline hover:text-navy">
                  {company.phone}
                </a>
                <br />
                <a href={company.emailHref} className="text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink">
                  {company.email}
                </a>
              </p>
              <Button to="/kontakt" className="mt-6 w-full">
                Offerte anfragen
              </Button>
            </div>
          </aside>
        </div>
      </Section>

      <Section tone="mist">
        <div className="grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <h2 className={h2Cls}>Weitere Leistungen: {category.label}</h2>
          <ul className="grid gap-x-10 border-t border-ink/80 sm:grid-cols-2">
            {others.map((s) => (
              <li key={s.slug} className="border-b border-line">
                <Link
                  to={`/dienstleistungen/${s.slug}`}
                  className="flex items-center justify-between gap-4 py-3.5 font-medium text-ink no-underline hover:text-navy"
                >
                  {s.title}
                  <span aria-hidden="true" className="text-muted">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <ContactBand title={`${service.title} offerieren lassen`} />
    </Page>
  );
}
