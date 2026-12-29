import { FaWhatsapp } from "react-icons/fa";

// country code + number, digits only
const PHONE = "2349056855608";
const MESSAGE = "Hello YeezyShop NG, I have a question.";

export default function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${PHONE}?text=${encodeURIComponent(MESSAGE)}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-56 right-4 z-30 grid size-14 place-items-center rounded-full bg-[#25d366] text-white shadow-lg md:bottom-4"
    >
      <FaWhatsapp size={32} aria-hidden="true" />
    </a>
  );
}
