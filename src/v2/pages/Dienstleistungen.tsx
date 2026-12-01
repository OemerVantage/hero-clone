import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Page } from "@/v2/components/Page";
import { ContactBand, PageHeader, Photo, Section, h2Cls, h3Cls, smallCls } from "@/v2/components/primitives";
import { categories, getServicesByCategory, type ServiceCategory } from "@/v2/data/befi";

function Category({ id }: { id: ServiceCategory }) {
  const cat = categories[id];
  return (
    <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <div>
        <h2 className={h2Cls}>{cat.label}</h2>
        <p className="mt-5 max-w-[44ch]">{cat.description}</p>
        <Photo src={cat.image} alt={cat.imageAlt} ratio="aspect-[4/3]" className="mt-8 max-lg:hidden" />
      </div>
      <ul className="border-t border-ink/80">
        {getServicesByCategory(id).map((s) => (
          <li key={s.slug} className="border-b border-line">
            <Link
              to={`/dienstleistungen/${s.slug}`}
              className="group grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-6 py-5 no-underline"
            >
              <span>
                <span className={cn(h3Cls, "block text-ink group-hover:text-navy")}>{s.title}</span>
                <span className={cn(smallCls, "mt-1 block text-body")}>{s.short}</span>
              </span>
              <span aria-hidden="true" className="text-muted transition-transform group-hover:translate-x-1 group-hover:text-navy">
                →
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Dienstleistungen() {
  return (
    <Page title="Dienstleistungen">
      <PageHeader
        trail={[{ label: "Startseite", href: "/" }, { label: "Dienstleistungen" }]}
        title="Dienstleistungen"
        lead="Reinigung, Hauswartung und Gartenunterhalt für Wohn- und Geschäftsliegenschaften. Sie können einzelne Leistungen beziehen oder alles zusammen."
      />
      <Section id="reinigung">
        <Category id="reinigung" />
      </Section>
      <Section id="hauswartung" tone="mist">
        <Category id="hauswartung" />
      </Section>
      <ContactBand />
    </Page>
  );
}
