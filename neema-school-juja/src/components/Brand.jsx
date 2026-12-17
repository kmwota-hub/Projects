import { Link } from "react-router-dom";
export default function Brand({ light = false }) {
  return <Link className={`brand ${light ? "brand-light" : ""}`} to="/" aria-label="Neema School Juja home">
    <span className="brand-mark">N</span>
    <span className="brand-copy"><strong>NEEMA SCHOOL JUJA</strong><small>Nurturing Potential. Building Character. Inspiring Excellence.</small></span>
  </Link>;
}