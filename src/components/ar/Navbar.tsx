import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const homeLinks = [
  { label: "Accueil", href: "/#accueil" },
  { label: "Services", href: "/#services" },
  { label: "À propos", href: "/#apropos" },
  { label: "Équipe", href: "/#equipe" },
  { label: "Avis clients", href: "/#avis" },
  { label: "Contact", href: "/#contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();
  const navShadow = useTransform(scrollY, [0, 80], ["0 0 0 transparent", "0 14px 40px color-mix(in oklab, var(--brand-navy) 12%, transparent)"]);

  return (
    <motion.header
      style={{ boxShadow: navShadow }}
      className="fixed inset-x-0 top-0 z-50 border-b border-primary-foreground/10 bg-background/82 backdrop-blur-xl"
    >
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="/#accueil" className="flex items-center gap-3" aria-label="Accueil A.R Froid et Climatisation">
        <img src="/assets/images/logo-alaa.png" 
          alt="Logo A.R Froid et Climatisation" 
          className="h-12 w-12 rounded-xl object-contain transition-transform duration-300 hover:scale-145" />
          <span className="max-w-44 text-base font-extrabold leading-tight text-secondary sm:max-w-none sm:text-lg">
            A.R <span className="text-primary">Froid</span> et <span className="text-brand-gold">Climatisation</span>
          </span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {homeLinks.map((item) => (
            <a key={item.label} href={item.href} className="rounded-full px-4 py-2 text-sm font-semibold text-secondary transition hover:bg-brand-soft hover:text-primary">
              {item.label}
            </a>
          ))}
          <Link to="/recrutement" className="ml-2 rounded-full bg-secondary px-5 py-2.5 text-sm font-bold text-secondary-foreground shadow-card transition hover:bg-secondary/90">
            Recrutement
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-background text-secondary shadow-card lg:hidden"
          aria-label="Ouvrir le menu"
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-border bg-background/95 backdrop-blur-xl lg:hidden"
          >
            <div className="mx-auto grid max-w-7xl gap-2 px-4 py-4">
              {homeLinks.map((item) => (
                <a key={item.label} href={item.href} onClick={() => setOpen(false)} className="rounded-xl px-4 py-3 font-semibold text-secondary hover:bg-brand-soft">
                  {item.label}
                </a>
              ))}
              <Link to="/recrutement" onClick={() => setOpen(false)} className="rounded-xl bg-primary px-4 py-3 text-center font-bold text-primary-foreground">
                Recrutement
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
