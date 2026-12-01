// getElementById procura no HTML o elemento com aquele id e
// guarda uma referência a ele, para podermos ler ou alterar depois.
const formulario = document.getElementById("formulario");

// Campos que o usuário preenche
const valorInput = document.getElementById("valor");
const vencimentoInput = document.getElementById("vencimento");

// Espaços onde aparecem as mensagens de erro
const erroValor = document.getElementById("erroValor");
const erroVencimento = document.getElementById("erroVencimento");

// Área do resultado e seus textos
const resultado = document.getElementById("resultado");
const valorOriginalSpan = document.getElementById("valorOriginal");
const diasAtrasoSpan = document.getElementById("diasAtraso");
const multaSpan = document.getElementById("multa");
const statusSpan = document.getElementById("statusPagamento");
const totalSpan = document.getElementById("totalPagar");

const multaPorDia = 2;

// toFixed(2) deixa o número com 2 casas decimais (150 -> "150.00")
// replace troca o ponto pela vírgula, no padrão brasileiro ("150,00")
function formatarReais(numero) {
    return "R$ " + numero.toFixed(2).replace(".", ",");
}

// Recebe duas datas e devolve quantos dias se passaram do
// vencimento até hoje (ou 0, se ainda não venceu).
function calcularDiasDeAtraso(vencimento, hoje) {
    // Zera as horas das duas datas. Para comparar apenas os dias,
    // sem a hora atual atrapalhar a conta.
    vencimento.setHours(0, 0, 0, 0);
    hoje.setHours(0, 0, 0, 0);

    // getTime() devolve a data em milissegundos,
    // então podemos subtrair uma data da outra.
    const diferenca = hoje.getTime() - vencimento.getTime();

    // 1000 ms * 60 s * 60 min * 24 h = milissegundos em um dia.
    // Dividindo a diferença por isso, obtemos a quantidade de dias.
    const dias = Math.round(diferenca / (1000 * 60 * 60 * 24));

    // Se o resultado for positivo, está atrasado.
    if (dias > 0) {
        return dias;
    }

    // Zero ou negativo significa que ainda está em dia.
    return 0;
}

// addEventListener("submit", ...) executa a função abaixo
// toda vez que o formulário é enviado.
formulario.addEventListener("submit", function (evento) {
    // Impede o comportamento padrão do formulário (recarregar a página),
    // para que o JavaScript possa tratar os dados.
    evento.preventDefault();

    // Apaga textos e mensagens de erro de um cálculo anterior.
    erroValor.textContent = "";
    erroVencimento.textContent = "";
    valorOriginalSpan.textContent = "";
    diasAtrasoSpan.textContent = "";
    multaSpan.textContent = "";
    statusSpan.textContent = "";
    totalSpan.textContent = "";
    resultado.className = "resultado";

    // .value pega o que o usuário digitou (sempre como TEXTO).
    // .trim() remove espaços sobrando no começo e no fim.
    const textoValor = valorInput.value.trim();
    const textoVencimento = vencimentoInput.value;

    // Converte o texto do valor para número, para poder fazer contas.
    const valor = Number(textoValor);

    // "valido" começa como true; qualquer erro encontrado muda para false.
    let valido = true;

    if (textoValor === "") {
        erroValor.textContent = "Insira um valor válido.";
        valido = false;
    } else if (isNaN(valor) || valor <= 0) {
        erroValor.textContent = "O valor deve ser um número positivo";
        valido = false;
    }

    if (textoVencimento === "") {
        erroVencimento.textContent = "Insira uma data válida";
        valido = false;
    }

    // Se algum campo estiver inválido, para aqui.
    if (!valido) return;

    // Somar 'T00:00:00' faz o JavaScript usar o horário LOCAL (meia-noite).
    // Sem isso, ele usaria UTC e, no Brasil, a data voltaria 1 dia.
    const vencimento = new Date(textoVencimento + "T00:00:00");

    // new Date() sem argumentos é o momento atual.
    const hoje = new Date();
    const diasAtraso = calcularDiasDeAtraso(vencimento, hoje);

    if (diasAtraso > 0) {
        const multa = diasAtraso * multaPorDia;
        const total = valor + multa;

        valorOriginalSpan.textContent = "Valor original: " + formatarReais(valor);
        diasAtrasoSpan.textContent = "Dias de atraso: " + diasAtraso;
        multaSpan.textContent = "Multa: " + formatarReais(multa);
        totalSpan.textContent = "Total a pagar: " + formatarReais(total);
        resultado.classList.add("atrasado");
    } else {
        valorOriginalSpan.textContent = "Valor original: " + formatarReais(valor);
        statusSpan.textContent = "Prestação em dia, sem multa.";
        totalSpan.textContent = "Total a pagar: " + formatarReais(valor);
        resultado.classList.add("em-dia");
    }
});
