"use client";

import { useEffect } from "react";
import { Formik } from "formik";
import * as Yup from "yup";

import {
  isValidEnquiryPhoneNumber,
  PhoneNumberInput,
  toEnquiryPhoneNumber,
} from "@/components/ui/PhoneNumberInput";
import { images } from "@/constants/images";

interface ShowcaseDialogProps {
  open: boolean;
  onClose: () => void;
  onSuccess: (title: string, description: string) => void;
}

interface ShowcaseValues {
  name: string;
  email: string;
  phone: string;
  time: string;
  walkthrough: boolean;
}

const fields = [
  { name: "name", label: "Name", type: "text", autoComplete: "name" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  { name: "phone", label: "Phone", type: "tel", autoComplete: "tel" },
  { name: "time", label: "Preferred Time (optional)", type: "text", autoComplete: "off" },
] as const;

const showcaseSchema = Yup.object({
  name: Yup.string().trim().min(2, "Name required").required("Name required"),
  email: Yup.string().trim().email("Invalid email").required("Invalid email"),
  phone: Yup.string()
    .trim()
    .required("Phone required")
    .test("phone", "Enter a valid phone number", (value) =>
      isValidEnquiryPhoneNumber(value ?? ""),
    ),
  time: Yup.string().trim(),
  walkthrough: Yup.boolean().required(),
});

export function ShowcaseDialog({ open, onClose, onSuccess }: ShowcaseDialogProps) {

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

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
      <button
        aria-label="Close"
        onClick={onClose}
        className="absolute inset-0 bg-charcoal/85 backdrop-blur-md"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="showcase-title"
        className="relative grid max-h-[calc(100dvh-2rem)] w-full max-w-5xl animate-[scale-in_0.6s_cubic-bezier(0.2,0.8,0.2,1)] grid-cols-1 overflow-y-auto border border-border bg-charcoal/95 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.6)] md:grid-cols-2"
      >
        <div className="relative hidden min-h-[560px] overflow-hidden md:block">
          <img
            src={images.villaExterior}
            alt=""
            aria-hidden
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
        <div className="relative bg-warm-light p-6 text-stone md:p-14">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute top-5 right-5 text-2xl leading-none font-light text-stone transition-colors hover:text-bronze"
          >
            ×
          </button>
          <div className="text-sm tracking-[0.22em] text-bronze uppercase">Private Showcase</div>
          <h3
            id="showcase-title"
            className="mt-4 font-serif text-3xl leading-tight font-light text-stone md:text-4xl"
          >
            Request a
            <br />
            <span className="italic">private viewing.</span>
          </h3>
          <p className="mt-4 text-sm leading-relaxed text-body">
            Viewings and walkthroughs are arranged by appointment, in confidence.
          </p>
          <Formik<ShowcaseValues>
            initialValues={{ name: "", email: "", phone: "", time: "", walkthrough: false }}
            validationSchema={showcaseSchema}
            onSubmit={(values) => {
              console.log({
                name: values.name.trim(),
                email: values.email.trim(),
                phone: toEnquiryPhoneNumber(values.phone),
                time: values.time.trim(),
                walkthrough: values.walkthrough,
              });
              onSuccess(
                "Your invitation has been received.",
                "Our private residences team will be in touch within 24 hours.",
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
              <form onSubmit={handleSubmit} noValidate className="mt-10 space-y-7">
                {fields.map((field) => (
                  <div key={field.name}>
                    <label
                      className="block text-[10px] tracking-luxury text-stone uppercase"
                      htmlFor={`showcase-${field.name}`}
                    >
                      {field.label}
                    </label>
                    {field.name === "phone" ? (
                      <PhoneNumberInput
                        id={`showcase-${field.name}`}
                        name={field.name}
                        value={values.phone}
                        hasError={Boolean(touched.phone && errors.phone)}
                        className="mt-2"
                        onChange={(phone) => {
                          void setFieldValue("phone", phone);
                        }}
                        onBlur={() => {
                          void setFieldTouched("phone", true);
                        }}
                      />
                    ) : (
                      <input
                        id={`showcase-${field.name}`}
                        name={field.name}
                        type={field.type}
                        autoComplete={field.autoComplete}
                        maxLength={160}
                        value={values[field.name]}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className="mt-2 w-full border-0 border-b border-stone/55 bg-warm-light/70 py-2 font-serif text-lg text-stone transition-colors focus:border-bronze focus:bg-warm-light focus:outline-none"
                      />
                    )}
                    {touched[field.name] && errors[field.name] ? (
                      <div className="mt-1 text-sm font-medium text-destructive">
                        {errors[field.name]}
                      </div>
                    ) : null}
                  </div>
                ))}
                <label className="flex cursor-pointer items-center gap-3 text-[11px] text-stone">
                  <input
                    type="checkbox"
                    name="walkthrough"
                    checked={values.walkthrough}
                    onChange={handleChange}
                    className="accent-bronze"
                  />
                  <span>I would like to schedule an on-site walkthrough</span>
                </label>
                <button
                  type="submit"
                  className="group mt-4 flex w-full items-center justify-between bg-stone px-6 py-4 text-warm-light shadow-[0_14px_34px_-18px_rgba(0,0,0,0.65)] transition-colors hover:bg-bronze disabled:opacity-60"
                >
                  <span className="font-serif text-base tracking-wide">Submit Request</span>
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
