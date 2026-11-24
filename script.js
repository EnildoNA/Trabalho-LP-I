const erroValor = document.getElementById("erroValor");
const erroVencimento= document.getElementById("erroVencimento");
const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function(evento){
    evento.preventDefault();

    const valor = document.getElementById("valor").value;
    const vencimento = document.getElementById("vencimento").value;

    if(valor === ""){
        erroValor.textContent = "Digite um valor válido.";
    } 
    if(vencimento === ""){
        erroVencimento.textContent = "Digite uma data válida";
    }
})