import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, Phone, Mail, MapPin, GraduationCap } from "lucide-react";
import Brand from "./Brand";
import { school } from "../data/school";

const links = [
  ["/", "Home"], ["/about", "About Us"], ["/academics", "Academics"],
  ["/activities", "Activities"], ["/school-life", "School Life"],
  ["/admissions", "Admissions"], ["/contact", "Contact"]
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return <header className="site-header">
    <div className="topbar"><div className="container topbar-inner">
      <a href={`tel:+${school.phoneInternational}`}><Phone size={14}/> {school.phoneDisplay}</a>
      <a href={`mailto:${school.email}`}><Mail size={14}/> {school.email}</a>
      <span><MapPin size={14}/> {school.location}</span>
    </div></div>
    <div className="nav-wrap"><div className="container nav-inner">
      <Brand />
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"}>{open ? <X/> : <Menu/>}</button>
      <nav className={open ? "main-nav nav-open" : "main-nav"} aria-label="Main navigation">
        {links.map(([to, label]) => <NavLink key={to} to={to} end={to === "/"} onClick={() => setOpen(false)}>{label}</NavLink>)}
        <Link className="button button-yellow nav-cta" to="/admissions" onClick={() => setOpen(false)}><GraduationCap size={17}/> Enquire About Admission</Link>
      </nav>
    </div></div>
  </header>;
}