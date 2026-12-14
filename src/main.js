import { createApp } from 'vue'
import App from './App.vue'
import vuetify from './plugins/vuetify'
import 'leaflet/dist/leaflet.css'

createApp(App).use(vuetify).mount('#app')

const measurementId = import.meta.env.VITE_APP_GA
if (measurementId) {
  const script = document.createElement('script')
  script.async = true
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(measurementId)
  window.dataLayer = window.dataLayer || []
  function gtag() { window.dataLayer.push(arguments) }
  gtag('js', new Date())
  gtag('config', measurementId)
  document.head.appendChild(script)
}
