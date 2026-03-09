/* ═══════════════════════════════════════════════════════
   richtingen.js — GO! Erasmusatheneum Deinze
   Alle richting-data voor modals

   Nieuwe richting toevoegen:
   1. Voeg entry toe in RICHTINGEN hieronder
   2. Key = data-k op het .rcard element in index.html
   ═══════════════════════════════════════════════════════ */

const RICHTINGEN = {

  /* ════════════════════════════════
     1STE GRAAD
  ════════════════════════════════ */

  '1a-jaar1': {
    pre:   '1ste jaar · A-stroom',
    title: '1ste jaar A-stroom',
    bg:    'linear-gradient(135deg,#2a4060 0%,#1a2a48 100%)',
    intro: 'In het eerste jaar A-stroom volg je een brede, evenwichtige opleiding. Je kiest bij de start een optie die past bij je interesses — van Latijn tot programmeren — maar alle deuren naar de tweede graad blijven open.',
    hours: [
      { value:'32',  label:'lestijden/week' },
      { value:'6u',  label:'talen' },
      { value:'4u',  label:'keuzeoptie' },
    ],
    cols: [
      { title:'Keuze-opties', items:[
        '1A Latijn',
        '1A Sport',
        '1A Mens & taal',
        '1A Wetenschappen',
        '1A Programmeren',
        '1A Voetbal',
        '1A STEM',
      ]},
      { title:'Basisvakken', items:[
        'Nederlands, Frans, Engels',
        'Wiskunde',
        'Wetenschappen',
        'Geschiedenis & aardrijkskunde',
        'Lichamelijke opvoeding',
        'Kunst & cultuur',
      ]},
    ]
  },

  '1b-jaar1': {
    pre:   '1ste jaar · B-stroom',
    title: '1ste jaar B-stroom',
    bg:    'linear-gradient(135deg,#254030 0%,#152818 100%)',
    intro: 'De B-stroom kiest voor een praktische, handelingsgerichte aanpak. Leren door te doen staat centraal, met extra begeleiding. Je kiest tussen de gewone stroom of 1B voetbal.',
    hours: [
      { value:'32',  label:'lestijden/week' },
      { value:'+',   label:'begeleiding op maat' },
    ],
    cols: [
      { title:'Opties', items:[
        '1B — algemene basisvorming',
        '1B Voetbal — met dagelijkse training',
      ]},
      { title:'Vakken', items:[
        'Taalvakken op maat',
        'Rekenen en wiskunde',
        'Technische activiteiten',
        'Sociale vaardigheden',
        'Lichamelijke opvoeding',
      ]},
    ]
  },

  '2a-jaar2': {
    pre:   '2de jaar · A-stroom',
    title: '2de jaar A-stroom',
    bg:    'linear-gradient(135deg,#3a2858 0%,#221540 100%)',
    intro: 'In het tweede jaar A-stroom ga je dieper in op je gekozen richting. Je kan opteren voor klassieke talen, moderne talen & wetenschappen, maatschappij & welzijn, STEM of sport — op één van de twee campussen.',
    hours: [
      { value:'32',  label:'lestijden/week' },
    ],
    cols: [
      { title:'Keuze-opties', items:[
        '2A Moderne talen & wetenschappen',
        '2A Klassieke talen',
        '2A Maatschappij & welzijn',
        '2A STEM',
        '2A Sport (campus PB & VH)',
      ]},
      { title:'Na de 1ste graad', items:[
        'Je stroomt door naar 2de graad',
        'Keuze op basis van resultaten en interesses',
        'Begeleiding via het CLB',
      ]},
    ]
  },

  '2b-jaar2': {
    pre:   '2de jaar · B-stroom',
    title: '2de jaar B-stroom',
    bg:    'linear-gradient(135deg,#204030 0%,#122818 100%)',
    intro: 'In het tweede jaar B-stroom verdiep je je praktische vaardigheden. Je kiest een optie die aansluit bij je interesses en talenten: van techniek tot zorg of sport.',
    hours: [
      { value:'32',  label:'lestijden/week' },
    ],
    cols: [
      { title:'Keuze-opties', items:[
        '2B STEM (hout & schilderen)',
        '2B Economie & organisatie',
        '2B Maatschappij & welzijn',
        '2B Sport',
      ]},
      { title:'Na de 1ste graad', items:[
        'Instroom in BSO of deeltijds onderwijs',
        'Mogelijk ook naar 2de graad TSO/BSO',
        'Begeleiding via het CLB',
      ]},
    ]
  },

  /* ════════════════════════════════
     2DE GRAAD — DOORSTROOM
  ════════════════════════════════ */

  'eco-wet-2': {
    pre:   '2de graad · Doorstroom',
    title: 'Economische wetenschappen',
    bg:    'linear-gradient(135deg,#1e3555 0%,#0f2038 100%)',
    intro: 'Economie, wiskunde en talen als kern. Je analyseert maatschappelijke en economische vraagstukken en bouwt een sterke basis voor economische of sociale hogere studies.',
    hours: [
      { value:'32',  label:'lestijden/week' },
      { value:'4u',  label:'economie' },
      { value:'4u',  label:'wiskunde' },
    ],
    cols: [
      { title:'Vakken', items:[
        'Economie en bedrijfswetenschappen',
        'Wiskunde',
        'Nederlands, Frans, Engels',
        'Geschiedenis & aardrijkskunde',
        'Informatica',
      ]},
      { title:'Vervolgstudies', items:[
        'Economie-moderne talen 3de graad',
        'Handels- en bedrijfsopleidingen',
        'Economische wetenschappen',
        'Rechten en criminologie',
      ]},
    ]
  },

  'hum-wet-2': {
    pre:   '2de graad · Doorstroom',
    title: 'Humane wetenschappen',
    bg:    'linear-gradient(135deg,#3a2858 0%,#261840 100%)',
    intro: 'Maatschappij, gedrag en talen. Je verkent hoe mensen samen leven, denken en communiceren. Kritisch redeneren en sterk schrijven staan centraal.',
    hours: [
      { value:'32',  label:'lestijden/week' },
      { value:'8u',  label:'talen' },
    ],
    cols: [
      { title:'Vakken', items:[
        'Sociologie en psychologie',
        'Geschiedenis & aardrijkskunde',
        'Nederlands, Frans, Engels',
        'Filosofie en ethiek',
        'Economie',
      ]},
      { title:'Vervolgstudies', items:[
        'Humane wetenschappen 3de graad',
        'Communicatiewetenschappen',
        'Pedagogie en onderwijs',
        'Rechten & criminologie',
      ]},
    ]
  },

  'nat-wet-2': {
    pre:   '2de graad · Doorstroom',
    title: 'Natuurwetenschappen',
    bg:    'linear-gradient(135deg,#1a3848 0%,#0e2230 100%)',
    intro: 'Biologie, chemie en fysica als kern. Je leert werken in het labo, analyseert data en bouwt een diep begrip op van de natuur. Springplank naar wetenschappelijke hogere studies.',
    hours: [
      { value:'32',  label:'lestijden/week' },
      { value:'4u',  label:'wetenschappen' },
    ],
    cols: [
      { title:'Vakken', items:[
        'Biologie, chemie, fysica',
        'Wiskunde',
        'Labopraktica',
        'Nederlands, Frans, Engels',
        'STEM-projecten',
      ]},
      { title:'Vervolgstudies', items:[
        'Wetenschappen-wiskunde 3de graad',
        'Geneeskunde en biomedische studies',
        'Ingenieurswetenschappen',
        'Biowetenschappen',
      ]},
    ]
  },

  'sport-wet-2': {
    pre:   '2de graad · Doorstroom',
    title: 'Sportwetenschappen',
    bg:    'linear-gradient(135deg,#1e4030 0%,#0f2818 100%)',
    intro: 'Volledig ASO-programma gecombineerd met dagelijkse sporttraining. Ideaal voor sporttalenten die niet hoeven te kiezen tussen school en sport. Anatomie, voeding en coaching horen bij het pakket.',
    hours: [
      { value:'32',  label:'lestijden/week' },
      { value:'6–8u',label:'sporttraining' },
    ],
    cols: [
      { title:'Vakken & sport', items:[
        'Volledig ASO-basisrooster',
        'Dagelijkse sporttraining',
        'Sportwetenschappen en anatomie',
        'Voeding en herstel',
        'Mentale coaching',
      ]},
      { title:'Vervolgstudies', items:[
        'Sportwetenschappen 3de graad',
        'Kinesitherapie en revalidatie',
        'Sportmanagement',
        'Lerarenopleiding LO',
      ]},
    ]
  },

  'latijn-2': {
    pre:   '2de graad · Doorstroom',
    title: 'Latijn',
    bg:    'linear-gradient(135deg,#3a3020 0%,#221c10 100%)',
    intro: 'Klassieke talen als fundament voor analytisch denken en taalvaardigheid. Latijn traint je logisch redeneren en geeft je een enorme voorsprong in taal en studie.',
    hours: [
      { value:'32',  label:'lestijden/week' },
      { value:'5u',  label:'Latijn' },
    ],
    cols: [
      { title:'Vakken', items:[
        'Latijn (5u)',
        'Nederlands, Frans, Engels',
        'Wiskunde',
        'Geschiedenis & aardrijkskunde',
        'Wetenschappen',
      ]},
      { title:'Vervolgstudies', items:[
        'Latijn-moderne talen/wetenschappen 3de graad',
        'Rechten en notariaat',
        'Klassieke filologie',
        'Geneeskunde en farmacie',
      ]},
    ]
  },

  /* ════════════════════════════════
     2DE GRAAD — DUBBELE FINALITEIT
  ════════════════════════════════ */

  'maat-welz-2': {
    pre:   '2de graad · Dubbele finaliteit',
    title: 'Maatschappij & welzijn',
    bg:    'linear-gradient(135deg,#3a2858 0%,#251840 100%)',
    intro: 'Zorg, welzijn en maatschappij in de praktijk. Je leert omgaan met mensen in kwetsbare situaties en bouwt vaardigheden op die direct inzetbaar zijn in de zorgsector of als basis voor hogere studies.',
    hours: [
      { value:'32',  label:'lestijden/week' },
    ],
    cols: [
      { title:'Vakken', items:[
        'Sociale wetenschappen',
        'Zorg en welzijn in de praktijk',
        'Communicatie en psychologie',
        'Nederlands, Frans',
        'Stages en projectwerk',
      ]},
      { title:'Na de opleiding', items:[
        'Maatschappij & welzijn 3de graad',
        'Sociale en pedagogische hogeschoolopleidingen',
        'Direct aan de slag in zorgsector',
      ]},
    ]
  },

  'bedr-org-2': {
    pre:   '2de graad · Dubbele finaliteit',
    title: 'Bedrijf & organisatie',
    bg:    'linear-gradient(135deg,#1e3a28 0%,#102518 100%)',
    intro: 'Economie, administratie en organisatie in de praktijk. Je leert hoe bedrijven werken en oefent vaardigheden die je direct kunt inzetten — of als springplank naar hoger onderwijs.',
    hours: [
      { value:'32',  label:'lestijden/week' },
    ],
    cols: [
      { title:'Vakken', items:[
        'Bedrijfseconomie en boekhouden',
        'Administratie en informatica',
        'Communicatie in het bedrijf',
        'Projecten en stages',
      ]},
      { title:'Na de opleiding', items:[
        'Bedrijfsorganisatie 3de graad',
        'Handelswetenschappen hogeschool',
        'Administratief medewerker',
      ]},
    ]
  },

  'elektro-2': {
    pre:   '2de graad · Dubbele finaliteit',
    title: 'Elektrotechnieken',
    bg:    'linear-gradient(135deg,#1c2e50 0%,#0e1c34 100%)',
    intro: 'Elektrische installaties, netwerken en technische systemen. Je combineert theorie met heel veel praktijk en bent na de opleiding breed inzetbaar in de technische sector.',
    hours: [
      { value:'32',  label:'lestijden/week' },
      { value:'10u', label:'praktijkvakken' },
    ],
    cols: [
      { title:'Vakken', items:[
        'Elektriciteit en installatieleer',
        'Elektronica en automatisering',
        'Technisch tekenen',
        'Wiskunde en wetenschappen',
        'Stages',
      ]},
      { title:'Na de opleiding', items:[
        'TSO elektriciteit 3de graad',
        'Elektrotechniek hogeschool',
        'Installateur / technieker',
        'Projectbegeleider technische werken',
      ]},
    ]
  },

  /* ════════════════════════════════
     2DE GRAAD — ARBEIDSMARKT
  ════════════════════════════════ */

  'schilder-2': {
    pre:   '2de graad · Arbeidsmarkt',
    title: 'Schilderen & decoratie',
    bg:    'linear-gradient(135deg,#3a3020 0%,#241c10 100%)',
    intro: 'Schilder- en decoratietechnieken van A tot Z. Van schuurwerk en grondlagen tot afwerkingen en decoratieve technieken — volledig praktijkgericht.',
    hours: [{ value:'32', label:'lestijden/week' }],
    cols: [
      { title:'Vakken', items:['Schildertechnieken','Decoratieve afwerking','Veiligheid op de werf','Materiaalkennis'] },
      { title:'Na de opleiding', items:['Decoratie- & schilderwerken 3de graad','Direct aan de slag als schilder/decorateur'] },
    ]
  },

  'org-log-2': {
    pre:   '2de graad · Arbeidsmarkt',
    title: 'Organisatie & logistiek',
    bg:    'linear-gradient(135deg,#203040 0%,#101c28 100%)',
    intro: 'Praktische logistiek en organisatie. Je leert magazijnbeheer, transport en planning in realistische werksituaties.',
    hours: [{ value:'32', label:'lestijden/week' }],
    cols: [
      { title:'Vakken', items:['Logistiek en magazijnbeheer','Transport en planning','Administratie','Veiligheidstraining'] },
      { title:'Na de opleiding', items:['Onthaal, organisatie & sales 3de graad','Magazijnier / logistiek medewerker'] },
    ]
  },

  'bew-sport-2': {
    pre:   '2de graad · Arbeidsmarkt',
    title: 'Beweging & sport',
    bg:    'linear-gradient(135deg,#1e4028 0%,#102816 100%)',
    intro: 'Sport en beweging als beroep. Je leert sportactiviteiten begeleiden, animeren en ondersteunen in de praktijk.',
    hours: [{ value:'32', label:'lestijden/week' }],
    cols: [
      { title:'Vakken', items:['Sportanimatie en -begeleiding','Anatomie en kinesitherapie basis','Eerste hulp','Sportinitiatie diverse sporten'] },
      { title:'Na de opleiding', items:['Beweging & sport 3de graad','Sportanimator / begeleider in sportclub'] },
    ]
  },

  'zorg-welz-2': {
    pre:   '2de graad · Arbeidsmarkt',
    title: 'Zorg & welzijn',
    bg:    'linear-gradient(135deg,#3a2040 0%,#241228 100%)',
    intro: 'Zorgtaken en welzijnsondersteuning in de praktijk. Je leert omgaan met mensen die begeleiding nodig hebben in hun dagelijks leven.',
    hours: [{ value:'32', label:'lestijden/week' }],
    cols: [
      { title:'Vakken', items:['Zorgvaardigheden','Communicatie & begeleiding','Huishoudkunde','Stages in zorginstellingen'] },
      { title:'Na de opleiding', items:['Basiszorg & ondersteuning 3de graad','Zorgkundige / begeleider'] },
    ]
  },

  'hout-2': {
    pre:   '2de graad · Arbeidsmarkt',
    title: 'Hout',
    bg:    'linear-gradient(135deg,#3a2c18 0%,#241c0e 100%)',
    intro: 'Houtbewerking en schrijnwerk van A tot Z. Van meten en zagen tot afwerking en plaatsing — volledig hands-on in de werkplaats.',
    hours: [{ value:'32', label:'lestijden/week' }],
    cols: [
      { title:'Vakken', items:['Houtbewerking en machinegebruik','Technisch tekenen','Materiaalkennis','Veiligheid in de werkplaats'] },
      { title:'Na de opleiding', items:['Binnenschrijnwerk & interieur 3de graad','Timmerman / schrijnwerker'] },
    ]
  },

  /* ════════════════════════════════
     3DE GRAAD — DOORSTROOM
  ════════════════════════════════ */

  'lat-mod-3': {
    pre:   '3de graad · Doorstroom',
    title: 'Latijn – mod. talen / wetenschappen',
    bg:    'linear-gradient(135deg,#3a3020 0%,#221c10 100%)',
    intro: 'Klassieke vorming gecombineerd met moderne talen of wetenschappen. Latijn scherpt je analytisch denken aan; de combinatie met talen of sciences maakt het een van de sterkste universitaire voorbereidingen.',
    hours: [
      { value:'32',  label:'lestijden/week' },
      { value:'4u',  label:'Latijn' },
      { value:'4u',  label:'combinatievak' },
    ],
    cols: [
      { title:'Vakken', items:[
        'Latijn (4u)',
        'Moderne talen of wetenschappen',
        'Nederlands, Frans, Engels',
        'Wiskunde',
        'Filosofie',
      ]},
      { title:'Vervolgstudies', items:[
        'Rechten, notariaat, magistraat',
        'Klassieke filologie',
        'Geneeskunde en farmacie',
        'Letteren en taalkunde',
        'Exacte wetenschappen',
      ]},
    ]
  },

  'eco-mod-3': {
    pre:   '3de graad · Doorstroom',
    title: 'Economie – mod. talen / wiskunde',
    bg:    'linear-gradient(135deg,#1e3555 0%,#0f2038 100%)',
    intro: 'Economische vorming met een sterke taal- of wiskundige component. Je analyseert bedrijfsprocessen, financiële markten en internationale economische thema\'s.',
    hours: [
      { value:'32',  label:'lestijden/week' },
      { value:'4u',  label:'economie' },
    ],
    cols: [
      { title:'Vakken', items:[
        'Economie en bedrijfswetenschappen',
        'Moderne talen of wiskunde (keuze)',
        'Nederlands, Frans, Engels',
        'Recht en maatschappij',
        'Informatica',
      ]},
      { title:'Vervolgstudies', items:[
        'Handelswetenschappen en bedrijfskunde',
        'Toegepaste economische wetenschappen',
        'Rechten en criminologie',
        'Communicatiewetenschappen',
        'Politieke wetenschappen',
      ]},
    ]
  },

  'wet-wisk-3': {
    pre:   '3de graad · Doorstroom',
    title: 'Wetenschappen – wiskunde',
    bg:    'linear-gradient(135deg,#1a2e4e 0%,#0d1c30 100%)',
    intro: 'Het meest uitdagende wetenschappelijke programma. Na deze opleiding ben je volledig klaar voor universitaire studies in exacte wetenschappen, geneeskunde of ingenieurswetenschappen.',
    hours: [
      { value:'32',  label:'lestijden/week' },
      { value:'8u',  label:'wiskunde' },
      { value:'6u',  label:'wetenschappen' },
    ],
    cols: [
      { title:'Vakken', items:[
        'Wiskunde (8u)',
        'Fysica, chemie en biologie',
        'Labopraktica en STEM',
        'Nederlands, Frans, Engels',
        'Filosofie',
      ]},
      { title:'Vervolgstudies', items:[
        'Burgerlijk en industrieel ingenieur',
        'Geneeskunde en farmacie',
        'Exacte wetenschappen',
        'Architectuur',
        'Bio-ingenieur',
        'Wiskunde en informatica',
      ]},
    ]
  },

  'hum-wet-3': {
    pre:   '3de graad · Doorstroom',
    title: 'Humane wetenschappen',
    bg:    'linear-gradient(135deg,#30204a 0%,#1e1230 100%)',
    intro: 'Een brede menswetenschappelijke vorming met sterke nadruk op talen, redeneren en schrijven. Na deze opleiding ben je klaar voor sociale, juridische of communicatieve vervolgstudies.',
    hours: [
      { value:'32',  label:'lestijden/week' },
      { value:'8u',  label:'talen' },
    ],
    cols: [
      { title:'Vakken', items:[
        'Sociologie, psychologie, filosofie',
        'Recht en politieke wetenschappen',
        'Talen: NL, FR, EN + keuze',
        'Geschiedenis',
        'Communicatie en media',
      ]},
      { title:'Vervolgstudies', items:[
        'Rechten en criminologie',
        'Communicatiewetenschappen',
        'Psychologie en pedagogie',
        'Politieke wetenschappen',
        'Lerarenopleiding',
        'Maatschappelijk werk',
      ]},
    ]
  },

  'sport-wet-3': {
    pre:   '3de graad · Doorstroom',
    title: 'Sportwetenschappen',
    bg:    'linear-gradient(135deg,#1e4030 0%,#0f2818 100%)',
    intro: 'Doorstroom ASO gecombineerd met intensieve dagelijkse sporttraining. Voor de gemotiveerde sporter die ook academisch sterk wil staan.',
    hours: [
      { value:'32',  label:'lestijden/week' },
      { value:'6–8u',label:'sporttraining' },
    ],
    cols: [
      { title:'Vakken & sport', items:[
        'Volledig doorstroomrooster',
        'Dagelijkse sporttraining',
        'Sportwetenschappen en anatomie',
        'Voeding, herstel en coaching',
        'Sportpsychologie',
      ]},
      { title:'Vervolgstudies', items:[
        'Kinesitherapie en revalidatie',
        'Sportwetenschappen universiteit',
        'Sportmanagement',
        'Lerarenopleiding LO',
        'Medische en paramedische studies',
      ]},
    ]
  },

  /* ════════════════════════════════
     3DE GRAAD — DUBBELE FINALITEIT
  ════════════════════════════════ */

  'appl-data-3': {
    pre:   '3de graad · Dubbele finaliteit',
    title: 'Applicatie- & databeheer',
    bg:    'linear-gradient(135deg,#1c2e50 0%,#0e1c34 100%)',
    intro: 'Programmeren, databases bouwen en webapplicaties ontwikkelen. Dubbele finaliteit betekent dat je na het diploma direct aan de slag kan als developer of IT-medewerker, én vlot instroomt in een IT-opleiding aan de hogeschool.',
    hours: [
      { value:'32',  label:'lestijden/week' },
      { value:'10u', label:'IT-vakken' },
      { value:'4u',  label:'stage/project' },
    ],
    cols: [
      { title:'Vakken', items:[
        'Programmeren: Python, JavaScript, SQL',
        'Databases ontwerpen en beheren',
        'Webontwikkeling front- en back-end',
        'IT-infrastructuur en netwerken',
        'Projectmatig werken in team',
        'Stage in een IT-bedrijf',
      ]},
      { title:'Na de opleiding', items:[
        'Toegepaste informatica hogeschool',
        'Cybersecurity',
        'Data science en AI',
        'Junior developer of programmeur',
        'IT-beheer bij bedrijf of overheid',
        'Multimedia & creative technology',
      ]},
    ]
  },

  'taal-comm-3': {
    pre:   '3de graad · Dubbele finaliteit',
    title: 'Taal & communicatie',
    bg:    'linear-gradient(135deg,#3a2858 0%,#241840 100%)',
    intro: 'Talen, media en communicatie in de praktijk. Je leert schrijven, presenteren en communiceren op professioneel niveau — klaar voor de sector of voor hogere taalstudie.',
    hours: [
      { value:'32',  label:'lestijden/week' },
      { value:'8u',  label:'talen & communicatie' },
    ],
    cols: [
      { title:'Vakken', items:[
        'Nederlands, Frans, Engels (professioneel)',
        'Media en journalistiek',
        'Copywriting en presentatietechnieken',
        'Digitale communicatie',
        'Projecten voor echte opdrachtgevers',
      ]},
      { title:'Na de opleiding', items:[
        'Toegepaste taalkunde hogeschool',
        'Communicatiewetenschappen',
        'Redacteur, copywriter, communicatiemedewerker',
        'Vertaler-tolk',
        'PR en marketing',
      ]},
    ]
  },

  'bedr-org-3': {
    pre:   '3de graad · Dubbele finaliteit',
    title: 'Bedrijfsorganisatie',
    bg:    'linear-gradient(135deg,#1e3828 0%,#102218 100%)',
    intro: 'Bedrijfsbeheer, boekhouding en organisatie in de praktijk. Je bent breed inzetbaar in de economische en administratieve sector, of je stroomt door naar hoger onderwijs.',
    hours: [
      { value:'32',  label:'lestijden/week' },
    ],
    cols: [
      { title:'Vakken', items:[
        'Boekhouden en financieel beheer',
        'Bedrijfsrecht en administratie',
        'Informatica en ERP-systemen',
        'Communicatie en presentatie',
        'Stage in een bedrijf',
      ]},
      { title:'Na de opleiding', items:[
        'Handelswetenschappen hogeschool',
        'Boekhoudkunde en fiscaliteit',
        'Administratief bediende',
        'Officemanager',
        'HR-medewerker',
      ]},
    ]
  },

  'gezond-3': {
    pre:   '3de graad · Dubbele finaliteit',
    title: 'Gezondheidszorg',
    bg:    'linear-gradient(135deg,#3a2040 0%,#241228 100%)',
    intro: 'Zorg en gezondheid in de praktijk. Je combineert theoretische kennis met stages in zorginstellingen. Na de opleiding werk je direct of je stroomt door naar paramedische studies.',
    hours: [
      { value:'32',  label:'lestijden/week' },
    ],
    cols: [
      { title:'Vakken', items:[
        'Anatomie en fysiologie',
        'Zorgvaardigheden en verpleegkunde basis',
        'Psychologie en communicatie',
        'Farmacologie basis',
        'Stages in woonzorgcentra en ziekenhuizen',
      ]},
      { title:'Na de opleiding', items:[
        'Verpleegkunde hogeschool',
        'Vroedkunde',
        'Ergotherapie en logopedie',
        'Zorgkundige',
        'Kinesitherapie',
      ]},
    ]
  },

  /* ════════════════════════════════
     3DE GRAAD — ARBEIDSMARKT
  ════════════════════════════════ */

  'schrijn-3': {
    pre:   '3de graad · Arbeidsmarkt',
    title: 'Binnenschrijnwerk & interieur',
    bg:    'linear-gradient(135deg,#3a2c18 0%,#241c0e 100%)',
    intro: 'Gevorderd schrijnwerk, interieurbouw en afwerking. Je werkt in de werkplaats én op de werf en bent na de opleiding volledig klaar voor een job in de hout- en bouwsector.',
    hours: [{ value:'32', label:'lestijden/week' }],
    cols: [
      { title:'Vakken', items:['Gevorderd schrijnwerk','Interieurbouw en afwerking','Technisch tekenen en planning','Stages op de werf'] },
      { title:'Na de opleiding', items:['Timmerman / schrijnwerker','Interieurbouwer','Zelfstandig ondernemer bouw'] },
    ]
  },

  'deco-schilder-3': {
    pre:   '3de graad · Arbeidsmarkt',
    title: 'Decoratie- & schilderwerken',
    bg:    'linear-gradient(135deg,#3a3018 0%,#241e0e 100%)',
    intro: 'Gevorderde schilder- en decoratietechnieken. Van behangpapier en sierpleister tot gevelschilderwerk — volledig klaar voor de bouw- en decoratiesector.',
    hours: [{ value:'32', label:'lestijden/week' }],
    cols: [
      { title:'Vakken', items:['Decoratieve en beschermende coatings','Sierpleister en behangwerk','Gevelschilderwerk','Stages bij aannemers'] },
      { title:'Na de opleiding', items:['Schilder-decorateur (zelfstandig of in bedrijf)','Restauratiespecialist'] },
    ]
  },

  'onthaal-3': {
    pre:   '3de graad · Arbeidsmarkt',
    title: 'Onthaal, organisatie & sales',
    bg:    'linear-gradient(135deg,#2a3050 0%,#181c34 100%)',
    intro: 'Klantcontact, organisatie en verkoop in een professionele context. Je oefent echte werkstukken en stages bij lokale bedrijven en diensten.',
    hours: [{ value:'32', label:'lestijden/week' }],
    cols: [
      { title:'Vakken', items:['Onthaal en klantgericht werken','Verkoopstechnieken','Digitale tools en administratie','Communicatie NL, FR, EN','Stages in bedrijven en diensten'] },
      { title:'Na de opleiding', items:['Receptioniste / onthaalmedewerker','Verkoopmedewerker','Administratief bediende','Event- en congresbeheer'] },
    ]
  },

  'basiszorg-3': {
    pre:   '3de graad · Arbeidsmarkt',
    title: 'Basiszorg & ondersteuning',
    bg:    'linear-gradient(135deg,#3a2040 0%,#241230 100%)',
    intro: 'Zorgtaken en ondersteuning in woonzorgcentra of thuiszorg. Je leert omgaan met bewoners, voert basishandelingen uit en werkt intensief in stageplaatsen.',
    hours: [{ value:'32', label:'lestijden/week' }],
    cols: [
      { title:'Vakken', items:['Basiszorgvaardigheden','Hygiëne en voeding','Communicatie met zorgbehoevenden','Stages in woonzorgcentra en thuiszorg'] },
      { title:'Na de opleiding', items:['Zorgkundige','Verzorgende','Assistent in de thuiszorg'] },
    ]
  },

  'bew-sport-3': {
    pre:   '3de graad · Arbeidsmarkt',
    title: 'Beweging & sport',
    bg:    'linear-gradient(135deg,#1e4028 0%,#0f2816 100%)',
    intro: 'Sportbegeleiding en -animatie op professioneel niveau. Je leidt groepen, organiseert sportactiviteiten en begeleidt mensen in beweging — direct inzetbaar.',
    hours: [{ value:'32', label:'lestijden/week' }],
    cols: [
      { title:'Vakken', items:['Sportanimatie en groepsbegeleiding','Sportmassage basis','Activiteitsplanning','EHBO en veiligheid','Stages in sportclubs en recreatie'] },
      { title:'Na de opleiding', items:['Sportbegeleider / -animator','Fitness- of zweminstructeur','Animatiemedewerker','Sportclub- of centrummedewerker'] },
    ]
  },

};

/* ════════════════════════════════════════════
   MODAL OPEN / CLOSE
════════════════════════════════════════════ */
function openModal(key) {
  const d = RICHTINGEN[key];
  if (!d) { console.warn('Richting niet gevonden:', key); return; }

  document.getElementById('modal-cover-bg').style.background = d.bg;
  document.getElementById('modal-pre').textContent   = d.pre;
  document.getElementById('modal-title').textContent = d.title;
  document.getElementById('modal-intro').textContent = d.intro;

  document.getElementById('modal-hours').innerHTML = d.hours
    .map(h => `<div class="hours-chip"><strong>${h.value}</strong><span>${h.label}</span></div>`)
    .join('');

  document.getElementById('modal-cols').innerHTML = d.cols
    .map((c, i) => `
      <div class="modal-block${d.cols.length > 2 && i === d.cols.length - 1 ? ' wide' : ''}">
        <div class="modal-block-title">${c.title}</div>
        <ul>${c.items.map(it => `<li>${it}</li>`).join('')}</ul>
      </div>
    `).join('');

  const overlay = document.getElementById('modal-overlay');
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
  setTimeout(() => overlay.querySelector('.modal-close')?.focus(), 80);
}

function closeModal() {
  document.getElementById('modal-overlay').classList.remove('open');
  document.body.style.overflow = '';
}

function closeOnBackdrop(e) {
  if (e.target === document.getElementById('modal-overlay')) closeModal();
}

document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
