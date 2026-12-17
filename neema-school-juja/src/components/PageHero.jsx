export default function PageHero({ eyebrow = "NEEMA SCHOOL JUJA", title, text }) {
  return <section className="page-hero"><div className="container page-hero-content">
    <span className="eyebrow">{eyebrow}</span><h1>{title}</h1>{text && <p>{text}</p>}
  </div></section>;
}