import PageHero from "../components/PageHero";
import { activities } from "../data/school";
export default function Activities() {
  return <><PageHero title="Talent development & co-curricular activities" text="Every child has unique gifts and talents. We create opportunities for learners to explore and develop their abilities."/>
    <section className="section"><div className="container"><div className="section-heading"><div><span className="eyebrow">LEARNING THROUGH EXPERIENCE</span><h2>Discover. Practise. Grow.</h2></div><p className="section-lead">Activities help learners build confidence, creativity, teamwork and healthy habits.</p></div><div className="activity-grid activity-grid-large">{activities.map(a=><article className="activity-card" key={a.title}><img src={a.image} alt={`${a.title} illustrative placeholder image`}/><div><h3>{a.title}</h3><p>{a.desc}</p></div></article>)}</div><div className="notice-box"><strong>Photography note:</strong> Images on this demonstration website are illustrative placeholders, not verified photographs of Neema School activities. They must be replaced with school-approved photographs before public launch.</div></div></section>
  </>;
}