import { Link } from 'react-router'
import { signalements } from '../data/signalements.js'
import StatCard from '../components/StatCard.jsx'

function TableauDeBord() {
  const total = signalements.length
  const nouveaux = signalements.filter((s) => s.statut === 'Nouveau').length
  const enCours = signalements.filter((s) => s.statut === 'En cours').length
  const urgents = signalements.filter((s) => s.urgent).length

  return (
    <>
      <div className="stats">
        <StatCard libelle="Signalements" valeur={total} />
        <StatCard libelle="Nouveaux" valeur={nouveaux} />
        <StatCard libelle="En cours" valeur={enCours} />
        <StatCard libelle="Urgents" valeur={urgents} />
      </div>
      <p>
        <Link to="/signalements">Voir tous les signalements</Link>
      </p>
    </>
  )
}

export default TableauDeBord
