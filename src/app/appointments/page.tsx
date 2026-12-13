import type { Metadata } from "next";
import BookingForm from "@/components/booking/BookingForm";

export const metadata: Metadata = { title: "Request an appointment", description: "Request a consultation through WhatsApp." };

export default function Appointments() {
  return (
    <div className="on-bone min-h-screen bg-bone px-5 pb-24 pt-32 text-obsidian sm:px-10">
      <div className="mx-auto max-w-xl">
        <h1 className="font-display text-5xl">Request an appointment</h1>
        <p className="mb-8 mt-4">Fill in the details and WhatsApp opens with your message ready. You press Send. The clinic then replies to confirm a time.</p>
        <BookingForm />
      </div>
    </div>
  );
}
