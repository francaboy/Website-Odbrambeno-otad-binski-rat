# Čuvajmo kulturu sjećanja

One-page sajt projekta **„Čuvajmo kulturu sjećanja – njegovanje uspomene na Odbrambeno-otadžbinski rat“**.
React 18 + Vite, čist CSS (bez UI biblioteka), sav sadržaj na ćirilici, ijekavica.

## Pokretanje

```bash
npm install        # instalira pakete i automatski skida sve slike u public/slike
npm run dev        # http://localhost:5173
npm run build      # produkcijski build u /dist
npm run preview    # lokalni pregled builda
```

## Struktura

```
src/
  components/      Navigacija, Hero, Uvod, Hronologija, Galerija, Lightbox, Podnozje, Ocilo (SVG)
  data/
    dogadjaji.js   13 događaja za hronologiju (datum, tekst, slika, izvor)
    galerija.js    51 fotografija (opis, kategorija, izvor)
    lokalne-slike.json  mapa URL -> lokalni fajl (puni je skripta ispod)
  lib/             slika() helper, useUlazak() hook za animacije pri skrolu
  styles/          osnova.css + po jedan fajl za svaku sekciju
scripts/
  preuzmi-slike.mjs
```

Novi događaj ili fotografija se dodaje samo u `src/data/*.js` – komponente se ne diraju.

## Fotografije – VAŽNO prije objave

Trenutno se slike učitavaju direktno sa izvornih stranica (lpbr-prnjavor.info, slobodnaevropa.org,
kulturasjecanja.org, glassrpske.com, politika.rs …). To radi, ali:

1. **Hotlink** – ako neki portal uključi zaštitu ili obriše članak, slika nestaje. Galerija takve slike
   automatski sakrije, ali je bolje imati ih lokalno:

   Skripta `scripts/preuzmi-slike.mjs` se pokreće sama poslije `npm install` (postinstall),
   skida sve slike u `public/slike/` i upisuje mapu u `src/data/lokalne-slike.json`.
   Od tog trenutka sajt koristi lokalne kopije (i u `dev` i u `build`).
   Ako neka slika ne prođe, ostaje sa originalnog URL-a – ponovi ručno sa `npm run slike`
   (već skinute se preskaču). Nova slika dodata u `src/data` takođe se skida sa `npm run slike`.

2. **Autorska prava** – većina fotografija pripada autorima/redakcijama (RSE/agencije, Reuters, RTRS,
   arhiva 1. lpbr Prnjavor…). Za javnu objavu treba pismena saglasnost ili licenca. Najjednostavnije:
   kontakt sa lpbr-prnjavor.info (stranica `/kontakt/`) – njihova arhiva je najveći dio galerije.
   Svaka slika u lightboxu i hronologiji ima naveden i linkovan izvor.

3. **Opisi** – pisani su na osnovu potpisa/naziva albuma na izvornoj stranici. Gdje mjesto ili godina
   nisu bili poznati, opis je namjerno uopšten. Prije objave preporuka je da neko iz boračke
   organizacije pregleda opise.

## Podaci u hronologiji

Datumi i brojke provjereni prema: RTRS, SRNA, Večernje novosti, Radio Slobodna Evropa,
Fond za humanitarno pravo, Narodna skupština RS. Gdje se brojevi razlikuju po izvorima
(npr. Dobrovoljačka, egzodus Sarajeva), u tekstu je naveden izvor podatka ili je korištena opisna formulacija.
