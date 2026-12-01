// Enquiry form. There is no mail backend yet, so submitting hands the enquiry to the
// visitor's own mail program as a prepared message to info@befi-fs.ch.
import { useId, useState, type FormEvent } from "react";
import { cn } from "@/lib/utils";
import { buttonCls, smallCls } from "@/v2/components/primitives";
import { company } from "@/v2/data/befi";

const fieldCls =
  "w-full rounded-[3px] border border-ink/25 bg-white px-3.5 text-[1rem] text-ink outline-none transition-colors placeholder:text-muted/70 hover:border-ink/50 focus:border-navy focus:ring-1 focus:ring-navy";

function Field({
  label,
  name,
  type = "text",
  required,
  autoComplete,
  className,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
  className?: string;
}) {
  const id = useId();
  return (
    <div className={className}>
      <label htmlFor={id} className={cn(smallCls, "mb-1.5 block font-medium text-ink")}>
        {label}
        {!required && <span className="font-normal text-muted"> (optional)</span>}
      </label>
      <input id={id} name={name} type={type} required={required} autoComplete={autoComplete} className={cn(fieldCls, "h-12")} />
    </div>
  );
}

export function EnquiryForm({ subject = "Anfrage über die Website", className }: { subject?: string; className?: string }) {
  const messageId = useId();
  const [opened, setOpened] = useState(false);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const value = (key: string) => String(data.get(key) ?? "").trim();
    const optional = (label: string, key: string) => (value(key) ? [`${label}: ${value(key)}`] : []);
    const lines = [
      value("message"),
      "",
      `Name: ${value("name")}`,
      ...optional("Firma / Verwaltung", "organisation"),
      `E-Mail: ${value("email")}`,
      ...optional("Telefon", "phone"),
      ...optional("Ort der Liegenschaft", "place"),
    ];
    const query = `subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
    window.location.href = `${company.emailHref}?${query}`;
    setOpened(true);
  };

  return (
    <form onSubmit={submit} className={cn("grid gap-5 sm:grid-cols-2", className)}>
      <Field label="Name" name="name" required autoComplete="name" />
      <Field label="Firma / Verwaltung" name="organisation" autoComplete="organization" />
      <Field label="E-Mail" name="email" type="email" required autoComplete="email" />
      <Field label="Telefon" name="phone" type="tel" autoComplete="tel" />
      <Field label="Ort der Liegenschaft" name="place" className="sm:col-span-2" />
      <div className="sm:col-span-2">
        <label htmlFor={messageId} className={cn(smallCls, "mb-1.5 block font-medium text-ink")}>
          Worum geht es?
        </label>
        <textarea id={messageId} name="message" rows={5} required className={cn(fieldCls, "resize-y py-3 leading-[1.55]")} />
      </div>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 sm:col-span-2">
        <button type="submit" className={buttonCls("solid")}>
          Anfrage senden
        </button>
        <p className={cn(smallCls, "text-muted")}>Wir antworten innert 24 Stunden.</p>
      </div>
      {opened && (
        <p role="status" className={cn(smallCls, "border-l-2 border-teal-light pl-4 text-ink sm:col-span-2")}>
          Ihr E-Mail-Programm öffnet sich mit der vorbereiteten Anfrage. Bitte senden Sie sie dort ab. Falls sich
          nichts öffnet, erreichen Sie uns unter {company.email} oder {company.phone}.
        </p>
      )}
    </form>
  );
}
