const btn = document.getElementById("generate-btn");
const img = document.getElementById("character-image");
const nameEl = document.getElementById("character-name");
const speciesEl = document.getElementById("character-species");
const statusEl = document.getElementById("character-status");
const locationEl = document.getElementById("character-location");

/* zonă pentru mesaj de eroare în pagină */
const errorBox = document.createElement("div");
errorBox.style.background = "#ffd6d6";
errorBox.style.color = "#900";
errorBox.style.padding = "10px";
errorBox.style.borderRadius = "8px";
errorBox.style.marginBottom = "15px";
errorBox.style.display = "none";
btn.before(errorBox);

function showError(msg) {
  errorBox.textContent = msg;
  errorBox.style.display = "block";
}

function clearError() {
  errorBox.textContent = "";
  errorBox.style.display = "none";
}

async function loadRandomCharacter() {
  try {
    clearError();
    console.log("Start cerere către API...");

    const id = Math.floor(Math.random() * 826) + 1;
    const url = `https://rickandmortyapi.com/api/character/${id}`;

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Răspuns invalid de la API");
    }

    const data = await response.json();
    console.log("Succes: date primite", data);

    img.src = data.image;
    nameEl.textContent = data.name;
    statusEl.textContent = data.status;
    speciesEl.textContent = data.species;
    locationEl.textContent = data.location.name;
  } catch (err) {
    console.log("Eroare:", err);
    showError("A apărut o eroare la încărcarea personajului. Încearcă din nou.");
  }
}

btn.addEventListener("click", loadRandomCharacter);
