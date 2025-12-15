import {
  Instagram,
  Facebook,
  Twitter,
  Linkedin,
  Youtube,
  Mail,
} from "lucide-react";

const socialLinks = [
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Youtube, href: "#", label: "YouTube" },
];

const quickLinks = [
  { name: "Services", href: "#services" },
  { name: "Certifications", href: "#certifications" },
  { name: "Transformations", href: "#transformations" },
  { name: "Testimonials", href: "#testimonials" },
  { name: "Contact", href: "#contact" },
];

export function Footer() {
  return (
    <footer className="bg-dark text-white py-5">
      <div className="container">

        <div className="row g-5 mb-4">

          {/* About */}
          <div className="col-12 col-md-4">
            <h3 className="fw-bold text-warning mb-3">
              Art of Fitness
            </h3>

            <p className="text-secondary mb-3">
              Transform your body and mind with personalized training programs
              designed to help you achieve your fitness goals.
            </p>

            <div className="d-flex align-items-center text-secondary">
              <Mail size={18} className="me-2" />
              <span>coach@fitnesscoach.com</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-12 col-md-4">
            <h4 className="fw-bold mb-3">
              Quick Links
            </h4>

            <ul className="list-unstyled">
              {quickLinks.map((link, index) => (
                <li key={index} className="mb-2">
                  <a
                    href={link.href}
                    className="text-secondary text-decoration-none hover-text-warning"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div className="col-12 col-md-4">
            <h4 className="fw-bold mb-3">
              Follow Me
            </h4>

            <p className="text-secondary mb-3">
              Stay connected and get daily fitness tips and motivation
            </p>

            <div className="d-flex gap-3">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    aria-label={social.label}
                    className="d-flex align-items-center justify-content-center rounded-circle bg-secondary bg-opacity-25 text-white"
                    style={{ width: 40, height: 40 }}
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>

        </div>

        {/* Bottom */}
        <div className="border-top border-secondary pt-3 text-center text-secondary">
          <small>
            © {new Date().getFullYear()} Art of Fitness. All rights reserved.
          </small>
        </div>

      </div>
    </footer>
  );
}
