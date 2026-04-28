import emailjs from "@emailjs/browser";
import { Snackbar, TextField } from "@mui/material";
import { motion } from "framer-motion";
import { BriefcaseBusiness, MapPin } from "lucide-react";
import { FormEvent, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import jobs from "@/data/jobs.json";

export function RecruitmentPage() {
  const formRef = useRef<HTMLFormElement>(null);
  const [poste, setPoste] = useState("");
  const [toast, setToast] = useState({ open: false, message: "" });

  const submitApplication = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!formRef.current) return;
    try {
      await emailjs.sendForm("SERVICE_ID", "TEMPLATE_ID", formRef.current, "PUBLIC_KEY");
      setToast({ open: true, message: "Candidature envoyée avec succès." });
      formRef.current.reset();
    } catch {
      setToast({ open: true, message: "L'envoi a échoué. Veuillez réessayer." });
    }
  };

  return (
    <main className="bg-brand-soft pt-28">
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 36 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
          <p className="font-bold uppercase tracking-wider text-primary">Recrutement</p>
          <h1 className="section-title mt-3 text-4xl font-black text-secondary sm:text-6xl">Rejoignez une équipe technique ambitieuse</h1>
          <p className="mt-7 text-lg leading-8 text-muted-foreground">Nous recherchons des profils rigoureux, autonomes et orientés service client pour renforcer nos équipes terrain et support.</p>
        </motion.div>
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {jobs.map((job) => (
            <motion.article key={job.id} initial={{ opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} whileHover={{ y: -8 }} className="rounded-3xl border border-border bg-background p-6 shadow-card">
              <div className="flex items-center justify-between gap-3">
                <span className="rounded-full bg-primary px-3 py-1 text-sm font-bold text-primary-foreground">{job.type}</span>
                <span className="flex items-center gap-1 text-sm font-semibold text-muted-foreground"><MapPin className="h-4 w-4" /> {job.lieu}</span>
              </div>
              <BriefcaseBusiness className="mt-7 h-10 w-10 text-primary" />
              <h2 className="mt-5 text-2xl font-extrabold text-secondary">{job.titre}</h2>
              <p className="mt-4 leading-7 text-muted-foreground">{job.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {job.competences.map((skill) => <span key={skill} className="rounded-full bg-brand-soft px-3 py-1 text-sm font-semibold text-secondary">{skill}</span>)}
              </div>
              <Dialog>
                <DialogTrigger asChild>
                  <Button onClick={() => setPoste(job.titre)} variant="brand" className="mt-7 w-full">Postuler</Button>
                </DialogTrigger>
                <DialogContent className="max-h-[92vh] overflow-y-auto rounded-2xl sm:max-w-2xl">
                  <DialogHeader>
                    <DialogTitle className="text-2xl text-secondary">Postuler chez A.R Froid</DialogTitle>
                    <DialogDescription>Complétez le formulaire, notre équipe vous répondra rapidement.</DialogDescription>
                  </DialogHeader>
                  <form ref={formRef} onSubmit={submitApplication} className="mt-2 grid gap-4 sm:grid-cols-2">
                    <TextField name="nom" label="Nom" required fullWidth />
                    <TextField name="prenom" label="Prénom" required fullWidth />
                    <TextField name="email" label="Email" type="email" required fullWidth />
                    <TextField name="telephone" label="Téléphone" required fullWidth />
                    <TextField name="poste" label="Poste visé" value={poste} onChange={(event) => setPoste(event.target.value)} className="sm:col-span-2" fullWidth />
                    <TextField name="motivation" label="Lettre de motivation" multiline rows={5} className="sm:col-span-2" fullWidth />
                    <label className="sm:col-span-2 rounded-xl border border-dashed border-primary/50 bg-brand-soft p-4 text-sm font-semibold text-secondary">
                      Upload CV
                      <input name="cv" type="file" accept=".pdf,.doc,.docx" className="mt-3 block w-full text-sm" />
                    </label>
                    <Button type="submit" variant="brand" size="lg" className="sm:col-span-2">Envoyer ma candidature</Button>
                  </form>
                </DialogContent>
              </Dialog>
            </motion.article>
          ))}
        </div>
      </section>
      <Snackbar open={toast.open} autoHideDuration={4200} onClose={() => setToast({ open: false, message: "" })} message={toast.message} />
    </main>
  );
}
