![Cabeçalho](../../imagens/cabecalho.png)

# Ficha de exercícios: O DOM e os elementos da página

Praticas as propriedades dos elementos, os elementos criados pelo JavaScript e um menu feito a partir dos dados, numa página nova do jogo. Os exercícios 1 a 5 são obrigatórios. Entregas a pasta `ficha-05` pelo meio que o professor indicar. Cada resposta por palavras vai num comentário no fim do `exercicios.js`, a começar pelo número do exercício. Para rever: o [guia do tema](../05-dom-e-elementos-da-pagina.md) e o [laboratório](../laboratorios/05-dom-e-elementos-da-pagina-laboratorio.md).

## O cenário

O jogo de aventura continua, agora no quadro de missões da aldeia: cada missão tem um nome e uma recompensa, em moedas. Os resultados certos saem do enunciado, e não do que o teu código mostrar.

Cria a pasta `ficha-05`, com este `index.html`:

```html
<!doctype html>
<html lang="pt-PT">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Quadro de missões</title>
    <script src="exercicios.js" defer></script>
  </head>
  <body>
    <main>
      <h1>Quadro de missões</h1>
      <p>
        <output id="resumo"></output>
      </p>
      <ul id="lista-missoes"></ul>
      <p>
        <label for="missao">Missão</label>
        <select id="missao"></select>
        <button id="botao-ver" type="button">Ver recompensa</button>
      </p>
      <p>
        <output id="recompensa"></output>
      </p>
      <h2>Conquistas</h2>
      <ul id="lista-conquistas"></ul>
    </main>
  </body>
</html>
```

E um `exercicios.js` que começa por este código, com a classe, as missões e os elementos já encontrados:

```js
// exercicios.js: a ficha do tema 05, o quadro de missões do jogo.

/**
 * Uma missão do jogo, com nome e recompensa em moedas.
 */
class Missao {
  /**
   * Cria uma missão com o nome e a recompensa que recebe.
   * @param {string} nome o nome da missão, como "Resgatar o gato do moleiro"
   * @param {number} recompensa as moedas que a missão dá, como 15
   */
  constructor(nome, recompensa) {
    this.nome = nome;
    this.recompensa = recompensa;
  }

  /**
   * Devolve o texto que descreve a missão, com o nome e a recompensa.
   * @returns {string} o texto da missão, como "Resgatar o gato do moleiro, 15 moedas"
   */
  descrever() {
    return this.nome + ", " + this.recompensa + " moedas";
  }
}

const missoes = [
  new Missao("Resgatar o gato do moleiro", 15),
  new Missao("Limpar a gruta dos morcegos", 25),
  new Missao("Entregar a carta ao ferreiro", 10),
  new Missao("Recuperar a <Coroa> do rei", 40),
];

const saidaResumo = document.querySelector("#resumo");
const listaMissoes = document.querySelector("#lista-missoes");
const menuMissoes = document.querySelector("#missao");
const botaoVer = document.querySelector("#botao-ver");
const saidaRecompensa = document.querySelector("#recompensa");
```

O código de cada exercício vai por baixo do cenário, pela ordem dos exercícios, e fica todo.

## Exercício 1: O resumo

Na saída do resumo, mostra quantas missões há e quantas moedas dão ao todo, numa linha com a forma `N missões, M moedas ao todo`, calculada a partir do array `missoes`. Confirma o resultado com uma conta de cabeça.

Depois, com a página aberta, junta na consola uma missão ao array, com `missoes.push(new Missao("Guardar a ponte", 20))`. O resumo muda? Responde num comentário, e diz porquê.

Rever: [Cada elemento é um objeto, com propriedades](../05-dom-e-elementos-da-pagina.md#cada-elemento-é-um-objeto-com-propriedades) e [Os ciclos `for` do JavaScript](../01-primeira-pagina-com-javascript.md#os-ciclos-for-do-javascript).

<details>
<summary>Pista</summary>

Que linha do teu código escreve o resumo, e quando é que ela corre?

</details>

## Exercício 2: A lista das missões

Na lista das missões, mostra um item por missão, com a descrição dela, pela ordem do array. O quarto item tem de mostrar o nome inteiro, com os sinais `<` e `>`.

Rever: [O createElement cria um elemento novo](../05-dom-e-elementos-da-pagina.md#o-createelement-cria-um-elemento-novo) e [O nome entra como texto](../05-dom-e-elementos-da-pagina.md#o-nome-entra-como-texto).

## Exercício 3: O menu das missões

O menu tem uma opção por missão, com o nome dela. Ao carregar em Ver recompensa, a saída da recompensa mostra o nome da missão escolhida e as moedas que dá, como `Limpar a gruta dos morcegos: 25 moedas`. Testa com a primeira missão e com a última.

Rever: [O menu dos códigos](../05-dom-e-elementos-da-pagina.md#o-menu-dos-códigos) e [O inventário encontra o artigo e passa-lhe o pedido](../04-heranca-e-composicao.md#o-inventário-encontra-o-artigo-e-passa-lhe-o-pedido).

<details>
<summary>Pista</summary>

O `value` do menu é só um texto. Como chegas, a partir dele, ao objeto da missão, que é quem sabe a recompensa?

</details>

## Exercício 4: O item e a missão

Com a página aberta, muda na consola o texto do primeiro item da lista, com `document.querySelector("#lista-missoes li").textContent = "Resgatar o gato do moleiro, 99 moedas"`. Depois, escolhe a primeira missão no menu e carrega em Ver recompensa. Num comentário, diz que recompensa aparece, e porquê.

No mesmo comentário, classifica estes quatro nomes do teu código, cada um como elemento da página, objeto do domínio ou classe: `listaMissoes`, `missoes[0]`, `Missao` e `menuMissoes`. Diz também o que é o `missoes`, que não é nenhum dos três.

Rever: [Um elemento não é um artigo](../05-dom-e-elementos-da-pagina.md#um-elemento-não-é-um-artigo).

## Exercício 5: Três erros na lista das conquistas

Um colega escreveu o código da lista das conquistas do jogo, e o código tem três erros. Copia-o para o `exercicios.js`, por baixo do código do exercício 3 e antes dos comentários das respostas.

```js partial
// Ficha 05, exercício 5: a lista das conquistas do colega, que tem três erros.

const conquistas = ["Primeira missão", "Cem moedas", "Explorador da gruta"];
const listaConquistas = document.querySelector("lista-conquistas");

/**
 * Mostra na lista das conquistas um item por conquista, com "Conquista: " antes.
 * Não devolve nada: cria os itens da lista.
 */
function mostrarConquistas() {
  for (const conquista of conquistas) {
    listaConquistas.replaceChildren();
    const item = document.createElement("li");
    item.textContent = "Conquista: " conquista;
    listaConquistas.append(item);
  }
}

mostrarConquistas();
```

Corrige-o, sem mudar o que ele deve fazer. No fim, a consola não mostra nenhum erro, e a lista das conquistas tem três itens: `Conquista: Primeira missão`, `Conquista: Cem moedas` e `Conquista: Explorador da gruta`. Para cada erro, o comentário do fim do ficheiro tem:

- a mensagem da consola e a linha, ou "nenhuma mensagem", e o tipo de erro: de escrita, de execução ou de lógica;
- a causa, numa frase;
- a linha que mudaste, e como ficou.

Rever: [O createElement cria um elemento novo](../05-dom-e-elementos-da-pagina.md#o-createelement-cria-um-elemento-novo) e [Quando a página não faz o que devia](../01-primeira-pagina-com-javascript.md#quando-a-página-não-faz-o-que-devia).

<details>
<summary>Pista</summary>

Um erro de cada vez: depois de cada correção, recarrega e vê o que muda. Um erro de escrita impede o ficheiro inteiro de correr, também o código dos exercícios anteriores.

</details>

## Desafios

### Desafio 1: As missões cumpridas

Uma missão pode ser cumprida. Acrescenta à classe `Missao` uma propriedade `cumprida`, que começa em `false`, e um método `cumprir()`, com JSDoc. A descrição de uma missão cumprida acaba em ` (cumprida)`. Acrescenta à página um botão "Cumprir", que cumpre a missão escolhida no menu e mostra outra vez a lista e o resumo. O resumo passa a dizer também as moedas ganhas, no fim, com a forma `N missões, M moedas ao todo, G ganhas`. Cumprir outra vez uma missão já cumprida não muda nada.

Rever: [A lista mostra todos os artigos](../05-dom-e-elementos-da-pagina.md#a-lista-mostra-todos-os-artigos).

### Desafio 2: O botão desativado

Quando todas as missões estão cumpridas, o botão Cumprir fica desativado.

Rever: [Cada elemento é um objeto, com propriedades](../05-dom-e-elementos-da-pagina.md#cada-elemento-é-um-objeto-com-propriedades).

### Desafio 3: As recompensas grandes

Na lista, as recompensas de 25 moedas ou mais aparecem a negrito: o número e a palavra moedas, como `25 moedas`, ficam dentro de um elemento `<strong>` criado pelo script. O nome e a vírgula ficam fora dele.

Rever: [O createElement cria um elemento novo](../05-dom-e-elementos-da-pagina.md#o-createelement-cria-um-elemento-novo).

## Critérios de conclusão

- O resumo mostra o número de missões e a soma das recompensas, calculados a partir do array. O comentário do exercício 1 diz se o resumo muda depois do `push`, e porquê.
- A lista tem um item por missão, criado pelo script, e o quarto mostra o nome com os sinais `<` e `>`.
- O menu tem uma opção por missão, e o botão mostra a recompensa da missão escolhida.
- O comentário do exercício 4 explica a recompensa que apareceu e classifica os quatro nomes.
- O código do exercício 5 corre sem erros e mostra as três conquistas. O comentário do fim descreve cada erro: a mensagem, o tipo, a causa e a correção.

![Rodapé](../../imagens/rodape.png)
