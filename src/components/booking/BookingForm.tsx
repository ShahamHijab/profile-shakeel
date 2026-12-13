"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { bookingSchema, type BookingValues } from "@/lib/validation";
import { buildWhatsAppUrl, isValidWhatsAppNumber } from "@/lib/whatsapp";
import { site, slots, consultationTypes } from "@/data/site";

const field = "mt-1 w-full border border-obsidian/30 bg-white/70 px-3 py-2 text-obsidian";
const err = "mt-1 text-sm text-cardinal";

export default function BookingForm() {
  const [status, setStatus] = useState<"idle" | "opened" | "config">("idle");
  const { register, handleSubmit, formState: { errors } } = useForm<BookingValues>({ resolver: zodResolver(bookingSchema) });
  const today = new Date().toISOString().slice(0, 10);

  function onSubmit(v: BookingValues) {
    if (!isValidWhatsAppNumber(site.whatsapp)) return setStatus("config");
    const url = buildWhatsAppUrl(site.whatsapp, [
      `Hello ${site.name},`,
      "",
      "I would like to request an appointment.",
      `Patient: ${v.name}`,
      `Consultation: ${v.consultation}`,
      `Clinic: ${site.clinic.name}`,
      `Preferred date: ${v.date}`,
      `Preferred time: ${v.time}`,
      `Contact: ${v.phone}`,
      ...(v.message ? [`Note: ${v.message}`] : []),
      "",
      "Please let me know your availability.",
    ]);
    window.open(url, "_blank", "noopener,noreferrer");
    setStatus("opened");
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="on-bone grid max-w-xl gap-5 text-obsidian">
      <p className="border-l-2 border-cardinal pl-3 text-sm">
        Please do not enter symptoms, test results or other private medical details. For an emergency, call your local emergency service.
      </p>
      <div>
        <label htmlFor="name">Patient name</label>
        <input id="name" className={field} autoComplete="name" aria-invalid={!!errors.name} {...register("name")} />
        {errors.name && <p className={err} role="alert">{errors.name.message}</p>}
      </div>
      <div>
        <label htmlFor="phone">Contact number</label>
        <input id="phone" type="tel" className={field} autoComplete="tel" aria-invalid={!!errors.phone} {...register("phone")} />
        {errors.phone && <p className={err} role="alert">{errors.phone.message}</p>}
      </div>
      <div>
        <label htmlFor="consultation">Consultation type</label>
        <select id="consultation" className={field} defaultValue="" {...register("consultation")}>
          <option value="" disabled>Choose one</option>
          {consultationTypes.map((c) => <option key={c}>{c}</option>)}
        </select>
        {errors.consultation && <p className={err} role="alert">{errors.consultation.message}</p>}
      </div>
      <p className="text-sm">Clinic: <strong>{site.clinic.name}</strong>, {site.clinic.hours[0].days}, {site.clinic.hours[0].time}</p>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="date">Preferred date</label>
          <input id="date" type="date" min={today} className={field} aria-invalid={!!errors.date} {...register("date")} />
          {errors.date && <p className={err} role="alert">{errors.date.message}</p>}
        </div>
        <div>
          <label htmlFor="time">Preferred time</label>
          <select id="time" className={field} defaultValue="" {...register("time")}>
            <option value="" disabled>Choose one</option>
            {slots.map((s) => <option key={s}>{s}</option>)}
          </select>
          {errors.time && <p className={err} role="alert">{errors.time.message}</p>}
        </div>
      </div>
      <div>
        <label htmlFor="message">Short note (optional)</label>
        <textarea id="message" rows={3} className={field} {...register("message")} />
        {errors.message && <p className={err} role="alert">{errors.message.message}</p>}
      </div>
      <button type="submit" className="bg-cardinal px-6 py-3 text-bone hover:bg-[#7a2434]">Open WhatsApp</button>

      <div aria-live="polite">
        {status === "opened" && (
          <p className="border border-obsidian/30 p-3">WhatsApp is opening with your appointment request. Review the message and press Send to contact the clinic. The appointment is not confirmed until the clinic replies.</p>
        )}
        {status === "config" && (
          <p className="border border-cardinal p-3 text-cardinal" role="alert">
            Online requests are not set up yet because the clinic WhatsApp number has not been configured.
            {site.clinic.phone ? ` Please call ${site.clinic.phone}.` : " Please visit the clinic during opening hours."}
          </p>
        )}
      </div>
    </form>
  );
}
