
import { useState } from 'react'
import { signalements } from '../data/signalements.js'
import FiltreStatut from '../components/FiltreStatut.jsx'
import SignalementCard from '../components/SignalementCard.jsx'

function Signalements() {
  const [statutChoisi, setStatutChoisi] = useState('Tous')

  const signalementsAffiches =
    statutChoisi === 'Tous'
      ? signalements
      : signalements.filter((s) => s.statut === statutChoisi)

  return (
    <>
      <FiltreStatut statutChoisi={statutChoisi} onChoisir={setStatutChoisi} />
      <p className="resume" role="status">
        {signalementsAffiches.length} signalement(s) affiché(s)
      </p>
      <div className="liste">
        {signalementsAffiches.map((signalement) => (
          <SignalementCard key={signalement.id} signalement={signalement} />
        ))}
      </div>
    </>
  )
}

export default Signalements
