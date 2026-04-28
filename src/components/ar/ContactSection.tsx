import { MenuItem, Select, TextField } from "@mui/material";
import { motion } from "framer-motion";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

const demandes = ["Devis", "Installation", "Maintenance", "Dépannage", "Autre"];

export function ContactSection() {
  const [type, setType] = useState("Devis");

  return (
    <section id="contact" className="bg-background py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="max-w-3xl">
          <p className="font-bold uppercase tracking-wider text-primary">Contact</p>
          <h2 className="section-title mt-3 text-3xl font-black text-secondary sm:text-5xl">Parlez-nous de votre besoin</h2>
        </motion.div>
        <div className="mt-14 grid gap-8 lg:grid-cols-[1.1fr_.9fr]">
          <form className="grid gap-5 rounded-3xl border border-border bg-card p-6 shadow-card sm:grid-cols-2">
            <TextField label="Nom complet" required fullWidth />
            <TextField label="Email" type="email" required fullWidth />
            <TextField label="Téléphone" required fullWidth />
            <Select value={type} onChange={(event) => setType(event.target.value)} fullWidth>
              {demandes.map((item) => <MenuItem key={item} value={item}>{item}</MenuItem>)}
            </Select>
            <TextField label="Message" required multiline rows={5} className="sm:col-span-2" />
            <Button type="submit" variant="brand" size="lg" className="sm:col-span-2">Envoyer la demande</Button>
          </form>
          <div className="space-y-6">
            <div className="rounded-3xl bg-secondary p-6 text-secondary-foreground shadow-card">
              <h3 className="text-2xl font-extrabold">Informations pratiques</h3>
              <ul className="mt-6 space-y-4 text-secondary-foreground/82">
                <li className="flex gap-3"><MapPin className="h-5 w-5 text-brand-gold" /> Casablanca, Maroc</li>
                <li className="flex gap-3"><Phone className="h-5 w-5 text-brand-gold" /> +212 6 00 00 00 00</li>
                <li className="flex gap-3"><Mail className="h-5 w-5 text-brand-gold" /> contact@arfroid-climatisation.com</li>
                <li className="flex gap-3"><Clock className="h-5 w-5 text-brand-gold" /> Lun - Sam : 08h30 - 18h30</li>
              </ul>
            </div>
            <iframe title="Carte A.R Froid et Climatisation" className="h-72 w-full rounded-3xl border-0 shadow-card" loading="lazy" src="https://www.google.com/maps?q=Casablanca%20Maroc&output=embed" />
          </div>
        </div>
      </div>
    </section>
  );
}
