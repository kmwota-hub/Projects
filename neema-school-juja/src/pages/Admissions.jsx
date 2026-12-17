import PageHero from "../components/PageHero";
import EnquiryForm from "../components/EnquiryForm";
import { levels } from "../data/school";
import { CheckCircle2, CalendarDays, Phone } from "lucide-react";
export default function Admissions() {
  return <><PageHero title="Take the next step with Neema" text="We welcome enquiries from families interested in a nurturing, supportive learning environment."/>
    <section className="section"><div className="container admissions-layout"><div><span className="eyebrow">JOIN OUR COMMUNITY</span><h2>Let's start a conversation.</h2><p>Admissions are open from Playgroup to Grade 7, as stated in the school's brochure. Contact the school to confirm current availability, requirements and the admission process.</p><div className="admission-points">{levels.map(x=><div key={x}><CheckCircle2 size={19}/>{x}</div>)}</div><div className="contact-callout"><Phone/><div><strong>Prefer to speak to us?</strong><p>Call {`0706 428 583`} for admission enquiries.</p></div></div></div><EnquiryForm/></div></section>
    <section className="section section-soft"><div className="container visit-layout"><div><span className="eyebrow">SEE THE SCHOOL FOR YOURSELF</span><h2>Request a school visit</h2><p>Visiting the school can help you understand the learning environment and ask questions directly.</p></div><EnquiryForm visit/></div></section>
  </>;
}