import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { ContactForm } from "@/components/marketing/ContactForm";

export const metadata: Metadata = buildMetadata({ title: "Contact" });

export default function ContactPage() {
  return (
    <div className="py-24 max-w-md mx-auto px-4">
      <h1 className="text-4xl font-bold mb-4">Contact us</h1>
      <p className="text-muted-foreground mb-8">
        We&apos;d love to hear from you.
      </p>
      <ContactForm />
      {/* WhatsApp link — wired in Task 14 */}
    </div>
  );
}
