var numeroSecreto = Math.floor(Math.random() * 100) + 1;

function adivinarNumero() {
    var intento = document.getElementById("numeroUsuario").value;
    var resultado = document.getElementById("resultado");

    if (intento == "") {
        resultado.innerText = "Por favor, escribe un número.";
        return;
    }

    intento = parseInt(intento);

    if (intento < numeroSecreto) {
        resultado.innerText = "El número es más alto ⬆️";
    } else if (intento > numeroSecreto) {
        resultado.innerText = "El número es más bajo ⬇️";
    } else {
        resultado.innerText = "🎉 ¡Felicidades! Adivinaste el número secreto.";
    }
}
