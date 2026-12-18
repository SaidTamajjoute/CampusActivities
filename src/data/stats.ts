import { activites, Activite } from "./activites";

export function placesRestantes(a: Activite): number {
  return a.capacite - a.inscrits;
}

export function estComplete(a: Activite): boolean {
  return placesRestantes(a) === 0;
}

export function getDisponibles(liste: Activite[] = activites): Activite[] {
  return liste.filter((a) => placesRestantes(a) > 0);
}

export function getStats(liste: Activite[] = activites) {
  const total = liste.length;
  const completes = liste.filter(estComplete).length;
  const disponibles = total - completes;
  const placesTotales = liste.reduce((s, a) => s + a.capacite, 0);
  const inscritsTotal = liste.reduce((s, a) => s + a.inscrits, 0);
  const placesLibres = placesTotales - inscritsTotal;

  return { total, completes, disponibles, placesTotales, inscritsTotal, placesLibres };
}
export function filtrerActivites(
  liste: Activite[],
  categorie?: string,
  disponibles?: string
): Activite[] {
  let resultat = liste; // même référence, mais filter() ne modifie jamais l'original

  if (categorie) {
    resultat = resultat.filter((a) => a.type === categorie);
  }
  if (disponibles === "1") {
    resultat = resultat.filter((a) => !estComplete(a));
  }
  return resultat;
}