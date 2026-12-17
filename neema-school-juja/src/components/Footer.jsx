import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Facebook, Instagram, Youtube, ArrowUpRight } from "lucide-react";
import Brand from "./Brand";
import { school } from "../data/school";

export default function Footer() {
  return <footer className="footer">
    <div className="container footer-grid">
      <div><Brand light/><p className="footer-note">A caring learning community where every child is valued, supported and encouraged to grow.</p></div>
      <div><h3>Explore</h3><div className="footer-links">
        <Link to="/about">About Us</Link><Link to="/academics">Academics</Link><Link to="/activities">Activities</Link><Link to="/school-life">School Life</Link><Link to="/admissions">Admissions</Link>
      </div></div>
      <div><h3>Contact</h3><div className="contact-list">
        <a href={`tel:+${school.phoneInternational}`}><Phone size={16}/> {school.phoneDisplay}</a>
        <a href={`mailto:${school.email}`}><Mail size={16}/> {school.email}</a>
        <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(school.mapQuery)}`} target="_blank" rel="noreferrer"><MapPin size={16}/> {school.location}</a>
      </div></div>
      <div><h3>Find us online</h3><div className="socials">
        <a href={school.facebook} target="_blank" rel="noreferrer" aria-label="Facebook"><Facebook/></a>
        <a href={school.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram/></a>
        <a href={school.youtube} target="_blank" rel="noreferrer" aria-label="YouTube"><Youtube/></a>
      </div><p className="small-muted">Social profile links should be replaced with the school's official accounts.</p></div>
    </div>
    <div className="footer-bottom"><div className="container footer-bottom-inner"><span>© {new Date().getFullYear()} Neema School Juja. All rights reserved.</span><span>Website by <strong>Mwotsam Tech</strong> · <Link to="/contact">Contact</Link></span></div></div>
  </footer>;
}