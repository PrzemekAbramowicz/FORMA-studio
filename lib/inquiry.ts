import { z } from "zod";

export const propertyTypes = [
  "Mieszkanie",
  "Dom",
  "Biuro",
  "Lokal usługowy",
  "Inna nieruchomość",
] as const;
export const budgets = [
  "Do 100 000 zł",
  "100 000–250 000 zł",
  "250 000–500 000 zł",
  "Powyżej 500 000 zł",
  "Do ustalenia",
] as const;
export const timelines = [
  "W ciągu 3 miesięcy",
  "Za 3–6 miesięcy",
  "Za ponad 6 miesięcy",
  "Do ustalenia",
] as const;

export const inquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Podaj imię i nazwisko.")
    .max(100, "Wpisz maksymalnie 100 znaków."),
  email: z
    .string()
    .trim()
    .pipe(z.email("Wpisz poprawny adres e-mail.").max(254, "Adres jest za długi.")),
  phone: z
    .string()
    .trim()
    .refine(
      (value) =>
        !value || (/^\+?[\d\s()-]+$/.test(value) && /^\d{7,15}$/.test(value.replace(/\D/g, ""))),
      "Wpisz numer telefonu zawierający od 7 do 15 cyfr.",
    ),
  property: z.enum(propertyTypes, { error: "Wybierz rodzaj nieruchomości." }),
  location: z
    .string()
    .trim()
    .min(2, "Podaj miejscowość lub dzielnicę.")
    .max(120, "Wpisz maksymalnie 120 znaków."),
  area: z
    .string()
    .trim()
    .refine(
      (value) =>
        /^\d+(?:[.,]\d{1,2})?$/.test(value) &&
        Number(value.replace(",", ".")) > 0 &&
        Number(value.replace(",", ".")) <= 100000,
      "Podaj powierzchnię większą od 0 i do 100 000 m².",
    )
    .transform((value) => Number(value.replace(",", "."))),
  budget: z.union([z.literal(""), z.enum(budgets)]),
  timeline: z.union([z.literal(""), z.enum(timelines)]),
  message: z
    .string()
    .trim()
    .min(20, "Opisz projekt w co najmniej 20 znakach.")
    .max(2500, "Wpisz maksymalnie 2500 znaków."),
});

export type InquiryInput = z.input<typeof inquirySchema>;
export type Inquiry = z.output<typeof inquirySchema>;
