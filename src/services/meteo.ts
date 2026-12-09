/**
 * Service météo – appels à OpenWeatherMap.
 * L'extension ne stocke jamais la clé en dur ; elle est fournie par l'utilisateur.
 * Le résultat minimal attendu par l'UI :
 *   - temperatureActuelle (number)
 *   - previsions (Array<{date: string, temperature: number, icone: string}>) pour 3 jours
 */
export interface DonneesMeteo {
  temperatureActuelle: number
  previsions: Array<{ date: string, temperature: number, icone: string }>
}

/**
 * Construit l'URL d'appel à l'API OpenWeatherMap.
 * On utilise le point d'accès "weather" pour la température actuelle et "forecast" pour les prévisions.
 */
function construireUrl (ville: string, cleApi: string): { actuel: string, prevision: string } {
  const base = 'https://api.openweathermap.org/data/2.5'
  const params = `?q=${encodeURIComponent(ville)}&units=metric&lang=fr&appid=${cleApi}`
  return {
    actuel: `${base}/weather${params}`,
    prevision: `${base}/forecast${params}&cnt=24`, // 24 heures ≈ 3 prévisions 8h
  }
}

/**
 * Récupère les données météo pour une ville donnée.
 * Lance deux fetch parallèles et combine les réponses.
 */
export async function obtenirMeteo (ville: string, cleApi: string): Promise<DonneesMeteo> {
  const urls = construireUrl(ville, cleApi)
  const [reponseActuelle, reponsePrevision] = await Promise.all([
    fetch(urls.actuel),
    fetch(urls.prevision),
  ])
  if (!reponseActuelle.ok) {
    throw new Error('Erreur météo actuelle')
  }
  if (!reponsePrevision.ok) {
    throw new Error('Erreur prévisions météo')
  }
  const dataActuelle = await reponseActuelle.json()
  const dataPrevision = await reponsePrevision.json()

  const temperatureActuelle = dataActuelle.main.temp as number
  // Extraction de trois jours distincts au même moment (midi) si possible
  const previsions: DonneesMeteo['previsions'] = []
  const today = new Date()
  for (let jour = 1; jour <= 3; jour++) {
    const cible = new Date(today)
    cible.setDate(cible.getDate() + jour)
    cible.setHours(12, 0, 0, 0)
    // Trouve l'élément du tableau le plus proche de la date cible
    const proche = dataPrevision.list.reduce((prev: any, cur: any) => {
      const diffPrev = Math.abs(new Date(prev.dt * 1000).getTime() - cible.getTime())
      const diffCur = Math.abs(new Date(cur.dt * 1000).getTime() - cible.getTime())
      return diffCur < diffPrev
        ? cur
        : prev
    })
    previsions.push({
      date: cible.toISOString().split('T')[0],
      temperature: proche.main.temp as number,
      icone: proche.weather[0].icon as string,
    })
  }

  return { temperatureActuelle, previsions }
}
