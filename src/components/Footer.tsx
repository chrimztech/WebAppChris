import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border/50 bg-background py-16">
      <div className="container mx-auto px-6">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="md:col-span-1">
            <div className="mb-4">
              <span className="font-display text-xl font-semibold text-primary">ChrisEpic</span>{" "}
              <span className="font-display text-xl font-light italic text-foreground">Arts</span>
            </div>
            <p className="mb-6 font-body text-sm leading-relaxed text-muted-foreground">
              Zambia's premier digital art marketplace connecting artists, collectors, and art enthusiasts.
            </p>
            <div className="flex flex-col gap-3 text-muted-foreground">
              <span className="flex items-center gap-2 font-body text-sm"><MapPin className="h-4 w-4 text-primary" /> Lusaka, Zambia</span>
              <a href="mailto:hello@chrisepicarts.com" className="flex items-center gap-2 font-body text-sm hover:text-primary"><Mail className="h-4 w-4 text-primary" /> hello@chrisepicarts.com</a>
              <a href="tel:+260971234567" className="flex items-center gap-2 font-body text-sm hover:text-primary"><Phone className="h-4 w-4 text-primary" /> +260 97 123 4567</a>
            </div>
          </div>

          {[
            { title: "Marketplace", links: [{ label: "Gallery", to: "/gallery" }, { label: "Artists", to: "/artists" }, { label: "Equipment", to: "/equipment" }, { label: "Commissions", to: "/commissions" }] },
            { title: "Explore", links: [{ label: "Art Classes", to: "/classes" }, { label: "Exhibitions", to: "/exhibitions" }, { label: "Mentorship", to: "/classes" }, { label: "Blog", to: "#" }] },
            { title: "Company", links: [{ label: "About Us", to: "#" }, { label: "Careers", to: "#" }, { label: "Privacy Policy", to: "#" }, { label: "Terms", to: "#" }] },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="mb-4 font-body text-xs font-bold tracking-widest uppercase text-primary">{col.title}</h4>
              <ul className="flex flex-col gap-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link to={link.to} className="font-body text-sm text-muted-foreground transition-colors hover:text-foreground">{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-border/50 pt-8 md:flex-row">
          <p className="font-body text-xs text-muted-foreground">© 2026 ChrisEpic Arts. All rights reserved.</p>
          <div className="flex gap-4">
            <span className="font-body text-xs text-muted-foreground">Payments powered by Paystack · Mobile Money · Visa/Mastercard</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
