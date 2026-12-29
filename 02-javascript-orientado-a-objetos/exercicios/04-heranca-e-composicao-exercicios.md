![Cabeçalho](../../imagens/cabecalho.png)

# Ficha de exercícios: Herança e composição em JavaScript

Praticas as classes derivadas, com `extends` e `super`, e as classes que guardam outros objetos e lhes passam os pedidos. Os exercícios 1 a 14 são obrigatórios. Trabalha numa pasta `ficha-04`, com um ficheiro de JavaScript por assunto. Cada classe e cada método que escreveres leva JSDoc. Para rever: o [guia do tema](../04-heranca-e-composicao.md) e o [laboratório](../laboratorios/04-heranca-e-composicao-laboratorio.md).

## O cenário

Na pasta `ficha-04`, cria a página de treino da ficha anterior, com outro título. A linha do `script` começa por apontar para o `videos.js`, e mudas o nome quando mudares de ficheiro:

```html
<!doctype html>
<html lang="pt-PT">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Ficha do tema 04</title>
    <script src="videos.js" defer></script>
  </head>
  <body>
    <main>
      <h1>Ficha do tema 04</h1>
      <p>Os resultados dos exercícios aparecem na consola.</p>
    </main>
  </body>
</html>
```

O `videos.js` é sobre os vídeos de uma aplicação, e começa por esta classe:

```js
// videos.js: os vídeos de uma aplicação.

/**
 * Um vídeo, com título e duração.
 */
class Video {
  /**
   * Cria um vídeo com o título e os minutos que recebe.
   * @param {string} titulo o título do vídeo, como "Montar um PC"
   * @param {number} minutos a duração, em minutos, como 12
   */
  constructor(titulo, minutos) {
    this.titulo = titulo;
    this.minutos = minutos;
  }

  /**
   * Devolve o texto que descreve o vídeo, com o título e a duração.
   * @returns {string} o texto do vídeo, como "Montar um PC, 12 min"
   */
  descrever() {
    return this.titulo + ", " + this.minutos + " min";
  }
}
```

O `mochila.js` é sobre o jogo de aventura das fichas anteriores. A personagem leva na mochila o equipamento que encontra, e cada peça tem um nome e um peso, em quilos:

```js
// mochila.js: o equipamento que a personagem leva na mochila.

/**
 * Uma peça de equipamento do jogo, com nome e peso.
 */
class Equipamento {
  /**
   * Cria uma peça de equipamento com o nome e o peso que recebe.
   * @param {string} nome o nome da peça, como "Corda"
   * @param {number} peso o peso, em quilos, como 2
   */
  constructor(nome, peso) {
    this.nome = nome;
    this.peso = peso;
  }

  /**
   * Devolve o texto que descreve a peça, com o nome e o peso.
   * @returns {string} o texto da peça, como "Corda, 2 kg"
   */
  descrever() {
    return this.nome + ", " + this.peso + " kg";
  }
}
```

Em cada ficheiro, as classes ficam em cima e o código de teste por baixo de todas elas. O teste de um exercício pode ficar lá quando passas ao seguinte.

## Herança

### Exercício 1: Um vídeo curto

Um vídeo curto é um vídeo que se descreve com `Curto: ` antes. No `videos.js`, escreve a classe `VideoCurto`, derivada de `Video`. Cria um `curto`, com o título `Golo de bicicleta` e 1 minuto: a descrição dele é `Curto: Golo de bicicleta, 1 min`.

Rever: [Uma classe derivada, com `extends`](../04-heranca-e-composicao.md#uma-classe-derivada-com-extends) e [A variante redefine o método](../04-heranca-e-composicao.md#a-variante-redefine-o-método).

### Exercício 2: Quem pagou o vídeo

Um vídeo patrocinado é um vídeo que diz também a marca que o pagou. Escreve a classe `VideoPatrocinado`, derivada de `Video`, que se cria com o título, os minutos e a marca. Com o título `Montar um PC`, 12 minutos e a marca `Volt`, descreve-se como `Montar um PC, 12 min, pago por Volt`.

Cria esse vídeo, com o nome `patrocinado`, e mostra a descrição dele.

Rever: [O `super` chama o `constructor` da base](../04-heranca-e-composicao.md#o-super-chama-o-constructor-da-base).

### Exercício 3: Os três vídeos

Junta num array um vídeo normal, `O mundo dos polvos`, com 45 minutos, o `curto` e o `patrocinado`. Com um só `for...of`, mostra a descrição dos três, sem perguntares de que classe é cada um.

Rever: [O mesmo pedido a todas as variantes](../04-heranca-e-composicao.md#o-mesmo-pedido-a-todas-as-variantes).

### Exercício 4: A arma

Uma arma é uma peça de equipamento com dano, em pontos. No `mochila.js`, escreve a classe `Arma`, derivada de `Equipamento`. Uma arma cria-se com o nome, o peso e o dano, e descreve-se com o dano no fim: a espada, com 3 kg e dano 12, descreve-se como `Espada, 3 kg, dano 12`.

Cria a `espada` e uma `corda`, uma peça de equipamento com 2 kg, e mostra a descrição de cada uma. Decide depois o que dão `espada instanceof Equipamento`, `espada instanceof Arma` e `corda instanceof Arma`, e confirma na consola.

Rever: [Uma classe derivada, com `extends`](../04-heranca-e-composicao.md#uma-classe-derivada-com-extends) e [O `super` chama o `constructor` da base](../04-heranca-e-composicao.md#o-super-chama-o-constructor-da-base).

<details>
<summary>Pista</summary>

O nome e o peso são o que o `Equipamento` já sabe guardar. Que parte da arma tem de os passar a quem já sabe?

</details>

### Exercício 5: O equipamento raro

Uma peça rara descreve-se com `Raro: ` antes, como `Raro: Amuleto, 1 kg`, e não guarda mais nada. No `mochila.js`, escreve a classe `EquipamentoRaro`.

Cria um `amuleto` raro com 1 kg e uma `lanterna`, uma peça normal com 1 kg. Junta num array a corda, a espada, o amuleto e a lanterna, por esta ordem. Com um só `for...of`, mostra a descrição de cada peça e, no fim, o peso de todas: `Peso total: 7 kg`.

Rever: [O mesmo pedido a todas as variantes](../04-heranca-e-composicao.md#o-mesmo-pedido-a-todas-as-variantes).

<details>
<summary>Pista</summary>

O ciclo não precisa de saber de que classe é cada peça. O que têm todas, sejam de que classe forem?

</details>

### Exercício 6: Um vídeo sem título

No `videos.js`, um vídeo não pode ter o título vazio. Põe essa regra num só sítio, de maneira que valha para as três classes: quem criar um vídeo com o título `""` recebe um erro com a mensagem `O título não pode ficar vazio.`.

Na consola, `new Video("", 5)`, `new VideoCurto("", 1)` e `new VideoPatrocinado("", 5, "Volt")` são os três recusados. Os exercícios 1 a 3 continuam a dar o mesmo.

Rever: [A regra da base vale para as variantes](../04-heranca-e-composicao.md#a-regra-da-base-vale-para-as-variantes).

### Exercício 7: O peso protegido

No `mochila.js`, o peso de uma peça de equipamento é um número inteiro de 1 a 20, e não muda depois de a peça ser criada. Protege-o na classe `Equipamento`, num campo privado `#peso`, com um getter. Para um peso impossível, o `constructor` lança um erro com a mensagem `O peso tem de ser um número inteiro de 1 a 20.`. Se a tua `Arma` só guarda o dano, nem ela nem o `EquipamentoRaro` precisam de mudar. Os exercícios 4 e 5 continuam a dar o mesmo.

Experimenta na consola, um de cada vez:

| Na consola | O que deve acontecer |
| --- | --- |
| `new Arma("Martelo", 0, 15)` | Recusado |
| `new EquipamentoRaro("Pena", 21)` | Recusado |
| `new Arma("Bastão", 2.5, 6)` | Recusado |
| `new Arma("Machado", 20, 18).descrever()` | `'Machado, 20 kg, dano 18'` |
| `new Equipamento("Pedra", 1).descrever()` | `'Pedra, 1 kg'` |
| `espada.peso = 1`, e depois `espada.peso` | A espada continua com `3` |

Rever: [A regra da base vale para as variantes](../04-heranca-e-composicao.md#a-regra-da-base-vale-para-as-variantes) e [A variante lê o texto pelo getter](../04-heranca-e-composicao.md#a-variante-lê-o-texto-pelo-getter).

<details>
<summary>Pista</summary>

Por onde passa a criação de uma arma, e a de uma peça rara? E como leem elas o peso, se o `#peso` é privado do `Equipamento`?

</details>

## Classes que guardam objetos

### Exercício 8: Ver mais tarde

No `videos.js`, escreve a classe `ListaDeVideos`, que guarda vídeos num array privado `#videos`. Uma lista nasce vazia. O método `guardar(video)` junta-lhe um vídeo que já existe, e o `quantos()` devolve quantos vídeos a lista tem.

Cria a lista `verMaisTarde` e guarda nela o `curto` e o vídeo patrocinado. Na consola, `verMaisTarde.quantos()` dá `2`.

Rever: [O inventário guarda os itens num campo privado](../04-heranca-e-composicao.md#o-inventário-guarda-os-itens-num-campo-privado).

### Exercício 9: O vídeo repetido

No `videos.js`, a lista não pode ter dois vídeos com o mesmo título. Muda o `guardar` da classe `ListaDeVideos`: com um título que já lá está, lança um erro com a mensagem `Esse vídeo já está na lista.`, e a lista fica como estava.

Na consola, `verMaisTarde.guardar(new Video("Golo de bicicleta", 3))` é recusado, e `verMaisTarde.quantos()` continua a dar `2`.

Rever: [O inventário guarda os itens num campo privado](../04-heranca-e-composicao.md#o-inventário-guarda-os-itens-num-campo-privado).

### Exercício 10: Procurar na lista

Dá à classe `ListaDeVideos` um método `descreverVideo(titulo)`, que devolve a descrição do vídeo com esse título. Quem procura é um método privado, `#procurar(titulo)`. Se não houver nenhum vídeo com esse título, lança um erro com a mensagem `Não há nenhum vídeo com esse título.`.

Na consola, `verMaisTarde.descreverVideo("Montar um PC")` dá `'Montar um PC, 12 min, pago por Volt'`, e `verMaisTarde.descreverVideo("Polvos")` é recusado.

Rever: [O inventário encontra o item e passa-lhe o pedido](../04-heranca-e-composicao.md#o-inventário-encontra-o-item-e-passa-lhe-o-pedido).

### Exercício 11: O canal

Quem tem um canal publica vídeos, e é o canal que os cria. No `videos.js`, escreve a classe `Canal`, que guarda os seus vídeos num array privado, `#videos`. Um canal nasce vazio, e tem dois métodos:

- `publicar(titulo, minutos)` cria um vídeo, guarda-o e devolve a descrição dele;
- `quantos()` devolve quantos vídeos o canal tem.

A regra do título vazio já está escrita, e não se escreve outra vez. Um canal pode ter dois vídeos com o mesmo título. Cria um `canal` e experimenta na consola, pela ordem da tabela:

| Na consola | O que deve dar |
| --- | --- |
| `canal.publicar("Fazer um bolo", 8)` | `'Fazer um bolo, 8 min'` |
| `canal.publicar("Os anéis de Saturno", 20)` | `'Os anéis de Saturno, 20 min'` |
| `canal.publicar("", 5)` | O erro do título vazio |
| `canal.quantos()` | `2` |

Rever: [O inventário guarda os itens num campo privado](../04-heranca-e-composicao.md#o-inventário-guarda-os-itens-num-campo-privado).

### Exercício 12: A mochila

Queremos uma mochila que guarda o equipamento que a personagem encontra, até 10 kg no total.

Deves poder:

- guardar uma peça, com `guardar(peca)`;
- saber o peso total das peças guardadas, com `pesoTotal()`.

A mochila recusa uma peça que faça o peso passar de 10 kg, com a mensagem `A mochila não aguenta mais peso.`, e fica como estava.

No `mochila.js`, escreve a classe `Mochila`. No JSDoc dela, diz se a mochila e as peças são uma composição ou uma agregação, e porquê. Cria uma mochila, vazia. Tenta guardar nela, por esta ordem, a corda, a espada, uma tenda com 6 kg, a lanterna, o amuleto e um martelo, uma arma com 3 kg e dano 15. Uma recusa apanha-se com um `try`, e não impede as peças seguintes. Os resultados são estes:

```text
Guardado: Corda. Peso total: 2 kg
Guardado: Espada. Peso total: 5 kg
Recusado: Tenda. A mochila não aguenta mais peso.
Guardado: Lanterna. Peso total: 6 kg
Guardado: Amuleto. Peso total: 7 kg
Guardado: Martelo. Peso total: 10 kg
No fim: 10 kg
```

Rever: [O inventário guarda os itens num campo privado](../04-heranca-e-composicao.md#o-inventário-guarda-os-itens-num-campo-privado), [Quem faz o pedido apanha a recusa](../03-interface-publica-e-campos-privados.md#quem-faz-o-pedido-apanha-a-recusa) e [Dois graus de "tem": composição e agregação](../../01-programacao-orientada-objetos/04-composicao-modelacao.md#dois-graus-de-tem-composição-e-agregação).

<details>
<summary>Pista</summary>

Antes de guardar uma peça, a mochila precisa de saber quanto pesaria com ela lá dentro.

</details>

## Tudo junto

### Exercício 13: Três erros nas classes dos inimigos

Um colega escreveu as classes dos inimigos do jogo: um inimigo tem nome e ataque, e um chefe é um inimigo com escudo. O código tem três erros. Copia-o para o `inimigos.js`:

```js partial
// inimigos.js: as classes que o colega escreveu, com três erros.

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

Corrige o código sem mudares o que ele faz. No fim, a consola mostra `Goblin, ataque 4` e `Dragão, ataque 15, escudo 30`, sem erros.

Um dos três erros não dá mensagem nenhuma. Sobre esse, escreve três linhas num comentário, no fim do ficheiro:

```js
// Caso: o que devia aparecer e o que apareceu.
// Causa: porque é que acontece.
// Mudei: a linha, antes e depois.
```

Rever: [Uma classe derivada, com `extends`](../04-heranca-e-composicao.md#uma-classe-derivada-com-extends) e [Quando a página não faz o que devia](../01-primeira-pagina-com-javascript.md#quando-a-página-não-faz-o-que-devia).

<details>
<summary>Pista</summary>

Corrige um erro de cada vez: cada correção pode deixar ver o seguinte. Quando a consola deixar de mostrar erros, compara o que aparece com o que o enunciado pede.

</details>

### Exercício 14: O abrigo das mascotes

Queremos um programa para um jogo em que se cuida de mascotes. Para cada mascote, guardamos o nome e a energia. O nome não pode ficar vazio, e a energia é um número inteiro de 0 a 100. As mascotes vivem num abrigo, onde não há duas com o mesmo nome.

Uma mascote voadora tem tudo o que uma mascote tem e também a altura a que voa, em metros. Cria-se com o nome, a energia e a altura.

As três classes são a `Mascote`, a `MascoteVoadora` e o `Abrigo`. Cada mascote descreve-se com `descrever()`, assim:

```text
Bolacha, energia 40
Faísca, energia 70, voa a 30 metros
```

Deves poder:

- acolher no abrigo uma mascote já criada, com `acolher(mascote)`;
- ver a descrição de uma mascote, pelo nome, com `descreverMascote(nome)`;
- alimentar uma mascote, pelo nome, com `alimentar(nome, pontos)`. A mascote ganha esses pontos de energia, sem passar dos 100, e o método devolve a energia que fica.

O programa recusa, com um erro e uma mensagem escrita por ti:

- um nome vazio, ou uma energia que não seja um número inteiro de 0 a 100, ao criar uma mascote;
- uma mascote com um nome que já está no abrigo;
- um nome que não está no abrigo, ao ver a descrição ou ao alimentar;
- pontos que não sejam um número inteiro, 1 ou mais.

Quando recusa, nada muda. No `mascotes.js`, cria um `abrigo` e acolhe nele a Bolacha e a Faísca. Depois, experimenta na consola, pela ordem da tabela:

| Na consola | O que deve dar |
| --- | --- |
| `abrigo.alimentar("Bolacha", 25)` | `65` |
| `abrigo.alimentar("Faísca", 50)` | `100` |
| `abrigo.descreverMascote("Faísca")` | `'Faísca, energia 100, voa a 30 metros'` |
| `abrigo.alimentar("Bolacha", 0)` | Recusado |
| `abrigo.alimentar("Bolacha", 2.5)` | Recusado |
| `abrigo.alimentar("Trovão", 10)` | Recusado |
| `abrigo.acolher(new Mascote("Bolacha", 10))` | Recusado |
| `new MascoteVoadora("", 50, 10)` | Recusado |
| `new MascoteVoadora("Nuvem", 101, 10)` | Recusado |
| `new Mascote("Nuvem", -1)` | Recusado |
| `new Mascote("Nuvem", 50.5)` | Recusado |
| `new Mascote("Nuvem", 100).descrever()` | `'Nuvem, energia 100'` |
| `new Mascote("Nuvem", 0).descrever()` | `'Nuvem, energia 0'` |
| `abrigo.descreverMascote("Bolacha")` | `'Bolacha, energia 65'` |

Rever: [A regra da base vale para as variantes](../04-heranca-e-composicao.md#a-regra-da-base-vale-para-as-variantes) e [O inventário encontra o item e passa-lhe o pedido](../04-heranca-e-composicao.md#o-inventário-encontra-o-item-e-passa-lhe-o-pedido).

<details>
<summary>Pista</summary>

Para cada recusa, pergunta quem tem a informação para a decidir: uma mascote sozinha, ou só o abrigo?

</details>

## Desafios

### Desafio 1: Herança ou composição

Para cada par, decide se a frase certa é "é um" ou "tem", e se a primeira classe deve derivar da segunda. Escreve a razão, numa frase por par, num ficheiro `respostas-04.md`, na pasta da ficha:

- a picareta e a ferramenta, num jogo em que só a picareta se gasta, e guarda os usos que lhe restam;
- o jogador e o inventário;
- o baú e o item, num jogo em que o baú guarda itens e não se pode levar;
- a espada de ouro e a arma, quando a espada de ouro só tem outro nome e outro dano;
- o chefe e o inimigo, do exercício 13.

Rever: [Um inventário não é um item](../04-heranca-e-composicao.md#um-inventário-não-é-um-item) e [Heranças sem sentido](../../01-programacao-orientada-objetos/05-heranca-polimorfismo.md#heranças-sem-sentido).

### Desafio 2: A peça mais pesada

Acrescenta à mochila um método `pecaMaisPesada()`, que devolve a descrição da peça mais pesada. Com duas peças com o mesmo peso, fica a que foi guardada primeiro. Com a mochila vazia, o método lança um erro com a mensagem `A mochila está vazia.`. Com a mochila do exercício 12, dá `'Espada, 3 kg, dano 12'`: o martelo pesa o mesmo, mas entrou depois. Testa-o também com uma mochila vazia.

Rever: [Os ciclos `for` do JavaScript](../01-primeira-pagina-com-javascript.md#os-ciclos-for-do-javascript).

### Desafio 3: O `super` noutros métodos

Reescreve o `descrever` da `Arma` e o do `EquipamentoRaro` com o `super.descrever()`, para aproveitarem a descrição do `Equipamento`. Os resultados dos exercícios 4, 5, 7 e 12 não podem mudar.

Rever: [O `super` chama o `constructor` da base](../04-heranca-e-composicao.md#o-super-chama-o-constructor-da-base), no bloco "Para ires mais longe".

## Critérios de conclusão

- O `VideoCurto` e o `VideoPatrocinado` derivam do `Video`, e só escrevem o que muda. Nenhum vídeo se cria com o título vazio.
- A `Arma` e o `EquipamentoRaro` derivam do `Equipamento`, que guarda o peso num campo privado e recusa os pesos impossíveis.
- A `ListaDeVideos` recusa um título repetido e descreve um vídeo pelo título, com um método privado que o procura.
- O `Canal` cria os seus vídeos, e recusa um título vazio sem repetir a regra.
- A `Mochila` dá os sete resultados do exercício 12, e o JSDoc dela diz que relação tem com as peças.
- O `inimigos.js` corre sem erros e acaba com as três linhas sobre o erro que não dá mensagem.
- O `mascotes.js` dá os resultados da tabela do exercício 14.
- Entregas a pasta `ficha-04`, pelo meio que o professor indicar.

![Rodapé](../../imagens/rodape.png)
