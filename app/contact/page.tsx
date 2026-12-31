import { MapPin, MessageCircle, Phone } from "lucide-react";
import ContactForm from "../ContactForm";
import { Page } from "../ui";
export const metadata = { title: "Contact | ZAPP DIGITAL", description: "Send ZAPP Digital a project enquiry or message on WhatsApp." };
export default function C() {
  return (
    <Page title="Let’s Build Something Meaningful." intro="Have a project in mind? Tell us about your business goals and let’s explore the right digital solution.">
      <div className="grid gap-12 md:grid-cols-[1fr_1.4fr]">
        <div className="space-y-6 rounded-2xl bg-[#101D35] p-8 text-[#101D35]">
          <p>Send the form, call, or message on WhatsApp.</p>
          <a href="tel:+919324161963" className="flex gap-3"><Phone /> +91 93241 61963</a>
          <a href="https://wa.me/919324161963" className="flex gap-3"><MessageCircle /> WhatsApp</a>
          <p className="flex gap-3"><MapPin /> Virar, Maharashtra, India</p>
        </div>
        <div className="rounded-2xl bg-white p-6"><ContactForm /></div>
      </div>
    </Page>
  );
}
