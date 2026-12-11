# Individuell Övning: Kurs 3 – Vecka 2 (Interaktiv Minneslista / Todo-app)

Denna individuella tillämpningsövning genomförs efter vecka 2. Övningen kombinerar HTML5-struktur, CSS Flexbox-layout samt JavaScript DOM-manipulering och händelsehantering.

---

## 1. Syfte och Övningsmål

Syftet med övningen är att självständigt bygga en mindre interaktiv webbapplikation från grunden.

Efter genomförd övning ska du kunna:
- Strukturera ett användargränssnitt med semantisk HTML.
- Skapa en ren och luftig layout med CSS Flexbox och boxmodellen.
- Hantera formulärinmatning och förhindra standardbeteendet vid skickning (`event.preventDefault()`).
- Skapa nya DOM-element dynamiskt med JavaScript (`document.createElement()`).
- Lägga till och ta bort element i DOM (`appendChild()`, `remove()`).
- Uppdatera gränssnittet baserat på användarinteraktioner.

---

## 2. Uppgiftsbeskrivning: "Min Interaktiva Att-Göra-Lista"

Du ska bygga en webbaserad applikation där användaren kan hantera sina dagliga uppgifter eller studieplaner.

### Kravspecifikation

#### HTML & CSS:
1. Skapa en välstrukturerad HTML5-sida med sidhuvud, formulärsektion och en lista för uppgifter.
2. Använd en extern stilmall (`style.css`) med `box-sizing: border-box;`.
3. Styla applikationen som ett centrerat kort (`.todo-card`) med skugga, rundade hörn och god vaddering.
4. Använd Flexbox för inmatningsfältet och knappen samt för varje enskilt uppgiftskort i listan.

#### JavaScript-funktionalitet (`app.js`):
1. **Lägga till uppgift**:
   - Användaren kan skriva in en text i ett inmatningsfält och klicka på "Lägg till".
   - Om fältet är tomt ska ett felmeddelande visas på sidan.
   - När en giltig uppgift läggs till ska ett nytt listelement (`<li>`) skapas dynamiskt och placeras i listan (`<ul>`).
   - Inmatningsfältet ska rensas efter att uppgiften lagts till.
2. **Markera som klar**:
   - Varje uppgift i listan ska ha en klickbar yta eller bockruta.
   - När användaren klickar ska uppgiften visuellt markeras som färdig (t.ex. genomstruken text och ändrad bakgrundsfärg via en CSS-klass).
3. **Ta bort uppgift**:
   - Varje uppgift ska ha en "Ta bort"-knapp.
   - När knappen klickas ska just den uppgiften raderas från DOM-trädet.
4. **Uppgiftsräknare**:
   - Applikationen ska visa hur många totala och slutförda uppgifter som finns i listan.

---

## 3. Steg-för-Steg Instruktioner och Startkod

### Steg 1: Skapa Projektstruktur
Skapa en ny mapp `todo-app` med följande tre filer:
- `index.html`
- `style.css`
- `app.js`

### Steg 2: Bygg HTML-skelettet (`index.html`)
Kopiera startstrukturen nedan och se till att alla element har rätt `id` och `class` för koppling till CSS och JavaScript.

```html
<!DOCTYPE html>
<html lang="sv">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Min Att-Göra-Lista</title>
    <link rel="stylesheet" href="style.css">
    <script src="app.js" defer></script>
</head>
<body>
    <main class="app-container">
        <div class="todo-card">
            <header>
                <h1>Min Att-Göra-Lista</h1>
                <p id="counter-info">Totalt: 0 | Klara: 0</p>
            </header>

            <form id="todo-form">
                <div class="input-group">
                    <input type="text" id="todo-input" placeholder="Vad behöver göras?">
                    <button type="submit" id="add-btn">Lägg till</button>
                </div>
                <p id="error-message" class="error-text"></p>
            </form>

            <ul id="todo-list" class="todo-list">
                <!-- Dynamiska element skapas med JS och hamnar här -->
            </ul>
        </div>
    </main>
</body>
</html>
```

### Steg 3: Styla med CSS Flexbox (`style.css`)
Styla applikationen med hjälp av startkoden nedan. Du kan anpassa färger och avstånd efter eget önskemål.

```css
*, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}

body {
    font-family: Arial, Helvetica, sans-serif;
    background-color: #eef2f5;
    color: #333;
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
    padding: 20px;
}

.todo-card {
    background-color: #ffffff;
    width: 100%;
    max-width: 480px;
    padding: 30px;
    border-radius: 12px;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
}

header h1 {
    font-size: 1.6rem;
    color: #2c3e50;
    margin-bottom: 5px;
}

#counter-info {
    font-size: 0.9rem;
    color: #7f8c8d;
    margin-bottom: 20px;
}

.input-group {
    display: flex;
    gap: 10px;
}

input[type="text"] {
    flex: 1;
    padding: 12px;
    border: 1px solid #ccc;
    border-radius: 6px;
    font-size: 1rem;
}

button {
    padding: 12px 18px;
    background-color: #3498db;
    color: white;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    font-weight: bold;
}

button:hover {
    background-color: #2980b9;
}

.error-text {
    color: #e74c3c;
    font-size: 0.85rem;
    margin-top: 6px;
    min-height: 18px;
}

.todo-list {
    list-style: none;
    margin-top: 20px;
}

/* Stil för dynamiskt skapade listelement (JS lägger till dessa klasser) */
.todo-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px;
    background-color: #f8f9fa;
    border: 1px solid #e9ecef;
    border-radius: 6px;
    margin-bottom: 10px;
}

.todo-item.completed span {
    text-decoration: line-through;
    color: #95a5a6;
}

.btn-delete {
    background-color: #e74c3c;
    padding: 6px 12px;
    font-size: 0.85rem;
}

.btn-delete:hover {
    background-color: #c0392b;
}
```

### Steg 4: Implementera Logiken i JavaScript (`app.js`)
Använd startmallen nedan och fyll i koden för varje `TODO`-punkt för att få applikationen att fungera.

```javascript
// 1. Hämta DOM-element
const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');
const errorMessage = document.getElementById('error-message');
const counterInfo = document.getElementById('counter-info');

// 2. Räknare för uppgifter
let totalTasks = 0;
let completedTasks = 0;

// Hjälpfunktion för att uppdatera räknartexten
function updateCounters() {
    // TODO: Uppdatera textinnehållet i counterInfo (t.ex. "Totalt: X | Klara: Y")
}

// 3. Formulärhantering
todoForm.addEventListener('submit', function(event) {
    // TODO 1: Förhindra standardbeteendet vid formulärskickning

    // TODO 2: Hämta texten från todoInput och rensa från inledande/avslutande mellanslag (.trim())

    // TODO 3: Validera inmatningen. Om fältet är tomt:
    // - Visa ett felmeddelande i errorMessage
    // - Avbryt funktionen (return)

    // TODO 4: Rensa felmeddelandet i errorMessage om inmatningen var giltig

    // TODO 5: Skapa ett nytt <li>-element med document.createElement() och ge det klassen 'todo-item'

    // TODO 6: Skapa ett <span>-element för uppgiftstexten, sätt dess textContent och lägg till en klickhändelse:
    // - När användaren klickar på span-elementet: växla klassen 'completed' på li-elementet (classList.toggle)
    // - Uppdatera completedTasks och anropa updateCounters()

    // TODO 7: Skapa en "Ta bort"-knapp (<button>):
    // - Ge knappen texten "Ta bort" och klassen 'btn-delete'
    // - Lägg till en klickhändelse som raderar li-elementet från DOM (li.remove())
    // - Minska räknarna (totalTasks samt completedTasks om den var markerad som klar) och anropa updateCounters()

    // TODO 8: Koppla ihop elementen:
    // - Lägg till span och deleteBtn i li-elementet (appendChild)
    // - Lägg till li-elementet i todoList (appendChild)

    // TODO 9: Öka totalTasks, anropa updateCounters() och rensa inmatningsfältet (todoInput.value = '')
});
```

---

## 4. Inlämning och Egenkontroll

Innan du avslutar övningen, gå igenom följande checklista:
- Sidan laddas utan fel i konsolen (F12).
- Tom inmatning stoppas med ett felmeddelande.
- Nya uppgifter läggs till snyggt i listan när du klickar på "Lägg till" eller trycker Enter.
- Klick på en uppgift växlar dess slutförda status (genomstruken text).
- Klick på "Ta bort" raderar elementet helt från DOM-trädet.
- Räknaren uppdateras korrekt när uppgifter läggs till, slutförs eller raderas.
- Källkoden är välstrukturerad utan överflödiga variabler.
