// Galerija – 52 fotografije
// kategorije: polozaj | zbjeg | spomen
// Opisi su pisani prema podacima sa izvorne stranice (naziv albuma, potpis, datum u nazivu fajla).
// Prije objave provjeriti prava korišćenja sa vlasnicima arhiva (vidi README).

const LP = 'https://lpbr-prnjavor.info/wp-content/uploads/'
const LPI = 'lpbr-prnjavor.info'
const RSE = 'https://gdb.rferl.org/'

const lp = (putanja, opis, stranica, kategorija = 'polozaj') => ({
  src: LP + putanja,
  opis,
  izvor: LPI,
  link: 'https://lpbr-prnjavor.info/' + stranica + '/',
  kategorija
})

const rse = (id, opis, link) => ({
  src: RSE + id + '_w1024_q10_s.jpg',
  opis,
  izvor: 'РСЕ / агенције',
  link,
  kategorija: 'zbjeg'
})

const RSE_SARAJEVO = 'https://www.slobodnaevropa.org/a/dvadeset-godina-poslije-sjecanja-na-dan-deblokade-sarajeva/27580992.html'
const RSE_RAT = 'https://www.slobodnaevropa.org/a/rat-u-bih-smrt-razaranje-i-dayton/27379112.html'

const sve = [
  // ——— на положају ———
  lp('2020/11/1.lpb3_-2048x1277.jpg', 'Борци 1. пјешадијског батаљона у рову, Озрен 1995.', 'ozren-maj-1995'),
  lp('2020/11/dotur-hrane-2048x1331.jpg', 'Довоз хране до линије коњском запрегом, Озрен 1995.', 'ozren-juli-1995'),
  lp('2020/11/2.lpb-3.pc_-1024x759.jpg', 'Борци 3. пјешадијске чете 2. батаљона, Озрен, мај 1995.', 'ozren-maj-1995'),
  lp('2020/11/1.lpb-vmb-2048x1384.jpg', 'Минобацачлије 1. батаљона на положају, Озрен 1995.', 'ozren-maj-1995'),
  lp('2020/11/2.lpb-prv2-1024x715.jpg', 'Осматрање са положаја 2. батаљона, Озрен 1995.', 'ozren-juli-1995'),
  lp('2020/11/izvidjanje-ro-1.lpb_-1024x698.jpg', 'Извиђачи у рејону одбране 1. батаљона, Озрен 1994.', 'ozren-1994'),
  lp('2020/11/3.lpb_k-da-1024x862.jpg', 'Команда 3. батаљона у селу Ненићи на Озрену, 1994.', 'ozren-1994'),
  lp('2021/11/iv1.lpb_-1024x782.jpg', 'Божић на положају – интервентни вод 1. батаљона, 1994.', 'prnjavorska-brigada-u-fotografijama-2'),
  lp('2021/11/IKM1lpb-2048x1178.jpg', 'Истурено командно мјесто 1. батаљона на коти 685, зима.', 'prnjavorska-brigada-u-fotografijama-2'),
  lp('2021/11/2.lpb-1994-2048x1138.jpg', 'Строј 2. батаљона Прњаворске бригаде, 1994.', 'prnjavorska-brigada-u-fotografijama-2'),
  lp('2021/11/2-1.lpb1994-2048x1699.jpg', 'Борци 2. чете 1. батаљона, 1994.', 'prnjavorska-brigada-u-fotografijama-2'),
  lp('2020/11/2.lpb_-1024x660.jpg', 'На споју линија 1. и 2. батаљона.', 'prnjavorska-brigada-u-fotografijama-2'),
  lp('2026/03/tenkT-55-podsijelovo.jpg', 'Тенк Т-55 у Подсијелову, 1995.', 'prnjavorska-brigada-u-fotografijama-2'),
  lp('2022/02/T-12-2-scaled-e1670173364550.jpg', 'Посада противоклопног топа Т-12.', 'prnjavorska-brigada-u-fotografijama-2'),
  lp('2021/11/praga.jpg', 'Самоходни противавионски топ „Прага“.', 'prnjavorska-brigada-u-fotografijama-2'),
  lp('2023/02/haubica.jpg', 'Хаубичка батерија 1. мјешовитог артиљеријског пука.', '1-mtb-27-mtbr-u-fotografijama'),
  lp('2022/07/pragisti-e1657627755717.jpg', 'Посада „Праге“ на положају.', '1-mtb-27-mtbr-u-fotografijama'),
  lp('2022/02/25.1.mtb-Vozuca-1024x752.jpg', 'Возућко ратиште – 1. моторизовани батаљон 27. бригаде.', '1-mtb-27-mtbr-u-fotografijama'),
  lp('2022/02/22.1.mtb-KMT55-1024x783.jpg', 'Тенк Т-55 код командног мјеста 1. моторизованог батаљона.', '1-mtb-27-mtbr-u-fotografijama'),
  lp('2022/02/11.1.mtb1995-1024x686.jpg', 'Зима 1995. – борци 1. моторизованог батаљона 27. бригаде.', '1-mtb-27-mtbr-u-fotografijama'),
  lp('2022/02/7.1.mtb-Sibovska1994-1024x681.jpg', 'Сибовска, 1994.', '1-mtb-27-mtbr-u-fotografijama'),
  lp('2022/02/3-1.mtb-1994.-1-1024x592.jpg', 'Строј са ратном заставом, 1994.', '1-mtb-27-mtbr-u-fotografijama'),
  lp('2022/03/21-Vukovi-Knin-1024x656.jpg', 'Јединица „Вукови са Вучијака“ у Книну.', 'vukovi-sa-vucijaka-u-fotografijama'),
  lp('2022/03/24-Vukovi-Vucijak-888x1024.jpg', '„Вукови са Вучијака“ на Вучијаку.', 'vukovi-sa-vucijaka-u-fotografijama'),
  lp('2022/03/16-Vukovi-Vucijak-1024x692.jpg', 'Припадници „Вукова са Вучијака“, Вучијак.', 'vukovi-sa-vucijaka-u-fotografijama'),
  lp('2022/03/7-Vukovi-Gradacac-1024x755.jpg', 'Градачачко ратиште.', 'vukovi-sa-vucijaka-u-fotografijama'),
  lp('2022/03/20-Vukovi-Vucijak-1993-1024x680.jpg', 'Вучијак, 1993.', 'vukovi-sa-vucijaka-u-fotografijama'),
  lp('2021/11/vukovi94-1024x617.jpg', '„Вукови“ 1994. године.', 'vukovi-sa-vucijaka-u-fotografijama'),
  lp('2026/08/1.oslpbr-GLjupljanicaVI92.jpg', 'Горња Љупљаница, јун 1992.', 'derventa-1992'),
  lp('2026/08/1.pb-Subotic-i-Jebra-Brod.jpg', 'Борци 1. батаљона на бродском ратишту, 1992.', 'brod-1992'),
  lp('2022/02/KM-SmajineVode93-1024x674.jpg', 'Командно мјесто у рејону Смајиних Вода, 1993.', 'doboj-1992'),
  lp('2021/01/1993-kremna-vukovi-e1651842437736.jpg', 'Кремна, 1993.', 'prnjavorska-brigada-u-fotografijama-2'),
  lp('2026/06/1.lpbr-bratunac-e1782821366527.jpg', 'Борци 1. бригаде у зимским условима, Трново 1993.', '27-mtbr-vrs-na-teslickom-ratistu'),
  lp('2022/02/21.1.mtb-kasarna-1024x691.jpg', 'Разорени објекат касарне.', '1-mtb-27-mtbr-u-fotografijama'),
  lp('2022/02/20.1.mtb-kasarna-1024x752.jpg', 'Запаљени објекат у близини касарне.', '1-mtb-27-mtbr-u-fotografijama'),

  // ——— збјег и егзодус ———
  {
    src: 'https://banija.rs/images/slike/18/1/oluja.jpg',
    opis: 'Колона трактора и камиона на путу ка Републици Српској, август 1995.',
    izvor: 'banija.rs',
    link: 'https://banija.rs/novosti/drustvo/24214-karabah-i-krajina-kao-odbaceni-tamponi-imperija.html',
    kategorija: 'zbjeg'
  },
  {
    src: 'https://www.portalnovosti.com/wp-content/uploads/2025/05/msngvz23ofksg3tn5mysm2c48zv.jpg',
    opis: 'Збјег из Крајине, август 1995.',
    izvor: 'portalnovosti.com',
    link: 'https://www.portalnovosti.com/potpisom-recite-rtvama-oluje-oprostite/',
    kategorija: 'zbjeg'
  },
  rse('04f28826-97a9-4286-be8a-ee4be71201b0', 'Српкиња у празној кући у Оџаку пред одлазак, 11. децембар 1995. Била је једна од 19.000 Срба који су напустили град.', RSE_RAT),
  rse('98b089d9-7162-4a28-8d85-befe12ac63c1', 'Мајка на гробу сина погинулог у октобру 1995. – српски дио Сарајева, 24. децембар 1995.', RSE_RAT),
  rse('8037e9b6-a0d2-4899-9265-29d9035a1397', 'Запрега са покућством сарајевских Срба пролази поред војника ИФОР-а, 30. јануар 1996.', RSE_SARAJEVO),
  rse('51b19a7b-dc42-4289-846a-cac2ed92bd8e', 'Жена се грије на улици у центру Илиџе, 2. фебруар 1996.', RSE_SARAJEVO),
  rse('e74463ca-7bd4-4c18-aa21-d018a71bc598', 'Двојица Срба са Илиџе чекају оклопно возило ИФОР-а, 2. март 1996.', RSE_SARAJEVO),
  rse('a41e935e-bc3a-4112-beb0-4f274bfc839f', 'Сарајевски Срби спремају се за одлазак из Отеса, 4. март 1996.', RSE_SARAJEVO),
  {
    src: 'https://www.politika.rs/thumbs/upload/Article/Image/2024_03/904z509_Egzodus-sarajevskih-SrbaFoto-RTRS.jpg',
    opis: 'Егзодус сарајевских Срба, 1996. (фото: РТРС)',
    izvor: 'politika.rs',
    link: 'https://www.politika.rs/sr/clanak/604563/Egzodus-sarajevskih-Srba-je-jedna-od-najvecih-srpskih-tragedija',
    kategorija: 'zbjeg'
  },
  {
    src: 'https://cdn.glassrpske.com/slika/2026/02/750x500/20260223085805_622170.jpg',
    opis: 'Камиони са покућством у снијегу, зима 1996.',
    izvor: 'glassrpske.com',
    link: 'https://www.glassrpske.com/lat/novosti/politika/tri-decenije-od-egzodusa-sarajevskih-srba-pamtimo-i-nadamo-se/622170',
    kategorija: 'zbjeg'
  },
  {
    src: 'https://kanadskisrbobran.com/wp-content/uploads/2025/02/Egzodus-Srba-Sarajevo-1.jpg',
    opis: 'Сарајевски Срби напуштају своје домове, 1996.',
    izvor: 'kanadskisrbobran.com',
    link: 'https://kanadskisrbobran.com/egzodus-srba-sarajevo-2025/',
    kategorija: 'zbjeg'
  },

  // ——— спомен-обиљежја ———
  {
    src: 'https://srpskacafe.com/wp-content/uploads/2022/05/spomen-obiljezje-banjaluka.jpg',
    opis: 'Централно спомен-обиљежје погинулим борцима Одбрамбено-отаџбинског рата, Бањалука.',
    izvor: 'srpskacafe.com',
    link: 'https://srpskacafe.com/2023/07/uskoro-u-banjaluci-spomen-obiljezje-poginulim-borcima-vrs/',
    kategorija: 'spomen'
  },
  {
    src: 'https://www.bl-portal.com/wp-content/uploads/2026/06/Banjaluka-Centralno-spomen-obiljezje.jpg',
    opis: 'Централно спомен-обиљежје у центру Бањалуке.',
    izvor: 'bl-portal.com',
    link: 'https://www.bl-portal.com/banjaluka/jos-novca-za-centralno-spomen-obiljezje-stanivukovic-trebace-tu-vise-miliona/',
    kategorija: 'spomen'
  },
  {
    src: 'https://www.frontal.ba/wp-content/uploads/imported/images/spomenih-12-beba-banjaluka.jpg',
    opis: 'Спомен-обиљежје „12 беба“ у Бањалуци.',
    izvor: 'frontal.ba',
    link: 'https://www.frontal.ba/vijesti-kat/vijesti/obiljezavanje-21-godine-od-smrti-12-beba/',
    kategorija: 'spomen'
  },
  lp('2022/07/jezestica-1024x567.jpg', 'Спомен-обиљежје у Јежештици код Братунца.', 'bratunac-1992-1993', 'spomen'),
  lp('2023/08/Kravica-scaled-e1691272705404.jpg', 'Спомен-крст српским жртвама у Кравици, 2023.', '27-mtbr-vrs-na-teslickom-ratistu', 'spomen')
]

export const galerija = sve.map((s, i) => ({ id: 'g' + String(i + 1).padStart(2, '0'), ...s }))

export const kategorije = [
  { kljuc: 'sve', naziv: 'Све' },
  { kljuc: 'polozaj', naziv: 'На положају' },
  { kljuc: 'zbjeg', naziv: 'Збјег и егзодус' },
  { kljuc: 'spomen', naziv: 'Спомен-обиљежја' }
]
