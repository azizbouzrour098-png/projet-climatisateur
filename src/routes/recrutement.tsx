import { createFileRoute } from "@tanstack/react-router";
import { RecruitmentPage } from "@/components/ar/RecruitmentPage";

export const Route = createFileRoute("/recrutement")({
  head: () => ({
    meta: [
      { title: "Recrutement | A.R Froid et Climatisation" },
      { name: "description", content: "Consultez les offres d'emploi d'A.R Froid et Climatisation et postulez en ligne." },
      { property: "og:title", content: "Recrutement | A.R Froid et Climatisation" },
      { property: "og:description", content: "Techniciens, frigoristes et profils techniques : rejoignez A.R Froid et Climatisation." },
    ],
  }),
  component: RecruitmentPage,
});
