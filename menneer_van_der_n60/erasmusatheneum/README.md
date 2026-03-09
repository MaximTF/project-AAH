# GO! Erasmusatheneum Deinze — Website

## Projectstructuur

```
erasmusatheneum/
├── index.html            ← hoofdpagina
├── contact.html          ← contactpagina (nog aan te maken)
├── css/
│   └── main.css          ← alle stijlen
├── js/
│   ├── main.js           ← navigatie, filters, animaties
│   └── richtingen.js     ← richting-data + modal logica
├── images/
│   └── placeholder/      ← map voor foto's
└── README.md
```

---

## Foto's toevoegen

### Hero (rechterkolom)
Zoek in `index.html` naar `photo-placeholder` en vervang:
```html
<!-- VOOR -->
<div class="card-img-placeholder" style="--ph-color: #c8d8ec;">
  <span>Foto: A-stroom klas</span>
</div>

<!-- NA -->
<img src="images/agraad.jpg" alt="A-stroom klas">
```

### Aanbevolen afmetingen
| Positie              | Breedte | Hoogte | Verhouding |
|----------------------|---------|--------|------------|
| Hero links (hoog)    | 600px   | 900px  | 2:3        |
| Hero rechts (breed)  | 600px   | 450px  | 4:3        |
| Richting card        | 800px   | 450px  | 16:9       |
| Modal cover          | 1200px  | 400px  | 3:1        |
| Schoolleven groot    | 500px   | 700px  | 5:7        |
| Schoolleven klein    | 500px   | 340px  | 3:2        |

### Tips
- Gebruik `.jpg` voor foto's (kleinere bestandsgrootte)
- Comprimeer foto's via [squoosh.app](https://squoosh.app) of [tinypng.com](https://tinypng.com)
- Gebruik beschrijvende alt-teksten voor toegankelijkheid

---

## Nieuwe richting toevoegen

### Stap 1 — Card in index.html
Kopieer een bestaand `.richting-card` blok en pas aan:
- `data-graad` = `"1"`, `"2"` of `"3"`
- `data-type`  = `"aso"`, `"tso"` of `"bso"`
- `data-key`   = unieke naam zonder spaties (bv. `"economie-3"`)
- `onclick`    = `openModal('jouw-key')`

### Stap 2 — Data in js/richtingen.js
Voeg een entry toe in het `RICHTINGEN` object:
```js
'jouw-key': {
  pretitle: 'ASO · 3de graad',
  title:    'Naam van de Richting',
  bg:       'linear-gradient(135deg, #1c2e4a 0%, #0e1c2e 100%)',
  // foto: 'images/jouw-richting-cover.jpg',  // optioneel
  intro: 'Introductietekst over de richting...',
  hours: [
    { value: '32', label: 'lestijden/week' },
    { value: '4u', label: 'vaknaam' },
  ],
  cols: [
    {
      title: 'Vakken',
      items: ['Vak 1', 'Vak 2', 'Vak 3']
    },
    {
      title: 'Vervolgstudies',
      items: ['Studie 1', 'Studie 2']
    }
  ]
},
```

---

## Lokaal draaien

### Optie 1 — VS Code Live Server
1. Installeer de extensie **Live Server** (Ritwick Dey)
2. Rechtsklik op `index.html` → **Open with Live Server**
3. Browser opent automatisch op `http://127.0.0.1:5500`

### Optie 2 — Docker (zie docker map)
Zie `../erasmusatheneum-docker/` voor de Docker setup.

---

## Kleuren (design tokens)

| Token          | Waarde    | Gebruik                    |
|----------------|-----------|----------------------------|
| `--navy`       | `#1c2e4a` | Primaire kleur, knoppen     |
| `--gold`       | `#b8965a` | Accent, overlines, italic   |
| `--gold-light` | `#f5edd8` | Achtergrond highlights      |
| `--sage`       | `#3d6b52` | Alternatief accent           |
| `--ink`        | `#1a1c22` | Hoofdtekst                  |
| `--paper`      | `#fafbfc` | Paginaachtergrond           |

Alle tokens staan in `css/main.css` onder `:root { }`.

---

## Onderhoud

- **Schooljaar updaten**: zoek op `© 2026` in `index.html` en `footer`
- **Contactgegevens**: zoek op `Alfons Claeystraat` in `index.html`
- **Opendeurdag datum**: pas de tekst aan in de `.opendeur-section`
