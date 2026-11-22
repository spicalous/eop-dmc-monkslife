import type { Country } from './countries'

export interface Temple {
  title: string
  /** HTML fragment rendered inside the temple card. */
  content: string
}

export interface CountryTemples {
  /** Named on the page in its own language, from countries.ts. */
  country: Country
  flag: string
  temples: Temple[]
}

export const templesByCountry: CountryTemples[] = [
  {
    country: 'AT',
    flag: '🇦🇹',
    temples: [
      {
        title: 'Wat Phra Dhammakaya Austria',
        content: `<address>
  <small>
    Buddhistisches Meditationszentrum Linz,<br>
    Weissdornweg 21, 4030 Linz<br>
    Tel <a href="tel:+430732207211">(+43)-073-220-7211</a><br>
    Tel <a href="tel:+4369917206002">(+43)-699-1720-6002</a>
  </small>
</address>`,
      },
      {
        title: 'Wat Buddha Vienna',
        content: `<address>
  <small>
    Bitterlichstrasse 11, 1100 wien<br>
    Tel <a href="tel:+4316881837">(+43)-1688-1837</a>
  </small>
</address>`,
      },
    ],
  },
  {
    country: 'BE',
    flag: '🇧🇪',
    temples: [
      {
        title: 'Wat Phra Dhammakaya Belgium',
        content: `<address>
  <small>
    Ronkenburgstraat 25, B-9340<br>
    Lede, Aalst<br>
    Tel <a href="tel:+325339909">(+32)-53-39-49-09</a>
  </small>
</address>`,
      },
    ],
  },
  {
    country: 'DK',
    flag: '🇩🇰',
    temples: [
      {
        title: 'Wat Phra Dhammakaya Denmark',
        content: `<address>
  <small>
    GI. Landevej 12, Gramrode, 7130<br>
    Juelsminde<br>
    Tel <a href="tel:+4546590072">(+45)46-59-00-72</a><br>
    Tel <a href="tel:+4542590072">(+45)42-59-00-72</a>
  </small>
</address>`,
      },
      {
        title: 'Wat Phra Dhammakaya Korsør Lystskov',
        content: `<address>
  <small>
    Skovvej 120, 4220 Korsør<br>
    Tel <a href="tel:+4543440072">(+45)43-44-00-72</a>
  </small>
</address>`,
      },
    ],
  },
  {
    country: 'FR',
    flag: '🇫🇷',
    temples: [
      {
        title: 'Wat Phra Dhammakaya Paris',
        content: `<address>
  <small>
    77, Avenue du President Francios<br>
    Mitterrand, 7200 Torcy<br>
    Tel <a href="tel:+330164683833">(+33)-01-64683833</a>
  </small>
</address>`,
      },
      {
        title: 'Wat Phra Dhammakaya Bordeaux',
        content: `<address>
  <small>
    3 Rue Aurelian Couperie, 33440<br>
    Saint-Vincent-de-Paul<br>
    Tel <a href="tel:+33540128636">(+33) 540 128 636</a>
  </small>
</address>`,
      },
    ],
  },
  {
    country: 'DE',
    flag: '🇩🇪',
    temples: [
      {
        title: 'Wat Phra Dhammakaya Bavaria',
        content: `<address>
  <small>
    Heinkel Str.1, D-86343 Koenigsbrunn,<br>
    Tel <a href="tel:+4982319574530">(+49)-8231-9574-530</a><br>
    Tel <a href="tel:+4982319574531">(+49)-8231-9574-531</a>
  </small>
</address>`,
      },
      {
        title: 'Wat Phra Dhammakaya Schwarzwald',
        content: `<address>
  <small>
    Wilhelm-Franz Str. 1, D-77971,<br>
    Kippenheim<br>
    Tel <a href="tel:+4907825209864">(+49)-078-2520-9864</a><br>
    Tel <a href="tel:+4907825209865">(+49)-078-2520-9865</a>
  </small>
</address>`,
      },
      {
        title: 'Wat Phra Dhammakaya Berlin',
        content: `<address>
  <small>
    Dahlewitzer Dorf Str.40A 15827<br>
    Blankenfelde-Mahlow<br>
    Tel <a href="tel:+49033708909888">(+49)033-7089-09888</a>
  </small>
</address>`,
      },
      {
        title: 'Wat Buddha Heilbronn',
        content: `<address>
  <small>
    Raiffeisen Str.58, D-74182<br>
    Obersulm-Willsbach<br>
    Tel <a href="tel:+4971345165651">(+49)-713-4516-5651</a><br>
    Tel <a href="tel:+4971345165652">(+49)-713-4516-5652</a>
  </small>
</address>`,
      },
      {
        title: 'Wat Buddha Nordrhein Westfalen',
        content: `<address>
  <small>
    Roemer Str. 586, D-47443,<br>
    Moers<br>
    Tel <a href="tel:+4928418813581">(+49)-2841-881-3581</a>
  </small>
</address>`,
      },
      {
        title: 'Wat Phra Dhammakaya Hamburg',
        content: `<address>
  <small>
    Wilhelm Str. 34, D-21640,<br>
    Horneburg<br>
    Tel <a href="tel:+4904163826924">(+49)-041-6382-6924</a>
  </small>
</address>`,
      },
      {
        title: 'Wat Phra Dhammakaya Rheinland',
        content: `<address>
  <small>
    Mainzer Str.255, D-55218<br>
    Ingelheim<br>
    Tel <a href="tel:+4964327193890">(+49)-6432-719-3890</a>
  </small>
</address>`,
      },
    ],
  },
  {
    country: 'IS',
    flag: '🇮🇸',
    temples: [
      {
        title: 'Wat Buddha Iceland',
        content: `<address>
  <small>
    Tjarnargata 7.230 Reykhanesbaer
  </small>
</address>`,
      },
    ],
  },
  {
    country: 'IT',
    flag: '🇮🇹',
    temples: [
      {
        title: 'Wat Phra Dhammakaya Italy',
        content: `<address>
  <small>
    Via Baraggiola 2, 28010, Vaprio d'Agogna,<br>
    Novara<br>
    Tel <a href="tel:+390331386721">(+39)-033-138-6721</a>
  </small>
</address>`,
      },
      {
        title: 'Wat Buddha Venezia',
        content: `<address>
  <small>
    Villa Sasso -Schiavo Via<br>
    S.Lorenzo 7 36066 Sandrigo<br>
    Vicenza
  </small>
</address>`,
      },
    ],
  },
  {
    country: 'NL',
    flag: '🇳🇱',
    temples: [
      {
        title: 'Wat Phra Dhammakaya Netherlands',
        content: `<address>
  <small>
    Koningstraat 47, 6654 AA Afferden,<br>
    Tel <a href="tel:+31687218821">(+31)-687-218-821</a>
  </small>
</address>`,
      },
    ],
  },
  {
    country: 'NO',
    flag: '🇳🇴',
    temples: [
      {
        title: 'Wat Phra Dhammakaya Norway',
        content: `<address>
  <small>
    Hvittingfossveien 343, 3080<br>
    Holmestrand<br>
    Tel <a href="tel:+4733096609">(+47)33-09-66-09</a><br>
    Tel <a href="tel:+4747261512">(+47)47-26-15-12</a>
  </small>
</address>`,
      },
      {
        title: 'Wat Phra Dhammakaya Eigersund',
        content: `<address>
  <small>
    Sorlandsveien 314, 4376,<br>
    Helleland<br>
    Email <a href="mailto:Dhammakaya-norway@hotmail.com">Dhammakaya-norway@hotmail.com</a>
  </small>
</address>`,
      },
    ],
  },
  {
    country: 'SE',
    flag: '🇸🇪',
    temples: [
      {
        title: 'Wat Phra Dhammakaya Borås',
        content: `<address>
  <small>
    Kvibergsgatan 79, 50467<br>
    Borås<br>
    Tel <a href="tel:+4633418724">(+46)33-418-724</a><br>
    Tel <a href="tel:+46739130332">(+46)739-130-332</a>
  </small>
</address>`,
      },
      {
        title: 'Wat Phra Dhammakaya North Sweden',
        content: `<address>
  <small>
    Brynasgatan 6, 80280<br>
    Givle<br>
    Tel <a href="tel:+460700657732">(+46)070-065-77-32</a><br>
    Tel <a href="tel:+460729123334">(+46)072-912-33-34</a>
  </small>
</address>`,
      },
      {
        title: 'Wat Phra Dhammakaya Stockholm',
        content: `<address>
  <small>
    Marstaplan 3, 148 60 Stora Vika<br>
    Tel <a href="tel:+46762096387">(+46)-762-096-387</a>
  </small>
</address>`,
      },
    ],
  },
  {
    country: 'CH',
    flag: '🇨🇭',
    temples: [
      {
        title: 'Wat Phra Dhammakaya Switzerland',
        content: `<address>
  <small>
    Gumm 11, 3508 Arni (BE)<br>
    Tel <a href="tel:+410317011121">(+41)-031-7011-121</a>
  </small>
</address>`,
      },
    ],
  },
  {
    country: 'GB',
    flag: '🇬🇧',
    temples: [
      {
        title: 'Wat Phra Dhammakaya London',
        content: `<address>
  <small>
    2 Brushfield Way,<br>
    Knaphill, Woking,<br>
    GU21 2TG<br>
    Tel <a href="tel:+441483489633">(+44)1483-489633</a><br>
    Tel <a href="tel:+441483475757">(+44)1483-475757</a>
  </small>
</address>`,
      },
      {
        title: 'Wat Phra Dhammakaya Manchester',
        content: `<address>
  <small>
    233A, Edgeley Road,<br>
    Edgeley, Stockport,<br>
    SK3 OTL<br>
    Tel <a href="tel:">(+44)1619-004424</a><br>
    Tel <a href="tel:">(+44)7745-470705</a>
  </small>
</address>`,
      },
      {
        title: 'Wat Phra Dhammakaya Newcastle',
        content: `<address>
  <small>
    Church Street<br>
    Hebburn, Tyne And Wear,<br>
    NE31 1DR<br>
    Tel <a href="tel:+441914894223">(+44)1914-894223</a><br>
    Tel <a href="tel:+447595301731">(+44)7595-301731</a>
  </small>
</address>`,
      },
      {
        title: 'Wat Phra Dhammakaya Scotland',
        content: `<address>
  <small>
    15 Charlotte St,<br>
    Helensburgh, Dunbartonshire<br>
    G84 7QS<br>
    Tel <a href="tel:+447722145005">(+44)772-2145-005</a>
  </small>
</address>`,
      },
    ],
  },
]
