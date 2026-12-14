<template>
  <div v-resize="onResize">
    <v-toolbar flat>
      <v-chip-group
        v-model="selModalita"
        mandatory
        color="primary"
      >
        <v-chip v-for="(modo, i) in modalita" :value="i" :key="modo">{{ modo }}</v-chip>
        <v-spacer></v-spacer>
      </v-chip-group>
      <v-spacer></v-spacer>
      <v-chip size="small" @click="onResize()">reset zoom</v-chip>
    </v-toolbar>

    <l-map
      style="height: 466px; border: 1px solid lightgray"
      ref="mappa"
      :zoom="zoom"
      :center="center"
      :use-global-leaflet="false" :options="{ zoomSnap: 0.5 }"
    >
      <l-tile-layer :url="url" :attribution="attribution" />
      <l-circle-marker
        color="#1976d2"
        fill-color="#35A7DB"
        :fill-opacity="0.3"
        v-for="(marker, index) in markers"
        :key="index"
        :lat-lng="marker.latlng"
        :radius="marker.radius"
      >
        <l-tooltip :options="{ permanent: false, interactive: false }">
          <div>
            <div>
              <h2>{{ marker.denominazione }}</h2>
            </div>
            <div>
              <h3>tot: {{ marker.totale_casi }}</h3>
            </div>
          </div>
        </l-tooltip>
      </l-circle-marker>
    </l-map>
  </div>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import { LMap, LTileLayer, LCircleMarker, LTooltip } from '@vue-leaflet/vue-leaflet'

const props = defineProps({
  jsonRegioniLatest: Array,
  jsonProvinceLatest: Array,
})
const modalita = ['Regioni', 'Province']
const selModalita = ref(1)
const mappa = ref(null)
const zoom = 5.5
const center = [42.146902, 12.502441]
const url = 'https://{s}.basemaps.cartocdn.com/rastertiles/light_all/{z}/{x}/{y}.png'
const attribution = '&copy; <a href="https://osm.org/copyright">OpenStreetMap</a> &copy; CARTO'

function onResize() {
  mappa.value?.leafletObject?.invalidateSize().setView(center, zoom)
}
watch(selModalita, onResize)

const markers = computed(() => {
  const regions = selModalita.value === 0
  const rows = regions ? props.jsonRegioniLatest : props.jsonProvinceLatest
  const max = Math.max(1, ...rows.map(row => row.totale_casi))
  return rows.map(row => ({
    latlng: [row.lat, row.long],
    denominazione: regions ? row.denominazione_regione : row.denominazione_provincia,
    totale_casi: row.totale_casi,
    radius: 3 + 22 * row.totale_casi / max,
  }))
})
</script>
