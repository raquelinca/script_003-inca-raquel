let aciertos = 0;
let errores = 0;

// Función principal para crear la matriz y manejar el juego
function createMatrix(dimension, cajasCount, seconds) {
    const container = document.getElementById("matrix-container");
    container.innerHTML = "";
    container.style.gridTemplateColumns = `repeat(${dimension}, 50px)`;

    const totalCells = dimension * dimension;
    const numbers = [];
    const greenPositions = new Set();

    // Generar números aleatorios únicos y las posiciones verdes
    for (let i = 0; i < totalCells; i++) {
        let rand;
        do { rand = Math.floor(Math.random() * (totalCells * 2)) + 1; } 
        while (numbers.includes(rand));
        numbers.push(rand);

        if (greenPositions.size < Math.min(cajasCount, totalCells)) {
            // Elegir posiciones aleatorias para verde
            if (Math.random() < (cajasCount - greenPositions.size) / (totalCells - i)) {
                greenPositions.add(i);
            }
        }
    }

    // Crear las celdas
    for (let i = 0; i < totalCells; i++) {
        const cell = document.createElement("div");
        cell.classList.add("cell");
        cell.textContent = numbers[i];
        cell.dataset.number = numbers[i];
        cell.dataset.clicked = "false";
        cell.dataset.correct = greenPositions.has(i) ? "true" : "false";

        if (greenPositions.has(i)) cell.style.backgroundColor = "green";

        // Evento click
        cell.addEventListener("click", () => {
            if (cell.dataset.clicked === "true") return;
            cell.dataset.clicked = "true";

            const mensaje = document.getElementById("mensaje-error");

            if (cell.dataset.correct === "true") {
                aciertos++;
                cell.style.backgroundColor = "green";
                mensaje.textContent = "";
            } else {
                errores++;
                cell.style.backgroundColor = "red";
                mensaje.textContent = `¡Error! ${cell.dataset.number} no es correcto.`;
            }

            document.getElementById("aciertos").textContent = aciertos;
            document.getElementById("errores").textContent = errores;
            // ✅ Nueva condición: si ya acertó todas las cajas verdes
            if (aciertos === cajasCount) {
                mensaje.textContent = "¡Ganaste!";
               alert("¡Ganaste!");

            }

        });

        container.appendChild(cell);
    }

    // Ocultar colores después de 'seconds'
    setTimeout(() => {
        container.querySelectorAll(".cell").forEach(cell => {
            cell.style.backgroundColor = "";
        });
    }, seconds * 1000);
}

// Reiniciar puntuaciones
function resetScore() {
    aciertos = 0;
    errores = 0;
    document.getElementById("aciertos").textContent = aciertos;
    document.getElementById("errores").textContent = errores;
    document.getElementById("mensaje-error").textContent = "";
}

// Función principal
function playGame() {
    const dimension = parseInt(document.getElementById("tamano").value);
    const cajasCount = parseInt(document.getElementById("Cajas").value);
    const seconds = parseInt(document.getElementById("seconds").value);

    if (!dimension || !cajasCount || !seconds) {
        document.getElementById("mensaje-error").textContent = "Ingrese números válidos mayores a 0";
        return;
    }

    resetScore();
    createMatrix(dimension, cajasCount, seconds);
}

// Inicializar Play al cargar la página
document.addEventListener("DOMContentLoaded", () => {
    const playBtn = document.createElement("button");
    playBtn.textContent = "Play";
    playBtn.type = "button";
    playBtn.className = "btn";
    playBtn.addEventListener("click", playGame);

    const oldBtn = document.getElementById("generate");
    const controls = document.querySelector(".controls");
    if (oldBtn) controls.replaceChild(playBtn, oldBtn);
});

