<template>
  <v-card
    height="100%"
    width="100%"
    class="mx-auto pa-2"
    :elevation="6"
  >
    <v-row v-if="jsonNazioneOggi" class="mx-auto">
      <v-col lg="2" cols="6">
        <v-card height="100%" class="" color="red" :elevation="6" tile>
          <v-card-title class="text-left">
            <span class="text-h6 font-weight-light text-white"
              >Attuali Positivi
            </span></v-card-title
          >
          <v-card-text
            class="text-h6 text-center font-weight-black text-white"
            >{{ jsonNazioneOggi.totale_positivi }}</v-card-text
          >
          <v-divider style="border-color: white"></v-divider>
          <v-card-subtitle
            class="text-caption text-center font-weight-light text-white"
            >Variazione 24h</v-card-subtitle
          >
          <v-card-text
            class="text-h6 text-center font-weight-light text-white"
            >{{ jsonNazioneOggi.variazione_totale_positivi }}</v-card-text
          >
        </v-card>
      </v-col>
      <v-col lg="2" cols="6">
        <v-card
          height="100%"
          class=""
          color="green"
          :elevation="6"

          tile
        >
          <v-card-title class="text-left">
            <span class="text-h6 font-weight-light text-white"
              >Dimessi/Guariti
            </span></v-card-title
          >
          <v-card-text
            class="text-h6 text-center font-weight-black text-white"
            >{{ jsonNazioneOggi.dimessi_guariti }}</v-card-text
          >
          <v-divider style="border-color: white"></v-divider>
          <v-card-subtitle
            class="text-caption text-center font-weight-light text-white"
            >Variazione 24h</v-card-subtitle
          >
          <v-card-text
            v-if="jsonNazioneOggi.dimessi_guariti"
            class="text-h6 text-center font-weight-light text-white"
            >{{
              jsonNazioneOggi.dimessi_guariti - jsonNazioneIeri.dimessi_guariti
            }}</v-card-text
          >
        </v-card>
      </v-col>
      <v-col lg="2" cols="6">
        <v-card
          height="100%"
          class=""
          color="black"
          :elevation="6"

          tile
        >
          <v-card-title class="text-left">
            <span class="text-h6 font-weight-light text-white"
              >Deceduti
            </span></v-card-title
          >
          <v-card-text
            class="text-h6 text-center font-weight-bold text-white"
          >
            {{ jsonNazioneOggi.deceduti }}
          </v-card-text>
          <v-divider style="border-color: white"></v-divider>
          <v-card-subtitle
            class="text-caption text-center font-weight-light text-white"
            >Variazione 24h</v-card-subtitle
          >
          <v-card-text
            class="text-h6 text-center font-weight-light text-white"
            >{{
              jsonNazioneOggi.deceduti - jsonNazioneIeri.deceduti
            }}</v-card-text
          >
        </v-card>
      </v-col>
      <v-col lg="2" cols="6">
        <v-card
          height="100%"
          class=""
          color="orange"
          :elevation="6"

          tile
        >
          <v-card-title class="text-left">
            <span class="text-h6 font-weight-light text-white"
              >Totale Casi
            </span></v-card-title
          >
          <v-card-text
            class="text-h6 text-center font-weight-black text-white"
          >
            {{ jsonNazioneOggi.totale_casi }}</v-card-text
          >
          <v-divider style="border-color: white"></v-divider>
          <v-card-subtitle
            class="text-caption text-center font-weight-light text-white"
            >Variazione 24h</v-card-subtitle
          >
          <v-card-text
            class="text-h6 text-center font-weight-light text-white"
            >{{ jsonNazioneOggi.nuovi_positivi }}</v-card-text
          >
        </v-card>
      </v-col>
      <v-col lg="4" cols="12">
        <v-card>
          <v-card-subtitle>Notizie</v-card-subtitle>
          <v-virtual-scroll :items="jsonNoteCron" height="175" v-slot="{ item }">
              <v-list-item density="compact">
                  <v-list-item-title class="text-left">
                    {{ formatData(item.data) }}
                  </v-list-item-title>
                  <span class="text-body-2 text-justify">{{ item.note }}</span>
              </v-list-item>
          </v-virtual-scroll>
        </v-card>
      </v-col>
    </v-row>
  </v-card>
</template>

<script>
export default {
  components: {},
  props: {
    jsonTrendNazione: {
      type: Array,
    },
    jsonNote: {
      type: Array,
    },
  },
  data: function () {
    return {};
  },
  methods: {
    formatData: function (data) {
      let d = new Date(data);
      //let datastr = d.getDay() + "/" + d.getMonth() + "/" + d.getFullYear();
      return d.toLocaleString("it-IT");
    },
  },
  mounted() {},

  computed: {
    jsonNoteCron() {
      const rev = [...this.jsonNote];
      return rev.reverse();
    },

    jsonNazioneIeri() {
      return this.jsonTrendNazione[this.jsonTrendNazione.length - 2];
    },
    jsonNazioneOggi() {
      return this.jsonTrendNazione[this.jsonTrendNazione.length - 1];
    },
  },
};
</script>