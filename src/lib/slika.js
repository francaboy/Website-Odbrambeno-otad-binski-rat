import lokalne from '../data/lokalne-slike.json'

// Ako je `npm run slike` skinuo fotografiju u public/slike, koristimo lokalnu verziju.
// U suprotnom ide originalni URL sa izvorne stranice.
export function slika(url) {
  const fajl = lokalne[url]
  return fajl ? import.meta.env.BASE_URL + 'slike/' + fajl : url
}
