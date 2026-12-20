// Hronologija – najznačajniji događaji 1992–1996.
// Datumi provjereni prema: RTRS, SRNA, Novosti, RSE, Fond za humanitarno pravo, Narodna skupština RS.
// slika.src -> ako se pokrene `npm run slike`, src/lib/slika.js automatski koristi lokalnu kopiju.

const LP = 'https://lpbr-prnjavor.info/wp-content/uploads/'

export const dogadjaji = [
  {
    id: 'd01',
    datum: '9. јануар 1992.',
    godina: 1992,
    naslov: 'Проглашење Републике',
    tekst:
      'Скупштина српског народа у Босни и Херцеговини прогласила је Републику српског народа Босне и Херцеговине. Од 12. августа 1992. године држава носи име Република Српска. Девети јануар обиљежава се као Дан Републике – темељ на коме је изграђено све што је услиједило.',
    slika: {
      src: LP + '2022/02/1-1.mtb-1994-1-1024x730.jpg',
      opis: 'Тробојка у строју, 1994.',
      izvor: 'lpbr-prnjavor.info',
      link: 'https://lpbr-prnjavor.info/1-mtb-27-mtbr-u-fotografijama/'
    }
  },
  {
    id: 'd02',
    datum: '26. март 1992.',
    godina: 1992,
    naslov: 'Сијековац',
    tekst:
      'У селу Сијековац код Брода деветоро мјештана убијено је на праговима својих кућа – међу њима чланови породица Зечевић, Милошевић, Трифуновић и Радић. Најмлађа жртва имала је 17, а најстарија 72 године. Сијековац се памти као једно од првих страдања Срба у рату у БиХ.',
    slika: {
      src: 'https://kulturasjecanja.org/wp-content/uploads/20130310_NNV_5296-copy.jpg',
      opis: 'Спомен-црква сијековачким жртвама',
      izvor: 'kulturasjecanja.org',
      link: 'https://kulturasjecanja.org/brod-sijekovac-spomen-crkva-sijekovackim-zrtvama/'
    }
  },
  {
    id: 'd03',
    datum: '2–3. мај 1992.',
    godina: 1992,
    naslov: 'Добровољачка улица',
    tekst:
      'Колона ЈНА која се, по постигнутом договору и уз пратњу УНПРОФОР-а, повлачила из сарајевске касарне на Бистрику нападнута је у Добровољачкој улици. Према подацима српске стране, у догађајима 2. и 3. маја погинула су 42 припадника ЈНА, а 71 је рањен. Породице погинулих и данас траже правду.',
    slika: {
      src: 'https://sarajevskasehara.com/wp-content/uploads/2023/05/de89f0e4-4aea-4646-8430-7c97334b0eff.jpeg',
      opis: 'Сарајево, мај 1992.',
      izvor: 'sarajevskasehara.com',
      link: 'https://sarajevskasehara.com/2023/05/dobrovoljacka-1992-godine-i-sjecanje-na-cuveno-ne-pucaj-jovana-divjaka/'
    }
  },
  {
    id: 'd04',
    datum: '12. мај 1992.',
    godina: 1992,
    naslov: 'Формирана Војска Републике Српске',
    tekst:
      'На сједници у Бањалуци Народна скупштина донијела је одлуку о формирању војске, тада под именом Војска Српске Републике БиХ. За крсну славу одређен је Видовдан. Дванаести мај од тада се обиљежава као Дан Војске Републике Српске.',
    slika: {
      src: LP + '2023/02/12.5.92.jpg',
      opis: 'Артиљерија у дејству, 12. мај 1992.',
      izvor: 'lpbr-prnjavor.info',
      link: 'https://lpbr-prnjavor.info/1-mtb-27-mtbr-u-fotografijama/'
    }
  },
  {
    id: 'd05',
    datum: 'мај – јун 1992.',
    godina: 1992,
    naslov: 'Дванаест беба',
    tekst:
      'Због блокаде копненог пута и забране летова, бањалучкој болници понестало је кисеоника. Дванаест новорођенчади преминуло је док су апели остајали без одговора. Двије бебе преживјеле су са тешким посљедицама. „Бањалучке звјездице“ постале су симбол борбе за голи опстанак и непосредни повод за пробој коридора.',
    slika: {
      src: 'https://www.ebrcko.net/images/2026/maj/12-beba.jpg',
      opis: 'Спомен-обиљежје „12 беба“, Бањалука',
      izvor: 'ebrcko.net',
      link: 'https://www.ebrcko.net/vijesti/vijesti-bih/106000-prije-34-godine-stradalo-12-banjaluckih-beba.html'
    }
  },
  {
    id: 'd06',
    datum: '24. јун – 6. октобар 1992.',
    godina: 1992,
    naslov: 'Коридор 92 – коридор живота',
    tekst:
      'Највећа операција Војске Републике Српске у рату. Пробој је изведен крајем јуна, а 28. јуна ослобођена је Модрича и деблокиран пут Бањалука–Бијељина. Операција је завршена 6. октобра изласком на Саву код Брода. Коридор је спојио западни и источни дио Српске и отворио пут лијековима, храни и – животу.',
    slika: {
      src: LP + '2026/06/Milos-Moravac-1.jpg',
      opis: 'Тенк „Вукова са Вучијака“ у операцији Коридор',
      izvor: 'lpbr-prnjavor.info',
      link: 'https://lpbr-prnjavor.info/vukovi-sa-vucijaka-1992/'
    }
  },
  {
    id: 'd07',
    datum: '7. јануар 1993.',
    godina: 1993,
    naslov: 'Крвави Божић у Кравици',
    tekst:
      'На православни Божић снаге Армије РБиХ из Сребренице напале су Кравицу, Јежештицу и Шиљковиће. Погинуло је више десетина бораца и цивила, међу њима жене и старци, а српска села су спаљена. Највећи хришћански празник за мјештане Кравице постао је и дан жалости.',
    slika: {
      src: 'https://kulturasjecanja.org/wp-content/uploads/20121116_NNV_2559-copy.jpg',
      opis: 'Споменик српским жртвама у Кравици',
      izvor: 'kulturasjecanja.org',
      link: 'https://kulturasjecanja.org/bratunac-kravica-spomenik-srpskim-zrtvama/'
    }
  },
  {
    id: 'd08',
    datum: '1994 – 1995.',
    godina: 1994,
    naslov: 'Озренско ратиште',
    tekst:
      'Озрен је годинама био готово окружен, са линијама одбране у шуми и на висовима. Бригаде из Прњавора, Дервенте и других крајева смјењивале су се на положајима, а храна и муниција до ровова су често стизале коњском запрегом. Борци са Озрена и Возуће остали су синоним за истрајност.',
    slika: {
      src: LP + '2020/11/2.lpb1_-1024x779.jpg',
      opis: 'Борци 2. батаљона Прњаворске бригаде, Озрен 1995.',
      izvor: 'lpbr-prnjavor.info',
      link: 'https://lpbr-prnjavor.info/ozren-maj-1995/'
    }
  },
  {
    id: 'd09',
    datum: '4–8. август 1995.',
    godina: 1995,
    naslov: '„Олуја“ и колоне избјеглица',
    tekst:
      'Након напада хрватске војске на Републику Српску Крајину, више од 150.000 Срба кренуло је у колонама преко Уне у Републику Српску. Бањалука је постала највећи збјег. Код Босанског Петровца 7. и 8. августа ракетирана је избјегличка колона – цивили су гинули на путу ка спасу.',
    slika: {
      src: 'https://www.koreni.rs/wp-content/uploads/2023/08/Akcija-oluja-hrvatska-1995-rat-izbeglice-kolona-REUTERS-Ranko-Cukovic-2-.jpg',
      opis: 'Избјегличка колона из Крајине, август 1995. (Reuters / Ранко Цуковић)',
      izvor: 'koreni.rs',
      link: 'https://www.koreni.rs/srbija-je-morala-pomoci-rsk-da-izdrzi-prvi-udar-oluje-sve-bi-onda-imalo-drugi-tok/'
    }
  },
  {
    id: 'd10',
    datum: '30. август – 14. септембар 1995.',
    godina: 1995,
    naslov: 'НАТО бомбардовање',
    tekst:
      'Авијација НАТО-а у операцији „Deliberate Force“ гађала је положаје Војске Републике Српске и бројне објекте широм Српске. Република Српска 9. септембар обиљежава као Дан сјећања на жртве НАТО бомбардовања 1994. и 1995. године.',
    slika: {
      src: 'https://admin.princip.news/app/uploads/2021/08/10-3.jpg',
      opis: 'НАТО бомбардовање Српске, 1995.',
      izvor: 'princip.news',
      link: 'https://www.princip.news/vijesti/na-danasnji-dan-1995-godine-pocela-nato-agresija-na-srpski'
    }
  },
  {
    id: 'd11',
    datum: 'септембар – октобар 1995.',
    godina: 1995,
    naslov: 'Западна Крајина',
    tekst:
      'Удружене снаге Хрватске војске, ХВО-а и Армије РБиХ, уз подршку НАТО-а, напале су 13 западнокрајишких општина. Око 120.000 Срба напустило је своје домове. На православном гробљу у Мркоњић Граду пронађена је највећа масовна гробница – ексхумирано је 181 тијело српских цивила и бораца.',
    slika: {
      src: 'https://radioosvit.com/sites/default/files/attachments_files/Mrkonjic_Grad_spomen_ploca.jpg',
      opis: 'Спомен-плоча жртвама, Мркоњић Град',
      izvor: 'radioosvit.com',
      link: 'https://radioosvit.com/vijesti/u-mrkonjic-gradu-obiljezena-28-godisnjica-od-otvaranja-masovne-grobnice-u-gradskom-groblju'
    }
  },
  {
    id: 'd12',
    datum: '21. новембар – 14. децембар 1995.',
    godina: 1995,
    naslov: 'Дејтон и Париз',
    tekst:
      'Мировни споразум парафиран је у Дејтону 21. новембра, а потписан у Паризу 14. децембра 1995. године. Рат је окончан, а Република Српска призната као један од два ентитета Босне и Херцеговине – плод огромних жртава њеног народа.',
    slika: {
      src: 'https://gdb.rferl.org/a1985b3b-e43b-4270-b52e-0b666a859aab_w1024_q10_s.jpg',
      opis: 'Бањалука, 21. новембар 1995. – вијест о миру',
      izvor: 'РСЕ / агенције',
      link: 'https://www.slobodnaevropa.org/a/rat-u-bih-smrt-razaranje-i-dayton/27379112.html'
    }
  },
  {
    id: 'd13',
    datum: 'фебруар – март 1996.',
    godina: 1996,
    naslov: 'Егзодус сарајевских Срба',
    tekst:
      'Када су српска насеља око Сарајева Дејтонским споразумом припала Федерацији, десетине хиљада Срба напустило је Илиџу, Грбавицу, Вогошћу, Илијаш и Хаџиће. Многи су са собом понијели и посмртне остатке својих најмилијих. „Колона туге“ данима се кретала преко Пала и Романије.',
    slika: {
      src: 'https://cdn.glassrpske.com/slika/2025/03/750x500/20250321220343_571464.jpg',
      opis: 'Колона камиона са покућством у снијегу, 1996.',
      izvor: 'glassrpske.com',
      link: 'https://www.glassrpske.com/lat/novosti/politika/egzodus-sarajevskih-srba-ravan-kosovskom-mitu/571464'
    }
  }
]
