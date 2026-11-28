const formulario = document.getElementById("formulario");
const valorInput = document.getElementById("valor");
const vencimentoInput = document.getElementById("vencimento");
const erroValor = document.getElementById("erroValor");
const erroVencimento= document.getElementById("erroVencimento");
const resultado = document.getElementById("resultado");
const valorOriginalSpan = document.getElementById("valorOriginal");
const diasAtrasoSpan = document.getElementById("diasAtraso");
const multaSpan = document.getElementById("multa");
const statusSpan = document.getElementById("statusPagamento");
const totalSpan = document.getElementById("totalPagar");

const multa_por_dia = 2;

function formatarReais(numero){
    return "R$" + numero.toFixed(2).replace(".", ",");
}

function calcularDiasDeAtraso(vencimento, hoje){
    vencimento.setHours(0, 0, 0, 0);
    hoje.setHours(0, 0, 0, 0);

    const diferenca = hoje.getTime() - vencimento.getTime();

    const dias = Math.round(diferenca / (1000 * 60 * 60 * 24));

    if(dias > 0){
        return dias;
    }

    return 0;
}


formulario.addEventListener("submit", function(evento){
    evento.preventDefault();

    erroValor.textContent = '';
    erroVencimento.textContent = '';
    valorOriginalSpan.textContent = '';
    diasAtrasoSpan.textContent = '';
    multaSpan.textContent = '';
    statusSpan.textContent = '';
    totalSpan.textContent = '';
    resultado.className = 'resultado';

    const textoValor = document.getElementById("valor").value.trim();
    const textoVencimento = document.getElementById("vencimento").value;
    const valor = Number(textoValor);

    let valido = true;

    if(textoValor === ''){
        erroValor.textContent = "Insira um valor válido.";
        valido = false;
    } else if(isNaN(valor) || valor <= 0){
        erroValor.textContent = "O valor deve ser um número positivo"
        valido = false;
    }
    if(textoVencimento === ''){
        erroVencimento.textContent = "Insira uma data válida";
        valido = false;
    }
    
    if(!valido) return;
    // Sim, se entrar em qualquer uma dessa condições, ele para no return depois
    
    const vencimento = new Date(textoVencimento + 'T00:00:0000');
    const hoje = new Date();
    
    const diasAtraso = calcularDiasDeAtraso(vencimento, hoje);

    if(diasAtraso > 0){
        const multa = diasAtraso * multa_por_dia;
        const total = valor + multa;

        valorOriginalSpan.textContent = 'Valor original: ' + formatarReais(valor);
        diasAtrasoSpan.textContent = 'Dias de atraso: ' + diasAtraso;
        multaSpan.textContent = 'Multa: ' + formatarReais(multa);
        totalSpan.textContent = 'Total a pagar: ' + formatarReais(total);
        resultado.classList.add('atrasado');
    } else{
        valorOriginalSpan.textContent = 'Valor original: ' + formatarReais(valor);
        statusSpan.textContent = 'Prestação em dia, sem multa.';
        totalSpan.textContent = 'Total a pagar: ' + formatarReais(valor);
        resultado.classList.add('em-dia');
    }
})