import type { DonneesMeteo } from '@/services/meteo'
/**
 * Store Pinia pour la météo.
 * Gère la clé API, la ville, les données météo et la mise à jour.
 */
import { acceptHMRUpdate, defineStore } from 'pinia'
import { ref } from 'vue'
import { obtenirMeteo } from '@/services/meteo'
import { ecrire, lire } from '@/services/stockage'

export const useMeteoStore = defineStore('meteo', () => {
  // clés de stockage
  const CLE_API = 'apiKey'
  const CLE_VILLE = 'ville'

  const apiKey = ref<string>('')
  const ville = ref<string>('')
  const chargement = ref<boolean>(false)
  const erreur = ref<string>('')
  const donnees = ref<DonneesMeteo | null>(null)

  async function initialiser () {
    // charge la clé et la ville depuis le stockage
    apiKey.value = await lire<string>(CLE_API, '')
    ville.value = await lire<string>(CLE_VILLE, '')
  }

  async function enregistrerApiKey (cle: string) {
    apiKey.value = cle
    await ecrire(CLE_API, cle)
  }

  async function enregistrerVille (nom: string) {
    ville.value = nom
    await ecrire(CLE_VILLE, nom)
  }

  async function rafraichir () {
    if (!apiKey.value) {
      erreur.value = 'Clé API manquante.'
      return
    }
    if (!ville.value) {
      erreur.value = 'Ville manquante.'
      return
    }
    chargement.value = true
    erreur.value = ''
    try {
      const result = await obtenirMeteo(ville.value, apiKey.value)
      donnees.value = result
    } catch (error: any) {
      erreur.value = error.message ?? 'Erreur météo.'
    } finally {
      chargement.value = false
    }
  }

  return {
    apiKey,
    ville,
    chargement,
    erreur,
    donnees,
    initialiser,
    enregistrerApiKey,
    enregistrerVille,
    rafraichir,
  }
})

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useMeteoStore, import.meta.hot))
}
