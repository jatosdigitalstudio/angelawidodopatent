"use client";

import { useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Loader2, MessageCircle, Send } from "lucide-react";
import { SERVICES } from "@/lib/data/services";
import { getWhatsAppUrl } from "@/lib/site";
import type { SiteDictionary } from "@/lib/i18n/types";

interface ConsultationFormProps {
  dict: SiteDictionary;
  defaultService?: string;
}

export function ConsultationForm({
  dict,
  defaultService = "trademark",
}: ConsultationFormProps) {
  const { locale } = dict;
  const f = dict.contactPage.form;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [clientType, setClientType] = useState(f.clientTypes[0]?.value ?? "");
  const [service, setService] = useState(defaultService);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [referenceId, setReferenceId] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    try {
      const res = await fetch("/api/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          locale,
          name: name.trim(),
          email: email.trim(),
          company: company.trim(),
          phone: phone.trim(),
          clientType,
          service,
          message: message.trim(),
        }),
      });
      const data = (await res.json()) as { ok?: boolean; referenceId?: string; error?: string };

      if (!res.ok || !data.ok) {
        setStatus("error");
        setErrorMsg(data.error || f.errorGeneric);
        return;
      }

      setReferenceId(data.referenceId || "");
      setStatus("success");
    } catch {
      setStatus("error");
      setErrorMsg(f.errorGeneric);
    }
  }

  const whatsappSummary = [
    locale === "id"
      ? "Halo Angela Widodo Patent, saya ingin berkonsultasi:"
      : "Hello Angela Widodo Patent, I would like to request an IP consultation:",
    name ? `Name: ${name}` : "",
    company ? `Firm/Company: ${company}` : "",
    service ? `Matter: ${service}` : "",
    message ? `Summary: ${message}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const inputClass =
    "mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#2859A5] focus:ring-2 focus:ring-[#2859A5]/20 focus:outline-none";

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-[#2CB34A]/40 bg-white p-7 shadow-xs">
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#2CB34A]/15 text-[#1B7D33]">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <h3 className="mt-4 font-serif text-2xl font-semibold text-[#0D1F45]">
          {f.successTitle}
        </h3>
        {referenceId && (
          <p className="mt-2 inline-block rounded-md bg-slate-100 px-3 py-1 text-xs font-bold text-[#2859A5]">
            Ref: {referenceId}
          </p>
        )}
        <p className="mt-3 text-sm leading-relaxed text-slate-600">{f.successBody}</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <a
            href={getWhatsAppUrl(whatsappSummary)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2CB34A] px-5 py-2.5 text-sm font-bold text-[#071A0E]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>{f.whatsappDirectLabel}</span>
          </a>
          <button
            type="button"
            onClick={() => {
              setStatus("idle");
              setMessage("");
            }}
            className="inline-flex min-h-[44px] items-center rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 cursor-pointer"
          >
            {f.sendAnother}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-7"
      noValidate
    >
      <h2 className="font-serif text-2xl font-semibold text-[#0D1F45]">{f.title}</h2>
      <p className="mt-1 text-sm text-slate-600">{f.subtitle}</p>

      {status === "error" && (
        <div role="alert" className="mt-4 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm text-red-800">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{errorMsg}</span>
        </div>
      )}

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="awp-name" className="block text-xs font-bold text-[#0D1F45] uppercase">
            {f.nameLabel} *
          </label>
          <input id="awp-name" name="name" type="text" required value={name} onChange={(e) => setName(e.target.value)} placeholder={f.namePlaceholder} className={inputClass} />
        </div>
        <div>
          <label htmlFor="awp-email" className="block text-xs font-bold text-[#0D1F45] uppercase">
            {f.emailLabel} *
          </label>
          <input id="awp-email" name="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder={f.emailPlaceholder} className={inputClass} />
        </div>
        <div>
          <label htmlFor="awp-company" className="block text-xs font-bold text-[#0D1F45] uppercase">
            {f.companyLabel}
          </label>
          <input id="awp-company" name="company" type="text" value={company} onChange={(e) => setCompany(e.target.value)} placeholder={f.companyPlaceholder} className={inputClass} />
        </div>
        <div>
          <label htmlFor="awp-phone" className="block text-xs font-bold text-[#0D1F45] uppercase">
            {f.phoneLabel}
          </label>
          <input id="awp-phone" name="phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder={f.phonePlaceholder} className={inputClass} />
        </div>
        <div>
          <label htmlFor="awp-client-type" className="block text-xs font-bold text-[#0D1F45] uppercase">
            {f.clientTypeLabel}
          </label>
          <select id="awp-client-type" name="clientType" value={clientType} onChange={(e) => setClientType(e.target.value)} className={inputClass}>
            {f.clientTypes.map((ct) => (
              <option key={ct.value} value={ct.value}>{ct.label}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="awp-service" className="block text-xs font-bold text-[#0D1F45] uppercase">
            {f.serviceLabel}
          </label>
          <select id="awp-service" name="service" value={service} onChange={(e) => setService(e.target.value)} className={inputClass}>
            {SERVICES.map((svc) => (
              <option key={svc.slug} value={svc.slug}>{svc[locale].name}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="awp-message" className="block text-xs font-bold text-[#0D1F45] uppercase">
          {f.messageLabel} *
        </label>
        <textarea id="awp-message" name="message" rows={4} required value={message} onChange={(e) => setMessage(e.target.value)} placeholder={f.messagePlaceholder} className={inputClass} />
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#2859A5] px-6 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#1E4484] disabled:opacity-60 cursor-pointer"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>{f.submittingLabel}</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>{f.submitLabel}</span>
            </>
          )}
        </button>

        <a
          href={getWhatsAppUrl(whatsappSummary)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-[#1B7D33]/30 bg-[#2CB34A]/10 px-5 py-2.5 text-sm font-semibold text-[#16652A] hover:bg-[#2CB34A]/20"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>{f.whatsappDirectLabel}</span>
        </a>
      </div>

      <p className="mt-3 text-xs text-slate-500">{f.privacyNote}</p>
    </form>
  );
}
