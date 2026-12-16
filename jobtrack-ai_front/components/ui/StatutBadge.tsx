import type { Candidature } from "@/types/Candidature";

type StatusBadgeProps = {
  status: Candidature["statut"];
};
const couleurs: Record<Candidature["statut"], string> = {
  Envoyé: "bg-orange-100 text-orange-700",
  Entretien: "bg-blue-100 text-blue-700",
  Refusé: "bg-red-100 text-red-700",
};

export default function StatutBadge({ status }: StatusBadgeProps) {
  return <span className={`px-3 py-1 rounded-full text-sm font-medium ${couleurs[status]}`}>{status}</span>;
}
