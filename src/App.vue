<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { onMounted, ref } from 'vue'
import { useMeteoStore } from '@/stores/meteo'
import { useReglagesStore } from '@/stores/reglages'
// Store réglages
const reglagesStore = useReglagesStore()
const { reglages, charge } = storeToRefs(reglagesStore)
// UI messages
const message = ref('')
const erreur = ref('')

// Store météo
const meteoStore = useMeteoStore()
const { apiKey: apiKeyStore, ville: villeStore, donnees, chargement, erreur: erreurStore } = storeToRefs(meteoStore)
const { initialiser, enregistrerApiKey, enregistrerVille, rafraichir } = meteoStore
// Refs UI météo
const apiKey = ref('')
const city = ref('')
const donneesMeteo = ref(null as any)
const chargementMeteo = ref(false)
const erreurMeteo = ref('')
onMounted(async () => {
  await reglagesStore.charger()
  await initialiser()
  apiKey.value = apiKeyStore.value
  city.value = villeStore.value
  await rafraichir()
  donneesMeteo.value = donnees.value
  chargementMeteo.value = chargement.value
  erreurMeteo.value = erreurStore.value
})
async function basculer (event: Event): Promise<void> {
  const active = (event.target as HTMLInputElement).checked
  erreur.value = ''
  try {
    await reglagesStore.changerActivation(active)
    message.value = active ? 'Extension activée.' : 'Extension désactivée.'
  } catch {
    erreur.value = 'Le réglage n’a pas pu être enregistré. Réessayez.'
  }
}
function enregistrerCle (): void {
  if (apiKey.value) {
    enregistrerApiKey(apiKey.value)
  }
}
function enregistrerVilleInput (): void {
  if (city.value) {
    enregistrerVille(city.value)
  }
}
function rafraichirMeteo (): void {
  rafraichir()
}
</script>

<template>
  <main>
    <h1>MON EXTENSION METEO</h1>
    <p class="aide" />
    <p v-if="!charge" role="status">
      Chargement…
    </p>
    <template v-else>
      <div class="choix">
        <input id="activation" type="checkbox" :checked="reglages.active" @change="basculer">
        <label for="activation">Activer l’extension<span class="aide"> — désactivée, elle n’agit sur aucune page.</span></label>
      </div>
      <p role="status" class="message-succes">
        {{ message }}
      </p>
      <p v-if="erreur" role="alert" class="message-erreur">
        {{ erreur }}
      </p>
      <section class="meteo">
        <h2>Météo</h2>
        <div class="choix">
          <label for="apiKey">Clé API</label>
          <input id="apiKey" v-model="apiKey" type="text" @blur="enregistrerCle">
        </div>
        <div class="choix">
          <label for="city">Ville</label>
          <input id="city" v-model="city" type="text" @blur="enregistrerVilleInput">
        </div>
        <button :disabled="chargementMeteo" @click="rafraichirMeteo">
          Rafraîchir
        </button>
        <p v-if="chargementMeteo" role="status">
          Chargement météo…
        </p>
        <p v-if="erreurMeteo" role="alert" class="message-erreur">
          {{ erreurMeteo }}
        </p>
        <div v-if="donneesMeteo">
          <p>Température actuelle à {{ city }} : {{ donneesMeteo.temperatureActuelle }}°C</p>
          <ul>
            <li v-for="prevision in donneesMeteo.previsions" :key="prevision.date">
              {{ prevision.date }} : {{ prevision.temperature }}°C <img :src="`https://openweathermap.org/img/wn/${prevision.icone}@2x.png`" alt="">
            </li>
          </ul>
        </div>
      </section>
    </template>
  </main>
</template>
