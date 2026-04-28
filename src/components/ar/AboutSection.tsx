import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { Award, ShieldCheck } from "lucide-react";
import { useEffect, useRef } from "react";

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, { duration: 1600, bounce: 0 });
  const inView = useInView(ref, { once: true, amount: 0.6 });

  useEffect(() => {
    if (inView) motionValue.set(value);
  }, [inView, motionValue, value]);

  useEffect(() => spring.on("change", (latest) => { if (ref.current) ref.current.textContent = `${Math.round(latest)}${suffix}`; }), [spring, suffix]);

  return <span ref={ref}>0{suffix}</span>;
}

const stats = [
  { label: "Clients satisfaits", value: 500, suffix: "+" },
  { label: "ans d'expérience", value: 15, suffix: "" },
  { label: "de satisfaction", value: 98, suffix: "%" },
  { label: "techniciens partenaires", value: 50, suffix: "+" },
];

export function AboutSection() {
  return (
    <section id="apropos" className="bg-brand-soft py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }}>
          <p className="font-bold uppercase tracking-wider text-primary">À propos</p>
          <h2 className="section-title mt-3 text-3xl font-black text-secondary sm:text-5xl">Une équipe technique, fiable et proche de vos besoins</h2>
          <p className="mt-8 text-lg leading-8 text-muted-foreground">
            A.R Froid et Climatisation accompagne particuliers, commerces et entreprises dans la conception, l'installation et l'entretien de systèmes de froid. Notre engagement : un diagnostic précis, des équipements adaptés et une exécution propre.
          </p>
          <p className="mt-5 leading-8 text-muted-foreground">
            Nous privilégions la qualité, la sécurité et la performance énergétique, avec des interventions documentées et un suivi clair après chaque installation.
          </p>
          <div className="mt-8 inline-flex items-center gap-3 rounded-2xl border border-primary/20 bg-background px-5 py-4 font-bold text-secondary shadow-card">
            <ShieldCheck className="h-6 w-6 text-primary" /> Certification qualité & conformité technique
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.96 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, amount: 0.25 }} className="relative">
          <img src="/assets/images/about-technician.png" alt="Technicien A.R Froid en intervention sur climatiseur" className="rounded-2xl shadow-card" />
          <div className="absolute -bottom-6 left-6 right-6 rounded-2xl bg-background p-5 shadow-card sm:left-auto sm:w-72">
            <Award className="mb-3 h-8 w-8 text-brand-gold" />
            <p className="font-extrabold text-secondary">Contrôles, mise en service et conseils inclus sur chaque installation.</p>
          </div>
        </motion.div>
      </div>
      <div className="mx-auto mt-20 grid max-w-7xl gap-4 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        {stats.map((stat) => (
          <motion.div key={stat.label} initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="rounded-2xl bg-background p-6 text-center shadow-card">
            <div className="text-4xl font-black text-primary"><Counter value={stat.value} suffix={stat.suffix} /></div>
            <p className="mt-2 font-semibold text-secondary">{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
