# Studentmanual: Workshop Vecka 2 (CSS Layout & JavaScript-grunder)

Detta dokument innehåller praktiska övningar för Workshop 2. Övningarna genomförs individuellt eller i par och bygger vidare på veckans självstudier.

---

## Översikt och Tidsplan

- **Pass 1: CSS Boxmodellen och Flexbox-layout**
  - Instruktörsdemo (25-30 min)
  - **Övning 1: Styla ett produkt- eller artikelgalleri med Flexbox (35-45 min)**
- **Pass 2: JavaScript-grunder och DOM-manipulering**
  - Instruktörsdemo (25-30 min)
  - **Övning 2: Bygg en interaktiv funktion med JavaScript (35-45 min)**

---

## Övning 1: Responsivt Galleri med CSS Flexbox

### Syfte
Träna på att strukturera en webbsida med CSS-boxmodellen, hantera dimensionsberäkningar med `box-sizing: border-box;` samt skapa en flexibel layout med Flexbox.

### Uppgift
1. Skapa en ny mapp och två filer: `index.html` och `style.css`.
2. Bygg ett kortgalleri (t.ex. produkter, kurser eller nyhetsartiklar) som innehåller minst 3 kort.
3. Varje kort ska innehålla:
   - En rubrik (`<h2>` eller `<h3>`).
   - En kort beskrivande text (`<p>`).
   - Ett pris, datum eller kategori.
   - En knapp eller länk (`<a class="btn">`).
4. Tillämpa följande CSS-regler i `style.css`:
   - Lägg till en global nollställning med `box-sizing: border-box;`.
   - Gör kortbehållaren (`.gallery` eller `.card-container`) till en Flex-container (`display: flex;`).
   - Tillåt radbrytning (`flex-wrap: wrap;`) och sätt ett lämpligt avstånd mellan korten med `gap`.
   - Centrera innehållet eller fördela det jämnt (`justify-content`).
   - Ge korten en ren design med bakgrundsfärg, ram (`border`), rundade hörn (`border-radius`) och vaddering (`padding`).
   - Lägg till en `:hover`-effekt på korten eller knapparna (t.ex. skugga eller liten förflyttning).

### Boilerplate / Startkod för Övning 1

#### HTML-struktur (`index.html`):
```html
<!DOCTYPE html>
<html lang="sv">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Övning 1 - Flexbox Galleri</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <header class="main-header">
        <h1>Kursutbud 2026</h1>
    </header>

    <main class="container">
        <section class="gallery">
            <article class="card">
                <h3>HTML & CSS Grundkurs</h3>
                <p>Lär dig strukturerad webbutveckling, semantik och modern layout med Flexbox.</p>
                <div class="card-footer">
                    <span class="price">2 900 kr</span>
                    <a href="#" class="btn">Boka plats</a>
                </div>
            </article>

            <article class="card">
                <h3>JavaScript & DOM</h3>
                <p>Skapa interaktiva webbapplikationer och hantera användarhändelser i webbläsaren.</p>
                <div class="card-footer">
                    <span class="price">3 500 kr</span>
                    <a href="#" class="btn">Boka plats</a>
                </div>
            </article>

            <article class="card">
                <h3>Java Fullstack</h3>
                <p>Komplettutbildning i objektorienterad programmering, Spring Boot och PostgreSQL.</p>
                <div class="card-footer">
                    <span class="price">4 900 kr</span>
                    <a href="#" class="btn">Boka plats</a>
                </div>
            </article>
        </section>
    </main>
</body>
</html>
```

---

## Övning 2: Interaktivitet med JavaScript och DOM

### Syfte
Träna på att koppla en extern JavaScript-fil, välja HTML-element med `querySelector()`/`getElementById()`, registrera händelser med `addEventListener()` samt ändra text och klasser i DOM.

### Uppgift
1. Skapa en ny fil `script.js` och koppla den till din HTML-fil från Övning 1 (eller utöka ditt projekt).
2. Implementera följande tre interaktiva funktioner med JavaScript:
   - **Funktion A – Bokningsräknare / Kundvagn**: När användaren klickar på knappen "Boka plats" på ett kort ska en räknare i sidhuvudet ("Antal bokade kurser: X") räknas upp med 1.
   - **Funktion B – Växla Tema**: Skapa en knapp i sidhuvudet som växlar mellan ljust och mörkt tema på hela webbsidan genom att lägga till/ta bort en CSS-klass på `<body>`.
   - **Funktion C – Enkel Rabattkod/Filtrering**: Skapa ett textfält där användaren kan skriva in en rabattkod (t.ex. "STUDENT"). När en knapp klickas ska ett meddelande visas på sidan som bekräftar om koden var giltig eller ej.

### Boilerplate / Startkod för Övning 2

#### Utökning i HTML (`index.html`):
```html
<!-- Lägg till i header -->
<header class="main-header">
    <h1>Kursutbud 2026</h1>
    <div class="header-tools">
        <span id="cart-counter">Bokade kurser: 0</span>
        <button id="theme-btn">Mörkt tema</button>
    </div>
</header>

<!-- Lägg till i main före gallery -->
<section class="discount-section">
    <label for="coupon-code">Rabattkod:</label>
    <input type="text" id="coupon-code" placeholder="Ange kod">
    <button id="apply-coupon-btn">Använd</button>
    <p id="coupon-message"></p>
</section>

<!-- Koppla skriptet innan slutet av body eller i head med defer -->
<script src="script.js" defer></script>
```

#### JavaScript-mall (`script.js`):
```javascript
// 1. Välj element från DOM
const themeBtn = document.getElementById('theme-btn');
const cartCounter = document.getElementById('cart-counter');
const bookButtons = document.querySelectorAll('.btn');
const couponInput = document.getElementById('coupon-code');
const applyCouponBtn = document.getElementById('apply-coupon-btn');
const couponMessage = document.getElementById('coupon-message');

// Tillståndsvariabler
let bookedCount = 0;

// 2. Funktion A: Räknare för bokningar
bookButtons.forEach(function(button) {
    button.addEventListener('click', function(event) {
        event.preventDefault(); // Förhindra länkhopp
        bookedCount++;
        cartCounter.textContent = 'Bokade kurser: ' + bookedCount;
    });
});

// 3. Funktion B: Växla tema
themeBtn.addEventListener('click', function() {
    document.body.classList.toggle('dark-theme');
});

// 4. Funktion C: Rabattkod
applyCouponBtn.addEventListener('click', function() {
    const code = couponInput.value.trim().toUpperCase();
    
    if (code === 'STUDENT') {
        couponMessage.textContent = 'Rabattkod tillämpad: 20% rabatt!';
        couponMessage.style.color = 'green';
    } else if (code === '') {
        couponMessage.textContent = 'Vänligen ange en rabattkod.';
        couponMessage.style.color = 'orange';
    } else {
        couponMessage.textContent = 'Ogiltig rabattkod.';
        couponMessage.style.color = 'red';
    }
});
```

---

## Checklista för Egenkontroll

När du är klar med båda övningarna, kontrollera att:
- `box-sizing: border-box;` används globalt i CSS.
- Kortgalleriet använder Flexbox och bryts snyggt vid mindre skärmbredder.
- Inga inline-styles (`style="..."`) finns i HTML-koden.
- JavaScript-filen är korrekt inläst utan konsolfel i webbläsarens utvecklarverktyg (F12).
- Event listeners är kopplade till rätt DOM-element.
- Kodstrukturen är ren med tydliga variabelnamn.
