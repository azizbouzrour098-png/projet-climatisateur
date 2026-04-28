import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";

const badges = ["Garantie 2 ans", "Intervention rapide", "Techniciens certifiés"];

export function HeroSection() {
  return (
    <section id="accueil" className="relative min-h-screen overflow-hidden bg-secondary pt-20 text-primary-foreground">
      <video className="absolute inset-0 h-full w-full object-cover" autoPlay muted loop playsInline poster="/assets/images/hero-clima-poster.png">
        <source src="/assets/videos/hero-clima.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-gradient-to-r from-secondary via-secondary/72 to-secondary/12" />
      <div className="air-flow pointer-events-none absolute inset-y-20 left-0 w-full" />

      <div className="relative mx-auto flex min-h-[calc(100vh-5rem)] max-w-7xl items-center px-4 py-16 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          animate="show"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
          className="max-w-3xl"
        >
          <motion.p variants={{ hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0 } }} className="mb-5 inline-flex rounded-full border border-primary-foreground/25 bg-primary-foreground/10 px-4 py-2 text-sm font-bold backdrop-blur">
            Solutions froid & climatisation certifiées
          </motion.p>
          <motion.h1 variants={{ hidden: { opacity: 0, y: 32 }, show: { opacity: 1, y: 0 } }} className="text-4xl font-black leading-tight sm:text-6xl lg:text-7xl">
            L'excellence du froid, au service de votre confort
          </motion.h1>
          <motion.p variants={{ hidden: { opacity: 0, y: 32 }, show: { opacity: 1, y: 0 } }} className="mt-6 max-w-2xl text-lg leading-8 text-primary-foreground/82 sm:text-xl">
            Installation, maintenance et vente de systèmes de climatisation performants, durables et adaptés à vos espaces.
          </motion.p>
          <motion.div variants={{ hidden: { opacity: 0, y: 32 }, show: { opacity: 1, y: 0 } }} className="mt-9 flex flex-col gap-4 sm:flex-row">
            <Button asChild variant="hero" size="lg" className="transition-transform hover:scale-[1.03] active:scale-[0.98]"><a href="#services">Découvrir nos services</a></Button>
            <Button asChild variant="heroOutline" size="lg" className="transition-transform hover:scale-[1.03] active:scale-[0.98]"><a href="#contact">Contactez-nous</a></Button>
          </motion.div>
          <motion.div variants={{ hidden: { opacity: 0, y: 32 }, show: { opacity: 1, y: 0 } }} className="mt-10 flex flex-wrap gap-3">
            {badges.map((badge) => (
              <motion.span key={badge} whileHover={{ y: -4 }} className="inline-flex items-center gap-2 rounded-full bg-primary-foreground/12 px-4 py-2 text-sm font-bold backdrop-blur">
                <CheckCircle2 className="h-4 w-4 text-brand-gold" /> {badge}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
