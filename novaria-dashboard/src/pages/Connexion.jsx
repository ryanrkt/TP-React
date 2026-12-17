import { useState } from 'react'
import { useNavigate } from 'react-router'
import { useDispatch } from 'react-redux'
import { connecter } from '../store/authSlice.js'

function Connexion() {
  const [nomSaisi, setNomSaisi] = useState('')
  const dispatch = useDispatch()
  const navigate = useNavigate()

  function valider(event) {
    event.preventDefault()
    if (nomSaisi.trim() !== '') {
      dispatch(connecter(nomSaisi.trim()))
      navigate('/')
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
