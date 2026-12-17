const CLE = 'novaria-signal-session'

export function chargerSession() {
  try {
    const texte = sessionStorage.getItem(CLE)
    if (texte === null) {
      return undefined
    }
    const session = JSON.parse(texte)
    return {
      auth: {
        agent: session.agent || '',
        token: session.token || null,
        statut: 'succes',
        erreur: null,
      },
    }
  } catch {
    return undefined
  }
}

export function sauvegarderSession(auth) {
  try {
    if (!auth.token) {
      sessionStorage.removeItem(CLE)
    } else {
      sessionStorage.setItem(
        CLE,
        JSON.stringify({ agent: auth.agent, token: auth.token }),
      )
    }
  } catch {
    // Stockage indisponible
  }
}
