import PageHero from "../components/PageHero";
import { Phone, Mail, MapPin, Instagram, Facebook, Youtube, ExternalLink } from "lucide-react";
import { school, whatsappLink } from "../data/school";
export default function Contact() {
  return <><PageHero title="We would love to hear from you" text="Contact Neema School Juja to ask a question, enquire about admissions or arrange a visit."/>
    <section className="section"><div className="container contact-layout"><div className="contact-cards">
      <a className="contact-card" href={`tel:+${school.phoneInternational}`}><span className="card-icon"><Phone/></span><div><small>CALL THE SCHOOL</small><h3>{school.phoneDisplay}</h3><p>Speak to the school team.</p></div></a>
      <a className="contact-card" href={`mailto:${school.email}`}><span className="card-icon"><Mail/></span><div><small>EMAIL</small><h3>{school.email}</h3><p>Send us your questions.</p></div></a>
      <a className="contact-card" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(school.mapQuery)}`} target="_blank" rel="noreferrer"><span className="card-icon"><MapPin/></span><div><small>FIND THE SCHOOL</small><h3>{school.location}</h3><p>Open the location in Google Maps.</p></div></a>
      <a className="contact-card" href={whatsappLink("Hello Neema School Juja, I would like to make an enquiry.")} target="_blank" rel="noreferrer"><span className="card-icon"><Phone/></span><div><small>WHATSAPP</small><h3>Chat with the school</h3><p>Send a direct enquiry.</p></div></a>
    </div><div className="map-panel"><MapPin size={36}/><h2>Visit Neema School</h2><p>{school.location}, Juja, Kenya</p><a className="button button-primary" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(school.mapQuery)}`} target="_blank" rel="noreferrer">Open Google Maps <ExternalLink size={16}/></a><small>Confirm the exact map pin with the school before launch.</small></div></div></section>
  </>;
}