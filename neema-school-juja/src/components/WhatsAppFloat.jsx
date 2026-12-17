import { MessageCircle } from "lucide-react";
import { whatsappLink, school } from "../data/school";
export default function WhatsAppFloat() {
  return <a className="whatsapp-float" href={whatsappLink(`Hello ${school.name}, I would like to learn more about the school.`)} target="_blank" rel="noreferrer" aria-label="Chat with Neema School on WhatsApp">
    <MessageCircle size={21}/><span>Chat with us</span>
  </a>;
}