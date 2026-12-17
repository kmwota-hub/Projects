import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Heart, Trophy, ShieldCheck, Star, GraduationCap, Church, Users, Laptop, Palette, Music, Waves, Footprints, Sparkles } from "lucide-react";
import { activities, levels } from "../data/school";

const strengths = [
  [BookOpen, "Quality education", "Competency-based learning"],
  [Heart, "Spiritual nurturing", "Christian values and guidance"],
  [Trophy, "Talent development", "Sports, arts and more"],
  [ShieldCheck, "Supportive environment", "A caring place to learn"],
  [Star, "Holistic growth", "Mind, body and character"]
];

export default function Home() {
  return <>
    <section className="hero"><div className="hero-overlay"/><div className="container hero-content">
      <span className="hero-badge"><Sparkles size={15}/> A place to learn, grow and thrive</span>
      <p className="eyebrow hero-eyebrow">WELCOME TO</p><h1>NEEMA SCHOOL <span>JUJA</span></h1>
      <h2>Nurturing Potential. Building Character. Inspiring Excellence.</h2>
      <p className="hero-copy">Quality education, spiritual nurturing and holistic development in a safe, supportive environment.</p>
      <div className="hero-actions"><Link to="/about" className="button button-primary">Discover Neema <ArrowRight size={18}/></Link><Link to="/admissions" className="button button-outline-light">Enquire about admission</Link></div>
    </div><div className="hero-caption">Illustrative website imagery · Replace with approved school photographs</div></section>

    <section className="strength-strip"><div className="container strength-grid">{strengths.map(([Icon,title,desc])=><div className="strength" key={title}><span className="strength-icon"><Icon/></span><div><strong>{title}</strong><small>{desc}</small></div></div>)}</div></section>

    <section className="section"><div className="container intro-grid">
      <div className="intro-photo"><img src="/images/campus-illustrative.jpg" alt="Illustrative school campus image — replace with an approved Neema School photograph"/><span>Our learning community</span></div>
      <div className="intro-copy"><span className="eyebrow">GET TO KNOW US</span><h2>A school where every child matters.</h2><p>At Neema School Juja, we believe every child is uniquely gifted and deserves the opportunity to learn, grow and discover their potential.</p><p>We are committed to nurturing confident, knowledgeable, disciplined and responsible learners through quality, inclusive and holistic education.</p><Link to="/about" className="text-link">More about Neema <ArrowRight size={17}/></Link></div>
      <div className="levels-card"><span className="eyebrow">LEARNING JOURNEY</span><h3><BookOpen/> Our learning levels</h3><p>We welcome learners from early childhood through primary school.</p><ul>{levels.map(x=><li key={x}><span className="check-dot">✓</span>{x}</li>)}</ul><Link to="/academics" className="button button-dark">Explore academics <ArrowRight size={16}/></Link></div>
    </div></section>

    <section className="section section-soft"><div className="container"><div className="section-heading"><div><span className="eyebrow">GROWING EVERY GIFT</span><h2>Discover and develop talents</h2><p>Learning extends beyond the classroom through activities that encourage confidence, creativity and teamwork.</p></div><Link to="/activities" className="text-link">Explore activities <ArrowRight size={17}/></Link></div>
      <div className="activity-grid">{activities.slice(0,3).map((a)=><Link to="/activities" className="activity-card" key={a.title}><img src={a.image} alt={`${a.title} illustrative placeholder image`}/><div><h3>{a.title}</h3><p>{a.desc}</p></div></Link>)}</div>
    </div></section>

    <section className="section"><div className="container values-band"><div><span className="eyebrow eyebrow-light">OUR FOUNDATION</span><h2>Education that nurtures the whole child.</h2><p>We value faith, integrity, respect, love, character and hard work. Our aim is to help every learner grow academically, socially, emotionally and spiritually.</p><Link to="/about" className="button button-yellow">Explore our values <ArrowRight size={16}/></Link></div><div className="values-art"><div className="value-orb"><GraduationCap size={58}/></div><div className="value-orb small"><Heart size={28}/></div><div className="value-orb small second"><Star size={28}/></div></div></div></section>

    <section className="admissions-banner"><div className="container admissions-inner"><div><span className="eyebrow eyebrow-light">YOUR CHILD'S NEXT CHAPTER</span><h2>Join the Neema family.</h2><p>Admissions are open from Playgroup to Grade 7. Get in touch to learn more about joining our school community.</p></div><Link to="/admissions" className="button button-yellow">Enquire about admission <ArrowRight size={17}/></Link></div></section>
  </>;
}