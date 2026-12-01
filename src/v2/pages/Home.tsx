import { useState } from "react";
import { Link } from "react-router-dom";
import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { Page } from "@/v2/components/Page";
import { EnquiryForm } from "@/v2/components/EnquiryForm";
import {
  ArrowLink,
  Button,
  FactsRow,
  PhoneLink,
  Photo,
  RuledList,
  Section,
  Split,
  h1Cls,
  h2Cls,
  h3Cls,
  leadCls,
  smallCls,
  wrap,
} from "@/v2/components/primitives";
import { areas, company, facts, faqs, promises, steps } from "@/v2/data/befi";

function Hero() {
  return (
    <section className="border-b border-line">
      <div className="mx-auto grid max-w-[1720px] lg:grid-cols-[minmax(0,10fr)_minmax(0,11fr)]">
        <div className="flex flex-col justify-center px-5 py-[clamp(48px,7vw,112px)] sm:px-8 lg:pl-[max(2rem,calc((min(100vw,1720px)-1240px)/2+2rem))] lg:pr-16">
          <p className="mb-5 font-medium text-teal">Facility Services in Winterthur und Umgebung</p>
          <h1 className={h1Cls}>Reinigung, Hauswartung und Gartenunterhalt aus einer Hand.</h1>
          <p className={cn(leadCls, "mt-6 max-w-[46ch]")}>
            Wir betreuen Wohn- und Geschäftsliegenschaften für Verwaltungen, Unternehmen und Private. Mit festen
            Teams und einer Ansprechperson, die Ihre Liegenschaft kennt.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Button to="/kontakt">Offerte anfragen</Button>
            <PhoneLink />
          </div>
        </div>
        <img
          src="/images/gewerbe-reinigung.jpg"
          alt="Zwei BeFi-Mitarbeiter reinigen den Boden einer Industriehalle mit Einscheibenmaschine und Sauger"
          width={2400}
          height={1601}
          className="h-full max-h-[720px] min-h-[300px] w-full object-cover object-[60%_center] max-lg:aspect-[16/10]"
        />
      </div>
    </section>
  );
}

function Areas() {
  return (
    <Section>
      <div className="mb-12 flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
        <h2 className={cn(h2Cls, "max-w-[18ch]")}>Was wir für Ihre Liegenschaft tun</h2>
        <ArrowLink to="/dienstleistungen">Alle Dienstleistungen</ArrowLink>
      </div>
      <div className="grid gap-x-8 gap-y-14 md:grid-cols-3">
        {areas.map((a) => (
          <article key={a.title} className="flex flex-col">
            <Photo src={a.image} alt={a.imageAlt} ratio="aspect-[4/3]" />
            <h3 className="mt-6 text-[1.35rem] font-semibold leading-tight">{a.title}</h3>
            <p className="mt-3">{a.text}</p>
            <ul className="mt-5 border-t border-line">
              {a.links.map((l) => (
                <li key={l.to} className="border-b border-line">
                  <Link to={l.to} className="flex items-center justify-between gap-4 py-3 font-medium text-ink no-underline hover:text-navy">
                    {l.label}
                    <span aria-hidden="true" className="text-muted">
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <ArrowLink to={a.all.to} className={cn(smallCls, "mt-5 self-start")}>
              {a.all.label}
            </ArrowLink>
          </article>
        ))}
      </div>
    </Section>
  );
}

function Steps() {
  return (
    <Section>
      <Photo
        src="/images/fassade-hgc.jpg"
        alt="Ein BeFi-Mitarbeiter reinigt die Fassade eines Gewerbebaus mit der Teleskopstange, davor steht der BeFi-Lieferwagen"
        caption="Fassadenreinigung an einem Gewerbebau. Gearbeitet wird vom Boden aus, mit der Teleskopstange."
        ratio="aspect-[16/9] lg:aspect-[21/9]"
      />
      <h2 className={cn(h2Cls, "mb-12 mt-[clamp(56px,7vw,96px)] max-w-[20ch]")}>Von der Anfrage bis zum ersten Einsatz</h2>
      <ol className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((s, i) => (
          <li key={s.title} className="border-t border-ink/80 pt-5">
            <span className={cn(smallCls, "tabular-nums text-muted")}>{i + 1}</span>
            <h3 className={cn(h3Cls, "mt-2")}>{s.title}</h3>
            <p className="mt-2">{s.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

function About() {
  return (
    <Section tone="mist">
      <div className="grid items-center gap-x-16 gap-y-10 lg:grid-cols-2">
        <Photo src="/images/team-anerkennung.jpg" alt="Sechs Männer stehen nebeneinander, einer hält eine Urkunde" ratio="aspect-[4/3]" />
        <div>
          <h2 className={h2Cls}>Ein Betrieb aus Winterthur</h2>
          <p className="mt-6">
            Die {company.name} betreut seit über 15 Jahren Liegenschaften in Winterthur und Umgebung. Heute arbeiten
            über 140 Mitarbeiterinnen und Mitarbeiter bei uns: Reinigungsteams, Hauswarte, Gärtner und das Büro an
            der Franz-Burckhardt-Strasse.
          </p>
          <p className="mt-4">
            Geführt wird der Betrieb von {company.managingDirector}. Wer bei uns anruft, spricht mit dem Büro in
            Winterthur und mit Leuten, die Ihre Liegenschaft kennen.
          </p>
          <ArrowLink to="/ueber-uns" className="mt-7">
            Mehr über uns
          </ArrowLink>
        </div>
      </div>
    </Section>
  );
}

function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <Section>
      <Split
        title="Häufige Fragen"
        intro="Ihre Frage ist nicht dabei? Rufen Sie uns an, wir geben gerne Auskunft."
        aside={<PhoneLink />}
      >
        <div className="border-t border-ink/80">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.question} className="border-b border-line">
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className={cn(h3Cls, "flex w-full items-center justify-between gap-6 py-5 text-left text-ink hover:text-navy")}
                  >
                    {f.question}
                    {isOpen ? (
                      <Minus size={20} strokeWidth={1.5} className="shrink-0" />
                    ) : (
                      <Plus size={20} strokeWidth={1.5} className="shrink-0" />
                    )}
                  </button>
                </h3>
                {isOpen && <p className="max-w-[62ch] pb-6">{f.answer}</p>}
              </div>
            );
          })}
        </div>
      </Split>
    </Section>
  );
}

function Contact() {
  return (
    <Section tone="mist" id="kontakt">
      <Split
        title="Offerte anfragen"
        intro="Beschreiben Sie kurz, worum es geht. Wir melden uns für eine Besichtigung und offerieren schriftlich."
        aside={
          <dl className="space-y-5">
            <div>
              <dt className={cn(smallCls, "text-muted")}>Telefon</dt>
              <dd>
                <a href={company.phoneHref} className="text-[1.35rem] font-semibold text-ink no-underline hover:text-navy">
                  {company.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt className={cn(smallCls, "text-muted")}>E-Mail</dt>
              <dd>
                <a href={company.emailHref} className="font-medium text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink">
                  {company.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className={cn(smallCls, "text-muted")}>Adresse</dt>
              <dd className="text-ink">
                {company.street}, {company.city}
              </dd>
            </div>
          </dl>
        }
      >
        <div className="rounded-[3px] border border-line bg-white p-[clamp(20px,3vw,36px)]">
          <EnquiryForm />
        </div>
      </Split>
    </Section>
  );
}

export default function Home() {
  return (
    <Page>
      <Hero />
      <div className={wrap}>
        <FactsRow items={facts} className="py-[clamp(32px,4vw,48px)]" />
      </div>
      <div className={wrap}>
        <div className="border-t border-line" />
      </div>
      <Areas />
      <Section tone="mist">
        <Split
          title="Was Sie von uns erwarten können"
          intro="Verwaltungen und Eigentümer wollen sich nicht um jede Kleinigkeit kümmern müssen. Darauf ist unsere Arbeit ausgerichtet."
        >
          <RuledList items={promises} />
        </Split>
      </Section>
      <Steps />
      <About />
      <Faq />
      <Contact />
    </Page>
  );
}
