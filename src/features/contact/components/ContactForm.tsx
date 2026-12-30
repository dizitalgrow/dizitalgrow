"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { sendGAEvent } from "@/components/analytics/GoogleAnalytics";
import { sendEmailEnquiry } from "@/lib/emailjs";
import { BUSINESS_PROFILE } from "@/lib/seo/business";
import { whatsappUrl } from "@/lib/whatsapp";
import { submitContactEnquiry } from "../actions";
import { suggestedNeed } from "../need";
import { contactSchema, type ContactFormData, GOAL_OPTIONS, BUDGET_OPTIONS } from "../schemas";

/** The enquiry as a WhatsApp message, for when the form can't send it. */
function asMessage(data: ContactFormData) {
  return [
    `Hi DizitalGrow, I'm ${data.name}.`,
    `I need: ${data.goal}`,
    data.businessOrOrg && `Business: ${data.businessOrOrg}`,
    data.description,
  ]
    .filter(Boolean)
    .join("\n");
}

/** Project enquiry form. It only says "sent" once the email has really gone out. */
export function ContactForm() {
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [unsent, setUnsent] = useState<ContactFormData | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    getValues,
    setValue,
    formState: { errors, isSubmitting },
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

  // Preselect what the visitor was reading about. They can change it.
  useEffect(() => {
    const need = suggestedNeed(window.location.search);
    if (need && !getValues("goal")) setValue("goal", need);
  }, [getValues, setValue]);

  const onSubmit = async (data: ContactFormData) => {
    setUnsent(null);
    try {
      const checked = await submitContactEnquiry(data);
      if (!checked.success) throw new Error(checked.message);
      await sendEmailEnquiry({ ...data, description: data.description || "No message given" });
    } catch (error) {
      console.error("[Contact form] The enquiry was not sent.", error);
      setUnsent(data);
      return;
    }
    sendGAEvent("generate_lead", { method: "form", need: data.goal });
    setSentTo(data.name.trim().split(/\s+/)[0]);
    reset();
  };

  if (sentTo) {
    return (
      <div className="sent stack g2" role="status">
        <h2 style={{ fontSize: 28 }}>Thanks, {sentTo}. We got your message.</h2>
        <p style={{ color: "#0A0A0A" }}>
          We reply within one business day. If it&apos;s urgent, message us on WhatsApp at {BUSINESS_PROFILE.telephoneDisplay}.
        </p>
        <button type="button" className="btn sm" onClick={() => setSentTo(null)} style={{ width: "fit-content" }}>
          Send another enquiry
        </button>
      </div>
    );
  }

  /** Links a field to its error, for screen readers. */
  const describe = (name: keyof ContactFormData) => ({
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });
  const err = (name: keyof ContactFormData) =>
    errors[name]?.message ? (
      <span className="err" id={`${name}-error`} role="alert">
        {errors[name].message}
      </span>
    ) : null;

  return (
    <form className="stack g3" aria-label="Project enquiry" noValidate onSubmit={handleSubmit(onSubmit)}>
      <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
        <label htmlFor="websiteHoneypot">Leave this empty</label>
        <input id="websiteHoneypot" type="text" tabIndex={-1} autoComplete="off" {...register("websiteHoneypot")} />
      </div>

      <fieldset className="field picks" aria-describedby={errors.goal ? "goal-error" : undefined}>
        <legend>What do you need?</legend>
        <div>
          {GOAL_OPTIONS.map((option) => (
            <label key={option}>
              <input type="radio" value={option} {...register("goal")} />
              <span>{option}</span>
            </label>
          ))}
        </div>
        {err("goal")}
      </fieldset>

      <div className="field">
        <label htmlFor="c-name">Your name</label>
        <input id="c-name" autoComplete="name" {...describe("name")} {...register("name")} />
        {err("name")}
      </div>
      <div className="form-pair">
        <div className="field">
          <label htmlFor="c-ph">Phone or WhatsApp</label>
          <input id="c-ph" type="tel" autoComplete="tel" {...describe("phoneOrWhatsApp")} {...register("phoneOrWhatsApp")} />
          {err("phoneOrWhatsApp")}
        </div>
        <div className="field">
          <label htmlFor="c-mail">Email</label>
          <input id="c-mail" type="email" autoComplete="email" {...describe("email")} {...register("email")} />
          {err("email")}
        </div>
      </div>

      <div className="field">
        <label htmlFor="c-msg">Anything we should know? (optional)</label>
        <textarea
          id="c-msg"
          placeholder="What you sell, your website or Instagram link, any deadline"
          {...describe("description")}
          {...register("description")}
        />
        {err("description")}
      </div>

      <details className="more-f">
        <summary>Add business name and budget (optional)</summary>
        <div className="form-pair">
          <div className="field">
            <label htmlFor="c-biz">Business name</label>
            <input id="c-biz" autoComplete="organization" {...register("businessOrOrg")} />
          </div>
          <div className="field">
            <label htmlFor="c-bud">Budget</label>
            <select id="c-bud" {...register("budget")}>
              {BUDGET_OPTIONS.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </div>
        </div>
      </details>

      <div className="stack g1">
        <label className="agree" htmlFor="c-agree">
          <input id="c-agree" type="checkbox" {...describe("privacyConsent")} {...register("privacyConsent")} />
          <span>
            DizitalGrow may use these details to reply about my project. <Link href="/privacy-policy">Privacy policy</Link>
          </span>
        </label>
        {err("privacyConsent")}
      </div>

      {unsent && (
        <div className="unsent stack g2" role="alert">
          <p>
            <b>Your enquiry was not sent.</b> Nothing you typed is lost. Send it on WhatsApp instead, or email{" "}
            <a href={`mailto:${BUSINESS_PROFILE.email}`}>{BUSINESS_PROFILE.email}</a>.
          </p>
          <a className="btn p" href={whatsappUrl(asMessage(unsent))} target="_blank" rel="noopener noreferrer">
            Send it on WhatsApp
          </a>
        </div>
      )}

      <button type="submit" className="btn p lg" disabled={isSubmitting}>
        {isSubmitting ? "Sending…" : unsent ? "Try again" : "Send enquiry"}
      </button>
      <p className="muted" style={{ fontSize: 15 }}>
        Free first call. We reply within one business day.
      </p>
    </form>
  );
}
