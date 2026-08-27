// RELÓGIO

function atualizarRelogio() {

    const agora = new Date();

    let horas = agora.getHours();
    let minutos = agora.getMinutes();
    let segundos = agora.getSeconds();

    horas = String(horas).padStart(2, "0");
    minutos = String(minutos).padStart(2, "0");
    segundos = String(segundos).padStart(2, "0");

    document.getElementById("relogio").textContent =
        ${horas}:${minutos}:${segundos};
}

// Atualiza o relógio imediatamente
atualizarRelogio();

// Atualiza a cada 1 segundo
setInterval(atualizarRelogio, 1000);


// TEMPERATURA

async function buscarTemperatura() {

    const cidade = "Campinas";

    document.getElementById("cidade").textContent =
        cidade + " - SP";

    document.getElementById("temperatura").textContent =
        "Carregando temperatura...";

    // API será colocada aqui
}


// Botão
document.getElementById("atualizar").addEventListener("click", () => {
    buscarTemperatura();
});

// Busca a temperatura quando a página abrir
buscarTemperatura();