import PageHero from "../components/PageHero";
import { Camera, Users, Heart, Star } from "lucide-react";
export default function SchoolLife() {
  const items = [
    ["Our learning environment","A safe, welcoming and stimulating place to learn.","/images/campus-illustrative.jpg"],
    ["Growing together","A community that values friendship, respect and belonging.","/images/hero-school-illustrative.jpg"],
    ["Discovering talents","Opportunities to explore interests and develop abilities.","/images/activity-dance-illustrative.jpg"],
    ["Learning for tomorrow","Building curiosity, confidence and practical skills.","/images/activity-coding-illustrative.jpg"]
  ];
  return <><PageHero title="A glimpse of school life" text="A school community where learners are known, valued, nurtured and encouraged to shine."/>
    <section className="section"><div className="container"><div className="section-heading"><div><span className="eyebrow">LIFE AT NEEMA</span><h2>More than a classroom</h2></div><p className="section-lead">Explore the experiences and environment that help make a learner's school journey meaningful.</p></div><div className="gallery-grid">{items.map(([title,desc,img])=><article className="gallery-card" key={title}><img src={img} alt={`${title} illustrative placeholder`}/><div><h3>{title}</h3><p>{desc}</p></div></article>)}</div><div className="notice-box">The current gallery uses illustrative images for layout demonstration. Replace every image with approved, authentic Neema School photographs before publication. Obtain appropriate parent/guardian consent for identifiable student photographs.</div></div></section>
  </>;
}