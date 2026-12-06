"use client";

import Link from "@/components/ui/site-link";
import { ArrowUpRight, Check } from "lucide-react";
import { useSyncExternalStore, useState, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  budgets,
  inquirySchema,
  propertyTypes,
  timelines,
  type Inquiry,
  type InquiryInput,
} from "@/lib/inquiry";

const subscribe = () => () => {};

function Field({
  name,
  label,
  error,
  required,
  children,
}: {
  name: keyof InquiryInput;
  label: string;
  error?: string;
  required?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="form-field">
      <label htmlFor={name}>
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </label>
      {children}
      {error && (
        <p className="field-error" id={`${name}-error`}>
          {error}
        </p>
      )}
    </div>
  );
}

export function InquiryForm() {
  const hydrated = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const [checked, setChecked] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<InquiryInput, unknown, Inquiry>({
    resolver: zodResolver(inquirySchema),
    mode: "onSubmit",
  });

  function field(name: keyof InquiryInput) {
    const invalid = !!errors[name];
    return {
      ...register(name),
      id: name,
      "aria-invalid": invalid || undefined,
      "aria-describedby": invalid ? `${name}-error` : undefined,
    };
  }

  return (
    <form
      className="inquiry-form"
      method="post"
      noValidate
      onChange={() => {
        if (checked) setChecked(false);
      }}
      onSubmit={handleSubmit(() => setChecked(true))}
    >
      <h2>Opowiedz o projekcie</h2>
      <p className="form-intro">Pola oznaczone gwiazdką są wymagane. Wpisz dane przykładowe.</p>
      <fieldset disabled={!hydrated}>
        <legend className="sr-only">Szczegóły zapytania projektowego</legend>
        <div className="form-grid">
          <Field name="name" label="Imię i nazwisko" required error={errors.name?.message}>
            <input {...field("name")} autoComplete="name" maxLength={100} required />
          </Field>
          <Field name="email" label="E-mail" required error={errors.email?.message}>
            <input {...field("email")} type="email" autoComplete="email" maxLength={254} required />
          </Field>
          <Field name="phone" label="Telefon" error={errors.phone?.message}>
            <input {...field("phone")} type="tel" autoComplete="tel" maxLength={32} />
          </Field>
          <Field
            name="property"
            label="Rodzaj nieruchomości"
            required
            error={errors.property?.message}
          >
            <select {...field("property")} defaultValue="" required>
              <option value="" disabled>
                Wybierz rodzaj
              </option>
              {propertyTypes.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </Field>
          <Field
            name="location"
            label="Lokalizacja inwestycji"
            required
            error={errors.location?.message}
          >
            <input {...field("location")} maxLength={120} required />
          </Field>
          <Field name="area" label="Powierzchnia w m²" required error={errors.area?.message}>
            <input {...field("area")} inputMode="decimal" maxLength={10} required />
          </Field>
          <Field name="budget" label="Orientacyjny budżet" error={errors.budget?.message}>
            <select {...field("budget")} defaultValue="">
              <option value="">Wybierz przedział</option>
              {budgets.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </Field>
          <Field
            name="timeline"
            label="Planowany termin rozpoczęcia"
            error={errors.timeline?.message}
          >
            <select {...field("timeline")} defaultValue="">
              <option value="">Wybierz termin</option>
              {timelines.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </Field>
        </div>
        <Field name="message" label="Wiadomość" required error={errors.message?.message}>
          <textarea {...field("message")} rows={5} maxLength={2500} required />
        </Field>
        <p className="form-privacy">
          Informacje o przetwarzaniu danych znajdziesz w{" "}
          <Link href="/polityka-prywatnosci/">polityce prywatności</Link>.
        </p>
        <button type="submit" className="action action--solid">
          Sprawdź zapytanie <ArrowUpRight aria-hidden="true" size={17} strokeWidth={1.6} />
        </button>
      </fieldset>
      <noscript>
        <p>Formularz demonstracyjny wymaga włączonego JavaScriptu.</p>
      </noscript>
      <div role="status" className={checked ? "form-success" : undefined}>
        {checked && (
          <>
            <Check aria-hidden="true" size={19} />
            <p>
              Dane przeszły walidację w przeglądarce. Formularz działa w trybie demonstracyjnym i
              nie przesyła danych.
            </p>
          </>
        )}
      </div>
    </form>
  );
}
