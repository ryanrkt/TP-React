import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router'
import Layout from './components/Layout.jsx'
import RouteProtegee from './components/RouteProtegee.jsx'
import Accueil from './pages/Accueil.jsx'
import Connexion from './pages/Connexion.jsx'
import Signalements from './pages/Signalements.jsx'
import NonTrouvee from './pages/NonTrouvee.jsx'

const Statistiques = lazy(() => import('./pages/Statistiques.jsx'))
const SignalementDetail = lazy(() => import('./pages/SignalementDetail.jsx'))
const NouveauSignalement = lazy(() => import('./pages/NouveauSignalement.jsx'))

function App() {
  return (
    <Suspense
      fallback={<p className="chargement" role="status">Chargement de la page…</p>}
    >
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Accueil />} />
          <Route path="connexion" element={<Connexion />} />
          <Route element={<RouteProtegee />}>
            <Route path="signalements" element={<Signalements />} />
            <Route path="signalements/nouveau" element={<NouveauSignalement />} />
            <Route path="signalements/:id" element={<SignalementDetail />} />
            <Route path="statistiques" element={<Statistiques />} />
          </Route>
          <Route path="*" element={<NonTrouvee />} />
        </Route>
      </Routes>
    </Suspense>
  )
}

export default App