![Cabeçalho](../../imagens/cabecalho.png)

# Ficha de exercícios: Herança e composição em JavaScript

Praticas a classe derivada, com `extends` e `super`, o mesmo pedido a itens de classes diferentes, uma classe que guarda outros objetos e a procura de erros. Os exercícios 1 a 5 são obrigatórios. Entregas a pasta `ficha-04` pelo meio que o professor indicar. As respostas por palavras ficam em comentários no fim do `exercicios.js`, com o número do exercício à frente. Para rever: o [guia do tema](../04-heranca-e-composicao.md) e o [laboratório](../laboratorios/04-heranca-e-composicao-laboratorio.md).

## O cenário

Continua o jogo de aventura das fichas anteriores. A personagem leva na mochila os itens que encontra pelo caminho, como uma corda ou uma espada. Cada item tem um nome e um peso, em quilos. O resultado certo de cada caso tira-se sempre das regras do enunciado, e não do teu código.

Cria a pasta `ficha-04`, com este `index.html`, a página de treino:

```html
<!doctype html>
<html lang="pt-PT">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Ficha do tema 04</title>
    <script src="exercicios.js" defer></script>
  </head>
  <body>
    <main>
      <h1>Ficha do tema 04</h1>
      <p>Os resultados dos exercícios aparecem na consola.</p>
    </main>
  </body>
</html>
```

E um `exercicios.js` que começa por esta classe:

```js
// exercicios.js: a ficha do tema 04.

/**
 * Um item do jogo, que a personagem pode levar na mochila.
 */
class Item {
  /**
   * Cria um item com o nome e o peso que recebe.
   * @param {string} nome o nome do item, como "Corda"
   * @param {number} peso o peso do item, em quilos, como 2
   */
  constructor(nome, peso) {
    this.nome = nome;
    this.peso = peso;
  }

  /**
   * Devolve o texto que descreve o item, com o nome e o peso.
   * @returns {string} o texto do item, como "Corda, 2 kg"
   */
  descrever() {
    return this.nome + ", " + this.peso + " kg";
  }
}
```

As classes dos exercícios 1 a 4 ficam no início do ficheiro, por baixo da classe `Item`. O código de teste vai por baixo de todas as classes, pela ordem dos exercícios. Fica todo, porque os exercícios 2 e 4 usam a corda e a espada do exercício 1.

## Exercício 1: A arma

Uma arma é um item com dano, um número inteiro de pontos. Escreve a classe `Arma`, derivada de `Item`, com JSDoc. Uma arma cria-se com o nome, o peso e o dano, e descreve-se com o dano no fim: a espada, com 3 kg e dano 12, descreve-se como `Espada, 3 kg, dano 12`.

Cria a espada e uma corda, um item com 2 kg, e mostra a descrição de cada uma. Depois, mostra o resultado de `espada instanceof Item`, de `espada instanceof Arma` e de `corda instanceof Arma`. Num comentário, explica cada um dos três resultados, numa frase.

Rever: [Uma classe derivada, com `extends`](../04-heranca-e-composicao.md#uma-classe-derivada-com-extends) e [O `super` chama o `constructor` da base](../04-heranca-e-composicao.md#o-super-chama-o-constructor-da-base).

<details>
<summary>Pista</summary>

O nome e o peso são o que um item já sabe guardar. Que parte da arma tem de os passar a quem já sabe?

</details>

## Exercício 2: Os itens da mochila

Um item raro é um item que se descreve com `Raro: ` antes, como `Raro: Amuleto, 1 kg`, e não guarda mais nada. Escreve a classe `ItemRaro`, com JSDoc.

Depois, cria um amuleto raro com 1 kg, `amuleto`, e uma lanterna, `lanterna`, um item com 1 kg. Junta num array `itens` a corda e a espada do exercício 1, o amuleto e a lanterna, por esta ordem. Com um só `for...of`, mostra a descrição de cada item e, no fim, o peso total de todos, numa linha começada por `Peso total: ` e acabada em ` kg`.

Rever: [A variante redefine o método](../04-heranca-e-composicao.md#a-variante-redefine-o-método) e [O mesmo pedido a todas as variantes](../04-heranca-e-composicao.md#o-mesmo-pedido-a-todas-as-variantes).

<details>
<summary>Pista</summary>

O ciclo não precisa de saber de que classe é cada item. O que têm todos os itens, sejam de que classe forem?

</details>

## Exercício 3: O peso protegido

O peso de um item tem de ser um número inteiro de 1 a 20. Protege-o na classe `Item`: guarda-o num campo privado `#peso`, com um getter `peso`. O peso não muda depois de o item ser criado. Para um peso impossível, o `constructor` lança um erro com a mensagem `O peso tem de ser um número inteiro de 1 a 20.`, e o item não chega a existir. Atualiza o JSDoc da classe e do `constructor`, e escreve o do getter.

Os exercícios 1 e 2 têm de continuar a dar o mesmo. Por baixo dos testes deles, tenta criar estes itens, cada um no seu `try`:

- um martelo, arma com 0 kg e dano 15;
- uma pena rara, com 21 kg;
- um machado, arma com 20 kg e dano 18;
- uma pedra, item com 1 kg;
- um bastão, arma com 2.5 kg e dano 6.

Num item criado, mostra `Criado: ` seguido da descrição; num item recusado, `Recusado: ` seguido da mensagem do erro. Num comentário, diz se mudaste alguma linha da `Arma` ou do `ItemRaro`, e porquê.

Rever: [A regra da base vale para as variantes](../04-heranca-e-composicao.md#a-regra-da-base-vale-para-as-variantes) e [A variante lê o texto pelo getter](../04-heranca-e-composicao.md#a-variante-lê-o-texto-pelo-getter).

<details>
<summary>Pista</summary>

Por onde passa a criação de uma arma e a de um item raro? E como leem eles o peso, se o `#peso` é privado do `Item`?

</details>

## Exercício 4: A mochila

Queremos uma mochila que guarda os itens que a personagem encontra pelo caminho. Os itens já existem antes de entrarem na mochila. A mochila aguenta no máximo 10 kg.

Deves poder:

- guardar um item na mochila, com `guardar(item)`;
- saber o peso total dos itens guardados, com `pesoTotal()`.

A mochila recusa um item que faça o peso total passar de 10 kg, com a mensagem `A mochila não aguenta mais peso.`, e fica como estava.

Escreve a classe `Mochila`, com JSDoc, com os itens num campo privado. Depois, cria uma mochila vazia. Tenta guardar nela, por esta ordem, a corda e a espada do exercício 1, uma tenda com 4 kg, e a lanterna e o amuleto do exercício 2. Cada pedido vai num `try`, e os cinco podem ir num `for...of`, com o `try` lá dentro. Num item guardado, mostra `Guardado: `, o nome e o peso total, como `Guardado: Corda. Peso total: 2 kg`; num item recusado, `Recusado: `, o nome, um ponto e a mensagem do erro. No fim, mostra o peso total.

Num comentário, responde: a relação entre a mochila e os itens é "tem" ou "é um"? É uma composição ou uma agregação? Porquê?

Rever: [O inventário guarda os artigos num campo privado](../04-heranca-e-composicao.md#o-inventário-guarda-os-artigos-num-campo-privado), [Dois graus de "tem": composição e agregação](../../01-programacao-orientada-objetos/04-composicao-modelacao.md#dois-graus-de-tem-composição-e-agregação) e [Passo 3: o construtor e o método receber](../../01-programacao-orientada-objetos/05-heranca-polimorfismo.md#passo-3-o-construtor-e-o-método-receber).

<details>
<summary>Pista</summary>

Antes de guardar um item, a mochila precisa de saber quanto pesaria com ele lá dentro.

</details>

## Exercício 5: Três erros nas classes dos inimigos

Um colega escreveu as classes dos inimigos do jogo: um inimigo tem nome e ataque, e um chefe é um inimigo com escudo. O código tem três erros. Copia-o para o fim do `exercicios.js`.

```js partial
// Ficha 04, exercício 5: as classes dos inimigos do colega, que têm três erros.

/**
 * Um inimigo do jogo, com nome e ataque.
 */
class Inimigo {
  /**
   * Cria um inimigo com o nome e o ataque que recebe.
   * @param {string} nome o nome do inimigo, como "Goblin"
   * @param {number} ataque os pontos de ataque, como 4
   */
  constructor(nome, ataque) {
    this.nome = nome;
    this.ataque = ataque;
  }

  /**
   * Devolve o texto que descreve o inimigo.
   * @returns {string} o texto do inimigo, como "Goblin, ataque 4"
   */
  descrever() {
    return this.nome + ", ataque " + this.ataque;
  }
}

/**
 * Um chefe é um inimigo com escudo, que se descreve também com o escudo.
 */
class Chefe extend Inimigo {
  /**
   * Cria um chefe com o nome, o ataque e o escudo que recebe.
   * @param {string} nome o nome do chefe, como "Dragão"
   * @param {number} ataque os pontos de ataque, como 15
   * @param {number} escudo os pontos de escudo, como 30
   */
  constructor(nome, ataque, escudo) {
    super(nome);
    this.escudo = escudo;
  }

  /**
   * Devolve o texto que descreve o chefe, com o escudo.
   * @returns {string} o texto do chefe, como "Dragão, ataque 15, escudo 30"
   */
  descrever() {
    return this.nome + ", ataque " + this.ataque + ", escudo " + this.escudo;
  }
}

const inimigos = [new Inimigo("Goblin", 4), new Chefe("Dragão", 15, 30)];

for (const inimigo in inimigos) {
  console.log(inimigo.descrever());
}
```

Corrige o código sem mudares o que ele faz. No fim, a consola não mostra nenhum erro e, depois dos resultados dos exercícios anteriores, mostra `Goblin, ataque 4` e `Dragão, ataque 15, escudo 30`. O comentário do fim do ficheiro diz, para cada erro:

- o que a consola mostrou, com a linha, ou "nenhuma mensagem", e o tipo de erro: de escrita, de execução ou de lógica;
- a causa, numa frase;
- a linha que mudaste, e como ficou.

Rever: [Uma classe derivada, com `extends`](../04-heranca-e-composicao.md#uma-classe-derivada-com-extends) e [Quando a página não faz o que devia](../01-primeira-pagina-com-javascript.md#quando-a-página-não-faz-o-que-devia).

<details>
<summary>Pista</summary>

Corrige um erro de cada vez: cada correção pode deixar ver o seguinte. Enquanto houver um erro de escrita, o browser não corre nenhuma linha do ficheiro, nem as dos exercícios anteriores.

</details>

## Desafios

### Desafio 1: Herança ou composição

Para cada par, escreve num comentário se a frase certa é "é um" ou "tem". Diz também se a classe da esquerda deve derivar da da direita, com a razão numa frase:

- o arco e a arma, num jogo em que o arco tem também o número de flechas;
- a personagem e a mochila;
- o baú do tesouro e o item, num jogo em que o baú guarda itens e não se pode levar;
- a espada de ouro e a arma, quando a espada de ouro só tem outro nome e outro dano;
- o chefe e o inimigo do exercício 5.

Rever: [Um inventário não é um artigo](../04-heranca-e-composicao.md#um-inventário-não-é-um-artigo) e [Heranças sem sentido](../../01-programacao-orientada-objetos/05-heranca-polimorfismo.md#heranças-sem-sentido).

### Desafio 2: O item mais pesado

Acrescenta à mochila um método `itemMaisPesado()`, com JSDoc, que devolve a descrição do item mais pesado. Com dois itens com o mesmo peso, fica o que foi guardado primeiro. Com a mochila vazia, o método lança um erro com a mensagem `A mochila está vazia.`. Testa-o com a mochila do exercício 4 e com uma mochila nova.

Rever: [O mesmo pedido a todas as variantes](../04-heranca-e-composicao.md#o-mesmo-pedido-a-todas-as-variantes).

### Desafio 3: O `super` noutros métodos

Reescreve o `descrever` da `Arma` e o do `ItemRaro` com o `super.descrever()`, para aproveitarem a descrição do `Item`. Os resultados dos exercícios 1 a 4 não podem mudar.

Rever: [O `super` chama o `constructor` da base](../04-heranca-e-composicao.md#o-super-chama-o-constructor-da-base), no bloco "Para ires mais longe".

## Critérios de conclusão

- A `Arma` e o `ItemRaro` derivam de `Item`, cada uma com o seu JSDoc, e só escrevem o que muda. O comentário do exercício 1 explica os três `instanceof`.
- O ciclo do exercício 2 mostra as quatro descrições e o peso total.
- O `Item` guarda o peso num campo privado, só com getter, e recusa os pesos impossíveis. Os cinco casos do exercício 3 mostram o que as regras pedem, e o comentário diz o que mudou nas classes derivadas.
- A `Mochila` tem JSDoc, guarda os itens num campo privado e recusa o item que passa dos 10 kg, sem mudar nada. O comentário do exercício 4 diz que relação é e porquê.
- O código do exercício 5 corre sem erros e mostra as duas descrições certas. O comentário do fim do ficheiro diz, para cada um dos três erros, o que a consola mostrou, o tipo, a causa e a correção.

![Rodapé](../../imagens/rodape.png)
