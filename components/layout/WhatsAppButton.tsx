import Image from "next/image";

// country code + number, digits only, e.g. 2348012345678
const PHONE = "234XXXXXXXXXX";
const MESSAGE = "Hello YeezyShop NG, I have a question.";

export default function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${PHONE}?text=${encodeURIComponent(MESSAGE)}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-24 right-4 md:bottom-4 z-30"
    >
      <Image src="/whatsapp.svg" alt="" width={56} height={56} />
    </a>
  );
}
