import { Heart } from "lucide-react";

const Footer = () => (
  <footer className="py-8 border-t border-border/30">
    <div className="container mx-auto px-4 text-center">
      <p className="text-muted-foreground text-sm flex items-center justify-center gap-1.5">
        © 2026 Pulikonda Srinivas. Built with <Heart size={14} className="text-accent" /> and passion.
      </p>
    </div>
  </footer>
);

export default Footer;
