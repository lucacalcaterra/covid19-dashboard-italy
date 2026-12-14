import { writeFile } from 'node:fs/promises'
import assert from 'node:assert/strict'

const source = 'https://raw.githubusercontent.com/pcm-dpc/COVID-19/master/dati-json/dpc-covid19-ita-'
async function load(name) {
  const res = await fetch(source + name + '.json')
  if (!res.ok) throw new Error(name + ' HTTP ' + res.status)
  return res.json()
}
const save = (name, data) => writeFile(new URL('../public/data/' + name + '.json', import.meta.url), JSON.stringify(data) + '\n')
const [national, notes, regions, provinces] = await Promise.all(
  ['andamento-nazionale', 'note', 'regioni-latest', 'province-latest'].map(load)
)
const dates = national.map(row => row.data)
assert.ok(dates.length >= 2 && notes.length && regions.length && provinces.length)
assert.equal(regions[0].data, dates.at(-1))
assert.equal(provinces[0].data, dates.at(-1))
const series = new Map()
const files = {}
for (const { codice_provincia: code, denominazione_provincia: name, data, totale_casi } of await load('province')) {
  if (!name || name === 'In fase di definizione/aggiornamento' || name === 'Fuori Regione / Provincia Autonoma') continue
  assert.ok(Number.isInteger(code))
  if (!series.has(name)) series.set(name, [])
  const values = series.get(name)
  assert.equal(data.slice(0, 10), dates[values.length].slice(0, 10), name)
  values.push(totale_casi)
  files[name] = 'province-' + code
}
assert.equal(new Set(Object.values(files)).size, series.size)
assert.ok(series.has('Milano'))
for (const [name, values] of series) assert.equal(values.length, dates.length, name)
for (const [name, values] of series) await save(files[name], values)
const markers = rows => rows.filter(r => r.lat != null && r.long != null).map(
  ({ lat, long, totale_casi, denominazione_provincia, denominazione_regione }) =>
    ({ lat, long, totale_casi, denominazione_provincia, denominazione_regione })
)
await save('map', { regions: markers(regions), provinces: markers(provinces) })
await save('notes', notes.map(({ data, note }) => ({ data, note })))
await save('national', {
  files,
  rows: national.map(({ data, totale_positivi, variazione_totale_positivi, dimessi_guariti, deceduti, totale_casi, nuovi_positivi }) =>
    ({ data, totale_positivi, variazione_totale_positivi, dimessi_guariti, deceduti, totale_casi, nuovi_positivi })),
})
console.log(series.size, 'provinces through', dates.at(-1))
