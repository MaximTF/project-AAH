/* ═══════════════════════════════════════════════
   richtingen.js — GO! Erasmusatheneum Deinze
   Alle richting data + modal logica

   Nieuwe richting toevoegen:
   1. Voeg een entry toe in het RICHTINGEN object
   2. Key = data-key op het .richting-card element
   ═══════════════════════════════════════════════ */

const RICHTINGEN = {

  /* ── 1STE GRAAD ─────────────────────────── */

  'agraad': {
    pretitle: 'ASO · 1ste graad',
    title:    'A-stroom',
    bg:       'linear-gradient(135deg, #2a4060 0%, #1a2a48 100%)',
    // foto: 'images/agraad-cover.jpg',  // uncomment en vul in voor echte foto
    intro: 'In de A-stroom volg je een brede, evenwichtige opleiding die alle deuren naar de tweede graad openhoudt. Talen, wiskunde, wetenschappen en cultuur wisselen elkaar af in een sterk basisprogramma.',
    hours: [
      { value: '32',  label: 'lestijden/week' },
      { value: '6u',  label: 'talen' },
      { value: '4u',  label: 'wiskunde' },
    ],
    cols: [
      {
        title: 'Vakken',
        items: [
          'Nederlands, Frans, Engels',
          'Wiskunde',
          'Wetenschappen',
          'Geschiedenis & aardrijkskunde',
          'Techniek & informatica',
          'Lichamelijke opvoeding',
        ]
      },
      {
        title: 'Daarna kies je',
        items: [
          'ASO — doorstroomrichtingen',
          'TSO — technisch onderwijs',
          'KSO — kunst of muziek',
          'Op basis van je interesses en resultaten',
        ]
      }
    ]
  },

  'bgraad': {
    pretitle: 'BSO · 1ste graad',
    title:    'B-stroom',
    bg:       'linear-gradient(135deg, #2a4030 0%, #1a3020 100%)',
    intro: 'De B-stroom kiest voor een praktische, handelingsgerichte aanpak. Leren door te doen staat centraal, met begeleiding op maat voor wie dat nodig heeft.',
    hours: [
      { value: '32',  label: 'lestijden/week' },
      { value: '+',   label: 'extra begeleiding' },
    ],
    cols: [
      {
        title: 'Vakken',
        items: [
          'Taalvakken op maat',
          'Rekenen en wiskunde',
          'Technische en praktische activiteiten',
          'Sociale vaardigheden',
          'Lichamelijke opvoeding',
        ]
      },
      {
        title: 'Daarna kies je',
        items: [
          'BSO — beroepsonderwijs',
          'Deeltijds leren en werken',
          'Instapklas 2de graad (indien mogelijk)',
        ]
      }
    ]
  },

  /* ── 2DE GRAAD ─────────────────────────── */

  'wet-wisk-2': {
    pretitle: 'ASO · 2de graad',
    title:    'Wetenschappen – Wiskunde',
    bg:       'linear-gradient(135deg, #1e3555 0%, #0f2038 100%)',
    intro: 'Een stevig wetenschappelijk en wiskundig programma. Je leert werken in het labo, analyseert data en bouwt een diep begrip op van natuur- en scheikunde. Een ideale springplank naar technische of wetenschappelijke hogere studies.',
    hours: [
      { value: '32',  label: 'lestijden/week' },
      { value: '6u',  label: 'wiskunde' },
      { value: '4u',  label: 'wetenschappen' },
    ],
    cols: [
      {
        title: 'Vakken',
        items: [
          'Wiskunde (6u)',
          'Fysica en chemie',
          'Biologie',
          'Nederlands, Frans, Engels',
          'STEM-projecten',
          'Informatica',
        ]
      },
      {
        title: 'Vervolgstudies',
        items: [
          'Wetenschappen-Wiskunde 3de graad',
          'Ingenieurswetenschappen',
          'Biowetenschappen',
          'Informatica en data science',
        ]
      }
    ]
  },

  'humane-2': {
    pretitle: 'ASO · 2de graad',
    title:    'Humane Wetenschappen',
    bg:       'linear-gradient(135deg, #3a2858 0%, #261840 100%)',
    intro: 'Je verkent hoe mensen samen leven, denken en communiceren. Talen, geschiedenis, filosofie en sociale wetenschappen vormen de kern. Kritisch redeneren en sterk schrijven staan centraal.',
    hours: [
      { value: '32',  label: 'lestijden/week' },
      { value: '8u',  label: 'talen' },
    ],
    cols: [
      {
        title: 'Vakken',
        items: [
          'Sociologie en psychologie',
          'Geschiedenis & aardrijkskunde',
          'Nederlands, Frans, Engels',
          'Economie en recht',
          'Filosofie en ethiek',
        ]
      },
      {
        title: 'Vervolgstudies',
        items: [
          'Humane Wetenschappen 3de graad',
          'Rechten & criminologie',
          'Communicatiewetenschappen',
          'Pedagogie en onderwijs',
        ]
      }
    ]
  },

  'sport-2': {
    pretitle: 'ASO · 2de graad',
    title:    'Sportwetenschappen',
    bg:       'linear-gradient(135deg, #1e4030 0%, #102818 100%)',
    intro: 'Je volgt een volledig ASO-programma én traint dagelijks. Ideaal voor sporttalenten die niet hoeven te kiezen tussen school en sport. Anatomie, voeding en coaching horen bij het pakket.',
    hours: [
      { value: '32',  label: 'lestijden/week' },
      { value: '6–8u', label: 'sporttraining' },
    ],
    cols: [
      {
        title: 'Vakken & sport',
        items: [
          'Volledig ASO-basisrooster',
          'Dagelijkse sporttraining',
          'Sportwetenschappen en anatomie',
          'Voeding en herstel',
          'Mentale coaching',
        ]
      },
      {
        title: 'Vervolgstudies',
        items: [
          'Sportwetenschappen 3de graad',
          'Kinesitherapie en revalidatie',
          'Sportmanagement',
          'Lerarenopleiding LO',
        ]
      }
    ]
  },

  /* ── 3DE GRAAD ─────────────────────────── */

  'wet-wisk-3': {
    pretitle: 'ASO · 3de graad',
    title:    'Wetenschappen – Wiskunde',
    bg:       'linear-gradient(135deg, #1a2e4e 0%, #0d1c30 100%)',
    intro: 'Het meest uitdagende wetenschappelijke programma. Na deze opleiding ben je volledig klaar voor universitaire studies in exacte wetenschappen, geneeskunde of ingenieurswetenschappen.',
    hours: [
      { value: '32',  label: 'lestijden/week' },
      { value: '8u',  label: 'wiskunde' },
      { value: '6u',  label: 'wetenschappen' },
    ],
    cols: [
      {
        title: 'Vakken',
        items: [
          'Wiskunde (8u)',
          'Fysica, chemie en biologie',
          'Labopraktica en STEM',
          'Talen: Nederlands, Frans, Engels',
          'Filosofie',
        ]
      },
      {
        title: 'Vervolgstudies',
        items: [
          'Burgerlijk ingenieur',
          'Industrieel ingenieur',
          'Geneeskunde en farmacie',
          'Exacte wetenschappen',
          'Architectuur',
          'Bio-ingenieur',
        ]
      }
    ]
  },

  'humane-3': {
    pretitle: 'ASO · 3de graad',
    title:    'Humane Wetenschappen',
    bg:       'linear-gradient(135deg, #30204a 0%, #1e1230 100%)',
    intro: 'Een brede menswetenschappelijke vorming met sterke nadruk op talen, redeneren en schrijven. Na deze opleiding ben je klaar voor sociale, juridische of communicatieve vervolgstudies.',
    hours: [
      { value: '32',  label: 'lestijden/week' },
      { value: '8u',  label: 'talen' },
    ],
    cols: [
      {
        title: 'Vakken',
        items: [
          'Sociologie, psychologie, filosofie',
          'Recht en politieke wetenschappen',
          'Talen: Nederlands, Frans, Engels + keuze',
          'Geschiedenis',
          'Communicatie en media',
        ]
      },
      {
        title: 'Vervolgstudies',
        items: [
          'Rechten en criminologie',
          'Communicatiewetenschappen',
          'Psychologie en sociologie',
          'Pedagogische wetenschappen',
          'Politieke wetenschappen',
          'Lerarenopleiding',
        ]
      }
    ]
  },

  'applicatie-databeheer': {
    pretitle: 'TSO · 3de graad · Dubbele finaliteit',
    title:    'Applicatie & Databeheer',
    bg:       'linear-gradient(135deg, #1c2e50 0%, #0e1c34 100%)',
    intro: 'Je leert programmeren, databases bouwen en webapplicaties ontwikkelen. Dubbele finaliteit betekent dat je na het diploma direct aan de slag kan als junior developer of IT-medewerker, maar ook vlot instroomt in een IT-opleiding aan de hogeschool.',
    hours: [
      { value: '32',  label: 'lestijden/week' },
      { value: '10u', label: 'IT-vakken' },
      { value: '4u',  label: 'stage/project' },
    ],
    cols: [
      {
        title: 'Vakken',
        items: [
          'Programmeren: Python, JavaScript, SQL',
          'Databases ontwerpen en beheren',
          'Webontwikkeling front- en back-end',
          'IT-infrastructuur en netwerken',
          'Projectmatig werken in team',
          'Stage in een IT-bedrijf',
        ]
      },
      {
        title: 'Na de opleiding',
        items: [
          'Toegepaste informatica (hogeschool)',
          'Cybersecurity',
          'Data science',
          'Junior developer of programmeur',
          'IT-beheer bij bedrijf of overheid',
          'Multimedia & creative technology',
        ]
      }
    ]
  },

  /*
   * ═══════════════════════════════════════
   * NIEUWE RICHTING TOEVOEGEN
   * Kopieer dit blok en vul in:
   *
   * 'jouw-key': {
   *   pretitle: 'TYPE · graad',
   *   title:    'Naam Richting',
   *   bg:       'linear-gradient(135deg, #kleur1 0%, #kleur2 100%)',
   *   // foto: 'images/jouw-foto.jpg',
   *   intro: 'Introductietekst...',
   *   hours: [
   *     { value: '32', label: 'lestijden/week' },
   *   ],
   *   cols: [
   *     { title: 'Vakken',       items: ['...'] },
   *     { title: 'Vervolgstudies', items: ['...'] },
   *   ]
   * },
   * ═══════════════════════════════════════
   */

};

/* ═══════════════════════════════════════════════
   MODAL OPEN / CLOSE
   ═══════════════════════════════════════════════ */
function openModal(key) {
  const d = RICHTINGEN[key];
  if (!d) { console.warn('Richting niet gevonden:', key); return; }

  // Cover background / foto
  const coverBg = document.getElementById('modal-cover-bg');
  coverBg.style.background = d.bg;

  // Optionele foto
  const coverImg = document.getElementById('modal-cover-img');
  if (coverImg) {
    if (d.foto) {
      coverImg.src = d.foto;
      coverImg.style.display = 'block';
    } else {
      coverImg.style.display = 'none';
    }
  }

  // Tekst
  document.getElementById('modal-pretitle').textContent = d.pretitle;
  document.getElementById('modal-title').textContent    = d.title;
  document.getElementById('modal-intro').textContent    = d.intro;

  // Lesuren chips
  document.getElementById('modal-hours').innerHTML = d.hours
    .map(h => `
      <div class="hours-chip">
        <strong>${h.value}</strong>
        <span>${h.label}</span>
      </div>
    `).join('');

  // Kolommen
  document.getElementById('modal-cols').innerHTML = d.cols
    .map((col, i) => `
      <div class="modal-block${d.cols.length > 2 && i === d.cols.length - 1 ? ' wide' : ''}">
        <div class="modal-block-title">${col.title}</div>
        <ul>
          ${col.items.map(item => `<li>${item}</li>`).join('')}
        </ul>
      </div>
    `).join('');

  // Open
  const overlay = document.getElementById('modal-overlay');
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';

  // Focus trap
  setTimeout(() => {
    const closeBtn = overlay.querySelector('.modal-close');
    if (closeBtn) closeBtn.focus();
  }, 100);
}

function closeModal() {
  document.getElementById('modal-overlay').classList.remove('open');
  document.body.style.overflow = '';
}

function closeOnBackdrop(e) {
  if (e.target === document.getElementById('modal-overlay')) {
    closeModal();
  }
}

// Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});
