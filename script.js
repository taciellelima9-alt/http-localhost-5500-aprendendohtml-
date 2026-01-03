// ===== BOTÃO ENVIAR FEEDBACK =====
const btnEnviar = document.getElementById("btnEnviar");
const feedbackInput = document.getElementById("feedback");
const resultado = document.getElementById("resultado");

btnEnviar.addEventListener("click", function () {
    const texto = feedbackInput.value;

    if (texto === "") {
        alert("Digite um feedback!");
        return;
    }

    resultado.innerText = texto;
    feedbackInput.value = "";
});


// ===== BOTÃO CONVERTER MOEDA =====
const btnConverter = document.getElementById("btnConverter");
const realInput = document.getElementById("real");
const dolarInput = document.getElementById("dolar");

// valor fixo do dólar (exemplo)
const cotacaoDolar = 5.00;

btnConverter.addEventListener("click", function () {

    // REAL → DÓLAR
    if (realInput.value !== "" && dolarInput.value === "") {
        const real = Number(realInput.value);
        dolarInput.value = (real / cotacaoDolar).toFixed(2);
    }

    // DÓLAR → REAL
    else if (dolarInput.value !== "" && realInput.value === "") {
        const dolar = Number(dolarInput.value);
        realInput.value = (dolar * cotacaoDolar).toFixed(2);
    }

    else {
        alert("Preencha apenas UM campo para converter!");
    }
});

// Instagram - abre conversa direta (DM)
document.getElementById("btnInstagram").addEventListener("click", function () {
    window.open("https://www.instagram.com/direct/t/pvk_lg", "_blank");
});

// WhatsApp - abre conversa direta
document.getElementById("btnContato").addEventListener("click", function () {
    window.open("https://wa.me/558281112747", "_blank");
});
