/** Floating WhatsApp chat button, bottom-right. Hidden when no phone number is configured. */
import { whatsappHref } from "@/site.config";
import { WhatsAppIcon } from "./Icons";

export function WhatsAppFloat() {
  if (!whatsappHref) return null;
  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full bg-live text-white shadow-[0_6px_20px_rgb(18_18_18/0.18)] transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 md:bottom-6 md:right-6"
    >
      <WhatsAppIcon className="h-6 w-6" />
      <span className="sr-only">Chat with us on WhatsApp (opens in a new tab)</span>
    </a>
  );
}
