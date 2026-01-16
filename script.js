// Referințe către elementele din DOM
const factText = document.getElementById('fact-text');
const factId = document.getElementById('fact-id');
const factLang = document.getElementById('fact-lang');
const generateBtn = document.getElementById('generate-btn');
const errorMessage = document.getElementById('error-message');

// API URL pentru Useless Facts (API 5)
const API_URL = "https://uselessfacts.jsph.pl/random.json?language=en";

// Funcția principală asincronă
async function getFact() {
    console.log("--> [1] Cerere inițiată..."); // Log de start
    
    // UI Loading State
    generateBtn.disabled = true;
    generateBtn.innerText = "Se încarcă...";
    errorMessage.classList.add('hidden');
    
    try {
        const response = await fetch(API_URL);
        
        console.log(`--> [2] Status Răspuns: ${response.status}`); // Log status

        if (!response.ok) {
            throw new Error(`HTTP Error! Status: ${response.status}`);
        }

        const data = await response.json();
        console.log("--> [3] Date primite:", data); // Log date brute

        // Actualizare DOM
        displayFact(data);

    } catch (error) {
        console.error("--> [EROARE]", error);
        errorMessage.innerText = "Eroare la conectare API. Încearcă din nou.";
        errorMessage.classList.remove('hidden');
        errorMessage.classList.add('error');
    } finally {
        generateBtn.disabled = false;
        generateBtn.innerText = "Generează Fapt Nou";
        console.log("--> [4] Flux finalizat.");
    }
}

// Funcție separată pentru manipularea DOM
function displayFact(data) {
    factText.innerText = data.text;
    factId.innerText = data.id.substring(0, 6); // Luăm doar primele 6 caractere
    factLang.innerText = data.language.toUpperCase();
}

// Event Listeners
generateBtn.addEventListener('click', getFact);

// Încărcare automată la deschidere
document.addEventListener('DOMContentLoaded', getFact);