![Cabeçalho](../../imagens/cabecalho.png)

# Ficha de exercícios: Interface pública e campos privados

Praticas o campo privado, o getter, o setter, o `throw`, o `try` e o `catch` e o método `static`, primeiro um de cada vez e depois juntos. Os exercícios 1 a 16 são obrigatórios. Trabalha numa pasta `ficha-03`, com um ficheiro de JavaScript por assunto. Cada classe, método e função que escreveres leva JSDoc. Para rever: o [guia do tema](../03-interface-publica-e-campos-privados.md) e o [laboratório](../laboratorios/03-interface-publica-e-campos-privados-laboratorio.md).

## O cenário

Na pasta `ficha-03`, cria este `index.html`, a página de treino. A linha do `script` aponta para o ficheiro do exercício que estás a fazer: começa no `marcador.js`, e mudas o nome quando mudares de ficheiro.

```html
<!doctype html>
<html lang="pt-PT">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Ficha do tema 03</title>
    <script src="marcador.js" defer></script>
  </head>
  <body>
    <main>
      <h1>Ficha do tema 03</h1>
      <p>Os resultados dos exercícios aparecem na consola.</p>
    </main>
  </body>
</html>
```

Cria também o `personagem.js`, com esta classe do jogo de aventura das fichas anteriores, que ainda não protege nada:

```js
// personagem.js: uma personagem do jogo de aventura.

/**
 * Uma personagem do jogo, com nome e pontos de vida.
 */
class Personagem {
  /**
   * Cria uma personagem com o nome e a vida que recebe.
   * @param {string} nome o nome da personagem, como "Aria"
   * @param {number} vida os pontos de vida com que começa
   */
  constructor(nome, vida) {
    this.nome = nome;
    this.vida = vida;
  }

  /**
   * Devolve o texto que descreve a personagem, com o nome e a vida.
   * @returns {string} o texto da personagem, como "Aria: vida 40"
   */
  descrever() {
    return this.nome + ": vida " + this.vida;
  }
}

const aria = new Personagem("Aria", 40);
```

O que escreveres no fim de um ficheiro pode lá ficar: na consola, as linhas de cada exercício aparecem por baixo das dos anteriores.

## Guardar em privado

### Exercício 1: O marcador

Um marcador conta os golos de uma equipa. No `marcador.js`, escreve a classe `Marcador`, que guarda os golos num campo privado `#golos`, com um getter `golos`. O `constructor` recebe os golos com que o marcador começa.

Cria um `marcador` com 2 golos. Na consola, `marcador.golos` dá `2`, e continua a dar `2` depois de `marcador.golos = 10`.

Rever: [O campo privado guarda a quantidade](../03-interface-publica-e-campos-privados.md#o-campo-privado-guarda-a-quantidade).

### Exercício 2: A vida só se lê

No `personagem.js`, passa a vida para um campo privado `#vida`, com um getter `vida`. O `descrever` não muda.

Na consola, `aria.vida = 500` não muda nada, e `aria.descrever()` continua a dar `'Aria: vida 40'`.

Rever: [O campo privado guarda a quantidade](../03-interface-publica-e-campos-privados.md#o-campo-privado-guarda-a-quantidade).

<details>
<summary>Pista</summary>

Procura as linhas da classe que escrevem na vida e as que só a leem. Não precisam todas do `#`.

</details>

## Recusar com um erro

### Exercício 3: A alcunha

Num jogo online, cada jogador escolhe uma alcunha, que não pode ficar vazia. No `alcunha.js`, escreve a função `verificarAlcunha(alcunha)`. Devolve a alcunha que recebeu, ou lança um erro com a mensagem `A alcunha não pode ficar vazia.`, se receber o texto vazio, `""`.

Na consola, `verificarAlcunha("Raposa")` dá `'Raposa'`, e `verificarAlcunha("")` dá `Uncaught Error: A alcunha não pode ficar vazia.`.

Rever: [O `throw` recusa um pedido](../03-interface-publica-e-campos-privados.md#o-throw-recusa-um-pedido).

### Exercício 4: O golo anulado

O árbitro anulou um golo, e é preciso corrigir o marcador. Dá à classe `Marcador` um setter `golos`, que só aceita um número inteiro, 0 ou mais. Para outro valor, lança um erro com a mensagem `Os golos têm de ser um número inteiro, 0 ou mais.`. O `constructor` não muda neste exercício.

Na consola, por esta ordem: `marcador.golos = 1` e `marcador.golos = 0` são aceites; `marcador.golos = -1` e `marcador.golos = 1.5` são recusados. No fim, `marcador.golos` dá `0`.

Rever: [O setter recusa com um erro](../03-interface-publica-e-campos-privados.md#o-setter-recusa-com-um-erro).

### Exercício 5: Um marcador impossível

Com o setter feito, `new Marcador(-1)` ainda é aceite. Muda o `constructor` do `Marcador`, para recusar os golos impossíveis, sem escreveres a regra outra vez.

Na consola, `new Marcador(-1)` e `new Marcador(1.5)` são recusados, com a mensagem do setter, e `new Marcador(0).golos` dá `0`.

Rever: [Uma construção inválida não cria nenhum item](../03-interface-publica-e-campos-privados.md#uma-construção-inválida-não-cria-nenhum-item).

### Exercício 6: A vida, de 0 a 100

A vida de uma personagem é um número inteiro de 0 a 100. No `personagem.js`, acrescenta um setter que recusa os outros valores, com a mensagem `A vida tem de ser um número inteiro de 0 a 100.`. Uma personagem também não pode nascer com uma vida impossível.

Experimenta na consola, um de cada vez, `new Personagem("Teste", 0)` e o mesmo com 100, com -1, com 101 e com 50.5.

Rever: [O setter recusa com um erro](../03-interface-publica-e-campos-privados.md#o-setter-recusa-com-um-erro) e [Uma construção inválida não cria nenhum item](../03-interface-publica-e-campos-privados.md#uma-construção-inválida-não-cria-nenhum-item).

<details>
<summary>Pista</summary>

A regra tem duas fronteiras, uma em cada ponta. Para cada uma, procura nos casos do enunciado o último valor aceite e o primeiro recusado.

</details>

### Exercício 7: Golo

Acrescenta à classe `Marcador` um método `marcar(quantos)`, que soma esses golos aos que já há e devolve o total. Só se marca um número inteiro de golos, 1 ou mais. Para outro valor, o método lança um erro com a mensagem `Só se marca um número inteiro de golos, 1 ou mais.`, e o marcador fica como estava.

Recarrega a página, para o marcador voltar aos 2 golos. Na consola, `marcador.marcar(1)` dá `3`, `marcador.marcar(0)` e `marcador.marcar(1.5)` são recusados, e `marcador.golos` continua a dar `3`.

Rever: [O pedido verifica-se no método](../03-interface-publica-e-campos-privados.md#o-pedido-verifica-se-no-método).

### Exercício 8: O dano

Acrescenta à classe `Personagem` um método `sofrerDano(pontos)`, que tira os pontos à vida e devolve a vida que fica. Os pontos de dano têm de ser um número inteiro, 1 ou mais. Para outro valor, o método lança um erro com a mensagem `Os pontos de dano têm de ser um número inteiro, 1 ou mais.`, e a vida fica como estava. Um golpe maior do que a vida que resta não é recusado: a personagem fica com 0.

Experimenta na consola com a Aria, que começa com 40, pela ordem da tabela:

| Na consola | O que deve dar |
| --- | --- |
| `aria.sofrerDano(15)` | `25` |
| `aria.sofrerDano(0)` | O erro dos pontos de dano |
| `aria.sofrerDano(1)` | `24` |
| `aria.sofrerDano(30)` | `0` |

Rever: [O pedido verifica-se no método](../03-interface-publica-e-campos-privados.md#o-pedido-verifica-se-no-método).

<details>
<summary>Pista</summary>

O setter recusa uma vida negativa. Se o golpe for maior do que a vida, que valor tem o método de entregar ao setter?

</details>

## Apanhar a recusa

### Exercício 9: Uma personagem que não chega a existir

Copia este código para o fim do `personagem.js`:

```js partial
let heroi = null;
try {
  heroi = new Personagem("Dino", 120);
  console.log("Criada: " + heroi.descrever());
} catch (erro) {
  console.log("Recusada: " + erro.message);
}
console.log(heroi);

try {
  heroi = new Personagem("Eva", 100);
  console.log("Criada: " + heroi.descrever());
} catch (erro) {
  console.log("Recusada: " + erro.message);
}
console.log(heroi.vida);
```

Descobre, sem correr, o que a consola mostra, linha a linha. Depois recarrega a página e confirma. Se te enganares, segue o código com uma tabela como a do guia, com uma coluna para o Dino e outra para a Eva.

Rever: [Quem faz o pedido apanha a recusa](../03-interface-publica-e-campos-privados.md#quem-faz-o-pedido-apanha-a-recusa).

<details>
<summary>Pista</summary>

Quando o `new` lança um erro, a atribuição `heroi = …` chega a acontecer?

</details>

### Exercício 10: O golo que não conta

No fim do `marcador.js`, escreve um `try` que marca 0 golos. Se o pedido for aceite, mostra `Golo! Total: ` seguido do total. Se for recusado, mostra `Não conta. ` seguido da mensagem do erro. Por baixo do `catch`, um `console.log` mostra sempre `O jogo continua.`.

Com 0, aparecem duas linhas: `Não conta. Só se marca um número inteiro de golos, 1 ou mais.` e `O jogo continua.`. Troca o 0 por 2 e confirma o outro caminho: `Golo! Total: 4` e `O jogo continua.`.

Rever: [Quem faz o pedido apanha a recusa](../03-interface-publica-e-campos-privados.md#quem-faz-o-pedido-apanha-a-recusa).

### Exercício 11: Cinco golpes seguidos

No fim do `personagem.js`, cria o Bruno, com 40 de vida, e dá-lhe os golpes `[15, 0, 2.5, 1, 30]`, com um `for...of`. Num golpe aceite, mostra a vida que fica. Num golpe recusado, mostra `Golpe recusado. ` seguido da mensagem do erro. Um golpe recusado não impede os seguintes: no fim, o Bruno tem 0 de vida.

Rever: [Quem faz o pedido apanha a recusa](../03-interface-publica-e-campos-privados.md#quem-faz-o-pedido-apanha-a-recusa) e [Os ciclos `for` do JavaScript](../01-primeira-pagina-com-javascript.md#os-ciclos-for-do-javascript).

<details>
<summary>Pista</summary>

Se o erro saltar para fora do ciclo, o que acontece às voltas que faltavam?

</details>

## Perguntar à classe

### Exercício 12: O validador da vida

Passa a regra da vida para um método `static` `vidaValida(valor)`, que devolve `true` se o valor servir para vida e `false` se não servir. O setter passa a usá-lo. Na consola, `Personagem.vidaValida(100)` dá `true`, e `Personagem.vidaValida(101)` dá `false`.

Depois, usa o validador antes de criar personagens. No fim do `personagem.js`, percorre com um `for...of` as vidas `[40, 0, -1, 100, 101, 2.5]`. Para cada vida que serve, cria uma personagem chamada `Teste` com essa vida e mostra a descrição dela. Para cada vida que não serve, mostra a vida seguida de ` não serve para vida`. Este programa não precisa do `try`.

Rever: [O validador `static`](../03-interface-publica-e-campos-privados.md#o-validador-static).

## A página diz porque recusou

### Exercício 13: A página do marcador

Dentro da `ficha-03`, cria a pasta `pagina-marcador`, com uma cópia do teu `marcador.js` e este `index.html`:

```html
<!doctype html>
<html lang="pt-PT">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Marcador</title>
    <script src="marcador.js" defer></script>
  </head>
  <body>
    <main>
      <h1>Marcador</h1>
      <p>
        <label for="golos">Golos a marcar</label>
        <input id="golos" type="text">
      </p>
      <p>
        <button id="botao-marcar" type="button">Marcar</button>
      </p>
      <p>
        <output id="mensagem"></output>
      </p>
      <p>
        <output id="saida-golos"></output>
      </p>
    </main>
  </body>
</html>
```

Na cópia do `marcador.js`, deixa só a classe. Por baixo dela, põe estas linhas:

```js partial
const marcador = new Marcador(0);

const campoGolos = document.querySelector("#golos");
const botaoMarcar = document.querySelector("#botao-marcar");
const saidaMensagem = document.querySelector("#mensagem");
const saidaGolos = document.querySelector("#saida-golos");

saidaGolos.textContent = marcador.golos;
```

Falta a função do clique, `aoMarcar`, e a ligação dela ao botão. Um pedido aceite mostra o total novo e apaga a mensagem. Um pedido recusado mostra `Não conta. ` seguido da razão. Testa, sem recarregar, com `2`, `0`, `abc` e `1`. No fim, o marcador tem 3 golos, e a mensagem está vazia.

Rever: [Passo 3: os cliques apanham a recusa](../03-interface-publica-e-campos-privados.md#passo-3-os-cliques-apanham-a-recusa).

### Exercício 14: A página da Aria

Queremos uma página para os combates da Aria, que começa com 40 de vida. Escreves o número de pontos de dano, carregas em "Sofrer dano", e a página mostra a descrição dela. A descrição aparece logo que a página abre.

- Um golpe recusado mostra `Golpe recusado. ` seguido da razão, e a vida fica igual.
- Um golpe aceite apaga a mensagem. Se a vida ficar em 0, a mensagem diz `A Aria foi derrotada.`.
- Com a Aria já derrotada, um golpe continua a ser aceite, e a mensagem fica igual.

Dentro da `ficha-03`, cria a pasta `pagina-aria`, com este `index.html` e um `aria.js`, para onde copias a classe `Personagem`:

```html
<!doctype html>
<html lang="pt-PT">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>A Aria</title>
    <script src="aria.js" defer></script>
  </head>
  <body>
    <main>
      <h1>A Aria</h1>
      <p>
        <label for="dano">Pontos de dano</label>
        <input id="dano" type="text">
      </p>
      <p>
        <button id="botao-dano" type="button">Sofrer dano</button>
      </p>
      <p>
        <output id="mensagem"></output>
      </p>
      <p>
        <output id="saida-aria"></output>
      </p>
    </main>
  </body>
</html>
```

Testa, sem recarregar, com `15`, `abc`, `5`, `30` e `5`.

Rever: [Passo 3: os cliques apanham a recusa](../03-interface-publica-e-campos-privados.md#passo-3-os-cliques-apanham-a-recusa).

<details>
<summary>Pista</summary>

A derrota não é uma recusa. Quando o golpe é aceite, em que parte do `try` e do `catch` está o programa?

</details>

## Tudo junto

### Exercício 15: Três erros na classe do escudo

Um colega escreveu a classe de um escudo do jogo, com uma resistência que é um número inteiro de 0 a 50, e o código tem três erros. Copia-o para o `escudo.js`:

```js partial
// escudo.js: a classe Escudo do colega, que tem três erros.

/**
 * Um escudo do jogo, com uma resistência de 0 a 50.
 */
class Escudo {
  #resistencia;

  /**
   * Cria um escudo com a resistência que recebe.
   * @param {number} resistencia a resistência inicial, um número inteiro de 0 a 50
   */
  constructor(resistencia) {
    this.resistencia = resistencia;
  }

  /**
   * Getter: devolve a resistência atual.
   * @returns {number} a resistência do escudo
   */
  get resistencia() {
    return this.#resistencia;
  }

  /**
   * Setter: guarda a resistência, se for válida; senão, lança um erro.
   * @param {number} valor a nova resistência
   */
  set resistencia(valor) {
    if (!resistenciaValida(valor)) {
      new Error("A resistência tem de ser um número inteiro de 0 a 50.");
    }
    this.#resistencia = valor;
  }

  /**
   * Diz se um valor serve para resistência: um número inteiro de 0 a 50.
   * @param {number} valor o valor a verificar
   * @returns {boolean} true se o valor serve, false se não serve
   */
  static resistenciaValida(valor) {
    return Number.isInteger(valor) && valor >= 0 && valor <= 50;
  }

  /**
   * Devolve o texto que descreve o escudo.
   * @returns {string} o texto do escudo, como "Escudo com resistência 30"
   */
  descrever() {
    return "Escudo com resistência " + this.resistencia();
  }
}

const escudo = new Escudo(30);
console.log(escudo.descrever());
```

Corrige a classe sem mudares o que ela faz. No fim, a consola mostra `Escudo com resistência 30`, sem erros, e `new Escudo(80)` é recusado com a mensagem do setter.

Um dos três erros não dá mensagem nenhuma. Sobre esse, escreve três linhas num comentário, no fim do ficheiro:

```js
// Caso: o que devia acontecer e o que aconteceu.
// Causa: porque é que acontece.
// Mudei: a linha, antes e depois.
```

Rever: [O validador `static`](../03-interface-publica-e-campos-privados.md#o-validador-static) e [Quando a página não faz o que devia](../01-primeira-pagina-com-javascript.md#quando-a-página-não-faz-o-que-devia).

<details>
<summary>Pista</summary>

Cada correção pode fazer aparecer o erro seguinte. Quando a consola deixar de mostrar erros, experimenta o `new Escudo(80)`. Se o escudo for criado, segue o 80 pelo `constructor` e pelo setter, linha a linha.

</details>

### Exercício 16: A picareta

Queremos uma classe `Picareta`, para as picaretas de ferro do Minecraft. Uma picareta gasta-se: cada bloco que partes tira-lhe um uso. Para cada uma, guardamos o nome que lhe deste, como `"Toupeira"`, e os usos que lhe restam, um número inteiro de 0 a 250. No jogo, uma picareta sem usos desaparece. Aqui fica com 0, e pode reparar-se.

Deves poder:

- ler e corrigir os usos, com `picareta.usos`;
- partir blocos, com `partirBlocos(blocos)`, que gasta um uso por bloco e devolve os usos que ficam;
- reparar a picareta, com `reparar(usos)`, que lhe soma esses usos e devolve os que ficam. Os que passarem dos 250 perdem-se;
- perguntar à classe se um valor serve para usos, com `Picareta.usosValidos(valor)`, antes de haver picareta nenhuma.

A picareta recusa, com um erro e uma mensagem escrita por ti:

- usos que não sejam um número inteiro de 0 a 250, também ao criar;
- partir ou reparar com um valor que não seja um número inteiro, 1 ou mais;
- partir mais blocos do que os usos que restam.

Quando recusa, nada muda. No `picareta.js`, cria a Toupeira com 200 usos, numa constante `picareta`, e experimenta na consola, pela ordem da tabela:

| Na consola | O que deve dar |
| --- | --- |
| `picareta.partirBlocos(60)` | `140` |
| `picareta.partirBlocos(150)` | Recusado (só restam 140) |
| `picareta.reparar(0)` | Recusado |
| `picareta.reparar(200)` | `250` |
| `picareta.usos = 251` | Recusado |
| `picareta.usos` | `250` |
| `picareta.partirBlocos(250)` | `0` |
| `Picareta.usosValidos(250)` | `true` |
| `new Picareta("Lasca", 300)` | Recusado |

Rever: [A interface pública do item](../03-interface-publica-e-campos-privados.md#a-interface-pública-do-item) e [Passo 1: a classe protegida, testada na consola](../03-interface-publica-e-campos-privados.md#passo-1-a-classe-protegida-testada-na-consola).

## Desafios

### Desafio 1: As moedas e a loja

A personagem guarda moedas numa bolsa com lugar para 20. No `personagem.js`, acrescenta à classe um campo privado `#moedas`, que começa em 0, com um getter e um setter que só aceitam um número inteiro de 0 a 20. Acrescenta dois métodos, que devolvem as moedas que ficam:

- `apanharMoedas(quantidade)`: recusa com um erro uma quantidade que não seja um número inteiro, 1 ou mais. As moedas que não cabem na bolsa perdem-se, sem erro;
- `comprarPocao()`: gasta 8 moedas e cura 25 pontos de vida, sem a vida passar de 100. Sem moedas suficientes, recusa com um erro e não muda nem as moedas nem a vida.

Cria a Carla, com 90 de vida, e testa por esta ordem: apanhar 15 moedas, apanhar 10, comprar uma poção, comprar outra e sofrer 30 de dano. Depois, na consola, experimenta comprar uma terceira poção e apanhar 0 moedas. Os dois pedidos são recusados, e a Carla continua com 4 moedas e 70 de vida.

Rever: [O pedido verifica-se no método](../03-interface-publica-e-campos-privados.md#o-pedido-verifica-se-no-método).

<details>
<summary>Pista</summary>

A compra muda duas coisas. Antes de mudar a primeira, confirma que as duas podem mudar.

</details>

### Desafio 2: Duas formas de recusar

Escreve na classe `Personagem` um segundo método, `sofrerDanoComMensagem(pontos)`, que faz o mesmo que o `sofrerDano`, mas sem lançar erros. Devolve um texto vazio quando o golpe é aceite, ou a mensagem da recusa. Testa-o com uma personagem com 40 de vida, com um golpe de 15 e outro de 0. Depois de cada golpe, mostra o texto devolvido entre parênteses retos, como `[` e `]`, e a vida a seguir.

Copia o método novo para o `aria.js` e, na função do clique, usa-o no lugar do `sofrerDano`, sem mudares mais nada. Com `0` no campo, o que vê quem está a jogar? Escreve a razão num comentário, no fim do `aria.js`.

Rever: [Quem faz o pedido apanha a recusa](../03-interface-publica-e-campos-privados.md#quem-faz-o-pedido-apanha-a-recusa).

## Critérios de conclusão

- A classe `Marcador` lê os golos com o getter, corrige-os com o setter e soma-os com o `marcar`, e recusa o `new Marcador(-1)`. O `try` do exercício 10 mostra os dois caminhos.
- A classe `Personagem` recusa uma vida impossível, também ao criar, e um dano inválido. O setter usa o `vidaValida`, que é `static`.
- Os cinco golpes do exercício 11 são todos tentados, e o Bruno acaba com 0 de vida.
- A função `verificarAlcunha` recusa o texto vazio.
- A página do marcador e a da Aria dizem porque recusaram um pedido, e a mensagem apaga-se no pedido aceite seguinte.
- O `escudo.js` corre sem erros, recusa o `new Escudo(80)` e acaba com as três linhas sobre o erro que não dá mensagem.
- A classe `Picareta` dá os resultados da tabela do exercício 16.
- Entregas a pasta `ficha-03`, pelo meio que o professor indicar.

![Rodapé](../../imagens/rodape.png)
