import { z } from "zod";
import { consultationTypes, slots } from "@/data/site";

export const bookingSchema = z.object({
  name: z.string().trim().min(2, "Enter the patient's name.").max(80, "Name is too long."),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9 ()-]{7,20}$/, "Enter a valid phone number, digits only."),
  consultation: z.enum(consultationTypes as [string, ...string[]], { errorMap: () => ({ message: "Choose a consultation type." }) }),
  date: z
    .string()
    .min(1, "Choose a preferred date.")
    .refine((d) => new Date(d + "T00:00:00") >= new Date(new Date().toDateString()), "Choose today or a future date.")
    .refine((d) => new Date(d + "T00:00:00").getDay() !== 0, "The clinic is closed on Sundays."),
  time: z.enum(slots as [string, ...string[]], { errorMap: () => ({ message: "Choose a time range." }) }),
  message: z.string().trim().max(200, "Keep the note under 200 characters.").optional(),
});

export type BookingValues = z.infer<typeof bookingSchema>;
