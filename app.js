const buscador = document.getElementById("buscar");
const personajeIDInput = document.getElementById("personajeID");
const characterCard = document.getElementById("cartaPersonaje");
const errorMessage = document.getElementById("error");

const characterImage = document.getElementById("imagenPersonaje");
const characterName = document.getElementById("nombrePersonaje");
const characterHeight = document.getElementById("alturaPersonaje");
const characterMass = document.getElementById("pesoPersonaje");
const characterHair = document.getElementById("peloPersonaje");
const characterBirth = document.getElementById("fechaNacimiento");

buscador.addEventListener("submit", async (e) => {
    e.preventDefault();
    
    const charId = personajeIDInput.value;
    characterCard.classList.add("hidden");
    errorMessage.classList.add("hidden");

    try {
        const response = await fetch(`https://swapi.dev/api/people/${charId}/`);
        if (!response.ok) {
            throw new Error(`No se encontró ningún personaje con el ID ${charId}.`);
        }
        const data = await response.json();
        displayCharacterData(data, charId);

    } catch (error) {
        displayError(error.message);
    }
});

function displayCharacterData(data, charId) {
    characterImage.src = `https://starwars-visualguide.com/assets/img/characters/${charId}.jpg`;
    characterName.textContent = data.name;
    characterHeight.textContent = data.height;
    characterMass.textContent = data.mass;
    characterHair.textContent = data.hair_color;
    characterBirth.textContent = data.birth_year;
    characterCard.classList.remove("hidden");
}

function displayError(message) {
    errorMessage.textContent = message;
    errorMessage.classList.remove("hidden");
}