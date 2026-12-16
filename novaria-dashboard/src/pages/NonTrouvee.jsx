import { Link } from 'react-router'

function NonTrouvee() {
  return (
    <section className="encadre">
      <h2>Page introuvable</h2>
      <p>Cette adresse n&apos;existe pas.</p>
      <Link to="/">Retour à l&apos;accueil</Link>
    </section>
  )
}

export default NonTrouvee
