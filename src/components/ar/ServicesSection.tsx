import AcUnitIcon from "@mui/icons-material/AcUnit";
import BuildIcon from "@mui/icons-material/Build";
import BusinessIcon from "@mui/icons-material/Business";
import EmergencyShareIcon from "@mui/icons-material/EmergencyShare";
import EngineeringIcon from "@mui/icons-material/Engineering";
import KitchenIcon from "@mui/icons-material/Kitchen";
import { motion } from "framer-motion";
import services from "@/data/services.json";

const icons = { AcUnit: AcUnitIcon, Business: BusinessIcon, Kitchen: KitchenIcon, Build: BuildIcon, Engineering: EngineeringIcon, EmergencyShare: EmergencyShareIcon };

export function ServicesSection() {
  return (
    <section id="services" className="bg-background py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.35 }}>
          <p className="font-bold uppercase tracking-wider text-primary">Nos expertises</p>
          <h2 className="section-title mt-3 text-3xl font-black text-secondary sm:text-5xl">Des solutions froid pensées pour durer</h2>
        </motion.div>
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }} variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }} className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = icons[service.icon as keyof typeof icons] ?? AcUnitIcon;
            return (
              <motion.article key={service.id} variants={{ hidden: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0 } }} whileHover={{ y: -8, scale: 1.01 }} className="group overflow-hidden rounded-2xl border border-border bg-card shadow-card transition-colors hover:border-primary">
                <div className="aspect-[16/10] overflow-hidden bg-brand-soft"><img src={service.image} alt={service.titre} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" /></div>
                <div className="p-6">
                  <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-soft text-primary"><Icon fontSize="medium" /></div>
                  <h3 className="text-xl font-extrabold text-secondary">{service.titre}</h3>
                  <p className="mt-3 leading-7 text-muted-foreground">{service.description}</p>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
