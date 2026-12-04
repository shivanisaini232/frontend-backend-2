import { Link } from "react-router-dom";
import {
  BriefcaseBusiness,
  Mail,
  MapPin,
} from "lucide-react";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand-section">
          <Link to="/" className="footer-brand">
            <BriefcaseBusiness size={28} />
            <span>HireSphere</span>
          </Link>

          <p>
            Connecting talented people with opportunities
            to build a better future.
          </p>
        </div>

        <div className="footer-links-section">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/jobs">Find Jobs</Link>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </div>

        <div className="footer-contact-section">
          <h3>Contact</h3>

          <p>
            <Mail size={17} />
            support@hiresphere.com
          </p>

          <p>
            <MapPin size={17} />
            India
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} HireSphere. All rights reserved.
        </p>
      </div>
    </footer>
  );
}