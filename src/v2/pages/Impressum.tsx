import { Page } from "@/v2/components/Page";
import { PageHeader, Section } from "@/v2/components/primitives";
import { company } from "@/v2/data/befi";

export default function Impressum() {
  return (
    <Page title="Impressum">
      <PageHeader trail={[{ label: "Startseite", href: "/" }, { label: "Impressum" }]} title="Impressum" />
      <Section>
        <div className="max-w-[62ch] space-y-6 text-ink">
          <address className="not-italic">
            {company.name}
            <br />
            {company.street}
            <br />
            {company.city}
          </address>
          <p>
            Telefon{" "}
            <a href={company.phoneHref} className="no-underline hover:underline">
              {company.phone}
            </a>
            <br />
            E-Mail{" "}
            <a href={company.emailHref} className="underline decoration-ink/30 underline-offset-4">
              {company.email}
            </a>
          </p>
          <p>
            Geschäftsführung: {company.managingDirector}
            <br />
            Rechtsform: {company.legalForm}
            <br />
            UID: {company.uid}
            <br />
            {company.register}
          </p>
        </div>
      </Section>
    </Page>
  );
}
