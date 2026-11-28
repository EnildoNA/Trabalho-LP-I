# Pagamento de Prestação com Multa por Atraso

Projeto simples de front-end (HTML + CSS + JavaScript puro) que calcula o valor total de uma prestação, aplicando multa por atraso quando o vencimento já passou.

## Funcionalidades

- **Cadastro do pagamento**: informe o valor da prestação (R$) e a data de vencimento.
- **Validação de campos**: valor deve ser um número positivo; vencimento é obrigatório.
- **Cálculo de atraso**: compara a data de vencimento com a data de hoje.
- **Multa**: R$ 2,00 por dia de atraso.
- **Exibição detalhada do resultado**:
  - Valor original
  - Dias de atraso
  - Valor da multa
  - Status do pagamento (atrasado / em dia)
  - Total a pagar
- **Estados visuais**: cartão muda de cor conforme o status (vermelho/rosa = atrasado, verde = em dia).
- **Feedback ao usuário**: mensagens de erro aparecem embaixo de cada campo inválido; o resultado anterior é limpo a cada novo cálculo.

## Estrutura de arquivos

```
Trabalho-LP-I/
├── index.html    # Estrutura da página (formulário + painel de resultado)
├── style.css     # Estilização (fontes Roboto, layout, cores, estados atrasado/em dia)
├── script.js     # Lógica de validação, cálculo de atraso/multa e atualização do DOM
└── README.md     # Este arquivo
```

## Como usar

1. Abra o `index.html` no navegador (duplo-clique ou arraste para a janela do navegador).
2. Preencha o **Valor da prestação** (ex.: `150,00`) e a **Vencimento**.
3. Clique em **Calcular**.
4. O resultado aparece abaixo do formulário com breakdown completo e cor de status.

## Regras de negócio implementadas

| Regra | Comportamento |
|-------|---------------|
| Valor obrigatório | Se vazio → exibe erro "Insira um valor válido." |
| Valor deve ser positivo | Se menor ou igual a zero → exibe erro "O valor deve ser um número positivo" |
| Vencimento obrigatório | Se vazio → exibe erro "Insira uma data válida" |
| Dias de atraso | Diferença entre hoje e o vencimento (arredondada) |
| Multa | `diasAtraso × R$ 2,00` |
| Total a pagar | `valor + multa` (se atrasado) ou apenas o `valor` (se em dia) |

## Tecnologias

- HTML5
- CSS3 (Flexbox, unidades modernas como `dvh`, fontes via Google Fonts — Roboto)
- JavaScript (ES6+, manipulação de DOM, `Date`, `Number`)

## Licença

Projeto acadêmico — Trabalho de Linguagem de Programação I.