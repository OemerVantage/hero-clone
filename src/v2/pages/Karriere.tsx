import { cn } from "@/lib/utils";
import { Page } from "@/v2/components/Page";
import { ArrowLink, ContactBand, PageHeader, Section, Split, h2Cls, h3Cls, smallCls } from "@/v2/components/primitives";
import { company, jobs } from "@/v2/data/befi";

const applyHref = (title: string) => `${company.emailHref}?subject=${encodeURIComponent(`Bewerbung ${title}`)}`;

export default function Karriere() {
  return (
    <Page title="Karriere">
      <PageHeader
        trail={[{ label: "Startseite", href: "/" }, { label: "Karriere" }]}
        title="Arbeiten bei BeFi"
        lead="Wir suchen laufend Leute, die anpacken und zuverlässig arbeiten: in der Reinigung, in der Hauswartung und im Garten."
      />

      <Section>
        <h2 className={cn(h2Cls, "mb-10")}>Offene Stellen</h2>
        <ul className="border-t border-ink/80">
          {jobs.map((job) => (
            <li
              key={job.title}
              className="grid gap-x-12 gap-y-4 border-b border-line py-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)_auto]"
            >
              <div>
                <h3 className="text-[1.35rem] font-semibold leading-tight">{job.title}</h3>
                <p className={cn(smallCls, "mt-2 text-muted")}>
                  {job.workload} · {job.location}
                </p>
              </div>
              <p>{job.description}</p>
              <div>
                <ArrowLink href={applyHref(job.title)} className="whitespace-nowrap">
                  Schriftlich bewerben
                </ArrowLink>
              </div>
            </li>
          ))}
        </ul>
        <p className={cn(smallCls, "mt-6 max-w-[62ch] text-muted")}>
          Bewerbungen bitte mit Lebenslauf an {company.email}. Wenn keine passende Stelle ausgeschrieben ist, freuen
          wir uns auch über Ihre Initiativbewerbung.
        </p>
      </Section>

      <Section tone="mist">
        <Split title="Lehre im Facility Management">
          <p className="max-w-[60ch] text-[1.1rem] text-ink">
            Wir bilden Lernende aus. In der Lehre arbeiten Sie von Anfang an auf echten Liegenschaften mit, lernen
            Reinigung, Unterhalt und Haustechnik kennen und übernehmen früh Verantwortung.
          </p>
          <ul className="mt-8 grid gap-x-10 border-t border-ink/80 sm:grid-cols-2">
            {[
              "Vielseitige, abwechslungsreiche Arbeit",
              "Praxis vom ersten Tag an",
              "Arbeit im Team und Kontakt mit Kunden",
              "Gute Aussichten nach dem Abschluss",
            ].map((item) => (
              <li key={item} className={cn(h3Cls, "border-b border-line py-4 font-medium")}>
                {item}
              </li>
            ))}
          </ul>
          <ArrowLink href={applyHref("Lehrstelle")} className="mt-8">
            Für eine Lehrstelle anfragen
          </ArrowLink>
        </Split>
      </Section>

      <ContactBand
        title="Fragen zu einer Stelle?"
        text="Rufen Sie uns an. Wir sagen Ihnen, was die Arbeit mit sich bringt und wie es nach der Bewerbung weitergeht."
        action={{ label: "E-Mail schreiben", href: applyHref("") }}
      />
    </Page>
  );
}
