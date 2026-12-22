# Individuell Övning: Code Review & Citatgenerator (Kurs 3 – Vecka 2)

Detta övningsdokument innehåller detaljerade instruktioner för att bygga en interaktiv citat- och inspokortgenerator samt genomföra en kamratgranskning ("Secret Code Review") på GitHub.

---

## 1. Vad ska du bygga? (Applikationsöversikt)

Du ska bygga en dynamisk webbwidget: **"Den Interaktiva Citat- och Inspokortgeneratorn"**.

Applikationen består av ett centrerat inspokort som hämtar citat från filen `quotes.json` och låter användaren slumpa nya citat, gilla/favoritmarkera kortet samt växla mellan mörkt och ljust läge.

### Startpaket (Resurser)
Det finns en färdig paketfil **`quote-app-starter-hints.zip`** i ditt kursmaterial som innehåller:
1. `quotes.json`: En färdig JSON-datastruktur med 10 programmerings- och filosoficitat.
2. `hints.js`: En ledtrådsfil med exempelkod för hur du laddar JSON med `fetch()` och hanterar DOM-händelser om du kör fast.

---

## 2. Detaljerade Krav & Komponenter

### HTML-struktur (`index.html`)
- Ett giltigt HTML5-skelett (`<!DOCTYPE html>`, `<html lang="sv">`, `<head>`, `<body>`).
- Semantiska sektioner:
  - `<header>`: Innehåller appens titel (t.ex. `<h1>Daglig Inspiration</h1>`) samt en knapp för mörkt läge (`#theme-btn`).
  - `<main>`: Innehåller själva kortet (`<article class="quote-card">`).
  - `<footer>`: Innehåller upphovsrätt och ditt namn.
- Inuti kortet (`.quote-card`):
  - Ett element för citattexten (`<p id="quote-text">`).
  - Ett element för författaren (`<p id="quote-author">`).
  - En tagg/kategori (`<span id="quote-category">`).
  - En knappgrupp med två knappar: `#new-quote-btn` ("Nytt citat") och `#fav-btn` ("☆ Markera som favorit").

### CSS & Layout (`style.css`)
- **Nollställning & Boxmodell**: Använd `*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }`.
- **Centrering med Flexbox**: Centrera `.quote-card` mitt på skärmen både horisontellt och vertikalt.
- **Kortdesign**: Vit bakgrund, skugga (`box-shadow`), rundade hörn (`border-radius: 12px;`) och god vaddering (`padding`).
- **Interaktiva tillstånd**:
  - Knappar ska ha visuella `:hover`- och `:focus`-effekter.
  - Skapa en CSS-klass `.is-favorite` som ger kortet en guld/guldkantad ram eller stjärnikon.
  - Skapa en CSS-klass `.dark-mode` på `body` som ändrar bakgrundsfärg till mörkgrå (`#1e1e2e`) och textfärg till ljus.

### JavaScript-logik (`app.js`)
1. **Ladda JSON-data**: Använd `fetch('quotes.json')` för att hämta citatarrayen asynkront när sidan laddas.
2. **Slumpa nytt citat**:
   - Skriv en funktion som väljer ett slumpmässigt index (`Math.floor(Math.random() * quotes.length)`).
   - Uppdatera text, författare och kategori i DOM-elementen vid klick på `#new-quote-btn`.
3. **Favoritmarkering**:
   - Koppla en `click`-lyssnare på `#fav-btn` som växlar klassen `.is-favorite` på kortet via `classList.toggle()`.
   - Uppdatera knappens text dynamiskt (t.ex. "★ Favoritmarkerad" vs "☆ Markera som favorit").
4. **Temaväxlare**:
   - Koppla en `click`-lyssnare på `#theme-btn` som växlar klassen `.dark-mode` på `body`.

---

## 3. GitHub & Secret Code Review (Arbetsflöde)

### Steg 1: Arbeta i en Feature-branch
1. Skapa mappen `quote-app` och lägg in `index.html`, `style.css`, `app.js` samt `quotes.json`.
2. Initialisera Git och commita din grundstruktur på `main`:
   ```bash
   git init
   git add .
   git commit -m "initial: Grundstruktur för citatapp"
   ```
3. Skapa och växla till en ny feature-branch:
   ```bash
   git checkout -b feature/quote-widget
   ```
4. Bygg färdigt applikationen och commita dina ändringar steg för steg.

### Steg 2: Publicera och Bjud in din Reviewer
1. Skapa ett nytt repository på GitHub med namnet `quote-app`.
2. Pusha din kod och din branch till GitHub:
   ```bash
   git push -u origin main
   git push -u origin feature/quote-widget
   ```
3. **Bjud in din Secret Reviewer**:
   - Gå till **Settings > Collaborators** i ditt GitHub-repo.
   - Klicka på **Add people** och sök fram din tilldelade klasskamrat via dennes GitHub-användarnamn.

### Steg 3: Skapa en Pull Request (PR)
1. På GitHub, skapa en Pull Request från `feature/quote-widget` till `main`.
2. Döp PR:en till: `Feature: Interaktiv citatgenerator med JSON & Dark Mode`.
3. I PR-beskrivningen: Skriv en kort sammanfattning av vad du byggt och tagga din reviewer (t.ex. `@användarnamn Vänligen granska min kod!`).

### Steg 4: Genomföra Code Review (Reviewerns uppgift)
När du får en inbjudan att granska en klasskamrats repo:
1. Gå till klasskamratens Pull Request under fliken **Files changed**.
2. Lämna minst två positiva kommentarer på snygga kodedetaljer.
3. Lämna 1–2 konstruktiva förbättringsförslag direkt på specifika kodrader.
4. Avsluta granskningen genom att välja **Approve** (eller **Request changes**) med en uppmuntrande kommentar.

### Steg 5: Merge och Avslutning
1. När din PR har blivit godkänd (`Approved`), klickar du på **Merge Pull Request**.
2. Lämna in länken till din mergade Pull Request enligt lärarens anvisningar.

---

## 4. Granskningsmall (Review Checklist)

Använd denna checklista vid kodgranskningen:
- [ ] **HTML5 & Semantik**: Används `<header>`, `<main>`, `<article>` och `<button>` i stället för enbart `<div>`-taggar?
- [ ] **CSS & Layout**: Är `box-sizing: border-box;` satt? Är kortet centrerat med Flexbox? Har knappar `:hover`-effekter?
- [ ] **JavaScript & DOM**:
  - Hämtas `quotes.json` korrekt via `fetch()` eller hanteras matrisen säkert?
  - Växlas klasser med `classList.toggle()` för favorit och mörkt läge?
  - Är variabler deklarerade med `const`/`let` och skrivna i `camelCase`?
- [ ] **Kodkvalitet**: Är koden ren, välstrukturerad och fri från kvarlämnade `console.log()`?
