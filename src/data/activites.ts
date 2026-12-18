
export type Activite = {
  id: string;
  titre: string;
  type: "atelier" | "conference" | "visite" | "forum";
  capacite: number;
  inscrits: number;
  lieu: string;
  description: string;
};

export const activites: Activite[] = [
  {
    id: "a1",
    titre: "Atelier Expo",
    type: "atelier",
    capacite: 12,
    inscrits: 9,
    lieu: "FSA Ouarzazate",
    description: "Atelier de découverte et de présentation des projets."
  },
  {
    id: "a2",
    titre: "Initiation Git",
    type: "atelier",
    capacite: 18,
    inscrits: 18,
    lieu: "Salle informatique",
    description: "Initiation à la gestion de versions avec Git."
  },
  {
    id: "a3",
    titre: "Conférence IA",
    type: "conference",
    capacite: 60,
    inscrits: 45,
    lieu: "Amphithéâtre",
    description: "Conférence sur les applications de l'intelligence artificielle."
  },
  {
    id: "a4",
    titre: "Visite laboratoire",
    type: "visite",
    capacite: 15,
    inscrits: 12,
    lieu: "Laboratoire de la FSA",
    description: "Visite et découverte des équipements du laboratoire."
  },
  {
    id: "a5",
    titre: "UX mobile",
    type: "atelier",
    capacite: 20,
    inscrits: 11,
    lieu: "FSA Ouarzazate",
    description: "Atelier sur l'expérience utilisateur des applications mobiles."
  },
  {
    id: "a6",
    titre: "Forum stages",
    type: "forum",
    capacite: 80,
    inscrits: 70,
    lieu: "FSA Ouarzazate",
    description: "Forum de rencontre entre étudiants et entreprises."
  },
];
