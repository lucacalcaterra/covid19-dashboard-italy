<template>
  <v-app>
    <v-app-bar color="primary" style="z-index: 1001">
      <div class="d-flex align-center">
        <v-toolbar-title>Dashboard - Covid 19 - ITALIA</v-toolbar-title>
      </div>

      <v-spacer></v-spacer>
    </v-app-bar>

    <v-main>
      <v-container fluid>
        <p class="text-body-2 mb-3" v-if="jsonTrendNazione.length">
          Dati al {{ new Date(jsonTrendNazione.at(-1).data).toLocaleDateString('it-IT') }}
          · <a href="https://github.com/pcm-dpc/COVID-19">Protezione Civile</a>
          · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>
        </p>
        <v-progress-linear v-if="isLoading" indeterminate color="primary" />
        <v-alert v-if="error" type="error">{{ error }}
          <v-btn variant="text" @click="loadData">Riprova</v-btn>
        </v-alert>
        <v-row no-gutters>
          <v-col cols="12">
            <dati-nazionali
              :jsonTrendNazione="jsonTrendNazione"
              :jsonNote="jsonNote"
            ></dati-nazionali>
          </v-col>
        </v-row>
        <v-spacer></v-spacer>
        <v-row>
          <v-col lg="3" md="12" sm="12" cols="12">
            <v-card
              class="mx-auto pa-2 fill-height"
              :elevation="6"
            >
              <v-card-subtitle class="text-subtitle-1 pa-1"
                >Mappa
              </v-card-subtitle>
              <italy-map
                v-if="jsonRegioniLatest.length"
                :jsonRegioniLatest="jsonRegioniLatest"
                :jsonProvinceLatest="jsonProvinceLatest"
              ></italy-map>
              <v-skeleton-loader
                v-else-if="isLoading"
                class=""
                type="card"
              ></v-skeleton-loader>
            </v-card>
          </v-col>
          <v-col lg="5" md="12" sm="12" cols="12">
            <v-card
              width="100%"
              class="mx-auto pa-2 fill-height"
              :elevation="6"
            >
              <v-card-subtitle class="text-subtitle-1 pa-1"
                >Trend Nazione
              </v-card-subtitle>
              <v-card flat class="mt-5">
                <chart-trend-nazione
                  v-if="jsonTrendNazione.length"
                  :chartData="jsonTrendNazione"
                ></chart-trend-nazione>
              </v-card>
            </v-card>
          </v-col>
          <v-col lg="4" md="12" sm="12" cols="12">
            <v-card
              class="mx-auto pa-2 fill-height"
              :elevation="6"
            >
              <v-card-subtitle class="text-subtitle-1 pa-1"
                >Trend Provincia
              </v-card-subtitle>
              <v-col cols="12">
                <v-autocomplete
                  hide-details
                  v-model="selProv"
                  :items="province"
                  @update:model-value="selPeriodo = 0"
                  label="Provincia"
                ></v-autocomplete>
              </v-col>
              <v-col cols="12">
                <v-chip-group
                  v-model="selPeriodo"
                  color="primary"
                  mandatory
                >
                  <v-chip size="x-small" v-for="(periodo, index) in periodi" :value="index" :key="periodo">{{
                    periodo
                  }}</v-chip>
                </v-chip-group>
              </v-col>

              <!-- <p class="font-weight-black pa-2 pt-5">Provincia</p> -->
              <v-progress-linear v-if="loadingProvince" indeterminate />
              <v-alert v-if="provinceError" type="error">
                Storico provinciale non disponibile.
                <v-btn variant="text" @click="loadProvince">Riprova</v-btn>
              </v-alert>
              <chart-province
                v-if="datiTrendProvSel.length"
                :chartData="datiTrendProvSel"
              ></chart-province>
            </v-card>
          </v-col>
        </v-row>
        <v-row align="center" justify="center">
          <v-col
            class="d-flex text-center justify-center align-center"
            cols="12"
          >
            <v-card flat class="d-flex text-center justify-center align-center">
              <span class="text-subtitle-2"
                >{{ new Date().getFullYear() }} - Luca Calcaterra - built with
              </span>
              <a href="https://vuejs.org/" target="_blank">
                <img
                  class="mx-2"
                  alt="Vue" src="./assets/vue-logo.svg"
                  height="30"
                  width="30"
                 />
              </a>
              +
              <a href="https://vuetifyjs.com/" target="_blank">
                <img
                  class="mx-2"
                  alt="Vuetify" src="./assets/vuetify-logo.svg"
                  height="30"
                  width="30"
                 />
              </a>
              +
              <a href="https://apexcharts.com/" target="_blank">
                <img
                  class="mx-2"
                  alt="ApexCharts" src="./assets/apexchart-logo.png"
                  height="30"
                  width="30"
                 />
              </a>
              <v-spacer></v-spacer>
              <a
                href="https://github.com/lucacalcaterra/Covid19-Dashboard-Italy/"
                target="_blank"
              >
                <img
                  class="mx-2"
                  alt="GitHub" src="./assets/github-logo.png"
                  height="30"
                  width="30"
                 />
              </a>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </v-main>
  </v-app>
</template>

<script setup>
import { computed, defineAsyncComponent, watch, onMounted, ref, shallowRef } from 'vue'
import DatiNazionali from './components/DatiNazionali.vue'
const ChartTrendNazione = defineAsyncComponent(() => import('./components/ChartTrendNazione.vue'))
const ItalyMap = defineAsyncComponent(() => import('./components/ItalyMap.vue'))
const ChartProvince = defineAsyncComponent(() => import('./components/ChartProvince.vue'))

const isLoading = ref(true)
const error = ref('')
const selProv = ref('Milano')
const selPeriodo = ref(0)
const periodi = ['Tutto', '1 Sett.', '1 Mese', '3 Mesi', '6 Mesi']
const jsonNote = shallowRef([])
const jsonTrendNazione = shallowRef([])
const jsonRegioniLatest = shallowRef([])
const jsonProvinceLatest = shallowRef([])
const files = shallowRef({})
const province = computed(() => Object.keys(files.value).sort())
const selectedRows = shallowRef([])
const loadingProvince = ref(false)
const provinceError = ref(false)
const cache = new Map()

const datiTrendProvSel = computed(() => {
  const rows = selectedRows.value
  if (!rows.length || !selPeriodo.value) return rows
  const start = new Date(rows.at(-1).date)
  if (selPeriodo.value === 1) {
    start.setDate(start.getDate() - 7)
  } else {
    const day = start.getDate()
    start.setMonth(start.getMonth() - [1, 3, 6][selPeriodo.value - 2], 1)
    const last = new Date(start.getFullYear(), start.getMonth() + 1, 0)
    start.setDate(Math.min(day, last.getDate()))
  }
  return rows.filter(row => row.date >= start.getTime())
})

async function dataset(name) {
  const response = await fetch(`./data/${name}.json`)
  if (!response.ok) throw new Error(name)
  return response.json()
}

let requestId = 0
async function loadProvince() {
  const id = ++requestId
  selectedRows.value = []
  provinceError.value = false
  loadingProvince.value = false
  const file = files.value[selProv.value]
  if (!file) return
  loadingProvince.value = true
  try {
    const totals = cache.get(file) ?? await dataset(file)
    if (id !== requestId) return
    if (totals.length !== jsonTrendNazione.value.length) throw new Error(file)
    cache.set(file, totals)
    selectedRows.value = totals.map((total, i) => ({
      date: Date.parse(jsonTrendNazione.value[i].data), total,
    }))
  } catch {
    if (id === requestId) provinceError.value = true
  } finally {
    if (id === requestId) loadingProvince.value = false
  }
}
watch([selProv, files], loadProvince)

async function loadData() {
  error.value = ''
  isLoading.value = true
  const results = await Promise.allSettled([
    dataset('national').then(({ rows, files: index }) => {
      jsonTrendNazione.value = rows
      files.value = index
    }),
    dataset('map').then(({ regions, provinces }) => {
      jsonRegioniLatest.value = regions
      jsonProvinceLatest.value = provinces
    }),
    dataset('notes').then(notes => { jsonNote.value = notes }),
  ])
  if (results.some(result => result.status === 'rejected')) {
    error.value = 'Impossibile caricare tutti i dati della Protezione Civile.'
  }
  isLoading.value = false
}

onMounted(loadData)
</script>
