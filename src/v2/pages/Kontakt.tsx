import { cn } from "@/lib/utils";
import { Page } from "@/v2/components/Page";
import { EnquiryForm } from "@/v2/components/EnquiryForm";
import { ArrowLink, PageHeader, Section, h2Cls, smallCls } from "@/v2/components/primitives";
import { company } from "@/v2/data/befi";

const dtCls = cn(smallCls, "text-muted");

export default function Kontakt() {
  return (
    <Page title="Kontakt">
      <PageHeader
        trail={[{ label: "Startseite", href: "/" }, { label: "Kontakt" }]}
        title="Kontakt"
        lead="Für Offerten, Fragen zu laufenden Aufträgen oder eine Besichtigung: Rufen Sie an oder schreiben Sie uns."
      />

      <Section>
        <div className="grid gap-x-16 gap-y-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div>
            <h2 className={h2Cls}>So erreichen Sie uns</h2>
            <dl className="mt-8 border-t border-ink/80">
              <div className="border-b border-line py-5">
                <dt className={dtCls}>Telefon</dt>
                <dd>
                  <a href={company.phoneHref} className="text-[1.5rem] font-semibold text-ink no-underline hover:text-navy">
                    {company.phone}
                  </a>
                </dd>
              </div>
              <div className="border-b border-line py-5">
                <dt className={dtCls}>E-Mail</dt>
                <dd>
                  <a href={company.emailHref} className="font-medium text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink">
                    {company.email}
                  </a>
                </dd>
              </div>
              <div className="border-b border-line py-5">
                <dt className={dtCls}>Bürozeiten</dt>
                <dd className="text-ink">{company.hours}</dd>
              </div>
              <div className="border-b border-line py-5">
                <dt className={dtCls}>Adresse</dt>
                <dd className="text-ink">
                  {company.name}
                  <br />
                  {company.street}
                  <br />
                  {company.city}
                </dd>
                <dd className="mt-3">
                  <ArrowLink href={company.mapsHref} className={smallCls}>
                    In Google Maps öffnen
                  </ArrowLink>
                </dd>
              </div>
              <div className="border-b border-line py-5">
                <dt className={dtCls}>Geschäftsführung</dt>
                <dd className="text-ink">{company.managingDirector}</dd>
              </div>
            </dl>
          </div>

          <div>
            <h2 className={h2Cls}>Anfrage schreiben</h2>
            <p className="mb-8 mt-4 max-w-[54ch]">
              Je genauer Sie die Liegenschaft und die gewünschten Arbeiten beschreiben, desto schneller können wir
              offerieren.
            </p>
            <EnquiryForm />
          </div>
        </div>
      </Section>
    </Page>
  );
}
