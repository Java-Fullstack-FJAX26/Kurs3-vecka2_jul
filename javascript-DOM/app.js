// 1. Välj element från DOM
const themeToggleBtn = document.getElementById('theme-toggle-btn');
const likeBtn = document.getElementById('like-btn');
const likeCountSpan = document.getElementById('like-count');
const nameInput = document.getElementById('name-input');
const greetBtn = document.getElementById('greet-btn');
const greetingOutput = document.getElementById('greeting-output');

// Tillståndsvariabel för gilla-räknaren
let likes = 0;

// 2. Växla mörkt läge
themeToggleBtn.addEventListener('click', function() {
    document.body.classList.toggle('dark-mode');
});

// 3. Öka gilla-räknare
likeBtn.addEventListener('click', function() {
    likes++;
    likeCountSpan.textContent = likes;
    
});

// 4. Hantera namn-inmatning och hälsa
greetBtn.addEventListener('click', function() {
    const enteredName = nameInput.value.trim();
    
    if (enteredName !== '') {
        greetingOutput.textContent = 'Välkommen hit, ' + enteredName + '!';
        nameInput.value = ''; // Rensa fältet
    } else {
        greetingOutput.textContent = 'Vänligen skriv in ett namn först.';
    }
});