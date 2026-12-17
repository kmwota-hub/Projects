import PageHero from "../components/PageHero";
import { BookOpen, Lightbulb, Users, ClipboardCheck } from "lucide-react";
import { levels } from "../data/school";
export default function Academics() {
  return <><PageHero title="Learning for a brighter future" text="A balanced learning experience that prepares children for life, learning and responsible citizenship."/>
    <section className="section"><div className="container"><div className="section-heading"><div><span className="eyebrow">OUR LEARNING LEVELS</span><h2>A supportive learning journey</h2></div><p className="section-lead">From early childhood through primary school, we support learners as they build skills, confidence and curiosity.</p></div><div className="levels-list">{levels.map((x,i)=><article className="level-row" key={x}><span className="level-number">0{i+1}</span><div><h3>{x}</h3><p>{i<3?"An engaging foundation for discovery, communication, confidence and early learning.":"A supportive primary learning journey that builds knowledge, practical skills and responsible citizenship."}</p></div><BookOpen className="level-icon"/></article>)}</div></div></section>
    <section className="section section-soft"><div className="container"><div className="section-heading centered"><span className="eyebrow">HOW WE SUPPORT LEARNERS</span><h2>Learning beyond memorisation</h2></div><div className="triple-grid">
      <article className="info-card"><span className="card-icon"><Lightbulb/></span><h3>Curiosity & discovery</h3><p>Encouraging learners to ask questions, explore ideas and develop a love for learning.</p></article>
      <article className="info-card"><span className="card-icon"><Users/></span><h3>Individual attention</h3><p>Recognising that learners have different strengths and benefit from care and support.</p></article>
      <article className="info-card"><span className="card-icon"><ClipboardCheck/></span><h3>Continuous progress</h3><p>Assessment and monitoring to help understand learning progress and areas for support.</p></article>
    </div></div></section>
  </>;
}