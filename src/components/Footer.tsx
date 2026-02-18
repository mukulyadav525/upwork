import blueGradientImg from "@/assets/blue-gradient.png";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer
      id="contact"
      className="relative py-20 md:py-28"
      style={{
        backgroundImage: `url(${blueGradientImg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Navy overlay */}
      <div className="absolute inset-0 navy-gradient opacity-90" />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        {/* Logo */}
        <div className="text-center">
          <div className="inline-flex flex-col items-center">
            <span className="text-2xl md:text-3xl font-serif tracking-[0.2em] text-primary-foreground font-semibold">
              MRM & COMPANY
            </span>
            <span className="text-xs tracking-[0.4em] text-primary-foreground/60 uppercase mt-1">
              Chartered Accountants
            </span>
          </div>

          {/* Divider */}
          <div className="w-24 h-px bg-primary-foreground/20 mx-auto my-8" />

          {/* Contact Info */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12 text-primary-foreground/70 text-sm">
            <a href="mailto:info@mrmandcompany.com" className="hover:text-primary-foreground transition-colors">
              info@mrmandcompany.com
            </a>
            <span className="hidden md:inline">|</span>
            <a href="tel:+919001507520" className="hover:text-primary-foreground transition-colors">
              +91 90015 07520
            </a>
            <span className="hidden md:inline">|</span>
            <span>Jaipur • Mumbai</span>
          </div>

          {/* Navigation Links */}
          <div className="flex flex-wrap justify-center gap-6 mt-8 text-sm text-primary-foreground/50">
            <Link to="/" className="hover:text-primary-foreground transition-colors">
              Home
            </Link>
            <Link to="/about" className="hover:text-primary-foreground transition-colors">
              About Us
            </Link>
            <Link to="/services" className="hover:text-primary-foreground transition-colors">
              Services
            </Link>
            <Link to="/team" className="hover:text-primary-foreground transition-colors">
              Team
            </Link>
            <Link to="/contact" className="hover:text-primary-foreground transition-colors">
              Contact
            </Link>
          </div>

          {/* Copyright */}
          <p className="text-primary-foreground/40 text-xs mt-12">
            © {new Date().getFullYear()} MRM & Company. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
