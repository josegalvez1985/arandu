import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowUpRight, CheckCircle2, Info, LoaderCircle, Send, XCircle } from "lucide-react";

import { useLanguage } from "@/hooks/use-language";
import { t as localize } from "@/lib/i18n";
import { createContactSchema, type ContactFormValues } from "@/lib/contact";
import { copy, projectTypes } from "@/lib/content";

const CONTACT_ENDPOINT = import.meta.env["VITE_CONTACT_API_URL"] as string | undefined;

const inputClass =
  "mt-2 h-12 w-full rounded-xl border border-input bg-background px-4 text-sm text-foreground outline-hidden transition-all placeholder:text-muted-foreground/70 focus:border-secondary focus:ring-3 focus:ring-secondary/20";

export function ContactForm() {
  const { language } = useLanguage();
  const t = copy[language].contact;
  const [status, setStatus] = useState<"idle" | "ready" | "sending" | "sent" | "error">("idle");
  const trapRef = useRef<HTMLInputElement>(null);
  const schema = createContactSchema(t.validation);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", company: "", projectType: "", message: "" },
  });

  const onSubmit = async (values: ContactFormValues) => {
    if (!CONTACT_ENDPOINT) {
      setStatus("ready");
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        // text/plain evita el preflight CORS, que Apps Script no atiende.
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ ...values, hp_trampa: trapRef.current?.value ?? "" }),
      });

      // Apps Script responde 200 incluso si falla: solo vale { ok: true }.
      const result = (await response.json()) as { ok?: unknown } | null;
      if (!response.ok || result?.ok !== true) throw new Error("Contact API request failed");
      setStatus("sent");
      reset();
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="rounded-[28px] border border-border bg-card p-6 shadow-xl shadow-foreground/5 sm:p-8 lg:p-10">
      {CONTACT_ENDPOINT && (
        <div className="mb-8 flex items-start gap-3 rounded-2xl bg-muted p-4">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-secondary" aria-hidden="true" />
          <p className="text-xs leading-5 text-muted-foreground">{t.formNoteConnected}</p>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        {/* Trampa anti-spam: las personas no la ven ni la alcanzan. */}
        <div className="sr-only" aria-hidden="true">
          <input ref={trapRef} type="text" name="hp_trampa" tabIndex={-1} autoComplete="off" />
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-name" className="text-sm font-medium text-foreground">{t.name}</label>
            <input
              id="contact-name"
              type="text"
              autoComplete="name"
              maxLength={100}
              placeholder={t.namePlaceholder}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "contact-name-error" : undefined}
              className={inputClass}
              {...register("name")}
            />
            {errors.name && <p id="contact-name-error" role="alert" className="mt-2 text-xs text-destructive">{errors.name.message}</p>}
          </div>

          <div>
            <label htmlFor="contact-email" className="text-sm font-medium text-foreground">{t.email}</label>
            <input
              id="contact-email"
              type="email"
              autoComplete="email"
              maxLength={160}
              placeholder={t.emailPlaceholder}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "contact-email-error" : undefined}
              className={inputClass}
              {...register("email")}
            />
            {errors.email && <p id="contact-email-error" role="alert" className="mt-2 text-xs text-destructive">{errors.email.message}</p>}
          </div>
        </div>

        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-company" className="text-sm font-medium text-foreground">{t.company}</label>
            <input
              id="contact-company"
              type="text"
              autoComplete="organization"
              maxLength={120}
              placeholder={t.companyPlaceholder}
              className={inputClass}
              {...register("company")}
            />
          </div>

          <div>
            <label htmlFor="contact-project" className="text-sm font-medium text-foreground">{t.projectType}</label>
            <select
              id="contact-project"
              aria-invalid={Boolean(errors.projectType)}
              aria-describedby={errors.projectType ? "contact-project-error" : undefined}
              className={`${inputClass} appearance-none`}
              {...register("projectType")}
            >
              <option value="">{t.projectPlaceholder}</option>
              {projectTypes.map((type) => (
                <option key={type.id} value={type.id}>{localize(type.label, language)}</option>
              ))}
            </select>
            {errors.projectType && <p id="contact-project-error" role="alert" className="mt-2 text-xs text-destructive">{errors.projectType.message}</p>}
          </div>
        </div>

        <div className="mt-5">
          <label htmlFor="contact-message" className="text-sm font-medium text-foreground">{t.message}</label>
          <textarea
            id="contact-message"
            rows={5}
            maxLength={1200}
            placeholder={t.messagePlaceholder}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "contact-message-error" : undefined}
            className={`${inputClass} min-h-[140px] resize-y py-3`}
            {...register("message")}
          />
          {errors.message && <p id="contact-message-error" role="alert" className="mt-2 text-xs text-destructive">{errors.message.message}</p>}
        </div>

        <div
          className={`mt-7 flex flex-col gap-4 sm:flex-row sm:items-center ${CONTACT_ENDPOINT ? "sm:justify-end" : "sm:justify-between"}`}
        >
          {!CONTACT_ENDPOINT && (
            <span className="text-[10px] font-semibold tracking-[0.14em] text-muted-foreground">{t.frontendBadge}</span>
          )}
          <button
            type="submit"
            disabled={status === "sending"}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-all hover:-translate-y-0.5 hover:bg-[#b82217] disabled:cursor-wait disabled:opacity-70"
          >
            {status === "sending" ? t.sending : CONTACT_ENDPOINT ? t.submitConnected : t.submit}
            {status === "sending" ? (
              <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />
            ) : CONTACT_ENDPOINT ? (
              <Send className="h-4 w-4" aria-hidden="true" />
            ) : (
              <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
            )}
          </button>
        </div>

        {status !== "idle" && status !== "sending" && (
          <div
            role={status === "error" ? "alert" : "status"}
            aria-live="polite"
            className={`mt-6 flex gap-3 rounded-2xl border p-4 ${
              status === "error" ? "border-destructive/25 bg-destructive/5" : "border-success/25 bg-success/5"
            }`}
          >
            {status === "error" ? (
              <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-destructive" aria-hidden="true" />
            ) : (
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-success" aria-hidden="true" />
            )}
            <div>
              <p className="text-sm font-semibold text-foreground">
                {status === "error" ? t.errorTitle : status === "sent" ? t.sentTitle : t.readyTitle}
              </p>
              <p className="mt-1 text-xs leading-5 text-muted-foreground">
                {status === "error" ? t.errorText : status === "sent" ? t.sentText : t.readyText}
              </p>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
