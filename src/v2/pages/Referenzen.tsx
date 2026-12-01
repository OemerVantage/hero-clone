import { Page } from "@/v2/components/Page";
import { ContactBand, PageHeader, Photo, RuledList, Section, Split, h2Cls } from "@/v2/components/primitives";
import { clientTypes, gallery } from "@/v2/data/befi";

export default function Referenzen() {
  return (
    <Page title="Referenzen">
      <PageHeader
        trail={[{ label: "Startseite", href: "/" }, { label: "Referenzen" }]}
        title="Für wen wir arbeiten"
        lead="Verwaltungen, Unternehmen und Private in Winterthur und Umgebung. Konkrete Referenzobjekte und Ansprechpersonen nennen wir Ihnen gerne im Gespräch."
      />

      <Section>
        <Split title="Unsere Kunden">
          <RuledList items={clientTypes} />
        </Split>
      </Section>

      <Section tone="mist">
        <h2 className={h2Cls}>Aus unserem Arbeitsalltag</h2>
        <div className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {gallery.map((p) => (
            <Photo key={p.src} src={p.src} alt={p.alt} caption={p.caption} ratio="aspect-[4/3]" />
          ))}
        </div>
      </Section>

      <ContactBand
        title="Möchten Sie mit einem unserer Kunden sprechen?"
        text="Sagen Sie uns, um welche Art von Liegenschaft es geht. Wir vermitteln Ihnen eine passende Referenz."
        action={{ label: "Kontakt aufnehmen", to: "/kontakt" }}
      />
    </Page>
  );
}
