// Shared building blocks of the BeFi website: type scale, buttons, sections, lists.
import { Fragment, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import { company, type Fact, type TitledText } from "@/v2/data/befi";

export const wrap = "mx-auto w-full max-w-page px-5 sm:px-8";

export const h1Cls = "text-[clamp(2.1rem,1.35rem+3.1vw,3.5rem)] font-semibold leading-[1.08] tracking-[-0.015em]";
export const h2Cls = "text-[clamp(1.65rem,1.3rem+1.4vw,2.25rem)] font-semibold leading-[1.15] tracking-[-0.01em]";
export const h3Cls = "text-[1.125rem] font-semibold leading-[1.3]";
export const leadCls = "text-[clamp(1.1rem,1.02rem+0.35vw,1.25rem)] leading-[1.55] text-body";
export const smallCls = "text-[0.9375rem] leading-[1.55]";

/* ── Links and buttons ──────────────────────────────────────────────────── */

type ButtonVariant = "solid" | "outline" | "light";

const buttonBase =
  "inline-flex h-12 items-center justify-center gap-2 rounded-[3px] px-6 text-[1rem] font-medium no-underline transition-colors";
const buttonVariants: Record<ButtonVariant, string> = {
  solid: "bg-navy text-white hover:bg-navy-deep",
  outline: "border border-ink/25 text-ink hover:border-ink",
  light: "bg-white text-navy hover:bg-mist",
};

export function buttonCls(variant: ButtonVariant = "solid", className?: string) {
  return cn(buttonBase, buttonVariants[variant], className);
}

export function Button({
  to,
  href,
  variant = "solid",
  className,
  onClick,
  children,
}: {
  to?: string;
  href?: string;
  variant?: ButtonVariant;
  className?: string;
  onClick?: () => void;
  children: ReactNode;
}) {
  const cls = buttonCls(variant, className);
  return to ? (
    <Link to={to} onClick={onClick} className={cls}>
      {children}
    </Link>
  ) : (
    <a href={href} onClick={onClick} className={cls}>
      {children}
    </a>
  );
}

/** Inline link with arrow, for "weiter zu …" navigation. */
export function ArrowLink({
  to,
  href,
  onDark,
  className,
  children,
}: {
  to?: string;
  href?: string;
  onDark?: boolean;
  className?: string;
  children: ReactNode;
}) {
  const cls = cn(
    "group inline-flex items-center gap-2 font-medium underline decoration-1 underline-offset-[5px] transition-colors",
    onDark
      ? "text-white decoration-white/40 hover:decoration-white"
      : "text-navy decoration-navy/30 hover:decoration-navy",
    className,
  );
  const inner = (
    <>
      {children}
      <ArrowRight size={17} strokeWidth={1.75} className="shrink-0 transition-transform group-hover:translate-x-0.5" />
    </>
  );
  return to ? (
    <Link to={to} className={cls}>
      {inner}
    </Link>
  ) : (
    <a href={href} className={cls}>
      {inner}
    </a>
  );
}

export function PhoneLink({ onDark, className }: { onDark?: boolean; className?: string }) {
  return (
    <a
      href={company.phoneHref}
      className={cn(
        "inline-flex items-center gap-2 font-medium no-underline",
        onDark ? "text-white hover:text-white/80" : "text-ink hover:text-navy",
        className,
      )}
    >
      <Phone size={17} strokeWidth={1.75} className="shrink-0" />
      {company.phone}
    </a>
  );
}

/* ── Page structure ─────────────────────────────────────────────────────── */

export interface Crumb {
  label: string;
  href?: string;
}

/** Top of every inner page: breadcrumb, title, lead. */
export function PageHeader({
  trail,
  title,
  lead,
  children,
}: {
  trail: Crumb[];
  title: ReactNode;
  lead?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="border-b border-line">
      <div className={cn(wrap, "pb-[clamp(40px,5vw,72px)] pt-[clamp(28px,3.5vw,48px)]")}>
        <nav aria-label="Brotkrumen" className={cn(smallCls, "mb-[clamp(28px,4vw,56px)] flex flex-wrap gap-x-2 text-muted")}>
          {trail.map((t, i) => (
            <Fragment key={t.label}>
              {i > 0 && <span aria-hidden="true">/</span>}
              {t.href ? (
                <Link to={t.href} className="no-underline hover:text-ink hover:underline">
                  {t.label}
                </Link>
              ) : (
                <span className="text-ink">{t.label}</span>
              )}
            </Fragment>
          ))}
        </nav>
        <h1 className={cn(h1Cls, "max-w-[20ch]")}>{title}</h1>
        {lead && <p className={cn(leadCls, "mt-6 max-w-[62ch]")}>{lead}</p>}
        {children}
      </div>
    </header>
  );
}

export function Section({
  id,
  tone = "paper",
  rule,
  className,
  children,
}: {
  id?: string;
  tone?: "paper" | "mist";
  /** Hairline above the section, for two white sections in a row. */
  rule?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={cn("scroll-mt-24", tone === "mist" && "bg-mist", className)}>
      <div className={wrap}>
        <div className={cn("py-[clamp(56px,7vw,104px)]", rule && "border-t border-line")}>{children}</div>
      </div>
    </section>
  );
}

/** Heading on the left, content on the right. Stacks on small screens. */
export function Split({
  title,
  intro,
  aside,
  children,
}: {
  title: ReactNode;
  intro?: ReactNode;
  aside?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <div>
        <h2 className={h2Cls}>{title}</h2>
        {intro && <p className="mt-5 max-w-[44ch]">{intro}</p>}
        {aside && <div className="mt-8">{aside}</div>}
      </div>
      <div>{children}</div>
    </div>
  );
}

/* ── Lists ──────────────────────────────────────────────────────────────── */

/** Title left, text right, separated by hairlines. */
export function RuledList({ items, numbered }: { items: TitledText[]; numbered?: boolean }) {
  const Tag = numbered ? "ol" : "ul";
  return (
    <Tag className="border-t border-ink/80">
      {items.map((it, i) => (
        <li
          key={it.title}
          className="grid gap-x-8 gap-y-1 border-b border-line py-6 sm:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
        >
          <h3 className={cn(h3Cls, "flex gap-4")}>
            {numbered && <span className="w-5 shrink-0 font-normal tabular-nums text-muted">{i + 1}</span>}
            {it.title}
          </h3>
          <p className={cn(numbered && "max-sm:pl-9")}>{it.text}</p>
        </li>
      ))}
    </Tag>
  );
}

export function FactsRow({ items, className }: { items: Fact[]; className?: string }) {
  return (
    <dl className={cn("grid grid-cols-2 gap-y-8 lg:grid-cols-4", className)}>
      {items.map((f) => (
        <div key={f.label} className="border-l border-line pl-5 pr-4">
          <dd className="text-[clamp(1.3rem,1.1rem+0.8vw,1.75rem)] font-semibold leading-tight tracking-[-0.01em] text-ink">
            {f.value}
          </dd>
          <dt className={cn(smallCls, "mt-1.5 text-muted")}>{f.label}</dt>
        </div>
      ))}
    </dl>
  );
}

/** Photo with a plain caption underneath. */
export function Photo({
  src,
  alt,
  caption,
  ratio = "aspect-[3/2]",
  className,
  eager,
}: {
  src: string;
  alt: string;
  caption?: string;
  ratio?: string;
  className?: string;
  eager?: boolean;
}) {
  return (
    <figure className={className}>
      <img
        src={src}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className={cn("w-full rounded-[3px] bg-mist object-cover", ratio)}
      />
      {caption && <figcaption className={cn(smallCls, "mt-2.5 text-muted")}>{caption}</figcaption>}
    </figure>
  );
}

/* ── Closing band ───────────────────────────────────────────────────────── */

/** Navy band at the end of inner pages: one sentence, button, phone. */
export function ContactBand({
  title = "Sollen wir uns Ihre Liegenschaft ansehen?",
  text = "Wir kommen vorbei und offerieren schriftlich. Auf Ihre Anfrage antworten wir innert 24 Stunden.",
  action = { label: "Offerte anfragen", to: "/kontakt" },
}: {
  title?: string;
  text?: string;
  action?: { label: string; to?: string; href?: string };
}) {
  return (
    <section className="bg-navy text-white">
      <div className={cn(wrap, "grid items-end gap-x-16 gap-y-8 py-[clamp(48px,6vw,80px)] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]")}>
        <div>
          <h2 className={cn(h2Cls, "text-white")}>{title}</h2>
          <p className="mt-4 max-w-[52ch] text-white/80">{text}</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-4 lg:justify-end">
          <Button to={action.to} href={action.href} variant="light">
            {action.label}
          </Button>
          <PhoneLink onDark />
        </div>
      </div>
    </section>
  );
}
