import { cn } from "@/lib/utils";
import { Page } from "@/v2/components/Page";
import {
  ContactBand,
  FactsRow,
  PageHeader,
  Photo,
  RuledList,
  Section,
  Split,
  h2Cls,
  leadCls,
} from "@/v2/components/primitives";
import { company, facts, organisation, principles } from "@/v2/data/befi";

const companyRecord: [string, string][] = [
  ["Firma", company.name],
  ["Sitz", `${company.street}, ${company.city}`],
  ["Rechtsform", company.legalForm],
  ["Geschäftsführung", company.managingDirector],
  ["UID", company.uid],
  ["Eintrag", company.register],
];

export default function UeberUns() {
  return (
    <Page title="Über uns">
      <PageHeader
        trail={[{ label: "Startseite", href: "/" }, { label: "Über uns" }]}
        title="Facility Services aus Winterthur"
        lead="Wir reinigen, warten und pflegen Liegenschaften, damit sie in gutem Zustand bleiben und ihren Wert behalten."
      />

      <Section>
        <div className="grid items-start gap-x-16 gap-y-10 lg:grid-cols-2">
          <div>
            <h2 className={h2Cls}>Wer wir sind</h2>
            <p className={cn(leadCls, "mt-6 text-ink")}>
              Die {company.name} ist ein Winterthurer Unternehmen für Gebäudereinigung, Hauswartung und
              Umgebungspflege.
            </p>
            <p className="mt-5">
              Unsere Kunden sind Immobilienverwaltungen, Gewerbe- und Industriebetriebe sowie Privatpersonen. Für
              sie übernehmen wir einzelne Arbeiten oder die gesamte Betreuung einer Liegenschaft, von der
              wöchentlichen Treppenhausreinigung über den technischen Unterhalt bis zum Winterdienst.
            </p>
            <p className="mt-4">
              Geführt wird der Betrieb von {company.managingDirector}. Das Büro befindet sich an der{" "}
              {company.street} in Winterthur.
            </p>
          </div>
          <Photo src="/images/team-anerkennung.jpg" alt="Sechs Männer stehen nebeneinander, einer hält eine Urkunde" ratio="aspect-[4/3]" eager />
        </div>
        <FactsRow items={facts} className="mt-[clamp(48px,6vw,80px)]" />
      </Section>

      <Section tone="mist">
        <Split title="Woran wir uns halten">
          <RuledList items={principles} />
        </Split>
      </Section>

      <Section>
        <Split
          title="So sind wir organisiert"
          intro="Für jede Liegenschaft ist ein Team zuständig. Die Teamleitung plant die Einsätze und kontrolliert die Arbeit vor Ort."
        >
          <RuledList items={organisation} />
        </Split>
      </Section>

      <Section rule>
        <Split title="Firmenangaben">
          <dl className="border-t border-ink/80">
            {companyRecord.map(([label, value]) => (
              <div key={label} className="grid gap-x-8 border-b border-line py-4 sm:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
                <dt className="text-muted">{label}</dt>
                <dd className="text-ink">{value}</dd>
              </div>
            ))}
          </dl>
        </Split>
      </Section>

      <ContactBand title="Lernen Sie uns kennen" text="Am einfachsten bei einer Besichtigung Ihrer Liegenschaft. Rufen Sie an oder schreiben Sie uns." />
    </Page>
  );
}
