"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactSchema, type ContactFormData, GOAL_OPTIONS, BUDGET_OPTIONS } from "../schemas";
import { submitContactEnquiry } from "../actions";
import { sendEmailEnquiry, isEmailJSConfigured } from "@/lib/emailjs";
import { VERIFIED_EMAIL } from "@/constants/navigation";
import { BUSINESS_PROFILE } from "@/lib/seo/business";

/** Project enquiry form: validated in the browser, sent by EmailJS and the server action. */
export function ContactForm() {
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, submitCount },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      phoneOrWhatsApp: "",
      businessOrOrg: "",
      goal: "",
      description: "",
      budget: BUDGET_OPTIONS[0],
      privacyConsent: false,
      websiteHoneypot: "",
    },
  });

  const hasErrors = submitCount > 0 && Object.keys(errors).length > 0;

  const onSubmit = async (data: ContactFormData) => {
    setServerError(null);
    if (data.websiteHoneypot) {
      setServerError("Spam submission detected.");
      return;
    }

    try {
      if (isEmailJSConfigured()) {
        await sendEmailEnquiry({
          name: data.name,
          email: data.email,
          phoneOrWhatsApp: data.phoneOrWhatsApp,
          businessOrOrg: data.businessOrOrg,
          goal: data.goal,
          description: data.description,
          budget: data.budget,
        });
      }

      const serverResult = await submitContactEnquiry(data);
      if (!serverResult.success) {
        throw new Error(serverResult.message || "Failed to process enquiry.");
      }

      setSentTo(data.name.trim().split(/\s+/)[0] || "there");
      reset();
    } catch (err: unknown) {
      console.error("[Contact Form Error]", err);
      setServerError(
        err instanceof Error
          ? err.message
          : `We could not send your enquiry. Please email us at ${VERIFIED_EMAIL}.`
      );
    }
  };

  if (sentTo) {
    return (
      <div className="sent stack g2" role="status">
        <h2 className="no-label" style={{ fontSize: 28 }}>
          Thanks, {sentTo}. We got your message.
        </h2>
        <p style={{ color: "#0A0A0A" }}>
          We reply within one business day. If it&apos;s urgent, message us on WhatsApp at {BUSINESS_PROFILE.telephoneDisplay}.
        </p>
        <button type="button" className="btn sm" onClick={() => setSentTo(null)} style={{ width: "fit-content" }}>
          Send another enquiry
        </button>
      </div>
    );
  }

  const err = (message?: string) => (message ? <span className="err">{message}</span> : null);

  return (
    <form className="stack g3" aria-label="Project enquiry" noValidate onSubmit={handleSubmit(onSubmit)}>
      <h2 className="no-label" style={{ fontSize: 28 }}>
        Project enquiry
      </h2>
      {hasErrors && (
        <p className="err" role="alert">
          Please fix the fields marked below.
        </p>
      )}
      {serverError && (
        <p className="err" role="alert">
          {serverError}
        </p>
      )}

      <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
        <label htmlFor="websiteHoneypot">Leave this empty</label>
        <input id="websiteHoneypot" type="text" tabIndex={-1} autoComplete="off" {...register("websiteHoneypot")} />
      </div>

      <div className="grid2" style={{ gap: 16 }}>
        <div className="field">
          <label htmlFor="c-name">Your name *</label>
          <input id="c-name" autoComplete="name" aria-invalid={Boolean(errors.name)} {...register("name")} />
          {err(errors.name?.message)}
        </div>
        <div className="field">
          <label htmlFor="c-mail">Email *</label>
          <input id="c-mail" type="email" autoComplete="email" aria-invalid={Boolean(errors.email)} {...register("email")} />
          {err(errors.email?.message)}
        </div>
        <div className="field">
          <label htmlFor="c-ph">Phone or WhatsApp *</label>
          <input
            id="c-ph"
            type="tel"
            autoComplete="tel"
            aria-invalid={Boolean(errors.phoneOrWhatsApp)}
            {...register("phoneOrWhatsApp")}
          />
          {err(errors.phoneOrWhatsApp?.message)}
        </div>
        <div className="field">
          <label htmlFor="c-biz">Business name</label>
          <input id="c-biz" autoComplete="organization" {...register("businessOrOrg")} />
        </div>
      </div>

      <div className="field">
        <label htmlFor="c-goal">What do you need? *</label>
        <select id="c-goal" aria-invalid={Boolean(errors.goal)} {...register("goal")}>
          <option value="">Choose one</option>
          {GOAL_OPTIONS.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
        {err(errors.goal?.message)}
      </div>

      <div className="field">
        <label htmlFor="c-msg">Tell us a little more *</label>
        <textarea
          id="c-msg"
          placeholder="What do you sell, and what should the project achieve?"
          aria-invalid={Boolean(errors.description)}
          {...register("description")}
        />
        {err(errors.description?.message)}
      </div>

      <div className="field">
        <label htmlFor="c-bud">Budget (optional)</label>
        <select id="c-bud" {...register("budget")}>
          {BUDGET_OPTIONS.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      </div>

      <label
        htmlFor="c-agree"
        className="row g2"
        style={{ flexWrap: "nowrap", alignItems: "flex-start", fontSize: 14, color: "#555555" }}
      >
        <input
          id="c-agree"
          type="checkbox"
          style={{ width: 20, height: 20, marginTop: 2, accentColor: "#0A0A0A", flex: "none" }}
          {...register("privacyConsent")}
        />
        <span>
          I agree that DizitalGrow may use these details to reply about my project, as described in the{" "}
          <Link href="/privacy-policy">Privacy Policy</Link>.
        </span>
      </label>
      {err(errors.privacyConsent?.message)}

      <button type="submit" className="btn p" style={{ width: "100%" }} disabled={isSubmitting}>
        {isSubmitting ? "Sending…" : "Send enquiry →"}
      </button>
      <p className="mono muted" style={{ textAlign: "center" }}>
        Spam-protected · Reply within 1 business day
      </p>
    </form>
  );
}
