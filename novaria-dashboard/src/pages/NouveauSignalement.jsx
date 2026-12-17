import { useState } from 'react'
import { useNavigate } from 'react-router'
import { useDispatch } from 'react-redux'
import { ajouter } from '../store/signalementsSlice.js'

const quartiers = [
  'Centre-ville',
  'Quartier Gare',
  'Parc Nord',
  'Les Écoliers',
  'Quartier Liberté',
  'Marché',
]

function NouveauSignalement() {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const [titre, setTitre] = useState('')
  const [quartier, setQuartier] = useState('Centre-ville')
  const [urgent, setUrgent] = useState(false)

  function soumettre(event) {
    event.preventDefault()
    if (titre.trim() === '') {
      return
    }
    dispatch(ajouter(titre.trim(), quartier, urgent))
    navigate('/signalements')
  }

  return (
    <section className="encadre">
      <h2>Nouveau signalement</h2>
      <form className="formulaire" onSubmit={soumettre}>
        <label htmlFor="titre-signalement">Titre</label>
        <input
          id="titre-signalement"
          type="text"
          value={titre}
          onChange={(e) => setTitre(e.target.value)}
          placeholder="Ex : Fuite d'eau rue des Lilas"
        />

        <label htmlFor="quartier-signalement">Quartier</label>
        <select
          id="quartier-signalement"
          value={quartier}
          onChange={(e) => setQuartier(e.target.value)}
        >
          {quartiers.map((q) => (
            <option key={q} value={q}>
              {q}
            </option>
          ))}
        </select>

        <label>
          <input
            type="checkbox"
            checked={urgent}
            onChange={(e) => setUrgent(e.target.checked)}
          />{' '}
          Urgent
        </label>

        <button type="submit">Créer le signalement</button>
      </form>
    </section>
  )
}

export default NouveauSignalement
