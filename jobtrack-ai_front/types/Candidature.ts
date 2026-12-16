export type Candidature = {
    id: number,
    entreprise: string,
    poste: string,
    ville: string,
    statut: "Envoyé" | "Entretien" | "Refusé"
}
