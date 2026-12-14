# Covid19 Dashboard Italy

Dashboard Vue 3, Vuetify 3, ApexCharts e Leaflet basata sui [dati della Protezione Civile](https://github.com/pcm-dpc/COVID-19).
Gli intervalli provinciali terminano alla data più recente disponibile. La pagina usa una copia compatta dei dati della Protezione Civile ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)). Lo storico viene caricato solo per la provincia selezionata. Per aggiornare la copia prima della build, eseguire `node --use-env-proxy --use-system-ca scripts/update-data.mjs` con Node 24 aggiornato e includere i file di `public/data` nel commit. Lo script verifica che ogni provincia abbia un valore per ogni giorno nazionale.

## Sviluppo

Usare Node.js 24 e Yarn Classic 1.22.22.

```sh
yarn install --frozen-lockfile
yarn serve
```

Vite usa la porta 8080. Per Google Analytics, facoltativo, impostare un ID pubblico GA4 in `VITE_APP_GA` in `.env.local` prima della build. Sostituisce `VUE_APP_GA`. Le variabili VITE sono visibili nel browser.

## Verifiche

```sh
yarn lint
yarn audit
yarn build
yarn preview
```

Il workflow Dashboard checks esegue lint, build e audit sui push, sulle pull request e ogni lunedì. La build statica in `dist/` usa percorsi relativi per supportare GitHub Pages.

## Docker

`docker compose up --build` serve la dashboard tramite nginx sulla porta 80. Per Analytics passare il valore come argomento di build `VITE_APP_GA`. Se il proxy aziendale usa una CA privata, BuildKit accetta il bundle di fiducia tramite `docker build --secret id=ca_bundle,src=/percorso/ca-certificates.crt .`.
