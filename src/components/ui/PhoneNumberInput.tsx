"use client";

import { useEffect, useRef } from "react";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";

import { cn } from "@/lib/utils/cn";

interface PhoneNumberInputProps {
  id: string;
  name?: string;
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  hasError?: boolean;
  compact?: boolean;
  className?: string;
}

export function PhoneNumberInput({
  id,
  name = "phone",
  value,
  onChange,
  onBlur,
  hasError = false,
  compact = false,
  className,
}: PhoneNumberInputProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const place = () => {
      const dropdown = root.querySelector<HTMLElement>(".flag-dropdown");
      const list = root.querySelector<HTMLElement>(".country-list");
      if (!dropdown || !list || !dropdown.classList.contains("open")) return;
      const anchor = dropdown.getBoundingClientRect();
      const width = 300;
      const height = 240;
      const spaceBelow = window.innerHeight - anchor.bottom;
      const top =
        spaceBelow < height && anchor.top > spaceBelow
          ? Math.max(8, anchor.top - height - 6)
          : anchor.bottom + 6;
      const left = Math.min(Math.max(8, anchor.left), window.innerWidth - width - 8);
      list.style.setProperty("position", "fixed", "important");
      list.style.setProperty("top", `${top}px`, "important");
      list.style.setProperty("left", `${left}px`, "important");
      list.style.setProperty("bottom", "auto", "important");
      list.style.setProperty("width", `${width}px`, "important");
      list.style.setProperty("max-height", `${height}px`, "important");
      list.style.setProperty("z-index", "220", "important");
      list.style.setProperty("margin", "0", "important");
    };

    const observer = new MutationObserver(place);
    observer.observe(root, {
      attributes: true,
      childList: true,
      subtree: true,
      attributeFilter: ["class"],
    });
    const onClick = () => {
      requestAnimationFrame(place);
    };
    root.addEventListener("click", onClick);
    window.addEventListener("scroll", place, true);
    window.addEventListener("resize", place);
    return () => {
      observer.disconnect();
      root.removeEventListener("click", onClick);
      window.removeEventListener("scroll", place, true);
      window.removeEventListener("resize", place);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className={cn(
        "phone-field",
        compact && "phone-field--compact",
        hasError && "phone-field--error",
        className,
      )}
    >
      <PhoneInput
        country="in"
        value={value}
        onChange={(phone) => onChange(phone)}
        onBlur={onBlur}
        enableSearch
        countryCodeEditable={false}
        inputProps={{
          id,
          name,
          autoComplete: "tel",
        }}
        containerClass="phone-field__control"
        inputClass="phone-field__input"
        buttonClass="phone-field__flag"
        dropdownClass="phone-field__list"
        searchClass="phone-field__search"
      />
    </div>
  );
}

/** Digits from react-phone-input-2, stored with a leading plus. */
export function toEnquiryPhoneNumber(value: string): string {
  const digits = value.replace(/\D/g, "");
  if (!digits) return "";
  return `+${digits}`;
}

export function isValidEnquiryPhoneNumber(value: string): boolean {
  const digits = value.replace(/\D/g, "");
  return digits.length >= 10 && digits.length <= 15;
}
