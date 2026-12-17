"use client";

import { useEffect } from "react";
import { Formik } from "formik";
import * as Yup from "yup";

import {
  isValidEnquiryPhoneNumber,
  PhoneNumberInput,
  toEnquiryPhoneNumber,
} from "@/components/ui/PhoneNumberInput";
import { VisitCalendar } from "@/components/ui/VisitCalendar";
import { images } from "@/constants/images";
import { siteVisitSlots } from "@/data/home";

interface SiteVisitDialogProps {
  open: boolean;
  onClose: () => void;
  onSuccess: (title: string, description: string) => void;
}

interface VisitValues {
  name: string;
  email: string;
  phone: string;
  date: Date | null;
  slot: string;
}

const visitSchema = Yup.object({
  name: Yup.string().trim().min(2, "Name required").required("Name required"),
  email: Yup.string().trim().email("Invalid email").required("Invalid email"),
  phone: Yup.string()
    .trim()
    .required("Phone required")
    .test("phone", "Enter a valid phone number", (value) =>
      isValidEnquiryPhoneNumber(value ?? ""),
    ),
  date: Yup.date().typeError("Select a date").required("Select a date"),
  slot: Yup.string().required("Select a time slot"),
});

export function SiteVisitDialog({ open, onClose, onSuccess }: SiteVisitDialogProps) {

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 py-8">
      <button
        aria-label="Close"
        onClick={onClose}
        className="absolute inset-0 bg-charcoal/85 backdrop-blur-md"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="visit-title"
        className="relative grid max-h-full w-full max-w-5xl animate-[scale-in_0.6s_cubic-bezier(0.2,0.8,0.2,1)] grid-cols-1 overflow-y-auto border border-border bg-charcoal/95 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.6)] md:grid-cols-2"
      >
        <div className="relative hidden min-h-[640px] overflow-hidden md:block">
          <img
            src={images.villaExterior}
            alt=""
            aria-hidden
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-photo-shade/80 via-photo-shade/10 to-transparent" />
          <div
            className="absolute bottom-0 left-0 p-10"
            style={{ textShadow: "0 2px 18px rgba(0,0,0,0.7)" }}
          >
            <div className="text-[10px] tracking-luxury text-photo-accent uppercase">
              On-Site Visit
            </div>
            <div className="mt-3 font-serif text-3xl font-light text-photo-text italic">
              Walk the Reserve,
            </div>
            <div className="font-serif text-3xl font-light text-photo-text">At Your Own Pace</div>
          </div>
        </div>

        <div className="relative bg-warm-light p-8 text-stone md:p-12">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute top-5 right-5 text-2xl leading-none font-light text-stone transition-colors hover:text-bronze"
          >
            ×
          </button>
          <div className="text-sm tracking-[0.22em] text-bronze uppercase">Book a Site Visit</div>
          <h3
            id="visit-title"
            className="mt-3 font-serif text-2xl leading-tight font-light text-stone md:text-3xl"
          >
            Choose a date
            <br />
            <span className="italic">& a time.</span>
          </h3>

          <Formik<VisitValues>
            initialValues={{ name: "", email: "", phone: "", date: null, slot: "" }}
            validationSchema={visitSchema}
            onSubmit={(values) => {
              const chosen = values.date as Date;
              console.log({
                name: values.name.trim(),
                email: values.email.trim(),
                phone: toEnquiryPhoneNumber(values.phone),
                date: chosen.toLocaleDateString("en-CA"),
                slot: values.slot,
              });
              onSuccess(
                "Your site visit is confirmed.",
                `${chosen.toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long" })} · ${values.slot}`,
              );
              onClose();
            }}
          >
            {({
              values,
              errors,
              touched,
              handleChange,
              handleBlur,
              handleSubmit,
              setFieldValue,
              setFieldTouched,
            }) => (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                {(
                  [
                    { name: "name", label: "Name", type: "text", autoComplete: "name" },
                    { name: "email", label: "Email", type: "email", autoComplete: "email" },
                    { name: "phone", label: "Phone", type: "tel", autoComplete: "tel" },
                  ] as const
                ).map((field) => (
                  <div key={field.name}>
                    <label
                      className="block text-[10px] tracking-luxury text-stone uppercase"
                      htmlFor={`visit-${field.name}`}
                    >
                      {field.label}
                    </label>
                    {field.name === "phone" ? (
                      <PhoneNumberInput
                        id={`visit-${field.name}`}
                        name={field.name}
                        value={values.phone}
                        hasError={Boolean(touched.phone && errors.phone)}
                        compact
                        className="mt-1.5"
                        onChange={(phone) => {
                          void setFieldValue("phone", phone);
                        }}
                        onBlur={() => {
                          void setFieldTouched("phone", true);
                        }}
                      />
                    ) : (
                      <input
                        id={`visit-${field.name}`}
                        name={field.name}
                        type={field.type}
                        autoComplete={field.autoComplete}
                        maxLength={160}
                        value={values[field.name]}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className="mt-1.5 w-full border-0 border-b border-stone/55 bg-warm-light/70 py-1.5 font-serif text-base text-stone transition-colors focus:border-bronze focus:bg-warm-light focus:outline-none"
                      />
                    )}
                    {touched[field.name] && errors[field.name] ? (
                      <div className="mt-1 text-sm font-medium text-destructive">
                        {errors[field.name]}
                      </div>
                    ) : null}
                  </div>
                ))}

                <div>
                  <div className="mb-2 text-[10px] tracking-luxury text-stone uppercase">
                    Select Date
                  </div>
                  <div className="inline-block border border-stone/25 bg-charcoal/70 p-2 shadow-[0_12px_28px_-24px_rgba(0,0,0,0.55)]">
                    <VisitCalendar
                      selected={values.date ?? undefined}
                      onSelect={(next) => {
                        void setFieldValue("date", next);
                      }}
                      minDate={today}
                    />
                  </div>
                  {touched.date && errors.date ? (
                    <div className="mt-1 text-sm font-medium text-destructive">{errors.date}</div>
                  ) : null}
                </div>

                <div>
                  <div className="mb-2 text-[10px] tracking-luxury text-stone uppercase">Time Slot</div>
                  <div className="grid grid-cols-3 gap-2">
                    {siteVisitSlots.map((time) => (
                      <button
                        key={time}
                        type="button"
                        onClick={() => {
                          void setFieldValue("slot", time);
                        }}
                        className={`border py-2 text-[11px] uppercase transition-colors ${
                          values.slot === time
                            ? "border-bronze bg-bronze/10 text-bronze"
                            : "border-stone/35 text-stone hover:border-bronze/70 hover:text-bronze"
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                  {touched.slot && errors.slot ? (
                    <div className="mt-1 text-sm font-medium text-destructive">{errors.slot}</div>
                  ) : null}
                </div>

                <button
                  type="submit"
                  className="group mt-4 flex w-full items-center justify-between bg-stone px-6 py-4 text-warm-light shadow-[0_14px_34px_-18px_rgba(0,0,0,0.65)] transition-colors hover:bg-bronze disabled:opacity-60"
                >
                  <span className="font-serif text-base tracking-wide">Confirm Visit</span>
                  <span className="text-lg transition-transform group-hover:translate-x-1">→</span>
                </button>
              </form>
            )}
          </Formik>
        </div>
      </div>
    </div>
  );
}
