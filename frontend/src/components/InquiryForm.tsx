"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { submitInquiry } from "@/lib/api";
import type { InquiryPayload } from "@/types/frc";

interface InquiryFormProps {
  defaultService?: InquiryPayload["service_type"];
  propertySlug?: string;
  propertyTitle?: string;
  compact?: boolean;
}

export function InquiryForm({
  defaultService = "Jannat Tower 1 & 2 Booking",
  propertySlug,
  propertyTitle,
  compact = false,
}: InquiryFormProps) {
  const [form, setForm] = useState<InquiryPayload>({
    full_name: "",
    email: "",
    phone: "",
    service_type: defaultService,
    property_slug: propertySlug,
    preferred_date: "",
    budget_range: "",
    message: propertyTitle
      ? `I would like to schedule a private viewing and receive complete legal/payment details for ${propertyTitle}.`
      : "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const { record } = await submitInquiry(form);
      setSubmittedRef(`FRC-${String(record.id).slice(-4).padStart(4, "0")}`);
      setForm((prev) => ({
        ...prev,
        full_name: "",
        email: "",
        phone: "",
        preferred_date: "",
        budget_range: "",
        message: propertyTitle
          ? `I would like to schedule a private viewing for ${propertyTitle}.`
          : "",
      }));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to submit request.");
    } finally {
      setSubmitting(false);
    }
  }

  if (submittedRef) {
    return (
      <div className="glass-panel rounded-3xl p-8 text-center space-y-4">
        <div className="h-14 w-14 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-300 mx-auto">
          <CheckCircle2 className="w-7 h-7" />
        </div>
        <h3 className="font-[family-name:var(--font-cormorant)] text-3xl font-bold text-[#f7f4eb]">
          Consultation Confirmed
        </h3>
        <p className="text-sm text-[#d8d2c3] max-w-md mx-auto">
          Thank you for contacting <strong className="text-[#e8cf94]">Faizan Real Estate &amp; Construction</strong>.
          Your dossier reference is <span className="font-mono text-[#e8cf94]">{submittedRef}</span>. A senior
          advisor will reach out within 2 business hours.
        </p>
        <button
          type="button"
          onClick={() => setSubmittedRef(null)}
          className="btn-glass px-5 py-2.5 rounded-xl text-xs uppercase tracking-wider"
        >
          Send Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className={`grid grid-cols-1 ${compact ? "" : "sm:grid-cols-2"} gap-4`}>
        <div className="space-y-1.5">
          <label htmlFor="inq-name" className="text-xs font-semibold text-[#e8cf94] block">
            Full Name *
          </label>
          <input
            id="inq-name"
            type="text"
            required
            minLength={2}
            value={form.full_name}
            onChange={(e) => setForm({ ...form, full_name: e.target.value })}
            placeholder="e.g. Tariq Mahmood"
            className="glass-input w-full px-4 py-3 rounded-xl text-sm"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="inq-phone" className="text-xs font-semibold text-[#e8cf94] block">
            Phone / WhatsApp *
          </label>
          <input
            id="inq-phone"
            type="tel"
            required
            minLength={7}
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="+92 300 1234567"
            className="glass-input w-full px-4 py-3 rounded-xl text-sm"
          />
        </div>
      </div>

      <div className={`grid grid-cols-1 ${compact ? "" : "sm:grid-cols-2"} gap-4`}>
        <div className="space-y-1.5">
          <label htmlFor="inq-email" className="text-xs font-semibold text-[#e8cf94] block">
            Email Address *
          </label>
          <input
            id="inq-email"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="name@example.com"
            className="glass-input w-full px-4 py-3 rounded-xl text-sm"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="inq-service" className="text-xs font-semibold text-[#e8cf94] block">
            Division / Inquiry Type
          </label>
          <select
            id="inq-service"
            value={form.service_type}
            onChange={(e) =>
              setForm({
                ...form,
                service_type: e.target.value as InquiryPayload["service_type"],
              })
            }
            className="glass-input w-full px-4 py-3 rounded-xl text-sm"
          >
            <option value="Jannat Tower 1 & 2 Booking">Jannat Tower 1 &amp; 2 Booking (NTR1)</option>
            <option value="Property Sale / Purchase">Sale / Purchase (Plot, Flat, House, Shop)</option>
            <option value="Property Rent / Lease">Rent / Lease (Karachi)</option>
            <option value="Site Visit Request">Site Visit Request</option>
            <option value="Custom Home Construction">Custom House / Bungalow Construction</option>
            <option value="Commercial Development">Commercial Construction</option>
            <option value="Investment Advisory">Karachi Investment Advisory</option>
          </select>
        </div>
      </div>

      {!compact && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label htmlFor="inq-date" className="text-xs font-semibold text-[#e8cf94] block">
              Preferred Visit / Call Date
            </label>
            <input
              id="inq-date"
              type="date"
              value={form.preferred_date || ""}
              onChange={(e) => setForm({ ...form, preferred_date: e.target.value })}
              className="glass-input w-full px-4 py-3 rounded-xl text-sm"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="inq-budget" className="text-xs font-semibold text-[#e8cf94] block">
              Estimated Budget Range
            </label>
            <select
              id="inq-budget"
              value={form.budget_range || ""}
              onChange={(e) => setForm({ ...form, budget_range: e.target.value })}
              className="glass-input w-full px-4 py-3 rounded-xl text-sm"
            >
              <option value="">Select Range (Optional)</option>
              <option value="PKR 2 Cr - 5 Cr">PKR 2 Cr – 5 Cr</option>
              <option value="PKR 5 Cr - 12 Cr">PKR 5 Cr – 12 Cr</option>
              <option value="PKR 12 Cr - 25 Cr">PKR 12 Cr – 25 Cr</option>
              <option value="PKR 25 Cr+">PKR 25 Cr+</option>
            </select>
          </div>
        </div>
      )}

      <div className="space-y-1.5">
        <label htmlFor="inq-message" className="text-xs font-semibold text-[#e8cf94] block">
          Project or Property Requirements *
        </label>
        <textarea
          id="inq-message"
          rows={compact ? 3 : 4}
          required
          minLength={10}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Tell us about your desired location, plot size, construction scope, or investment goals..."
          className="glass-input w-full px-4 py-3 rounded-xl text-sm resize-none"
        />
      </div>

      {error && (
        <p className="text-xs text-rose-300 bg-rose-500/15 border border-rose-400/30 rounded-xl px-3.5 py-2.5">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="btn-gold w-full py-3.5 rounded-2xl text-xs uppercase tracking-wider flex items-center justify-center gap-2 disabled:opacity-60"
      >
        {submitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Submitting Dossier...
          </>
        ) : (
          <>
            <Send className="w-4 h-4" />
            {propertyTitle ? "Request Viewing & Dossier" : "Submit Consultation Request"}
          </>
        )}
      </button>
    </form>
  );
}
