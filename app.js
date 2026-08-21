const temaBtn = document.getElementById("tema-btn");


// Verifica se o usuário já escolheu um tema
const temaSalvo = localStorage.getItem("tema");

if (temaSalvo === "escuro") {
    document.body.classList.add("escuro");
    temaBtn.textContent = "☀️";
}


// Alternar tema
temaBtn.addEventListener("click", () => {

    document.body.classList.toggle("escuro");

    const temaEscuro = document.body.classList.contains("escuro");

    if (temaEscuro) {
        temaBtn.textContent = "☀️";
        localStorage.setItem("tema", "escuro");
    } else {
        temaBtn.textContent = "🌙";
        localStorage.setItem("tema", "claro");
    }

});/* =========================================
   DATA E HORA
========================================= */

function atualizarDataHora() {

    const agora = new Date();


    /* DATA */

    const opcoesData = {
        weekday: "long",
        day: "2-digit",
        month: "long",
        year: "numeric"
    };


    const dataFormatada =
        agora.toLocaleDateString(
            "pt-BR",
            opcoesData
        );


    /* HORA */

    const horaFormatada =
        agora.toLocaleTimeString(
            "pt-BR",
            {
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit"
            }
        );


    const elementoData =
        document.getElementById(
            "data-atual"
        );


    const elementoHora =
        document.getElementById(
            "hora-atual"
        );


    if (elementoData) {

        elementoData.textContent =
            dataFormatada;

    }


    if (elementoHora) {

        elementoHora.textContent =
            horaFormatada;

    }

}


/* Atualiza imediatamente */

atualizarDataHora();


/* Atualiza a cada segundo */

setInterval(
    atualizarDataHora,
    1000
);