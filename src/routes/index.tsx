import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/ar/HomePage";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "A.R Froid et Climatisation | Installation & maintenance" },
      { name: "description", content: "Site professionnel d'A.R Froid et Climatisation : vente, installation, maintenance, dépannage et recrutement." },
      { property: "og:title", content: "A.R Froid et Climatisation" },
      { property: "og:description", content: "Climatisation résidentielle, commerciale, froid professionnel et maintenance technique." },
    ],
  }),
  component: Index,
});

function Index() {
  return <HomePage />;
}
