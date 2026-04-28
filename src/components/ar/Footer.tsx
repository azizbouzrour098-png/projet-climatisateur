import { Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.2fr_1fr_1fr] lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <img src="/assets/images/logo-alaa.png" alt="Logo A.R Froid et Climatisation" className="h-14 w-14 rounded-xl bg-primary-foreground object-contain" />
            <h2 className="text-xl font-extrabold">A.R Froid et Climatisation</h2>
          </div>
          <p className="mt-5 max-w-md text-secondary-foreground/78">
            Vente, installation et maintenance de solutions de climatisation et réfrigération performantes pour particuliers et professionnels.
          </p>
        </div>
        <div>
          <h3 className="font-bold text-brand-gold">Navigation</h3>
          <ul className="mt-4 space-y-2 text-sm text-secondary-foreground/78">
            <li><a href="/#services" className="hover:text-brand-gold">Services</a></li>
            <li><a href="/#apropos" className="hover:text-brand-gold">À propos</a></li>
            <li><a href="/#contact" className="hover:text-brand-gold">Contact</a></li>
            <li><a href="/recrutement" className="hover:text-brand-gold">Recrutement</a></li>
          </ul>
        </div>
        <div>
          <h3 className="font-bold text-brand-gold">Contact</h3>
          <ul className="mt-4 space-y-3 text-sm text-secondary-foreground/78">
            <li className="flex gap-2"><MapPin className="h-4 w-4 text-brand-gold" /> Casablanca, Maroc</li>
            <li className="flex gap-2"><Phone className="h-4 w-4 text-brand-gold" /> +212 6 00 00 00 00</li>
            <li className="flex gap-2"><Mail className="h-4 w-4 text-brand-gold" /> contact@arfroid-climatisation.com</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10 py-5 text-center text-sm text-secondary-foreground/65">
        © 2026 A.R Froid et Climatisation. Tous droits réservés.
      </div>
    </footer>
  );
}
