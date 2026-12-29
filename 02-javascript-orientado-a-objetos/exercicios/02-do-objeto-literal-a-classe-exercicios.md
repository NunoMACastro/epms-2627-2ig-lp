![Cabeçalho](../../imagens/cabecalho.png)

# Ficha de exercícios: Do objeto literal à classe

Praticas o objeto literal, o `this`, a classe com o `constructor` e o `new`, e a ligação de um objeto a um botão. Os exercícios 1 a 15 são obrigatórios. Trabalha numa pasta `ficha-02`, com um ficheiro de JavaScript por assunto, e as escolhas do exercício 10 no `respostas-02.md`. Cada classe, método e função leva JSDoc. Para rever: o [guia do tema](../02-do-objeto-literal-a-classe.md) e o [laboratório](../laboratorios/02-do-objeto-literal-a-classe-laboratorio.md).

## O cenário

Na pasta `ficha-02`, cria este `index.html`, a página de treino. A linha do `script` aponta para o ficheiro do exercício que estás a fazer: começa no `trotinete.js`, e mudas o nome quando mudares de ficheiro.

```html
<!doctype html>
<html lang="pt-PT">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Ficha do tema 02</title>
    <script src="trotinete.js" defer></script>
  </head>
  <body>
    <main>
      <h1>Ficha do tema 02</h1>
      <p>Os resultados dos exercícios aparecem na consola.</p>
    </main>
  </body>
</html>
```

O que escreveres no fim de um ficheiro pode lá ficar: na consola, as linhas de cada exercício aparecem por baixo das dos anteriores.

## A trotinete

Uma trotinete elétrica tem um modelo, uma velocidade, em km/h, e uma bateria, de 0 a 100%. Os exercícios 1 a 4 fazem-se no `trotinete.js`.

### Exercício 1: Um objeto para a trotinete

Escreve um objeto literal `trotinete`, com o modelo `Volt`, a velocidade 10 e a bateria 60. Mostra na consola o modelo e a bateria. Depois, muda a velocidade para 15 e mostra-a. A consola mostra `Volt 60` e `15`.

Rever: [Um objeto literal junta os dados do item](../02-do-objeto-literal-a-classe.md#um-objeto-literal-junta-os-dados-do-item).

### Exercício 2: A trotinete descreve-se

Acrescenta ao objeto um método `descrever()`, que devolve um texto com os três dados. No fim do ficheiro, mostra-o na consola: `Volt, 15 km/h, bateria 60%`.

Rever: [O método do objeto e o `this`](../02-do-objeto-literal-a-classe.md#o-método-do-objeto-e-o-this).

### Exercício 3: Acelerar

Acrescenta ao objeto um método `acelerar(quanto)`, que soma à velocidade os km/h que recebe e devolve a velocidade que fica. A trotinete não passa dos 25 km/h. Só conta um valor maior do que 0: com outro, a velocidade fica como estava.

| Pedido, por esta ordem | Devolve |
| --- | ---: |
| `trotinete.acelerar(5)` | `20` |
| `trotinete.acelerar(10)` | `25` |
| `trotinete.acelerar(-5)` | `25` |

Rever: [O método do objeto e o `this`](../02-do-objeto-literal-a-classe.md#o-método-do-objeto-e-o-this).

### Exercício 4: Andar gasta bateria

Acrescenta ao objeto um método `andar(quilometros)`, que gasta 5% da bateria por cada quilómetro e devolve a bateria que fica. A bateria nunca desce abaixo de 0, e, quando chega a 0, a trotinete para: a velocidade passa também a 0. Enquanto houver bateria, a velocidade não muda.

Testa-o no fim do ficheiro, a seguir aos pedidos do exercício 3. Só tens de tratar quilómetros maiores do que 0, e o `acelerar` fica como está, mesmo sem bateria.

| Por esta ordem | O que mostra |
| --- | ---: |
| `trotinete.andar(2)` | `50` |
| `trotinete.velocidade` | `25` |
| `trotinete.andar(10)` | `0` |
| `trotinete.velocidade` | `0` |
| `trotinete.andar(1)` | `0` |

Rever: [O método do objeto e o `this`](../02-do-objeto-literal-a-classe.md#o-método-do-objeto-e-o-this).

<details>
<summary>Pista</summary>

O método recebe quilómetros, e a bateria mede-se em percentagem. Quanto gastam 2 quilómetros?

</details>

## A personagem

No jogo de aventura da ficha anterior, uma personagem tem pontos de vida, de 0 a 100, e uma bolsa onde guarda as moedas que apanha. Os exercícios 5 a 10 fazem-se no `personagem.js`.

### Exercício 5: A classe Personagem

Escreve uma classe `Personagem`. Cada personagem recebe o nome e os pontos de vida quando é criada, e começa sempre com 0 moedas. Cria a `aria`, com 40 pontos de vida, e o `bruno`, com 90, e mostra na consola o nome, a vida e as moedas de cada um. A consola mostra `Aria 40 0` e `Bruno 90 0`.

Rever: [A classe, o `constructor` e o `new`](../02-do-objeto-literal-a-classe.md#a-classe-o-constructor-e-o-new).

### Exercício 6: A personagem descreve-se

Acrescenta à classe um método `descrever()`, que devolve um texto como `Aria: vida 40, moedas 0`. Mostra a descrição das duas personagens.

Rever: [Passo 2: a classe, com um método para se descrever](../02-do-objeto-literal-a-classe.md#passo-2-a-classe-com-um-método-para-se-descrever).

### Exercício 7: Beber uma poção

Acrescenta à classe um método `beberPocao(cura)`, que soma a cura à vida, sem a vida passar de 100, e devolve a vida que fica. A Aria e o Bruno bebem uma poção de 25 cada um, e a consola mostra `65` e `100`. Só tens de tratar curas maiores do que 0. No fim, mostra outra vez as duas descrições: `Aria: vida 65, moedas 0` e `Bruno: vida 100, moedas 0`.

Rever: [O mesmo método serve os dois itens](../02-do-objeto-literal-a-classe.md#o-mesmo-método-serve-os-dois-itens).

### Exercício 8: Apanhar moedas

A bolsa de cada personagem só leva 20 moedas, e as que não cabem perdem-se. Acrescenta à classe um método `apanharMoedas(quantidade)`, que junta à bolsa as moedas apanhadas e devolve as que se perderam. Só conta um número de moedas maior do que 0.

| Por esta ordem | O que mostra |
| --- | ---: |
| `aria.apanharMoedas(3)` | `0` |
| `aria.apanharMoedas(15)` | `0` |
| `aria.apanharMoedas(5)` | `3` |
| `aria.apanharMoedas(-2)` | `0` |
| `aria.moedas` | `20` |
| `bruno.moedas` | `0` |

Rever: [O mesmo método serve os dois itens](../02-do-objeto-literal-a-classe.md#o-mesmo-método-serve-os-dois-itens).

### Exercício 9: Que personagem muda

Copia este código para o fim do `personagem.js`:

```js partial
const ines = new Personagem("Inês", 50);
const rui = new Personagem("Rui", 95);
const capitao = ines;

capitao.beberPocao(30);
rui.beberPocao(10);
rui.apanharMoedas(4);
capitao.apanharMoedas(2);
const outraInes = new Personagem("Inês", 50);

console.log(ines.descrever());
console.log(rui.descrever());
console.log(outraInes.descrever());
console.log(outraInes.nome === ines.nome);
console.log(outraInes === ines);
```

Antes de recarregares, prevê o que mostra cada uma das cinco linhas, e depois confirma na consola. Num comentário, por baixo do código, responde: quantas personagens cria ele, e que dois nomes apontam para a mesma?

Rever: [Cada instância é um objeto diferente](../02-do-objeto-literal-a-classe.md#cada-instância-é-um-objeto-diferente).

### Exercício 10: Literal ou classe

Para cada situação do jogo, decide se escrevias um objeto literal ou uma classe:

1. A última partida, para mostrar no ecrã do fim: o nível e os pontos feitos. Há só uma, e o programa não lhe pede nada.
2. Os inimigos de um nível: cada um tem um nome e pontos de vida, há dezenas em cada nível, e todos podem perder vida quando são atingidos.
3. Os três baús do nível 1: cada um tem moedas lá dentro, e todos se podem abrir.

Escreve a tua escolha para cada uma, e a razão, numa frase, no `respostas-02.md`.

Depois, no fim do `personagem.js`, escreve o código da última partida, da maneira que escolheste, com um nível e uns pontos à tua escolha. Mostra os dois valores na consola.

Rever: [Um objeto literal ou uma classe](../02-do-objeto-literal-a-classe.md#um-objeto-literal-ou-uma-classe).

## A página da trotinete

A trotinete dos exercícios 1 a 4 ganha uma página, com um só botão. Cria a pasta `acelerar`, dentro da `ficha-02`, com este `index.html`:

```html
<!doctype html>
<html lang="pt-PT">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>A trotinete</title>
    <script src="acelerar.js" defer></script>
  </head>
  <body>
    <main>
      <h1>A trotinete</h1>
      <p>
        <button id="botao-acelerar" type="button">Acelerar</button>
      </p>
      <p>
        <output id="saida-trotinete"></output>
      </p>
    </main>
  </body>
</html>
```

### Exercício 11: O botão de acelerar

Cria o `acelerar.js`. Começa por copiar para lá o teu objeto `trotinete`, com a velocidade 10 e a bateria 60, sem as linhas de teste. Por baixo, escreve o que falta para a página mostrar a descrição dele, ao abrir e depois de cada clique. Cada clique acelera 5 km/h.

Ao abrir, aparece `Volt, 10 km/h, bateria 60%`. Com quatro cliques, a velocidade passa por 15, 20, 25 e 25.

Rever: [Passo 4: os cliques](../02-do-objeto-literal-a-classe.md#passo-4-os-cliques) e [O botão chama a função](../01-primeira-pagina-com-javascript.md#o-botão-chama-a-função).

## A página da equipa

A Aria e o Bruno têm agora uma página, em que cada um bebe poções com o seu botão. Cria a pasta `equipa`, dentro da `ficha-02`, com este `index.html`. O campo já abre com `25` escrito, pelo atributo `value`.

```html
<!doctype html>
<html lang="pt-PT">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>A equipa</title>
    <script src="equipa.js" defer></script>
  </head>
  <body>
    <main>
      <h1>A equipa</h1>
      <p>
        <label for="cura">Pontos de cura</label>
        <input id="cura" type="text" value="25">
      </p>
      <p>
        <button id="botao-aria" type="button">A Aria bebe</button>
        <button id="botao-bruno" type="button">O Bruno bebe</button>
      </p>
      <p>
        <output id="saida-aria"></output>
      </p>
      <p>
        <output id="saida-bruno"></output>
      </p>
    </main>
  </body>
</html>
```

### Exercício 12: Um botão para cada um

Cria o `equipa.js`, com a tua classe `Personagem` copiada, a Aria com 40 pontos de vida e o Bruno com 50. Ao abrir, a página mostra a descrição dos dois. Cada clique num botão dá à sua personagem uma poção com os pontos de cura do campo.

Testa sem recarregar: com `25`, um clique no botão da Aria deixa-a com 65, e o Bruno com 50. Com `10`, um clique no do Bruno deixa-o com 60, e a Aria continua com 65.

Rever: [Exemplo guiado: a flecha e a tocha na mesma página](../02-do-objeto-literal-a-classe.md#exemplo-guiado-a-flecha-e-a-tocha-na-mesma-página).

### Exercício 13: Três maneiras de ligar um botão

Chamemos `aoBeberBruno` à função do clique do Bruno. A linha que lhe liga o botão pode escrever-se de três maneiras, e só uma está certa:

1. `botaoBruno.addEventListener("click", aoBeberBruno);`
2. `botaoBruno.addEventListener("click", aoBeberBruno());`
3. `botaoBruno.addEventListener("click", bruno.beberPocao);`

Experimenta uma de cada vez: muda a linha, guarda, recarrega e carrega uma vez no botão do Bruno, com `25` no campo. Num comentário no fim do `equipa.js`, escreve para cada uma:

- a vida do Bruno na página, ao abrir e depois do clique;
- porque é que isso acontece, numa frase.

No fim, deixa no script a que está certa.

Rever: [O método separado do objeto perde o `this`](../02-do-objeto-literal-a-classe.md#o-método-separado-do-objeto-perde-o-this).

## Tudo junto

### Exercício 14: Três erros na classe do cofre

Um colega escreveu a classe de um cofre do jogo, com três erros. Copia-a para um ficheiro `cofre.js`, na pasta `ficha-02`. Na página de treino, muda a linha do `script` para `cofre.js`.

```js partial
// cofre.js: a classe Cofre do colega, que tem três erros.

/**
 * Um cofre do jogo, com as moedas que estão lá dentro.
 */
class Cofre {
  /**
   * Cria um cofre com as moedas que recebe.
   * @param {number} moedas as moedas que ficam dentro do cofre
   */
  construtor(moedas) {
    this.moedas = moedas;
  },

  /**
   * Abre o cofre: tira as moedas todas e devolve quantas eram.
   * @returns {number} as moedas que estavam no cofre
   */
  function abrir() {
    const dentro = this.moedas;
    this.moedas = 0;
    return dentro;
  }
}

const cofre = new Cofre(12);
console.log(cofre.abrir());
console.log(cofre.abrir());
```

Corrige a classe sem mudares o que ela faz. No fim, a consola mostra `12` e `0`, sem erros: a primeira vez tira as 12 moedas, e a segunda encontra o cofre vazio.

Um dos três erros não dá mensagem nenhuma. Sobre esse, escreve três linhas num comentário, no fim do ficheiro:

```js
// Caso: o que devia aparecer e o que apareceu.
// Causa: porque é que acontece.
// Mudei: a linha, antes e depois.
```

Rever: [A classe, o `constructor` e o `new`](../02-do-objeto-literal-a-classe.md#a-classe-o-constructor-e-o-new) e [Quando a página não faz o que devia](../01-primeira-pagina-com-javascript.md#quando-a-página-não-faz-o-que-devia).

<details>
<summary>Pista</summary>

Cada correção pode fazer aparecer o erro seguinte. Quando a consola deixar de mostrar erros e o resultado continuar errado, escreve na consola `new Cofre(12)` e vê que propriedades tem um cofre acabado de criar.

</details>

### Exercício 15: Partilhar bateria

Há telemóveis que passam bateria a outro, encostados um ao outro. Queremos uma página com dois: o da Nia, que começa com 40% de bateria, e o do Zed, com 10%.

De cada telemóvel guardamos o dono e a bateria. Neste programa, para simplificar, cada partilha tira 10 a um e dá 10 ao outro. Só partilha um telemóvel com 20% ou mais: com menos, nada muda em nenhum dos dois.

A classe chama-se `Telemovel`, e o método que partilha, `partilhar(outro)`, recebe o outro telemóvel. A página mostra os dois ao abrir e depois de cada clique, com a forma `Nia: 40%`.

Na pasta `bateria`, dentro da `ficha-02`, cria este `index.html` e um `bateria.js`, escrito por ti:

```html
<!doctype html>
<html lang="pt-PT">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Partilhar bateria</title>
    <script src="bateria.js" defer></script>
  </head>
  <body>
    <main>
      <h1>Partilhar bateria</h1>
      <p>
        <button id="botao-nia" type="button">A Nia partilha</button>
        <button id="botao-zed" type="button">O Zed partilha</button>
      </p>
      <p>
        <output id="saida-nia"></output>
      </p>
      <p>
        <output id="saida-zed"></output>
      </p>
    </main>
  </body>
</html>
```

Testa sem recarregar:

| Clique | A Nia | O Zed |
| --- | --- | --- |
| Ao abrir | `Nia: 40%` | `Zed: 10%` |
| O Zed partilha | `Nia: 40%` | `Zed: 10%` |
| A Nia partilha | `Nia: 30%` | `Zed: 20%` |
| A Nia partilha | `Nia: 20%` | `Zed: 30%` |
| A Nia partilha | `Nia: 10%` | `Zed: 40%` |
| A Nia partilha | `Nia: 10%` | `Zed: 40%` |
| O Zed partilha | `Nia: 20%` | `Zed: 30%` |

Rever: [Exemplo guiado: a flecha e a tocha na mesma página](../02-do-objeto-literal-a-classe.md#exemplo-guiado-a-flecha-e-a-tocha-na-mesma-página) e [O mesmo método serve os dois itens](../02-do-objeto-literal-a-classe.md#o-mesmo-método-serve-os-dois-itens).

<details>
<summary>Pista</summary>

Dentro do `partilhar`, há dois telemóveis: o que recebeu o pedido e o que veio como parâmetro. Como se escreve a bateria de cada um?

</details>

## Desafios

### Desafio 1: As moedas da equipa

A equipa do jogo tem três personagens, guardadas num array. Copia estas linhas para o fim do `personagem.js`:

```js partial
const equipa = [new Personagem("Aria", 40), new Personagem("Bruno", 90), new Personagem("Carla", 70)];
equipa[0].apanharMoedas(3);
equipa[1].apanharMoedas(5);
```

Com um `for...of`, mostra na consola a descrição de cada personagem da equipa e, no fim, `Moedas da equipa: 8`. O total tem de sair certo também com uma equipa vazia: para a experimentares, troca as três linhas por `const equipa = [];`.

Rever: [Os ciclos `for` do JavaScript](../01-primeira-pagina-com-javascript.md#os-ciclos-for-do-javascript).

<details>
<summary>Pista</summary>

Em cada volta do ciclo, a variável do `for...of` é uma personagem inteira. O que lhe podes pedir, e que propriedade dela tem as moedas?

</details>

### Desafio 2: Curar até ao fim

Acrescenta à classe `Personagem` um método `curarTotalmente()`, que põe a vida da personagem nos 100 e a devolve. O método usa o `beberPocao` e não volta a escrever a regra dos 100. Testa-o com uma personagem com 30 pontos de vida e com outra com 100.

Rever: [O método do objeto e o `this`](../02-do-objeto-literal-a-classe.md#o-método-do-objeto-e-o-this).

<details>
<summary>Pista</summary>

Um método também pode fazer um pedido ao objeto que o recebeu.

</details>

### Desafio 3: Quem tem mais vida

A página da equipa ganha uma terceira saída, com `Mais vida: ` e o nome de quem tem mais vida, ou `empate`. Aparece logo ao abrir e muda depois de cada poção.

O nome vem de uma função `quemTemMaisVida(primeira, segunda)`, que recebe duas personagens e devolve o nome da que tem mais vida, ou `empate`. Testa sem recarregar: ao abrir diz `Bruno`; depois de `10` para a Aria, `empate`; depois de `5` para o Bruno, `Bruno`; depois de `25` para a Aria, `Aria`.

Rever: [O mesmo método serve os dois itens](../02-do-objeto-literal-a-classe.md#o-mesmo-método-serve-os-dois-itens).

## Critérios de conclusão

- O `trotinete.js` tem um objeto literal com três propriedades e três métodos, e dá os resultados das duas tabelas.
- A classe `Personagem` tem o `constructor` e três métodos, e cada pedido muda só a personagem que o recebe.
- O `personagem.js` tem a resposta do exercício 9 e o código da última partida, e o `respostas-02.md` as três escolhas do 10.
- A página da trotinete acelera até aos 25 km/h, e não passa deles.
- A página da equipa muda só quem bebe. O `equipa.js` acaba com o que viste nas três formas de ligar o botão, e ficou com a certa.
- O `cofre.js` mostra `12` e `0`, sem erros, e acaba com as três linhas sobre o erro que não dá mensagem.
- A página da bateria dá as sete linhas da tabela.
- Entregas a pasta `ficha-02`, pelo meio que o professor indicar.

![Rodapé](../../imagens/rodape.png)
