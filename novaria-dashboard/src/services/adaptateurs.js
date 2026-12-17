export function depuisApi(signalement) {
  return {
    id: signalement.id,
    titre: signalement.titre,
    categorie: signalement.categorie,
    quartier: signalement.quartier,
    statut: signalement.statut,
    urgent: Boolean(signalement.urgent),
    photo: Boolean(signalement.a_photo),
    description: signalement.description,
    signaleLe: signalement.signale_le
      ? new Date(signalement.signale_le).toLocaleDateString('fr-FR')
      : '',
  }
}

export function versApi(signalement) {
  return {
    titre: signalement.titre,
    categorie: signalement.categorie || 'Voirie',
    quartier: signalement.quartier,
    statut: signalement.statut || 'Nouveau',
    urgent: Boolean(signalement.urgent),
    a_photo: Boolean(signalement.photo),
    description: signalement.description,
  }
}
