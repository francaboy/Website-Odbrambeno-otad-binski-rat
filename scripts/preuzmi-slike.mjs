// Skida sve fotografije (hero, hronologija, galerija) u public/slike
// i upisuje mapu URL -> fajl u src/data/lokalne-slike.json.
//
// Pokreće se samo poslije `npm install` (postinstall), a može i ručno: npm run slike
// Već skinute slike se preskaču, pa je svako sljedeće pokretanje skoro trenutno.
// Ako neka slika ne može da se skine, sajt za nju i dalje koristi originalni URL.

import { mkdir, writeFile, readFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { galerija } from '../src/data/galerija.js'
import { dogadjaji } from '../src/data/dogadjaji.js'

const koren = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const folder = path.join(koren, 'public', 'slike')
const mapaFajl = path.join(koren, 'src', 'data', 'lokalne-slike.json')

const HERO = 'https://lpbr-prnjavor.info/wp-content/uploads/2020/11/1.lpb-IKM-scaled.jpg'
const ISTOVREMENO = 6 // koliko slika se skida paralelno
const TIMEOUT_MS = 20000

const spisak = [
  { ime: 'hero', url: HERO },
  ...dogadjaji.map((d) => ({ ime: 'hronologija-' + d.id, url: d.slika.src })),
  ...galerija.map((g) => ({ ime: 'galerija-' + g.id, url: g.src }))
]

const ekstenzija = (url, tip = '') => {
  if (tip.includes('png')) return '.png'
  if (tip.includes('webp')) return '.webp'
  const e = path.extname(new URL(url).pathname).toLowerCase()
  if (e === '.jpeg') return '.jpg'
  return ['.jpg', '.png', '.webp'].includes(e) ? e : '.jpg'
}

async function ucitajMapu() {
  try {
    return JSON.parse(await readFile(mapaFajl, 'utf8'))
  } catch {
    return {}
  }
}

async function skini({ ime, url }) {
  const ctrl = new AbortController()
  const t = setTimeout(() => ctrl.abort(), TIMEOUT_MS)
  try {
    const odg = await fetch(url, {
      signal: ctrl.signal,
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36',
        Accept: 'image/avif,image/webp,image/*,*/*;q=0.8'
      }
    })
    if (!odg.ok) throw new Error('HTTP ' + odg.status)
    const tip = odg.headers.get('content-type') || ''
    if (!tip.startsWith('image/')) throw new Error('nije slika (' + (tip || 'bez tipa') + ')')
    const podaci = Buffer.from(await odg.arrayBuffer())
    if (podaci.length < 2000) throw new Error('fajl premali (' + podaci.length + ' B)')
    const fajl = ime + ekstenzija(url, tip)
    await writeFile(path.join(folder, fajl), podaci)
    return fajl
  } finally {
    clearTimeout(t)
  }
}

async function main() {
  await mkdir(folder, { recursive: true })
  const mapa = await ucitajMapu()

  // izbaci iz mape URL-ove kojih više nema u podacima (obrisane slike)
  const aktuelni = new Set(spisak.map((s) => s.url))
  for (const url of Object.keys(mapa)) if (!aktuelni.has(url)) delete mapa[url]

  const zaSkidanje = spisak.filter(
    (s) => !(mapa[s.url] && existsSync(path.join(folder, mapa[s.url])))
  )

  console.log(
    `\n[slike] ${spisak.length - zaSkidanje.length}/${spisak.length} već lokalno, skidam ${zaSkidanje.length}...`
  )

  const pali = []
  let i = 0
  const radnik = async () => {
    while (i < zaSkidanje.length) {
      const stavka = zaSkidanje[i++]
      try {
        mapa[stavka.url] = await skini(stavka)
        console.log('  ✓', mapa[stavka.url])
      } catch (e) {
        pali.push(stavka.ime)
        console.warn('  ✗', stavka.ime, '-', e.name === 'AbortError' ? 'timeout' : e.message)
      }
    }
  }
  await Promise.all(Array.from({ length: ISTOVREMENO }, radnik))

  // sortirano po imenu fajla da diff u gitu bude čitljiv
  const sortirano = Object.fromEntries(
    Object.entries(mapa).sort((a, b) => a[1].localeCompare(b[1]))
  )
  await writeFile(mapaFajl, JSON.stringify(sortirano, null, 2) + '\n')

  console.log(`[slike] Gotovo: ${Object.keys(sortirano).length}/${spisak.length} slika je lokalno (public/slike).`)
  if (pali.length) {
    console.log('[slike] Nisu skinute, ostaju sa originalnog URL-a:', pali.join(', '))
    console.log('[slike] Pokreni ponovo kasnije: npm run slike')
  }
}

// nikad ne obaraj `npm install` zbog slika
main().catch((e) => {
  console.warn('[slike] Preskačem skidanje slika:', e.message)
})
