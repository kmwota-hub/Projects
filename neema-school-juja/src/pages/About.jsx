import PageHero from "../components/PageHero";
import { HeartHandshake, Target, Eye, ShieldCheck } from "lucide-react";
import { values } from "../data/school";
export default function About() {
  return <><PageHero title="A school with a vision" text="Discover the beliefs, purpose and values that guide the Neema School Juja learning community."/>
    <section className="section"><div className="container two-col">
      <div><span className="eyebrow">WHO WE ARE</span><h2>Every child is a precious jewel.</h2><p>Neema School Juja is a child-friendly, faith-based learning institution committed to providing quality and holistic education in a safe, serene, nurturing and stimulating environment.</p><p>We believe every child is uniquely gifted, full of potential and deserving of an opportunity to shine. We nurture the whole child by developing intellectual, spiritual, social, emotional, physical and creative abilities.</p><p>Our aim is to create a warm and inclusive learning community where every learner is encouraged to discover their strengths, build confidence and develop good character.</p></div>
      <img className="rounded-photo" src="/images/campus-illustrative.jpg" alt="Illustrative school campus image; replace with an approved school photograph"/>
    </div></section>
    <section className="section section-soft"><div className="container"><div className="section-heading centered"><span className="eyebrow">OUR DIRECTION</span><h2>Mission, vision and values</h2></div><div className="triple-grid">
      <article className="info-card"><span className="card-icon"><Target/></span><h3>Our mission</h3><p>To provide quality, inclusive and holistic education in a nurturing, child-friendly and spiritually grounded environment that empowers every learner to discover their potential, develop positive values and become a responsible and confident individual.</p></article>
      <article className="info-card"><span className="card-icon"><Eye/></span><h3>Our vision</h3><p>To be a school of excellence and choice, nurturing learners through quality and holistic education.</p></article>
      <article className="info-card"><span className="card-icon"><HeartHandshake/></span><h3>Our values</h3><p>Faith in God, integrity, respect, love, character and hard work guide how we learn, work and relate to one another.</p></article>
    </div></div></section>
    <section className="section"><div className="container"><div className="section-heading"><div><span className="eyebrow">WHAT GUIDES US</span><h2>Values we live by</h2></div><p className="section-lead">A strong foundation helps learners grow into confident, considerate and responsible individuals.</p></div><div className="values-grid">{values.map(([title,desc],i)=><div className="value-card" key={title}><span>0{i+1}</span><h3>{title}</h3><p>{desc}</p></div>)}</div></div></section>
  </>;
}