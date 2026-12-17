import { useState } from 'react'
import { useNavigate } from 'react-router'
import { useDispatch, useSelector } from 'react-redux'
import { creerSignalement } from '../store/signalementsSlice.js'
import { selectErreurAction } from '../store/selectors.js'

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
  const erreurAction = useSelector(selectErreurAction)

  const [titre, setTitre] = useState('')
  const [quartier, setQuartier] = useState('Centre-ville')
  const [urgent, setUrgent] = useState(false)

  async function soumettre(event) {
    event.preventDefault()
    if (titre.trim() === '') {
      return
    }
    const resultat = await dispatch(
      creerSignalement({
        titre: titre.trim(),
        categorie: 'Voirie',
        quartier,
        statut: 'Nouveau',
        urgent,
        photo: false,
        description: `Signalement créé pour ${quartier} : ${titre.trim()}.`,
      }),
    )
    if (creerSignalement.fulfilled.match(resultat)) {
      navigate('/signalements')
    }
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

        {erreurAction && (
          <p className="erreur" role="alert">
            {erreurAction}
          </p>
        )}

        <button type="submit">Créer le signalement</button>
      </form>
    </section>
  )
}

export default NouveauSignalement
