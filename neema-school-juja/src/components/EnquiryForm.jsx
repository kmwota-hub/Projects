import { useState } from "react";
import { Send, CalendarDays } from "lucide-react";
import { school, whatsappLink, levels } from "../data/school";

export default function EnquiryForm({ visit = false }) {
  const [form, setForm] = useState({ parent: "", phone: "", email: "", level: "", date: "", message: "" });
  const [error, setError] = useState("");
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  function submit(e) {
    e.preventDefault();
    setError("");
    if (!form.parent.trim() || !form.phone.trim() || !form.level) {
      setError("Please complete your name, phone number and intended class.");
      return;
    }
    const intro = visit ? "School visit request" : "Admission enquiry";
    const message = [
      `Hello ${school.name},`,
      `I would like to make a ${intro.toLowerCase()}.`,
      `Parent/guardian: ${form.parent}`,
      `Phone: ${form.phone}`,
      form.email ? `Email: ${form.email}` : "",
      `Intended class: ${form.level}`,
      visit && form.date ? `Preferred visit date: ${form.date}` : "",
      form.message ? `Message: ${form.message}` : "",
      "Please contact me with the next steps."
    ].filter(Boolean).join("\n");
    window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
  }
  return <form className="enquiry-form" onSubmit={submit}>
    <div className="form-intro"><span className="icon-bubble">{visit ? <CalendarDays/> : <Send/>}</span><div><h3>{visit ? "Request a school visit" : "Enquire about admission"}</h3><p>Share a few details and our team can follow up with you.</p></div></div>
    <div className="form-grid">
      <label>Parent / guardian name *<input name="parent" value={form.parent} onChange={update} placeholder="Your full name" required/></label>
      <label>Phone number *<input name="phone" type="tel" value={form.phone} onChange={update} placeholder="e.g. 07XX XXX XXX" required/></label>
      <label>Email address (optional)<input name="email" type="email" value={form.email} onChange={update} placeholder="you@example.com"/></label>
      <label>Intended class *<select name="level" value={form.level} onChange={update} required><option value="">Select a class</option>{levels.map(x=><option key={x}>{x}</option>)}</select></label>
      {visit && <label>Preferred visit date<input name="date" type="date" value={form.date} onChange={update}/></label>}
      <label className="full-field">Message (optional)<textarea name="message" value={form.message} onChange={update} rows="4" placeholder="Tell us anything you would like to know..."/></label>
    </div>
    {error && <p className="form-error" role="alert">{error}</p>}
    <button className="button button-primary submit-button" type="submit">{visit ? "Send visit request" : "Send admission enquiry"} <Send size={17}/></button>
    <p className="form-disclaimer">Submitting opens WhatsApp with your message ready to send. Your enquiry is not stored on this website.</p>
  </form>;
}