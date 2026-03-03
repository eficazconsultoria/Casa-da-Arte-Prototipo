import { MessageCircle } from "lucide-react";

const WhatsAppButton = () => (
  <a
    href="https://wa.me/5511999999999"
    target="_blank"
    rel="noopener noreferrer"
    className="fixed bottom-6 right-6 bg-whatsapp text-primary-foreground p-3.5 rounded-full shadow-lg hover:scale-110 transition-transform z-50"
    aria-label="Fale conosco no WhatsApp"
  >
    <MessageCircle className="h-6 w-6" />
  </a>
);

export default WhatsAppButton;
