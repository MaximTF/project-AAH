# Project Tracker — Installatiegids

## Installeren
```
pip install flask ollama
```

## Ollama instellen
1. Download van https://ollama.com en installeer
2. Open een terminal en run: `ollama pull llama3`
3. Laat Ollama op de achtergrond draaien tijdens het gebruik

> ⚠️ Als Ollama niet draait werkt de app gewoon verder — er is dan geen AI samenvatting maar alles wordt wel opgeslagen.

## Opstarten
```
python app.py
```
Ga dan naar http://localhost:5000 in je browser.

## Accounts (aanpassen in app.py → init_db → accounts lijst)
| Gebruikersnaam | Wachtwoord     | Rol        |
|----------------|----------------|------------|
| leerkracht     | leerkracht123  | leerkracht |
| maxim          | maxim123       | student    |
| jitse          | jitse123       | student    |
| student3       | student3       | student    |

## Nieuwe student toevoegen
Open app.py, zoek de `accounts` lijst en voeg een regel toe:
```python
("nieuwestudent", "wachtwoord123", "student"),
```
Herstart daarna de app.

## Bestandsstructuur na gebruik
```
project/
├── app.py
├── projecten.db          ← database (automatisch aangemaakt)
├── students/
│   ├── maxim/
│   │   ├── week1.md
│   │   ├── week1.txt
│   │   ├── week2.md
│   │   └── week2.txt
│   └── jitse/
│       ├── week1.md
│       └── week1.txt
└── templates/
```

## Wat doet wat
- **Student**: project instellen (titel, teamleden, doel, planning, materialen), wekelijkse logs toevoegen, eigen reflectie schrijven, alles bewerken
- **Leerkracht**: alle studenten zien, elke studentenmap openen met alle logs
- **AI (Ollama)**: maakt automatisch een korte samenvatting van wat de student gedaan heeft — de persoonlijke reflectie wordt nooit door AI aangeraakt
