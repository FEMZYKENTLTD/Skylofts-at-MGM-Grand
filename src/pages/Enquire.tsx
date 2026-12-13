import { useMemo, useState } from 'react';
import { ArrowUpRight, Check, ClipboardCheck, Mail, ShieldCheck, Smartphone } from 'lucide-react';
import { Notice } from '../components/ui';
import { PageHero } from '../components/PageHero';
import { NextPage } from '../components/NextPage';
import { LOFTS } from '../content/lofts';
import { SITE } from '../content/site';

type EnquiryKind = 'stay' | 'event' | 'general';

type FormState = {
  name: string;
  email: string;
  phone: string;
  dates: string;
  guests: string;
  loft: string;
  kind: EnquiryKind;
  message: string;
};

const EMPTY: FormState = {
  name: '',
  email: '',
  phone: '',
  dates: '',
  guests: '2',
  loft: 'No preference yet',
  kind: 'stay',
  message: '',
};

const KINDS: { id: EnquiryKind; label: string; hint: string }[] = [
  { id: 'stay', label: 'A stay', hint: 'Dates, party size and residence preference' },
  { id: 'event', label: 'An in-loft event', hint: 'Events and dining experiences are arranged with the concierge' },
  { id: 'general', label: 'A general question', hint: 'Anything else about the hotel' },
];

const encode = (value: string) => encodeURIComponent(value);

export default function Enquire() {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [touched, setTouched] = useState(false);
  const [copied, setCopied] = useState(false);

  const errors = useMemo(() => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) next.name = 'Please add your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) next.email = 'Please add a valid email address.';
    if (form.kind !== 'general' && !form.message.trim())
      next.message = 'Please tell us a little about what you would like.';
    return next;
  }, [form]);

  const isValid = Object.keys(errors).length === 0;

  const update = (field: keyof FormState) => (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((current) => ({ ...current, [field]: event.target.value }));

  const subject = `SKYLOFTS enquiry — ${
    form.kind === 'stay' ? 'Stay' : form.kind === 'event' ? 'In-loft event' : 'General question'
  }${form.name ? ` — ${form.name}` : ''}`;

  const body = [
    `Enquiry type: ${KINDS.find((k) => k.id === form.kind)?.label}`,
    '',
    `Name: ${form.name || '—'}`,
    `Email: ${form.email || '—'}`,
    `Phone: ${form.phone || '—'}`,
    form.kind === 'stay' ? `Preferred dates: ${form.dates || '—'}` : null,
    form.kind === 'stay' ? `Guests: ${form.guests || '—'}` : null,
    form.kind === 'stay' ? `Residence preference: ${form.loft}` : null,
    '',
    'Message:',
    form.message || '—',
    '',
    '—',
    'Sent from the SKYLOFTS concept website (kerifem design concept). This message was composed in the sender’s own mail app.',
  ]
    .filter((line): line is string => line !== null)
    .join('\n');

  const mailto = `mailto:${SITE.enquiry.destination}?subject=${encode(subject)}&body=${encode(body)}`;
  const isMobile = typeof navigator !== 'undefined' && /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent);

  const copyComposed = async () => {
    if (!isValid) {
      setTouched(true);
      return;
    }
    const text = `To: ${SITE.enquiry.destination}\nSubject: ${subject}\n\n${body}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <PageHero
        eyebrow="Enquire"
        image="loft-living-tall"
        title={
          <>
            Tell us what{' '}
            <span className="block italic text-champagne-200">you have in mind.</span>
          </>
        }
        lede="This page prepares an email for you to send yourself. It does not submit, store or transmit anything — and it will tell you plainly what to expect."
      />

      <section className="bg-linen-50 pb-20 lg:pb-28">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <form
              className="card p-6 sm:p-8 lg:p-10"
              noValidate
              onSubmit={(event) => {
                event.preventDefault();
                setTouched(true);
                if (isValid) window.location.href = mailto;
              }}
            >
              <div className="flex items-center gap-3">
                <span className="brass-dot" aria-hidden="true" />
                <span className="eyebrow">What is this about?</span>
              </div>
              <fieldset className="mt-5">
                <legend className="sr-only">Enquiry type</legend>
                <div className="grid gap-2 sm:grid-cols-3">
                  {KINDS.map((kind) => {
                    const active = form.kind === kind.id;
                    return (
                      <label
                        key={kind.id}
                        className={`cursor-pointer rounded-sm border p-4 text-left transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-champagne-500 has-[:focus-visible]:ring-offset-2 ${
                          active
                            ? 'border-ink-950 bg-ink-950 text-linen-50'
                            : 'border-linen-300 bg-transparent text-ink-700 hover:border-ink-400'
                        }`}
                      >
                        <input
                          type="radio"
                          name="enquiry-kind"
                          value={kind.id}
                          checked={active}
                          onChange={() => setForm((current) => ({ ...current, kind: kind.id }))}
                          className="sr-only"
                        />
                        <span className="block text-[0.78rem] font-semibold">{kind.label}</span>
                        <span
                          className={`mt-1.5 block text-[0.68rem] leading-snug ${
                            active ? 'text-linen-100/60' : 'text-ink-400'
                          }`}
                        >
                          {kind.hint}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                <Field id="name" label="Your name" required error={touched ? errors.name : undefined}>
                  <input
                    id="name"
                    aria-invalid={touched && Boolean(errors.name)}
                    aria-describedby={touched && errors.name ? 'name-error' : undefined}
                    type="text"
                    value={form.name}
                    onChange={update('name')}
                    autoComplete="name"
                    className="form-input"
                    placeholder="Alex Morgan"
                  />
                </Field>
                <Field id="email" label="Email" required error={touched ? errors.email : undefined}>
                  <input
                    id="email"
                    aria-invalid={touched && Boolean(errors.email)}
                    aria-describedby={touched && errors.email ? 'email-error' : undefined}
                    type="email"
                    value={form.email}
                    onChange={update('email')}
                    autoComplete="email"
                    inputMode="email"
                    className="form-input"
                    placeholder="alex@example.com"
                  />
                </Field>
                <Field id="phone" label="Phone (optional)">
                  <input
                    id="phone"
                    type="tel"
                    value={form.phone}
                    onChange={update('phone')}
                    autoComplete="tel"
                    inputMode="tel"
                    className="form-input"
                    placeholder="+1 702 000 0000"
                  />
                </Field>

                {form.kind === 'stay' && (
                  <Field id="dates" label="Preferred dates (optional)">
                    <input
                      id="dates"
                      type="text"
                      value={form.dates}
                      onChange={update('dates')}
                      className="form-input"
                      placeholder="e.g. 11–12 January"
                    />
                  </Field>
                )}

                {form.kind === 'stay' && (
                  <Field id="guests" label="Guests">
                    <select id="guests" value={form.guests} onChange={update('guests')} className="form-input">
                      {Array.from({ length: 9 }).map((_, i) => (
                        <option key={i} value={String(i + 1)}>
                          {i + 1} {i === 0 ? 'guest' : 'guests'}
                        </option>
                      ))}
                    </select>
                  </Field>
                )}

                {form.kind === 'stay' && (
                  <Field id="loft" label="Residence preference">
                    <select id="loft" value={form.loft} onChange={update('loft')} className="form-input">
                      <option>No preference yet</option>
                      {LOFTS.map((loft) => (
                        <option key={loft.slug}>{loft.name}</option>
                      ))}
                    </select>
                  </Field>
                )}
              </div>

              <div className="mt-5">
                <Field
                  id="message"
                  label="Your message"
                  required={form.kind !== 'general'}
                  error={touched ? errors.message : undefined}
                >
                  <textarea
                    id="message"
                    value={form.message}
                    onChange={update('message')}
                    aria-invalid={touched && Boolean(errors.message)}
                    aria-describedby={touched && errors.message ? 'message-error' : undefined}
                    rows={5}
                    className="form-input resize-y"
                    placeholder="Occasion, timing, anything the concierge should know…"
                  />
                </Field>
              </div>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <button type="submit" className="btn btn-primary">
                  Compose the email
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} />
                </button>
                <button type="button" onClick={copyComposed} className="btn btn-ghost-dark">
                  <ClipboardCheck className="h-3.5 w-3.5" strokeWidth={1.8} />
                  {copied ? 'Copied' : 'Copy the text instead'}
                </button>
              </div>

              {touched && !isValid && (
                <p className="mt-4 text-[0.76rem] text-oxblood-600" role="alert">
                  Please complete the highlighted fields before composing the email.
                </p>
              )}

              <p className="mt-6 border-t border-linen-200 pt-5 text-[0.72rem] leading-relaxed text-ink-400">
                This form is a composition tool. It opens a draft in your mail app addressed to{' '}
                <span className="text-ink-600">{SITE.enquiry.destination}</span>. Nothing is sent until you send it, and
                this website keeps no copy. {isMobile ? 'Your mail app may need to be open on this device.' : ''}
              </p>
            </form>
          </div>

          <div className="lg:col-span-5">
            <div className="sticky top-28 space-y-6">
              <div className="rounded-sm bg-ink-950 p-7 text-linen-50">
                <h2 className="text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-champagne-300">
                  How this works
                </h2>
                <ol className="mt-5 space-y-4">
                  {[
                    { icon: Mail, text: 'You complete the form and press “Compose the email”.' },
                    { icon: Smartphone, text: 'Your mail app opens a draft, pre-filled and addressed to the property.' },
                    { icon: Check, text: 'You read it, edit it if you wish, and send it yourself.' },
                    { icon: ShieldCheck, text: 'The property replies to the address you used. This site stores nothing.' },
                  ].map((item, i) => (
                    <li key={item.text} className="flex gap-3.5">
                      <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full border border-linen-50/15 text-[0.62rem] font-semibold text-champagne-300">
                        {i + 1}
                      </span>
                      <span className="text-[0.84rem] leading-relaxed text-linen-100/65">{item.text}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="card p-7">
                <h2 className="text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-ink-400">
                  Prefer to speak to someone?
                </h2>
                <p className="mt-4 text-[0.82rem] leading-relaxed text-ink-500">
                  Reservations and the concierge are reachable directly. For confirmed stays, the concierge arranges
                  shows, dining and spa reservations before arrival.
                </p>
                <ul className="mt-5 space-y-4 text-[0.82rem]">
                  <li>
                    <span className="block text-[0.62rem] uppercase tracking-[0.14em] text-ink-400">Luxury reservations</span>
                    <a href={`tel:${SITE.phones.reservations.tel}`} className="mt-0.5 block font-display text-[1.3rem] text-ink-950 hover:text-champagne-600">
                      {SITE.phones.reservations.display}
                    </a>
                  </li>
                  <li>
                    <span className="block text-[0.62rem] uppercase tracking-[0.14em] text-ink-400">Concierge</span>
                    <a href={`tel:${SITE.phones.concierge.tel}`} className="mt-0.5 block font-display text-[1.3rem] text-ink-950 hover:text-champagne-600">
                      {SITE.phones.concierge.display}
                    </a>
                  </li>
                </ul>
              </div>

              <Notice>
                In-loft events, private dining and questions about the property’s outside food and beverage policy are
                handled by SKYLOFTS Concierge on{' '}
                <a href={`tel:${SITE.phones.concierge.tel}`} className="font-medium text-ink-700 underline underline-offset-2">
                  {SITE.phones.concierge.display}
                </a>
                .
              </Notice>
            </div>
          </div>
        </div>
      </section>
      <NextPage
        to="/credits"
        eyebrow="Sources"
        title="Where every fact and photograph came from."
        body="The claim trail behind this concept, including what was deliberately left out."
        image="tower-portrait"
      />
    </>
  );
}

function Field({
  id,
  label,
  children,
  required = false,
  error,
}: {
  id: string;
  label: string;
  children: React.ReactNode;
  required?: boolean;
  error?: string;
}) {
  return (
    <div className="block">
      <span className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-ink-500">
          {label}
          {required && <span className="ml-1 text-oxblood-500">*</span>}
        </label>
        {error && (
          <span id={`${id}-error`} className="text-[0.66rem] text-oxblood-600">
            {error}
          </span>
        )}
      </span>
      <span className="mt-2 block">{children}</span>
    </div>
  );
}
