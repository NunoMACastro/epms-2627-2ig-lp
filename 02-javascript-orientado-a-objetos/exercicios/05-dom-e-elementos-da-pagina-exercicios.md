![Cabeçalho](../../imagens/cabecalho.png)

# Ficha de exercícios: O DOM e os elementos da página

Praticas as propriedades dos elementos, as listas e os menus criados pelo script, e as páginas que mostram o que os objetos guardam. Os exercícios 1 a 13 são obrigatórios. Trabalha numa pasta `ficha-05`, com uma pasta para cada página, e as respostas escritas ficam no `respostas-05.md`. Cada classe, método e função que escreveres leva JSDoc. Para rever: o [guia do tema](../05-dom-e-elementos-da-pagina.md) e o [laboratório](../laboratorios/05-dom-e-elementos-da-pagina-laboratorio.md).

## Quem está online

A primeira página mostra os amigos que estão online num jogo. Na pasta `amigos`, cria este `index.html`:

```html
<!doctype html>
<html lang="pt-PT">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Quem está online</title>
    <script src="amigos.js" defer></script>
  </head>
  <body>
    <main>
      <h1>Quem está online</h1>
      <p>
        <output id="contagem"></output>
      </p>
      <ul id="lista-amigos"></ul>
      <p>
        <button id="botao-entrar" type="button">Entra o Duarte</button>
      </p>
    </main>
  </body>
</html>
```

E um `amigos.js` que começa por estas linhas:

```js
// amigos.js: os amigos que estão online.

const amigos = ["Rita", "Tiago", "Inês"];
```

### Exercício 1: Quantos são

Na saída da contagem, mostra quantos amigos estão online, com a forma `3 amigos online`. O número vem do array, e não se escreve à mão.

Rever: [Cada elemento é um objeto, com propriedades](../05-dom-e-elementos-da-pagina.md#cada-elemento-é-um-objeto-com-propriedades) e [O script encontra os elementos da página](../01-primeira-pagina-com-javascript.md#o-script-encontra-os-elementos-da-página).

### Exercício 2: A lista dos amigos

Na lista dos amigos, mostra uma linha por amigo, com o nome, pela ordem do array. É o script que cria as linhas.

Rever: [O createElement cria um elemento novo](../05-dom-e-elementos-da-pagina.md#o-createelement-cria-um-elemento-novo).

### Exercício 3: Mostrar outra vez

Com a página aberta, escreve na consola `amigos.push("Duarte")`. O array muda, mas a página continua a mostrar três amigos.

Passa o código dos exercícios 1 e 2 para uma função `mostrarAmigos()`, que se pode chamar as vezes que for preciso. O script chama-a ao abrir.

Recarrega, faz outra vez o `push` na consola e escreve `mostrarAmigos()`: a página passa a dizer `4 amigos online`, com quatro linhas na lista. Chamada mais uma vez, não muda nada.

Rever: [A lista mostra todos os itens](../05-dom-e-elementos-da-pagina.md#a-lista-mostra-todos-os-itens).

### Exercício 4: O Duarte entra

Ao carregar no botão, o Duarte entra: o nome dele junta-se ao array, e a página mostra os quatro amigos. O botão passa a dizer `O Duarte já entrou` e fica desativado, para ele não entrar duas vezes.

Rever: [Cada elemento é um objeto, com propriedades](../05-dom-e-elementos-da-pagina.md#cada-elemento-é-um-objeto-com-propriedades) e [O botão chama a função](../01-primeira-pagina-com-javascript.md#o-botão-chama-a-função).

## O quadro de missões

A segunda página é do jogo de aventura das fichas anteriores: o quadro de missões da aldeia. Na pasta `missoes`, cria este `index.html`:

```html
<!doctype html>
<html lang="pt-PT">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Quadro de missões</title>
    <script src="missoes.js" defer></script>
  </head>
  <body>
    <main>
      <h1>Quadro de missões</h1>
      <ul id="lista-missoes"></ul>
      <p>
        <label for="missao">Missão</label>
        <select id="missao"></select>
        <button id="botao-ver" type="button">Ver recompensa</button>
      </p>
      <p>
        <output id="recompensa"></output>
      </p>
      <p>
        <button id="botao-surpresa" type="button">Missão surpresa</button>
      </p>
    </main>
  </body>
</html>
```

E um `missoes.js` que começa por este código:

```js
// missoes.js: o quadro de missões do jogo.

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
  new Missao("Recuperar a <Coroa> do rei", 40)
];
```

### Exercício 5: A lista das missões

Escreve uma função `mostrarMissoes()`, que mostra na lista uma linha por missão, com a descrição dela. O script chama-a ao abrir, e pode chamar-se outra vez sem repetir nenhuma. A quarta linha tem de mostrar o nome inteiro, com os sinais `<` e `>`.

Rever: [A lista mostra todos os itens](../05-dom-e-elementos-da-pagina.md#a-lista-mostra-todos-os-itens) e [O nome entra como texto](../05-dom-e-elementos-da-pagina.md#o-nome-entra-como-texto).

### Exercício 6: O menu das missões

Escreve uma função `preencherMissoes()`, que põe no menu, ao abrir a página, uma opção por missão, com o nome dela. Ao carregar em Ver recompensa, a saída mostra, por agora, só o nome da missão escolhida, como `Escolheste: Limpar a gruta dos morcegos`.

Rever: [O menu dos códigos](../05-dom-e-elementos-da-pagina.md#o-menu-dos-códigos).

### Exercício 7: Ver a recompensa

Muda a função do clique: a saída passa a mostrar o nome da missão escolhida e as moedas que dá, como `Limpar a gruta dos morcegos: 25 moedas`. Testa com a segunda missão, com a primeira e com a última.

Rever: [O inventário encontra o item e passa-lhe o pedido](../04-heranca-e-composicao.md#o-inventário-encontra-o-item-e-passa-lhe-o-pedido).

<details>
<summary>Pista</summary>

O `value` do menu é só um texto. Como chegas, a partir dele, ao objeto da missão, que é quem sabe a recompensa?

</details>

### Exercício 8: A linha e a missão

Com a página aberta, muda na consola o texto da primeira linha da lista:

```js
document.querySelector("#lista-missoes li").textContent = "Resgatar o gato do moleiro, 99 moedas";
```

Este seletor encontra o primeiro `<li>` que está dentro da lista. Antes de experimentares, decide que recompensa aparece se escolheres essa missão no menu e carregares em Ver recompensa. Confirma na página.

Depois, classifica estas cinco coisas do teu script. Cada uma é um elemento da página, um objeto do domínio, uma classe ou nenhum dos três:

- o que o teu `const` da lista guarda;
- `missoes[0]`;
- `Missao`;
- `missoes`;
- o que o teu `const` do menu guarda.

Escreve as respostas no `respostas-05.md`.

Rever: [Um elemento não é um item](../05-dom-e-elementos-da-pagina.md#um-elemento-não-é-um-item).

### Exercício 9: O quadro guarda as missões

Até aqui, qualquer linha do script mexe no array `missoes`. A seguir à classe `Missao`, escreve uma classe `Quadro`, que guarda as missões num array privado, `#missoes`. O `juntar(missao)` guarda uma missão já criada, e o `descricoes()` devolve um array com a descrição de cada uma.

Por baixo do array, cria um `quadro` e junta-lhe as quatro missões. A página ainda não o usa, e não muda. Confirma na consola, por esta ordem:

| Na consola | O que deve mostrar |
| --- | --- |
| `quadro.missoes` | `undefined` |
| `quadro.descricoes().push("Voar, 99 moedas")` | `5` |
| `quadro.descricoes().length` | `4` |

Rever: [O inventário dá os textos, e não os itens](../05-dom-e-elementos-da-pagina.md#o-inventário-dá-os-textos-e-não-os-itens).

### Exercício 10: A página pede ao quadro

O array `missoes` sai do script, e as quatro missões juntam-se diretamente ao `quadro`. As funções da página passam a pedir-lhe tudo, e nenhuma linha do script usa mais o array. O que se vê na página não muda. Para isso, o `Quadro` precisa de mais dois métodos:

- `nomes()`: devolve um array com o nome de cada missão;
- `recompensaDe(nome)`: devolve as moedas que a missão com esse nome dá, e lança um erro, com uma mensagem escrita por ti, se não houver nenhuma.

Confirma na consola:

| Na consola | O que deve mostrar |
| --- | --- |
| `quadro.recompensaDe("Limpar a gruta dos morcegos")` | `25` |
| `quadro.recompensaDe("Voar")` | O teu erro |
| `missoes` | `Uncaught ReferenceError: missoes is not defined` |

Rever: [O inventário dá os textos, e não os itens](../05-dom-e-elementos-da-pagina.md#o-inventário-dá-os-textos-e-não-os-itens) e [O inventário encontra o item e passa-lhe o pedido](../04-heranca-e-composicao.md#o-inventário-encontra-o-item-e-passa-lhe-o-pedido).

### Exercício 11: A missão surpresa

Ao carregar em Missão surpresa, o quadro ganha a missão `Guardar a ponte`, que dá 20 moedas. No fim, a lista tem cinco linhas e o menu cinco opções, sem nenhuma missão repetida, e o botão fica desativado. Escolhe-a depois no menu: Ver recompensa mostra `Guardar a ponte: 20 moedas`.

Rever: [A lista mostra todos os itens](../05-dom-e-elementos-da-pagina.md#a-lista-mostra-todos-os-itens) e [O menu dos códigos](../05-dom-e-elementos-da-pagina.md#o-menu-dos-códigos).

<details>
<summary>Pista</summary>

A `mostrarMissoes` já se podia chamar outra vez. E a `preencherMissoes`, o que faz ao menu, se for chamada duas vezes?

</details>

## Tudo junto

### Exercício 12: Três erros na lista das conquistas

Um colega escreveu a página das conquistas do jogo. Na pasta `conquistas`, cria este `index.html`:

```html
<!doctype html>
<html lang="pt-PT">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Conquistas</title>
    <script src="conquistas.js" defer></script>
  </head>
  <body>
    <main>
      <h1>Conquistas</h1>
      <ul id="lista-conquistas"></ul>
    </main>
  </body>
</html>
```

O `conquistas.js` dele tem três erros:

```js partial
// conquistas.js: a lista das conquistas que o colega escreveu, com três erros.

const conquistas = ["Primeira missão", "Cem moedas", "Explorador da gruta"];
const listaConquistas = document.querySelector("lista-conquistas");

/**
 * Mostra na lista uma linha por conquista, com "Conquista: " antes.
 * Não devolve nada: tira as linhas antigas e cria-as outra vez.
 */
function mostrarConquistas() {
  listaConquistas.replaceChildren();
  const linha = document.createElement("li");
  for (const conquista of conquistas) {
    linha.textContent = "Conquista: " conquista;
    listaConquistas.append(linha);
  }
}

mostrarConquistas();
```

Corrige-o sem mudares o que ele deve fazer. No fim, a consola não mostra erros, e a lista tem três linhas: `Conquista: Primeira missão`, `Conquista: Cem moedas` e `Conquista: Explorador da gruta`.

Um dos três erros não dá mensagem nenhuma. Sobre esse, escreve três linhas num comentário, no fim do ficheiro:

```js
// Caso: o que devia aparecer e o que apareceu.
// Causa: porque é que acontece.
// Mudei: a linha, antes e depois.
```

Rever: [O createElement cria um elemento novo](../05-dom-e-elementos-da-pagina.md#o-createelement-cria-um-elemento-novo) e [Quando a página não faz o que devia](../01-primeira-pagina-com-javascript.md#quando-a-página-não-faz-o-que-devia).

<details>
<summary>Pista</summary>

Um erro de cada vez: depois de cada correção, recarrega e vê o que muda. No último, conta quantos elementos `<li>` o script cria.

</details>

### Exercício 13: A votação do torneio

Queremos uma página para a turma votar no jogo do próximo torneio. Para cada jogo, guardamos o nome e os votos que já recebeu, que começam em 0. Não há dois jogos com o mesmo nome.

As classes são o `Jogo` e a `Votacao`. A `Votacao` cria os jogos, com `registar(nome)`, e não os entrega à página: só lhe dá textos e números.

A página mostra uma linha por jogo e, por baixo, o total:

```text
Rocket League, votos: 0
Minecraft, votos: 2
Mario Kart, votos: 1
Total de votos: 3
```

Deves poder escolher um jogo num menu e votar nele, com o botão Votar. O programa recusa um jogo com um nome que já está na votação, com um erro e uma mensagem escrita por ti.

Na pasta `votacao`, cria este `index.html` e um `votacao.js`, escrito por ti:

```html
<!doctype html>
<html lang="pt-PT">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Votação do torneio</title>
    <script src="votacao.js" defer></script>
  </head>
  <body>
    <main>
      <h1>Votação do torneio</h1>
      <p>
        <label for="jogo">Jogo</label>
        <select id="jogo"></select>
        <button id="botao-votar" type="button">Votar</button>
      </p>
      <ul id="lista-jogos"></ul>
      <p>
        <output id="total"></output>
      </p>
    </main>
  </body>
</html>
```

Cria uma `votacao` com os três jogos do exemplo, por essa ordem. A página abre com todos a 0. Escolhe o Minecraft e carrega duas vezes em Votar, sem voltares a escolher. Depois, vota uma vez no Mario Kart: a página fica como no exemplo. Na consola, `votacao.registar("Minecraft")` é recusado. Vota mais uma vez no Mario Kart: a lista continua com três linhas, e o total passa a 4.

Rever: [Exemplo guiado: a página mostra todo o inventário](../05-dom-e-elementos-da-pagina.md#exemplo-guiado-a-página-mostra-todo-o-inventário) e [O inventário guarda os itens num campo privado](../04-heranca-e-composicao.md#o-inventário-guarda-os-itens-num-campo-privado).

<details>
<summary>Pista</summary>

O que tem de se mostrar outra vez depois de cada voto, e o que basta mostrar ao abrir?

</details>

## Desafios

### Desafio 1: As missões cumpridas

No quadro de missões, uma missão pode ser cumprida, e a descrição dela passa a ser, por exemplo, `Limpar a gruta dos morcegos, 25 moedas (cumprida)`. Acrescenta à página um botão "Cumprir", que cumpre a missão escolhida no menu, e uma saída com as moedas ganhas até agora, como `Moedas ganhas: 25`. Ao abrir, são 0. Cumprir outra vez uma missão já cumprida não muda nada.

Rever: [Um elemento não é um item](../05-dom-e-elementos-da-pagina.md#um-elemento-não-é-um-item).

### Desafio 2: Nada por cumprir

Quando todas as missões estão cumpridas, o botão Cumprir fica desativado. A missão surpresa volta a ativá-lo.

Rever: [Cada elemento é um objeto, com propriedades](../05-dom-e-elementos-da-pagina.md#cada-elemento-é-um-objeto-com-propriedades).

### Desafio 3: A conquista nova

Na lista das conquistas, a última aparece com ` (nova)` no fim. Essa palavra, com os parênteses, fica dentro de um elemento `<strong>`, que a põe a negrito, criado pelo script. O resto da linha fica fora dele.

Rever: [O createElement cria um elemento novo](../05-dom-e-elementos-da-pagina.md#o-createelement-cria-um-elemento-novo).

## Critérios de conclusão

- A página dos amigos mostra a contagem e a lista a partir do array. A `mostrarAmigos` pode chamar-se outra vez sem repetir ninguém, e o Duarte só entra uma vez.
- O quadro de missões mostra a lista, o menu e a recompensa da missão escolhida. As missões estão guardadas na classe `Quadro`, que só entrega textos e números.
- Depois da missão surpresa, a lista e o menu têm cinco missões cada um, sem repetições.
- O `respostas-05.md` classifica as cinco coisas do exercício 8.
- O `conquistas.js` corre sem erros, mostra as três conquistas e acaba com as três linhas sobre o erro que não dá mensagem.
- A página da votação fica como no exemplo, depois dos três votos.
- Entregas a pasta `ficha-05`, pelo meio que o professor indicar.

![Rodapé](../../imagens/rodape.png)
