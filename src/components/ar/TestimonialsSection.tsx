import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { useState } from "react";
import testimonials from "@/data/testimonials.json";

export function TestimonialsSection() {
  const [active, setActive] = useState(0);
  const current = testimonials[active];
  const next = () => setActive((value) => (value + 1) % testimonials.length);
  const prev = () => setActive((value) => (value - 1 + testimonials.length) % testimonials.length);

  return (
    <section id="avis" className="bg-brand-soft py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center">
          <p className="font-bold uppercase tracking-wider text-primary">Avis clients</p>
          <h2 className="mx-auto mt-3 max-w-3xl text-3xl font-black text-secondary sm:text-5xl">Ils nous confient leur confort thermique</h2>
        </motion.div>
        <div className="relative mt-14 rounded-3xl bg-background p-8 shadow-card sm:p-12">
          <AnimatePresence mode="wait">
            <motion.div key={current.id} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.28 }} className="text-center">
              <img src={current.photo} alt={current.client} className="mx-auto h-20 w-20 rounded-full" />
              <div className="mt-6 flex justify-center gap-1 text-brand-gold">{Array.from({ length: current.note }).map((_, index) => <Star key={index} className="h-5 w-5 fill-current" />)}</div>
              <blockquote className="mx-auto mt-6 max-w-3xl text-xl font-semibold leading-9 text-secondary">“{current.texte}”</blockquote>
              <p className="mt-6 font-extrabold text-secondary">{current.client}</p>
              <p className="text-muted-foreground">{current.ville}</p>
            </motion.div>
          </AnimatePresence>
          <button onClick={prev} className="absolute left-4 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background text-secondary shadow-card sm:flex" aria-label="Avis précédent"><ChevronLeft /></button>
          <button onClick={next} className="absolute right-4 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background text-secondary shadow-card sm:flex" aria-label="Avis suivant"><ChevronRight /></button>
          <div className="mt-8 flex justify-center gap-2">
            {testimonials.map((item, index) => <button key={item.id} onClick={() => setActive(index)} className={`h-2.5 rounded-full transition-all ${index === active ? "w-8 bg-primary" : "w-2.5 bg-border"}`} aria-label={`Afficher l'avis ${index + 1}`} />)}
          </div>
        </div>
      </div>
    </section>
  );
}
