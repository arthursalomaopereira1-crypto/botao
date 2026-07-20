const numero = document.querySelector("#numero");
const btnMais = document.querySelector("#mais");
const btnMenos = document.querySelector("#menos");
const mensagem = document.querySelector("#mensagem");

let contador = 0;

btnMais.addEventListener("click", () => {
    if (contador < 10) {
        contador++;
        mensagem.textContent = "";
    } else {
        mensagem.textContent = "Limite atingido!";
    }

    numero.textContent = contador;
});

btnMenos.addEventListener("click", () => {
    if (contador > 0) {
        contador--;
        mensagem.textContent = "";
    } else {
        mensagem.textContent = "Limite atingido!";
    }

    numero.textContent = contador;
});