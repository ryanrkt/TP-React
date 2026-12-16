import { useState } from 'react'

function Connexion({ onConnexion }) {
  const [nomSaisi, setNomSaisi] = useState('')

  function valider(event) {
    event.preventDefault()
    if (nomSaisi.trim() !== '') {
      onConnexion(nomSaisi.trim())
    }
  }

  return (
    <>
      <header className="entete">
        <h1>Novaria Signal</h1>
        <p>Accès réservé aux agents des services municipaux</p>
      </header>
      <section className="encadre">
        <h2>Connexion</h2>
        <form className="formulaire" onSubmit={valider}>
          <label htmlFor="agent">Nom de l&apos;agent</label>
          <input
            id="agent"
            type="text"
            value={nomSaisi}
            onChange={(event) => setNomSaisi(event.target.value)}
          />
          <button type="submit">Se connecter</button>
        </form>
      </section>
    </>
  )
}

export default Connexion
