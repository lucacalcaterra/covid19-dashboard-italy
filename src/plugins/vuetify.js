import 'vuetify/styles'
import '@mdi/font/css/materialdesignicons.css'
import { createVuetify } from 'vuetify'
import { VAlert, VApp, VAppBar, VAutocomplete, VBtn, VCard, VCardSubtitle, VCardText, VCardTitle, VChip, VChipGroup, VCol, VContainer, VDivider, VListItem, VListItemTitle, VMain, VProgressLinear, VRow, VSkeletonLoader, VSpacer, VToolbar, VToolbarTitle, VVirtualScroll } from 'vuetify/components'
import { Resize } from 'vuetify/directives'
import { it } from 'vuetify/locale'

export default createVuetify({
  components: { VAlert, VApp, VAppBar, VAutocomplete, VBtn, VCard, VCardSubtitle, VCardText, VCardTitle, VChip, VChipGroup, VCol, VContainer, VDivider, VListItem, VListItemTitle, VMain, VProgressLinear, VRow, VSkeletonLoader, VSpacer, VToolbar, VToolbarTitle, VVirtualScroll },
  directives: { Resize },
  locale: { locale: 'it', messages: { it } },
  theme: { themes: { light: { colors: { primary: '#1976d2' } } } },
})
