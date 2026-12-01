import { cn } from "@/lib/utils";
import { Page } from "@/v2/components/Page";
import { ContactBand, PageHeader, RuledList, Section, Split, h2Cls, leadCls, smallCls } from "@/v2/components/primitives";
import { softFeatures } from "@/v2/data/befi";

const exampleDay: { time: string; task: string; status: "Erledigt" | "In Arbeit" | "Geplant" }[] = [
  { time: "07.30", task: "Treppenhausreinigung Haus A und B", status: "Erledigt" },
  { time: "09.15", task: "Kontrollgang Heizung und Tiefgarage", status: "Erledigt" },
  { time: "10.40", task: "Rasen mähen, Umgebung", status: "In Arbeit" },
  { time: "13.00", task: "Fensterreinigung Eingangsbereich", status: "Geplant" },
  { time: "15.30", task: "Ticket: Leuchte im Veloraum ersetzen", status: "Geplant" },
];

const statusCls: Record<(typeof exampleDay)[number]["status"], string> = {
  Erledigt: "text-teal",
  "In Arbeit": "text-ink",
  Geplant: "text-muted",
};

/** Illustration of a daily plan as it appears in BeFi Soft. Sample data. */
function ExampleDay() {
  return (
    <figure>
      <div className="rounded-[3px] border border-line bg-white">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-line px-6 py-4">
          <p className="font-semibold text-ink">Musterstrasse 12, Winterthur</p>
          <p className={cn(smallCls, "text-muted")}>Dienstag · Team Hauswartung</p>
        </div>
        <ol>
          {exampleDay.map((row) => (
            <li
              key={row.time}
              className="grid grid-cols-[3.5rem_minmax(0,1fr)] items-baseline gap-x-4 gap-y-0.5 border-b border-line px-6 py-3.5 last:border-b-0 sm:grid-cols-[3.5rem_minmax(0,1fr)_auto]"
            >
              <span className={cn(smallCls, "tabular-nums text-muted")}>{row.time}</span>
              <span className="text-ink">{row.task}</span>
              <span className={cn(smallCls, "font-medium max-sm:col-start-2", statusCls[row.status])}>{row.status}</span>
            </li>
          ))}
        </ol>
      </div>
      <figcaption className={cn(smallCls, "mt-2.5 text-muted")}>
        Beispiel eines Tagesplans, wie ihn Team und Verwaltung sehen (Musterdaten).
      </figcaption>
    </figure>
  );
}

export default function BefiSoft() {
  return (
    <Page title="BeFi Soft">
      <PageHeader
        trail={[{ label: "Startseite", href: "/" }, { label: "BeFi Soft" }]}
        title="BeFi Soft"
        lead="Unsere eigene Software für Einsatzplanung, Rapporte und Qualitätskontrolle. Damit ist jederzeit klar, was in einer Liegenschaft geplant ist und was erledigt wurde."
      />

      <Section>
        <div className="grid items-center gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div>
            <h2 className={h2Cls}>Jeder Einsatz ist nachvollziehbar</h2>
            <p className={cn(leadCls, "mt-6 text-ink")}>
              Wir haben BeFi Soft für unseren eigenen Betrieb entwickelt, weil Zettel und Tabellen bei vielen
              Liegenschaften nicht mehr reichen.
            </p>
            <p className="mt-5">
              Jede Aufgabe ist einer Liegenschaft, einem Tag und einem Team zugeteilt. Die Mitarbeitenden haken sie
              in der App ab und erfassen ihre Zeit. Im Büro und bei der Verwaltung ist der Stand sofort sichtbar.
            </p>
          </div>
          <ExampleDay />
        </div>
      </Section>

      <Section tone="mist">
        <Split title="Was BeFi Soft kann">
          <RuledList items={softFeatures} />
        </Split>
      </Section>

      <ContactBand
        title="Möchten Sie BeFi Soft sehen?"
        text="Wir zeigen Ihnen an einem Beispiel, wie Planung und Rapporte für Ihre Liegenschaften aussehen würden."
        action={{ label: "Vorführung anfragen", to: "/kontakt" }}
      />
    </Page>
  );
}
