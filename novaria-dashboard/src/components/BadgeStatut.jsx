function BadgeStatut({ statut }) {
  let classe = 'statut-nouveau'

  if (statut === 'En cours') {
    classe = 'statut-en-cours'
  } else if (statut === 'Résolu') {
    classe = 'statut-resolu'
  }

  return <span className={`badge ${classe}`}>{statut}</span>
}

export default BadgeStatut
