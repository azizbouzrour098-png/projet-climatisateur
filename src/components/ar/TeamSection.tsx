import { motion } from "framer-motion";
import { Linkedin, Mail } from "lucide-react";
import team from "@/data/team.json";

export function TeamSection() {
  return (
    <section id="equipe" className="bg-background py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="max-w-3xl">
          <p className="font-bold uppercase tracking-wider text-primary">Notre équipe</p>
          <h2 className="section-title mt-3 text-3xl font-black text-secondary sm:text-5xl">Des spécialistes du froid à votre écoute</h2>
        </motion.div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {team.map((member) => (
            <motion.article key={member.id} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} whileHover={{ y: -8 }} className="group relative overflow-hidden rounded-2xl bg-card shadow-card">
              <img src={member.photo} alt={member.nom} className="aspect-[4/4] w-full object-cover" />
              <div className="p-6">
                <h3 className="text-xl font-extrabold text-secondary">{member.nom}</h3>
                <p className="mt-1 font-semibold text-primary">{member.poste}</p>
              </div>
              <motion.div initial={{ opacity: 0 }} whileHover={{ opacity: 1 }} className="absolute inset-0 flex flex-col justify-end bg-secondary/88 p-6 text-secondary-foreground opacity-0 transition-opacity group-hover:opacity-100">
                <p className="leading-7">{member.bio}</p>
                <div className="mt-5 flex gap-3">
                  <a href={member.linkedin || "#"} aria-label="LinkedIn" className="rounded-full bg-primary-foreground/12 p-3"><Linkedin className="h-5 w-5" /></a>
                  <a href={`mailto:${member.email}`} aria-label="Email" className="rounded-full bg-primary-foreground/12 p-3"><Mail className="h-5 w-5" /></a>
                </div>
              </motion.div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
