function calcular() {
    let valor = parseFloat(document.getElementById("valor").value);

    // evita erro se campo estiver vazio
    if (isNaN(valor)) {
        document.getElementById("resultado").innerHTML =
            "Digite um valor válido!";
        return;
    }

    let desconto = 0;

    if (valor <= 100) {
        desconto = 0;
    } 
    else if (valor <= 500) {
        desconto = valor * 0.10;
    } 
    else {
        desconto = valor * 0.20;
    }

    let total = valor - desconto;

    document.getElementById("resultado").innerHTML =
        "Valor da compra: R$ " + valor.toFixed(2) + "<br>" +
        "Desconto: R$ " + desconto.toFixed(2) + "<br>" +
        "Valor final: R$ " + total.toFixed(2);
}