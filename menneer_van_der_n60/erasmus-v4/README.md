# GO! Erasmusatheneum Deinze — Website

## Projectstructuur

```
erasmusatheneum/
├── index.html                    ← hoofdpagina
├── css/
│   └── main.css                  ← alle stijlen (design tokens bovenaan)
├── js/
│   ├── main.js                   ← nav, tabs, filters, animaties
│   └── richtingen.js             ← richting-data + modal logica
├── images/                       ← foto's hier plaatsen
└── README.md
```

---

## Live preview in VS Code

1. Pak de zip uit
2. Open de map in VS Code via **File → Open Folder**
3. Installeer extensie **Live Server** (Ritwick Dey, 50M+ downloads)
4. Rechtsklik op `index.html` → **Open with Live Server**
5. Browser opent op `http://127.0.0.1:5500`

---

## Docker

```bash
cd erasmusatheneum-docker
docker compose up -d
# → http://localhost:8080
```

---

## Foto's toevoegen

Zoek in `index.html` naar `photo-ph` en vervang:

```html
<!-- VOOR -->
<div class="photo-ph" style="--c:#c4d0e4">Schoolgebouw<br><small>600×900px</small></div>

<!-- NA -->
<img src="images/schoolgebouw.jpg" alt="Schoolgebouw Erasmusatheneum">
```

### Aanbevolen afmetingen

| Positie              | Breedte | Hoogte | Formaat |
|----------------------|---------|--------|---------|
| Hero links (hoog)    | 600px   | 900px  | 2:3     |
| Hero rechts (breed)  | 600px   | 450px  | 4:3     |
| Richting card        | 800px   | 480px  | 5:3     |
| Schoolleven groot    | 500px   | 700px  | 5:7     |
| Schoolleven klein    | 500px   | 340px  | 3:2     |

**Tip:** Comprimeer foto's via [squoosh.app](https://squoosh.app) voor snellere laadtijden.

---

## Nieuwe richting toevoegen

### Stap 1 — Card in index.html

Kopieer een bestaand `.rcard` blok en pas aan:

```html
<article class="rcard hidden" data-g="3" data-t="dubbel" data-k="jouw-key" onclick="openModal('jouw-key')">
  <div class="rcard-img">
    <div class="photo-ph" style="--c:#c8d4e0">Naam richting</div>
  </div>
  <div class="rcard-body">
    <div class="rcard-meta">
      <span class="tag tag-du">Dubbele finaliteit</span>
    </div>
    <h3 class="rcard-name">Naam Richting</h3>
    <p class="rcard-desc">Korte beschrijving in 1-2 zinnen.</p>
    <div class="rcard-hours">
      <svg viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="6" stroke="currentColor" stroke-width="1.4"/><path d="M8 5v3.5l2 1.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>
      32 lestijden per week
    </div>
    <span class="rcard-cta">Meer weten <svg viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
  </div>
</article>
```

**data-g waarden:** `1` = 1ste graad, `2` = 2de graad, `3` = 3de graad

**data-t waarden (2de/3de graad):** `doorstroom`, `dubbel`, `arbeidsmarkt`

**data-t waarden (1ste graad):** `a-1` = 1ste jaar A, `b-1` = 1ste jaar B, `a-2` = 2de jaar A, `b-2` = 2de jaar B

**Tag klassen:** `tag-ds` (doorstroom), `tag-du` (dubbel), `tag-am` (arbeidsmarkt), `tag-a` (A-stroom), `tag-b` (B-stroom)

### Stap 2 — Data in js/richtingen.js

```js
'jouw-key': {
  pre:   '3de graad · Dubbele finaliteit',
  title: 'Naam van de Richting',
  bg:    'linear-gradient(135deg, #1c2e4a 0%, #0e1c2e 100%)',
  // foto: 'images/jouw-richting.jpg',  // uncomment voor echte foto
  intro: 'Introductietekst...',
  hours: [
    { value: '32', label: 'lestijden/week' },
    { value: '4u', label: 'vaknaam' },
  ],
  cols: [
    { title: 'Vakken',       items: ['Vak 1', 'Vak 2'] },
    { title: 'Na de opleiding', items: ['Vervolg 1', 'Vervolg 2'] },
  ]
},
```

---

## Kleuren aanpassen

Open `css/main.css` en pas de waarden aan in `:root { }` bovenaan:

| Token          | Waarde    | Gebruik                   |
|----------------|-----------|---------------------------|
| `--navy`       | `#1c2e4a` | Knoppen, titels           |
| `--gold`       | `#b8965a` | Accent, overlines         |
| `--gold-light` | `#f5edd8` | Achtergrond highlights    |
| `--paper`      | `#fafbfc` | Paginaachtergrond         |
| `--ink`        | `#1a1c22` | Hoofdtekst                |

---

## Contactgegevens updaten

Zoek in `index.html` naar `Volhardingslaan 11` — de adresgegevens staan in de footer.

## Schooljaar

Zoek op `© 2026` voor de copyrightvermelding onderaan.
