![Cabeçalho](../../imagens/cabecalho.png)

# Ficha de exercícios: A primeira página com JavaScript

Praticas o rótulo de um campo e as cores de um botão. Depois, as condições, as funções e os ciclos do JavaScript, e por fim o botão que chama uma função tua. Os exercícios 1 a 16 são obrigatórios. Trabalha numa pasta `ficha-01`. Cada função leva JSDoc. Para rever: o guia [de HTML e CSS](../01-primeira-pagina-com-javascript-html-e-css.md), o guia [de JavaScript](../01-primeira-pagina-com-javascript.md) e o [laboratório](../laboratorios/01-primeira-pagina-com-javascript-laboratorio.md).

## A loja do jogo

Num jogo de aventura, a personagem compra poções numa loja. Na pasta `loja`, dentro da `ficha-01`, cria este `index.html`:

```html
<!doctype html>
<html lang="pt-PT">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Loja</title>
  </head>
  <body>
    <main>
      <h1>Loja</h1>
      <p>
        <label>Nome da personagem</label>
        <input id="nome-personagem" type="text">
      </p>
      <p>
        <label for="pocoes">Número de poções</label>
        <input id="numero-pocoes" type="text">
      </p>
      <p>
        <button id="botao-comprar" type="button">Comprar</button>
      </p>
    </main>
  </body>
</html>
```

### Exercício 1: O rótulo e o campo

Nenhum dos dois rótulos está ligado ao seu campo. Liga-os, sem mudares nenhum `id`, porque o JavaScript da loja vai usá-los. Confirma no browser: clicar em cada rótulo põe o cursor no campo certo.

Rever: [Os controlos da página](../01-primeira-pagina-com-javascript-html-e-css.md#os-controlos-da-página).

### Exercício 2: As cores do botão

O botão Comprar vai ter o fundo laranja, `#ff9900`. Para a cor do texto há três propostas, com o contraste medido numa calculadora:

| Texto | Contraste com o `#ff9900` |
| --- | ---: |
| `#ffffff`, branco | 2,14 para 1 |
| `#5c5c5c`, cinzento-escuro | 3,12 para 1 |
| `#1f1f1f`, quase preto | 7,70 para 1 |

Escolhe a que serve. Cria uma folha `estilos.css`, só com a regra do botão, e liga-a à página. Por cima da regra, um comentário diz que número da tabela te fez escolher.

Rever: [A apresentação com uma folha de CSS](../01-primeira-pagina-com-javascript-html-e-css.md#a-apresentação-com-uma-folha-de-css) e [As cores escolhem-se pelo contraste](../01-primeira-pagina-com-javascript-html-e-css.md#as-cores-escolhem-se-pelo-contraste).

## O JavaScript, na consola

Na pasta `ficha-01`, cria este `index.html`, a página de treino. A linha do `script` aponta para o ficheiro do exercício que estás a fazer: começa no `moedas.js`, e mudas o nome quando mudares de ficheiro. Os exercícios 3 a 13 mostram os resultados na consola.

```html
<!doctype html>
<html lang="pt-PT">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Ficha do tema 01</title>
    <script src="moedas.js" defer></script>
  </head>
  <body>
    <main>
      <h1>Ficha do tema 01</h1>
      <p>Os resultados dos exercícios aparecem na consola.</p>
    </main>
  </body>
</html>
```

O que escreveres no fim de um ficheiro pode lá ficar: na consola, as linhas de cada exercício aparecem por baixo das dos anteriores.

### Exercício 3: Comprar uma poção

A personagem tem 30 moedas, e uma poção custa 12. No `moedas.js`, guarda os dois valores em variáveis, uma com `let` e outra com `const`. Compra uma poção e mostra na consola `Moedas: 18`. Depois, muda só o preço para 20: tem de aparecer `Moedas: 10`.

Rever: [`const` para o que não muda, `let` para o que muda](../01-primeira-pagina-com-javascript.md#const-para-o-que-não-muda-let-para-o-que-muda).

### Exercício 4: Prever na consola

Descobre, sem correr, o valor de cada expressão, e confirma-o depois na consola do browser:

1. `"Vida: " + 40 + 25`
2. `40 + 25 + " de vida"`
3. `"Moedas: " + 3 * 2`
4. `"100" === 100`
5. `100 / 8`
6. `!(25 > 30) && 25 !== 30`

Depois, no fim do `moedas.js`, escreve a linha que mostra `Vida: 65`, com o 40 e o 25 na conta.

Rever: [Os operadores que enganam quem vem do Python](../01-primeira-pagina-com-javascript.md#os-operadores-que-enganam-quem-vem-do-python).

### Exercício 5: Traduzir uma função de Python

No jogo, beber uma poção soma pontos de vida, sem a vida passar de 100. Esta função de Python faz a conta:

```python
def beber_pocao(vida, cura):
    """Devolve a vida depois de beber uma poção, sem passar de 100."""
    nova_vida = vida + cura
    if nova_vida > 100:
        return 100
    return nova_vida
```

Traduz a função para JavaScript, no `funcoes.js`, com os nomes à maneira do JavaScript e com JSDoc. Testa-a com um `console.log` para cada caso:

| Vida | Cura | Devolve |
| ---: | ---: | ---: |
| 40 | 25 | `65` |
| 75 | 25 | `100` |
| 90 | 25 | `100` |

Rever: [Do Python ao JavaScript, a função `retirar`](../01-primeira-pagina-com-javascript.md#do-python-ao-javascript-a-função-retirar) e [O resto do Python, escrito em JavaScript](../01-primeira-pagina-com-javascript.md#o-resto-do-python-escrito-em-javascript).

### Exercício 6: Que medalha

No fim de cada nível, os pontos dão uma medalha: ouro com 90 ou mais, prata com 60 ou mais e bronze com 30 ou mais. No `funcoes.js`, escreve uma função `medalha(pontos)`, que devolve `ouro`, `prata`, `bronze` ou `sem medalha`.

| Chamada | Devolve |
| --- | --- |
| `medalha(90)` | `ouro` |
| `medalha(89)` | `prata` |
| `medalha(60)` | `prata` |
| `medalha(30)` | `bronze` |
| `medalha(29)` | `sem medalha` |

Rever: [Escolher entre vários casos, com o `else if`](../01-primeira-pagina-com-javascript.md#escolher-entre-vários-casos-com-o-else-if).

### Exercício 7: A montanha-russa

Numa montanha-russa, quem tem 140 cm ou mais entra sempre, sozinho ou acompanhado. Quem tem entre 120 e 139 cm só entra acompanhado por um adulto. Com menos de 120 cm, ninguém entra. No `funcoes.js`, escreve uma função `podeEntrar(altura, acompanhado)`, que devolve `true` ou `false`.

| Chamada | Devolve |
| --- | --- |
| `podeEntrar(140, false)` | `true` |
| `podeEntrar(150, true)` | `true` |
| `podeEntrar(139, false)` | `false` |
| `podeEntrar(120, true)` | `true` |
| `podeEntrar(119, true)` | `false` |

Rever: [Escolher entre vários casos, com o `else if`](../01-primeira-pagina-com-javascript.md#escolher-entre-vários-casos-com-o-else-if) e [Os operadores que enganam quem vem do Python](../01-primeira-pagina-com-javascript.md#os-operadores-que-enganam-quem-vem-do-python).

### Exercício 8: Juntar dinheiro

Queres uns auscultadores de 80 €, e juntas 15 € por semana. No `ciclos.js`, conta com um `while` quantas semanas demoras e com quanto dinheiro ficas. A consola mostra `Semanas: 6, dinheiro: 90`. Depois, muda só o 15 para 20 e recarrega: tem de mostrar `Semanas: 4, dinheiro: 80`.

Rever: [Repetir com o `while`](../01-primeira-pagina-com-javascript.md#repetir-com-o-while).

### Exercício 9: As rondas

Um torneio tem 4 rondas. No `ciclos.js`, com um `for` com contador, mostra uma linha por ronda, de `Ronda 1 de 4` a `Ronda 4 de 4`. Experimenta depois com 6 rondas: só podes ter de mudar uma linha do programa, e aparece de `Ronda 1 de 6` a `Ronda 6 de 6`.

Rever: [Os ciclos `for` do JavaScript](../01-primeira-pagina-com-javascript.md#os-ciclos-for-do-javascript).

### Exercício 10: A contagem decrescente

No `ciclos.js`, mostra a contagem para a partida: uma linha para cada número, de `5` a `1`, e no fim `Partida!`.

Rever: [Os ciclos `for` do JavaScript](../01-primeira-pagina-com-javascript.md#os-ciclos-for-do-javascript).

<details>
<summary>Pista</summary>

O `i++` é só uma forma curta de `i = i + 1`. Que três partes do `for` têm de mudar para o contador andar para trás? Se a página deixar de responder, o ciclo não acaba: fecha o separador e revê a condição.

</details>

### Exercício 11: As moedas de cada nível

O jogo guarda num array as moedas que a personagem apanhou em cada nível. No fim do `ciclos.js`, escreve:

```js partial
const moedasPorNivel = [3, 0, 5, 2];
```

Com um `for...of`, soma as moedas de todos os níveis e mostra `Total de moedas: 10`. Depois, troca só o array por `[]`, o de quem ainda não jogou, e recarrega: tem de mostrar `Total de moedas: 0`.

Rever: [Os ciclos `for` do JavaScript](../01-primeira-pagina-com-javascript.md#os-ciclos-for-do-javascript).

### Exercício 12: O recorde de moedas

No `ciclos.js`, escreve uma função `maisMoedas(niveis)`, que recebe um array como o do exercício 11 e devolve o maior número de moedas apanhado num nível.

| Na consola | O que mostra |
| --- | ---: |
| `maisMoedas([3, 0, 5, 2])` | `5` |
| `maisMoedas([7, 4])` | `7` |
| `maisMoedas([1, 9])` | `9` |
| `maisMoedas([])` | `0` |

Rever: [Os ciclos `for` do JavaScript](../01-primeira-pagina-com-javascript.md#os-ciclos-for-do-javascript).

<details>
<summary>Pista</summary>

Faz como com uma mão de cartas: guardas a melhor que viste até agora, e só a trocas quando aparece uma maior.

</details>

### Exercício 13: Três erros na mochila

Uma colega escreveu uma função que descreve a mochila da personagem. O código tem três erros, todos de quem ainda pensa em Python. Copia-o para um ficheiro `mochila.js`:

```js partial
// mochila.js: a função da colega, que tem três erros.

/**
 * Descreve a mochila da personagem: a chave, se a tiver, e os itens.
 * @param {string[]} itens um array com os nomes dos itens
 * @param {boolean} temChave se a personagem já tem a chave da arena
 * @returns {string} a frase que o jogo mostra ao jogador
 */
function descreverMochila(itens, temChave) {
  if (itens.length === 0 and temChave === False) {
    return "A mochila está vazia.";
  }
  let texto = "Levas:";
  if (temChave === true) {
    texto = texto + " [chave]";
  }
  for (const item of itens) {
    texto = texto + " [" + item + "]";
  return texto;
  }
}

console.log(descreverMochila([], false));
console.log(descreverMochila(["poção", "mapa"], true));
console.log(descreverMochila([], true));
```

Corrige a função sem mudares o que ela faz. No fim, a consola mostra três linhas, sem erros: `A mochila está vazia.`, `Levas: [chave] [poção] [mapa]` e `Levas: [chave]`.

Um dos três erros não dá mensagem nenhuma. Sobre esse, escreve três linhas num comentário, no fim do ficheiro:

```js
// Caso: o que devia aparecer e o que apareceu.
// Causa: porque é que acontece.
// Mudei: a linha, antes e depois.
```

Rever: [Quando a página não faz o que devia](../01-primeira-pagina-com-javascript.md#quando-a-página-não-faz-o-que-devia) e [Do Python ao JavaScript, a função `retirar`](../01-primeira-pagina-com-javascript.md#do-python-ao-javascript-a-função-retirar).

<details>
<summary>Pista</summary>

Cada correção pode fazer aparecer o erro seguinte. Quando a consola deixar de mostrar erros, segue o ciclo com dois itens na mochila: quantas voltas dá? Em JavaScript, não é a indentação que manda.

</details>

## A página responde

### Exercício 14: O botão da poção

Uma personagem, a Aria, começa com 40 pontos de vida. Cada clique em Beber poção dá-lhe 25, sem passar de 100. A página mostra a vida logo ao abrir.

Na pasta `pocao`, dentro da `ficha-01`, cria este `index.html` e um `pocao.js`, escrito por ti. A regra é a da tua função do exercício 5: copia-a para o `pocao.js`.

```html
<!doctype html>
<html lang="pt-PT">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Poção</title>
    <script src="pocao.js" defer></script>
  </head>
  <body>
    <main>
      <h1>Poção</h1>
      <p>
        <button id="botao-beber" type="button">Beber poção</button>
      </p>
      <p>
        <output id="saida-vida"></output>
      </p>
    </main>
  </body>
</html>
```

Ao abrir, aparece `Vida: 40`. Com quatro cliques, a saída passa por `Vida: 65`, `Vida: 90`, `Vida: 100` e `Vida: 100`.

Rever: [O script encontra os elementos da página](../01-primeira-pagina-com-javascript.md#o-script-encontra-os-elementos-da-página) e [O botão chama a função](../01-primeira-pagina-com-javascript.md#o-botão-chama-a-função).

### Exercício 15: A poção à escolha

Nem todas as poções dão 25 pontos de vida. Na página da poção, acrescenta um campo "Pontos de cura", com o seu rótulo, por cima do botão. Cada clique dá à Aria os pontos que estão no campo, no lugar dos 25.

Testa sem recarregar, com `25`, depois `50`, depois `10`: a saída passa por `Vida: 65`, `Vida: 100` e `Vida: 100`. Só tens de tratar números maiores do que 0.

Rever: [O que se escreve no campo entra como texto](../01-primeira-pagina-com-javascript.md#o-que-se-escreve-no-campo-entra-como-texto) e [O `Number` converte o texto num número](../01-primeira-pagina-com-javascript.md#o-number-converte-o-texto-num-número).

<details>
<summary>Pista</summary>

Se o primeiro teste der logo `Vida: 100`, pergunta de que tipo é o valor que a tua função recebe: um número ou um texto?

</details>

### Exercício 16: Dividir a conta

Um grupo de amigos pediu pizzas e quer saber quanto paga cada um. Escreve uma página, de raiz, que pergunta o total da conta e o número de pessoas e, com um botão, mostra quanto paga cada uma.

Cada campo tem o seu rótulo, e a página usa-se só com o teclado. Se um dos valores não for um número maior do que 0, a página pede que se escrevam dois números maiores do que 0. Não precisas de arredondar o resultado, nem de escrever CSS.

Na pasta `conta`, dentro da `ficha-01`, escreve o `index.html` e o `conta.js`. Testa sem recarregar:

| Total | Pessoas | A saída mostra |
| --- | --- | --- |
| `18` | `4` | `Cada pessoa paga 4.5 €` |
| `15` | `0` | `Escreve dois números maiores do que 0.` |
| `20` | `5` | `Cada pessoa paga 4 €` |
| `abc` | `3` | `Escreve dois números maiores do que 0.` |
| `12` | nada | `Escreve dois números maiores do que 0.` |

Rever: [Exemplo guiado: retirar flechas na página](../01-primeira-pagina-com-javascript.md#exemplo-guiado-retirar-flechas-na-página) e [O `Number` converte o texto num número](../01-primeira-pagina-com-javascript.md#o-number-converte-o-texto-num-número).

<details>
<summary>Pista</summary>

Começa pelo HTML, e confirma os rótulos antes de escreveres JavaScript. Depois, pensa na condição para dividir: o que dá qualquer comparação com o `NaN`?

</details>

## Desafios

### Desafio 1: Quantas poções

A personagem tem 20 pontos de vida, e cada poção cura 15. No fim do `funcoes.js`, com um `while` e a tua função do exercício 5, conta quantas poções tem de beber até a vida chegar a 100. A consola mostra `Poções: 6, vida: 100`.

Rever: [Repetir com o `while`](../01-primeira-pagina-com-javascript.md#repetir-com-o-while).

<details>
<summary>Pista</summary>

Se a página deixar de responder, fecha o separador. Depois, olha para a condição do `while`: com a tua função, a vida pode alguma vez passar de 100?

</details>

### Desafio 2: O botão que não funciona

Um colega fez uma página em que cada clique dá mais 10 pontos. O botão não funciona, e a consola mostra um erro. Os `id` do HTML e do JavaScript estão escritos exatamente da mesma maneira.

O `index.html` do colega:

```html
<!doctype html>
<html lang="pt-PT">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Pontos</title>
    <script src="pontos.js"></script>
  </head>
  <body>
    <main>
      <h1>Pontos</h1>
      <p>
        <button id="botao-pontos" type="button">Mais 10</button>
      </p>
      <p>
        <output id="saida-pontos"></output>
      </p>
    </main>
  </body>
</html>
```

O `pontos.js` do colega, na mesma pasta:

```js
// pontos.js: soma 10 pontos a cada clique no botão.

let pontos = 0;

const botaoPontos = document.querySelector("#botao-pontos");
const saidaPontos = document.querySelector("#saida-pontos");

/**
 * Trata o clique no botão: soma 10 pontos e mostra o total.
 * Não devolve nada: muda os pontos e o texto da saída.
 */
function aoPontuar() {
  pontos = pontos + 10;
  saidaPontos.textContent = "Pontos: " + pontos;
}

botaoPontos.addEventListener("click", aoPontuar);
```

Cria os dois ficheiros na pasta `pontos`, dentro da `ficha-01`, e põe o botão a funcionar. Num comentário no fim do `pontos.js`, explica porque é que a mensagem aponta para uma linha que está certa.

Rever: [O script e a consola do browser](../01-primeira-pagina-com-javascript.md#o-script-e-a-consola-do-browser) e [Quando a página não faz o que devia](../01-primeira-pagina-com-javascript.md#quando-a-página-não-faz-o-que-devia).

<details>
<summary>Pista</summary>

A mensagem diz que o `botaoPontos` vale `null`. Procura uma razão para o `querySelector` não ter encontrado um botão que está na página.

</details>

### Desafio 3: A poção estragada

Na página do exercício 15, escreve `abc` no campo e carrega no botão. O que aparece não é um número de vida, e nem outra poção a cura. Muda o teu código para que uma cura que não seja maior do que 0 deixe a vida como estava.

Testa sem recarregar, com `abc`, depois `-5`, depois `25`: a saída passa por `Vida: 40`, `Vida: 40` e `Vida: 65`.

Rever: [O `Number` converte o texto num número](../01-primeira-pagina-com-javascript.md#o-number-converte-o-texto-num-número).

## Critérios de conclusão

- Na página da loja, os dois rótulos põem o cursor no campo certo, com os `id` como estavam, e o botão tem um texto que se lê bem.
- O `moedas.js`, o `funcoes.js` e o `ciclos.js` dão os resultados dos exercícios 3 a 12. O dos auscultadores, o das rondas e o das moedas dão também os dos outros valores.
- O `mochila.js` mostra as três linhas certas, sem erros, e acaba com as três linhas sobre o erro que não dá mensagem.
- A página da poção mostra a vida ao abrir e depois de cada clique, com os pontos de cura do campo.
- A página da conta dá as cinco linhas da tabela e usa-se só com o teclado.
- Entregas a pasta `ficha-01`, pelo meio que o professor indicar.

![Rodapé](../../imagens/rodape.png)
