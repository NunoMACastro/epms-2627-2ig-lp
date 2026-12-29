![Cabeçalho](../../imagens/cabecalho.png)

# Laboratório: Herança e composição em JavaScript

## O que vais construir

Pões os itens da página dentro de um inventário. A classe `Inventario` cria a flecha e a tocha, recusa um código repetido, encontra cada item pelo código e passa-lhe os pedidos. No fim, a página tem um campo para o código do item e um só botão. Diz porque recusou um pedido, quer a recusa venha do inventário, quer do item.

![A página do inventário no browser, um painel cinzento sobre um fundo de relva e terra: o título Inventário, o parágrafo, o rótulo Código do item com A07 escrito no campo, o rótulo Unidades a retirar com 1 escrito no campo e o botão Retirar. Por baixo, a mensagem Pedido recusado. Não existe nenhum item com o código A07., e as frases A01 Flecha, quantidade: 6 e A02 Tocha, quantidade: 2.](../../imagens/heranca-e-composicao-resultado.png)

A página tem os mesmos três ficheiros do laboratório anterior, e só o `estilos.css` não muda. Treinas a herança na ficha. Aqui, vês porque o inventário não a usa.

1. [Fase 1: Um inventário não é um item](#fase-1-um-inventário-não-é-um-item)
2. [Fase 2: O inventário guarda os itens num campo privado](#fase-2-o-inventário-guarda-os-itens-num-campo-privado)
3. [Fase 3: O inventário encontra o item e passa-lhe o pedido](#fase-3-o-inventário-encontra-o-item-e-passa-lhe-o-pedido)
4. [Fase 4: Quem está de fora pede pelo código do item](#fase-4-quem-está-de-fora-pede-pelo-código-do-item)

## O que precisas

- O VS Code e o browser de sempre. As mensagens de erro citadas aqui são as do Chrome e do Edge.
- A pasta `inventario-protegido`, do [laboratório anterior](03-interface-publica-e-campos-privados-laboratorio.md), com a página a funcionar. Se não a tiveres, cria-a com os ficheiros do ponto de partida [inventario-protegido](../../exemplos/javascript-orientado-a-objetos/inventario-protegido/README.md), como explica o "Como correr" do README.

## Preparar o projeto

1. Copia a pasta `inventario-protegido`, para a deixares intacta, e muda o nome da cópia para `inventario-composicao`. Abre a cópia no VS Code.

2. Abre o `index.html` da cópia no browser, e a consola. Devem aparecer `A01 Flecha, quantidade: 6` e `A02 Tocha, quantidade: 2`, sem erros. Um pedido de `2.5` flechas é recusado, com a razão. Se a tua página fizer outra coisa, ou se o teu script tiver o código de algum desafio, usa nos três ficheiros o conteúdo do [ponto de partida](../../exemplos/javascript-orientado-a-objetos/inventario-protegido/README.md).

   As linhas das mensagens de erro deste laboratório são as do ponto de partida. Se o JSDoc do teu `descrever` tiver mais ou menos linhas, os teus números sobem ou descem o mesmo.

## Fase 1: Um inventário não é um item

Experimentas pôr o inventário a herdar do item e vês, na consola, o que essa herança faz. No fim, a experiência sai do ficheiro. Rever: [Um inventário não é um item](../04-heranca-e-composicao.md#um-inventário-não-é-um-item).

1. No `inventario.js`, a seguir à chaveta `}` sozinha que fecha a classe `Item`, e antes do comentário que começa por `// O new cria`, acrescenta:

   ```js partial
   // Experiência: um inventário que herda do item.
   class Inventario extends Item {}
   ```

   Guarda e recarrega. O que deves ver: a página como antes, sem erros na consola. Escrever a classe não cria nenhum objeto.

2. Antes de experimentares, prevê: o `new Inventario()` cria um inventário? Escreve-o na consola.

   O que deves ver: `Uncaught Error: A quantidade tem de ser um número inteiro, 0 ou mais.`. O `Inventario` recebeu o `constructor` do `Item`, e sem valores o setter recusou a quantidade `undefined`. Para o JavaScript, este inventário precisa de uma quantidade, como um item.

3. Na consola, escreve `const teste = new Inventario("I01", "Inventário", 0)`, depois `teste` e, por fim, `teste.retirar(2)`.

   O que deves ver: `undefined`, depois `Inventario {#quantidade: 0, codigo: 'I01', nome: 'Inventário'}` e, por fim, `Uncaught Error: Não há unidades suficientes.`. Com três valores, o inventário é criado, mas é um item com 0 unidades, e o `retirar(2)` tenta tirar 2 unidades ao próprio inventário. Falta-lhe o que um inventário faz: guardar itens e encontrá-los pelo código. A relação certa é "tem", e escreve-se de outra maneira.

4. Apaga as duas linhas do passo 1, guarda e recarrega. A página volta a ser a do início.

### Paragem 1

A página está como no início, e o `inventario.js` também.

## Fase 2: O inventário guarda os itens num campo privado

Escreves a classe `Inventario`, que guarda os itens num array privado e os cria no método `registar`, sem deixar repetir um código. Rever: [O inventário guarda os itens num campo privado](../04-heranca-e-composicao.md#o-inventário-guarda-os-itens-num-campo-privado).

1. Escreve a primeira versão da classe. No sítio onde estava a experiência, a seguir à chaveta que fecha a classe `Item`, deixa uma linha em branco e acrescenta:

   ```js partial
   /**
    * O inventário do jogador: cria, guarda e controla os seus itens.
    * Garante a regra que nenhum item garante sozinho: não há dois itens com o mesmo código.
    * Os pedidos sobre um item passam para esse item, que continua a proteger a sua quantidade.
    */
   class Inventario {
     // Os itens ficam num array privado: só o inventário lhes chega.
     #itens;

     /**
      * Cria um inventário vazio, ainda sem itens.
      */
     constructor() {
       this.#itens = [];
     }
   }
   ```

   Guarda e recarrega. A página não muda, porque ainda ninguém usa a classe nova. Na consola, `new Inventario()` dá `Inventario {#itens: Array(0)}`: um inventário com o array privado, ainda vazio. O JSDoc já diz o que a classe vai garantir no fim da fase 3; por agora, só tem onde guardar.

2. Acrescenta o método que cria os itens. Na classe `Inventario`, a seguir ao `constructor`, depois da chaveta que o fecha, acrescenta:

   ```js partial

     /**
      * Cria um item novo e guarda-o no inventário. Não devolve nada.
      * Lança um erro, sem mudar nada, se a quantidade for inválida (quem a recusa é o setter do item).
      * @param {string} codigo o código do item novo, como "A01"
      * @param {string} nome o nome do item novo, como "Flecha"
      * @param {number} quantidade as unidades com que o item começa
      */
     registar(codigo, nome, quantidade) {
       // É o inventário que cria o item: o item nasce dentro dele.
       const novo = new Item(codigo, nome, quantidade);
       this.#itens.push(novo);
     }
   ```

   O `push` junta o item novo no fim do array: é o `append` do Python. Guarda e recarrega. A página não muda, porque ainda ninguém chama o `registar`.

3. Cria o inventário com os dois itens. A seguir à linha `const tocha = new Item("A02", "Tocha", 2);`, deixa uma linha em branco e acrescenta:

   ```js partial
   // O inventário nasce vazio, e os dois itens nascem dentro dele.
   const inventario = new Inventario();
   inventario.registar("A01", "Flecha", 6);
   inventario.registar("A02", "Tocha", 2);
   ```

   Guarda e recarrega. Por agora, a página continua a usar a `flecha` e a `tocha` de fora do inventário, e o inventário tem as suas. Na fase 4, a página passa a usar as do inventário, e esses dois nomes saem.

   Antes de experimentares, prevê: o inventário aceita um segundo item com o código A01? Na consola, escreve `inventario.registar("A01", "Carvão", 3)` e depois `inventario`.

   O que deves ver: `undefined`, que quer dizer que o registo foi aceite, e depois `Inventario {#itens: Array(3)}`. O inventário ficou com dois itens com o código A01, porque o `registar` ainda não verifica nada.

4. Põe o `registar` a recusar um código repetido. No início do método, por cima do comentário `// É o inventário que cria o item`, acrescenta:

   ```js partial
       for (const item of this.#itens) {
         if (item.codigo === codigo) {
           throw new Error("Já existe um item com o código " + codigo + ".");
         }
       }
   ```

   No JSDoc do método, substitui a linha que começa por `* Lança um erro` por estas duas:

   ```js partial
      * Lança um erro, sem mudar nada, se já existir um item com este código,
      * ou se a quantidade for inválida (quem a recusa é o setter do item).
   ```

   É o inventário que faz esta verificação, e não o item. Um item só conhece os seus dados, e só o inventário conhece todos os códigos.

   Guarda e recarrega, para o inventário voltar a ter só os dois itens. Na consola, escreve cada linha da tabela, por esta ordem:

   | Na consola | O que deves ver |
   | --- | --- |
   | `inventario.registar("A01", "Carvão", 3)` | `Uncaught Error: Já existe um item com o código A01.` |
   | `inventario.registar("A03", "Pão", -1)` | `Uncaught Error: A quantidade tem de ser um número inteiro, 0 ou mais.` |
   | `inventario.registar("A03", "Pão", 10)` | `undefined` |
   | `inventario` | `Inventario {#itens: Array(3)}` |

   O código repetido é recusado pelo inventário, e a quantidade -1 pelo setter do item. O pão com 10 unidades é aceite, e o inventário fica com três itens.

5. Provoca um erro de propósito: no `constructor` do inventário, apaga a linha `this.#itens = [];`. Guarda e recarrega.

   O que deves ver: as duas saídas vazias, e na consola, apontada à linha 106:

   ```text
   Uncaught TypeError: this[#itens] is not iterable
   ```

   A mensagem quer dizer que o `#itens` não é uma coisa que o `for...of` consiga percorrer (iterable, em inglês). Sem essa linha, o campo fica `undefined`, e o primeiro `registar` falha logo no `for...of`. É um erro de execução: o script começou a correr e parou no registo da flecha, antes de mostrar os itens. Volta a pôr a linha, guarda e recarrega.

### Paragem 2

A página funciona como no início. O script tem também um inventário, com a flecha A01 e a tocha A02, que recusa um código repetido, mas a página ainda não o usa.

A classe `Inventario` tem, por esta ordem, o campo privado, o `constructor` e o `registar`. O `constructor` dá-lhe o array vazio, e o `registar` só junta um item depois de confirmar que o código está livre.

## Fase 3: O inventário encontra o item e passa-lhe o pedido

Acrescentas o método privado `#procurar`, que encontra um item pelo código, e dois métodos que passam os pedidos ao item encontrado. Rever: [O inventário encontra o item e passa-lhe o pedido](../04-heranca-e-composicao.md#o-inventário-encontra-o-item-e-passa-lhe-o-pedido).

1. Acrescenta o método privado. Na classe `Inventario`, a seguir ao `registar`, depois da chaveta que o fecha, acrescenta:

   ```js partial

     /**
      * Método privado: devolve o item com este código.
      * Lança um erro se não houver nenhum item com este código.
      * @param {string} codigo o código do item, como "A01"
      * @returns {Item} o item guardado com esse código
      */
     #procurar(codigo) {
       for (const item of this.#itens) {
         if (item.codigo === codigo) {
           return item;
         }
       }
       // Só se chega aqui quando nenhuma volta encontrou o código.
       throw new Error("Não existe nenhum item com o código " + codigo + ".");
     }
   ```

   Guarda e recarrega. O que deves ver: a página como antes, porque ninguém chama ainda o `#procurar`.

   Experimenta chamá-lo de fora da classe: na última linha do ficheiro, acrescenta `console.log(inventario.#procurar("A01"));`. Guarda e recarrega. O que deves ver: as duas saídas vazias, e na consola `Uncaught SyntaxError: Private field '#procurar' must be declared in an enclosing class`. Um método privado só se chama de dentro da classe, como um campo privado. Apaga essa linha, guarda e recarrega.

2. Acrescenta os dois métodos que passam os pedidos. A seguir ao `#procurar`, depois da chaveta que o fecha, acrescenta:

   ```js partial

     /**
      * Passa um pedido de retirada ao item com este código e devolve a quantidade que fica.
      * Lança um erro, sem mudar nada, se o código não existir ou se o item recusar o pedido.
      * @param {string} codigo o código do item, como "A01"
      * @param {number} unidades as unidades que se querem retirar
      * @returns {number} a quantidade que fica no item
      */
     retirar(codigo, unidades) {
       const item = this.#procurar(codigo);
       return item.retirar(unidades);
     }

     /**
      * Devolve o texto que descreve o item com este código.
      * Lança um erro se o código não existir.
      * @param {string} codigo o código do item, como "A01"
      * @returns {string} o texto do item, como "A01 Flecha, quantidade: 6"
      */
     descreverItem(codigo) {
       const item = this.#procurar(codigo);
       return item.descrever();
     }
   ```

   Guarda e recarrega. Na consola, experimenta as linhas da tabela, por esta ordem:

   | Na consola | O que deves ver |
   | --- | --- |
   | `inventario.retirar("A01", 2)` | `4` |
   | `inventario.descreverItem("A01")` | `'A01 Flecha, quantidade: 4'` |
   | `inventario.retirar("A07", 1)` | `Uncaught Error: Não existe nenhum item com o código A07.` |
   | `inventario.retirar("A02", 5)` | `Uncaught Error: Não há unidades suficientes.` |
   | `inventario.retirar("A01", 2.5)` | `Uncaught Error: As unidades a retirar têm de ser um número inteiro, 1 ou mais.` |

   O A07 é recusado pelo `#procurar` do inventário. Os outros dois pedidos são recusados pelo `retirar` do item: o inventário passa-lhe o pedido e não repete nenhuma regra das unidades.

   A página continua a mostrar 6 flechas, porque mostra a `flecha` de fora do inventário. São dois objetos diferentes com o código A01, e a fase 4 acaba com isso.

3. Provoca um erro de propósito: no `retirar` do inventário, tira o `this.` antes do `#procurar`, para a linha ficar `const item = #procurar(codigo);`. Guarda e recarrega.

   O que deves ver: as duas saídas vazias, e na consola, apontada à linha 141:

   ```text
   Uncaught SyntaxError: Unexpected identifier '#procurar'
   ```

   A mensagem quer dizer que o browser encontrou um nome que não esperava naquele sítio. Um método privado chama-se sempre sobre o objeto, com o `this.` antes. É um erro de escrita: o browser recusou o script inteiro. Volta a pôr o `this.`, guarda e recarrega.

### Paragem 3

A classe `Inventario` está completa, mas a página ainda não a usa. O `registar` cria os itens, o `#procurar` encontra-os, e o `retirar` e o `descreverItem` passam-lhes os pedidos. Para conferires a tua, a classe está inteira no ficheiro da [paragem 4](#paragem-4).

## Fase 4: Quem está de fora pede pelo código do item

Pões a página a falar só com o inventário, primeiro com os dois botões e depois com um campo para o código e um só botão. Rever: [Quem está de fora pede pelo código do item](../04-heranca-e-composicao.md#quem-está-de-fora-pede-pelo-código-do-item).

1. Põe a página a pedir ao inventário. Na função `aoRetirarFlechas`, substitui a linha `flecha.retirar(unidades);` por esta:

   ```js partial
       inventario.retirar("A01", unidades);
   ```

   Na função `aoRetirarTochas`, substitui a linha `tocha.retirar(unidades);` por esta:

   ```js partial
       inventario.retirar("A02", unidades);
   ```

   Na função `mostrarItens`, substitui as duas linhas que estão dentro dela por estas:

   ```js partial
     saidaFlecha.textContent = inventario.descreverItem("A01");
     saidaTocha.textContent = inventario.descreverItem("A02");
   ```

   Guarda e recarrega. Retira 2 flechas, e depois tenta retirar 3 tochas. O que deves ver: 4 flechas, e depois `Pedido recusado. Não há unidades suficientes.`, com as tochas iguais. A página já mostra e muda os itens do inventário.

2. Tira os nomes soltos. Apaga estas três linhas, que criam a flecha e a tocha de fora do inventário, e a linha em branco por baixo delas:

   ```js partial
   // O new cria um objeto novo da classe e chama o constructor com estes três valores.
   const flecha = new Item("A01", "Flecha", 6);
   const tocha = new Item("A02", "Tocha", 2);
   ```

   Guarda e recarrega. O que deves ver: a página como antes. Na consola, `flecha` dá `Uncaught ReferenceError: flecha is not defined`. Os itens só existem dentro do inventário.

3. Muda a página para um só botão. No `index.html`, substitui o parágrafo de texto, por baixo do título, por este:

   ```html
         <p>Começas com 6 flechas, código A01, e 2 tochas, código A02. Escreve o código do item e quantas unidades queres retirar, e carrega em Retirar.</p>
   ```

   A seguir a esse parágrafo, antes do parágrafo do campo das unidades, acrescenta o campo do código:

   ```html
         <p>
           <label for="codigo">Código do item</label>
           <input id="codigo" type="text">
         </p>
   ```

   Substitui o parágrafo dos dois botões por este, só com um:

   ```html
         <p>
           <button id="botao-retirar" type="button">Retirar</button>
         </p>
   ```

   Guarda o `index.html`. Se recarregares agora, as saídas ficam vazias e a consola mostra `Uncaught TypeError: Cannot read properties of null (reading 'addEventListener')`, apontada à linha 210. O script ainda procura o botão das flechas, que já não existe. O passo seguinte acerta o script.

4. Acerta o script ao `index.html`. No `inventario.js`, faz estas cinco mudanças, e só depois recarrega:

   1. A segunda linha do ficheiro, o comentário do topo, passa a dizer: `// O inventário cria e guarda os itens, e o botão pede-lhe que retire unidades pelo código.`.
   2. Antes da linha `const campoUnidades = document.querySelector("#unidades");`, acrescenta a do campo do código:

      ```js partial
      const campoCodigo = document.querySelector("#codigo");
      ```

   3. Troca as duas linhas dos botões, `const botaoFlecha` e `const botaoTocha`, por esta, a do botão novo:

      ```js partial
      const botaoRetirar = document.querySelector("#botao-retirar");
      ```

   4. Substitui as duas funções de clique, `aoRetirarFlechas` e `aoRetirarTochas`, cada uma com o seu JSDoc, por esta, que serve todos os itens:

      ```js partial
      /**
       * Trata o clique no botão: pede ao inventário que retire as unidades ao item do código escrito.
       * Não devolve nada: muda a quantidade desse item, ou mostra porque o pedido foi recusado.
       */
      function aoRetirar() {
        const codigo = campoCodigo.value;
        const unidades = Number(campoUnidades.value);
        try {
          inventario.retirar(codigo, unidades);
          saidaMensagem.textContent = "";
        } catch (erro) {
          // A recusa pode vir do inventário (o código) ou do item (as unidades).
          saidaMensagem.textContent = "Pedido recusado. " + erro.message;
        }
        mostrarItens();
      }
      ```

   5. Substitui o comentário que começa por `// Cada botão recebe uma função` e as duas linhas do `addEventListener` por esta:

      ```js partial
      botaoRetirar.addEventListener("click", aoRetirar);
      ```

   Guarda e recarrega. O que deves ver: a página com os dois campos, o botão Retirar, 6 flechas e 2 tochas, e a consola sem erros.

5. Faz os pedidos da tabela, por esta ordem e sem recarregar, e confirma depois de cada um a mensagem e as duas saídas:

   | Pedido | Código | Unidades | A mensagem | As flechas | As tochas |
   | --- | --- | --- | --- | --- | --- |
   | 1 | `A01` | `2` | vazia | `A01 Flecha, quantidade: 4` | `A02 Tocha, quantidade: 2` |
   | 2 | `A07` | `1` | `Pedido recusado. Não existe nenhum item com o código A07.` | `A01 Flecha, quantidade: 4` | `A02 Tocha, quantidade: 2` |
   | 3 | `A02` | `3` | `Pedido recusado. Não há unidades suficientes.` | `A01 Flecha, quantidade: 4` | `A02 Tocha, quantidade: 2` |
   | 4 | `A02` | `abc` | `Pedido recusado. As unidades a retirar têm de ser um número inteiro, 1 ou mais.` | `A01 Flecha, quantidade: 4` | `A02 Tocha, quantidade: 2` |
   | 5 | `A02` | `2` | vazia | `A01 Flecha, quantidade: 4` | `A02 Tocha, quantidade: 0` |
   | 6 | `a01` | `1` | `Pedido recusado. Não existe nenhum item com o código a01.` | `A01 Flecha, quantidade: 4` | `A02 Tocha, quantidade: 0` |

   O pedido 2 é recusado pelo inventário, e os pedidos 3 e 4 pelo item. O pedido 6 também é recusado pelo inventário: o `===` compara os códigos letra a letra, e `a01` não é `A01`.

6. Experimenta um terceiro item, sem mudares o código. Na consola, escreve `inventario.registar("A03", "Pão", 10)`. Na página, retira 3 unidades ao `A03`, e volta à consola para escrever `inventario.descreverItem("A03")`.

   O que deves ver: o pedido é aceite, com a mensagem vazia, e a consola mostra `'A03 Pão, quantidade: 7'`. O botão e a função do clique servem qualquer código. O pão não aparece na página, porque ela só tem saídas para a flecha e para a tocha.

### Paragem 4

A página está completa: só fala com o inventário, e um só botão serve todos os itens.

O corpo do `index.html`, para conferires o teu. O `head` não mudou:

```html
  <body>
    <main>
      <h1>Inventário</h1>
      <p>Começas com 6 flechas, código A01, e 2 tochas, código A02. Escreve o código do item e quantas unidades queres retirar, e carrega em Retirar.</p>
      <p>
        <label for="codigo">Código do item</label>
        <input id="codigo" type="text">
      </p>
      <p>
        <label for="unidades">Unidades a retirar</label>
        <input id="unidades" type="text">
      </p>
      <p>
        <button id="botao-retirar" type="button">Retirar</button>
      </p>
      <p>
        <output id="mensagem"></output>
      </p>
      <p>
        <output id="saida-flecha"></output>
      </p>
      <p>
        <output id="saida-tocha"></output>
      </p>
    </main>
  </body>
```

O ficheiro `inventario.js` completo:

```js
// inventario.js: o comportamento da página do inventário.
// O inventário cria e guarda os itens, e o botão pede-lhe que retire unidades pelo código.

/**
 * Um item do inventário do jogo, com código, nome e quantidade.
 */
class Item {
  // O # torna o campo privado: só o código de dentro da classe o lê ou o muda.
  #quantidade;

  /**
   * Cria um item com os três dados que recebe.
   * @param {string} codigo o código do item, como "A01"
   * @param {string} nome o nome do item, como "Flecha"
   * @param {number} quantidade as unidades que existem
   */
  constructor(codigo, nome, quantidade) {
    this.codigo = codigo;
    this.nome = nome;
    // Sem o #, passa pelo setter: um item com uma quantidade inválida nunca chega a existir.
    this.quantidade = quantidade;
  }

  /**
   * Getter: devolve a quantidade atual, sem a mudar.
   * @returns {number} as unidades que existem
   */
  get quantidade() {
    return this.#quantidade;
  }

  /**
   * Setter: guarda a quantidade, se for um número inteiro, 0 ou mais; senão, lança um erro.
   * @param {number} valor a nova quantidade
   */
  set quantidade(valor) {
    // O throw interrompe o setter aqui: com um valor inválido, a linha que guarda nunca corre.
    if (!Item.quantidadeValida(valor)) {
      throw new Error("A quantidade tem de ser um número inteiro, 0 ou mais.");
    }
    this.#quantidade = valor;
  }

  /**
   * Diz se um valor serve para quantidade de um item: um número inteiro, 0 ou mais.
   * É static: pertence à classe, e chama-se com o nome dela, como Item.quantidadeValida(4).
   * @param {number} valor o valor a verificar
   * @returns {boolean} true se o valor serve, false se não serve
   */
  static quantidadeValida(valor) {
    return Number.isInteger(valor) && valor >= 0;
  }

  /**
   * Retira unidades a este item e devolve a quantidade que fica.
   * Lança um erro, sem mudar nada, se o pedido não for um número inteiro de 1 ou mais,
   * ou se não houver unidades suficientes.
   * @param {number} unidades as unidades que se querem retirar
   * @returns {number} a quantidade que fica depois do pedido
   */
  retirar(unidades) {
    if (!Number.isInteger(unidades) || unidades < 1) {
      throw new Error("As unidades a retirar têm de ser um número inteiro, 1 ou mais.");
    }
    if (unidades > this.quantidade) {
      throw new Error("Não há unidades suficientes.");
    }
    // A quantidade muda pelo setter, que faz cumprir a invariante.
    this.quantidade = this.quantidade - unidades;
    return this.quantidade;
  }

  /**
   * Devolve o texto que descreve este item, com o código, o nome e a quantidade.
   * @returns {string} o texto do item, como "A01 Flecha, quantidade: 6"
   */
  descrever() {
    return this.codigo + " " + this.nome + ", quantidade: " + this.quantidade;
  }
}

/**
 * O inventário do jogador: cria, guarda e controla os seus itens.
 * Garante a regra que nenhum item garante sozinho: não há dois itens com o mesmo código.
 * Os pedidos sobre um item passam para esse item, que continua a proteger a sua quantidade.
 */
class Inventario {
  // Os itens ficam num array privado: só o inventário lhes chega.
  #itens;

  /**
   * Cria um inventário vazio, ainda sem itens.
   */
  constructor() {
    this.#itens = [];
  }

  /**
   * Cria um item novo e guarda-o no inventário. Não devolve nada.
   * Lança um erro, sem mudar nada, se já existir um item com este código,
   * ou se a quantidade for inválida (quem a recusa é o setter do item).
   * @param {string} codigo o código do item novo, como "A01"
   * @param {string} nome o nome do item novo, como "Flecha"
   * @param {number} quantidade as unidades com que o item começa
   */
  registar(codigo, nome, quantidade) {
    for (const item of this.#itens) {
      if (item.codigo === codigo) {
        throw new Error("Já existe um item com o código " + codigo + ".");
      }
    }
    // É o inventário que cria o item: o item nasce dentro dele.
    const novo = new Item(codigo, nome, quantidade);
    this.#itens.push(novo);
  }

  /**
   * Método privado: devolve o item com este código.
   * Lança um erro se não houver nenhum item com este código.
   * @param {string} codigo o código do item, como "A01"
   * @returns {Item} o item guardado com esse código
   */
  #procurar(codigo) {
    for (const item of this.#itens) {
      if (item.codigo === codigo) {
        return item;
      }
    }
    // Só se chega aqui quando nenhuma volta encontrou o código.
    throw new Error("Não existe nenhum item com o código " + codigo + ".");
  }

  /**
   * Passa um pedido de retirada ao item com este código e devolve a quantidade que fica.
   * Lança um erro, sem mudar nada, se o código não existir ou se o item recusar o pedido.
   * @param {string} codigo o código do item, como "A01"
   * @param {number} unidades as unidades que se querem retirar
   * @returns {number} a quantidade que fica no item
   */
  retirar(codigo, unidades) {
    const item = this.#procurar(codigo);
    return item.retirar(unidades);
  }

  /**
   * Devolve o texto que descreve o item com este código.
   * Lança um erro se o código não existir.
   * @param {string} codigo o código do item, como "A01"
   * @returns {string} o texto do item, como "A01 Flecha, quantidade: 6"
   */
  descreverItem(codigo) {
    const item = this.#procurar(codigo);
    return item.descrever();
  }
}

// O inventário nasce vazio, e os dois itens nascem dentro dele.
const inventario = new Inventario();
inventario.registar("A01", "Flecha", 6);
inventario.registar("A02", "Tocha", 2);

const campoCodigo = document.querySelector("#codigo");
const campoUnidades = document.querySelector("#unidades");
const botaoRetirar = document.querySelector("#botao-retirar");
const saidaMensagem = document.querySelector("#mensagem");
const saidaFlecha = document.querySelector("#saida-flecha");
const saidaTocha = document.querySelector("#saida-tocha");

/**
 * Mostra na página a descrição dos dois itens, cada uma na sua saída.
 * Não devolve nada: muda o texto das duas saídas.
 */
function mostrarItens() {
  saidaFlecha.textContent = inventario.descreverItem("A01");
  saidaTocha.textContent = inventario.descreverItem("A02");
}

/**
 * Trata o clique no botão: pede ao inventário que retire as unidades ao item do código escrito.
 * Não devolve nada: muda a quantidade desse item, ou mostra porque o pedido foi recusado.
 */
function aoRetirar() {
  const codigo = campoCodigo.value;
  const unidades = Number(campoUnidades.value);
  try {
    inventario.retirar(codigo, unidades);
    saidaMensagem.textContent = "";
  } catch (erro) {
    // A recusa pode vir do inventário (o código) ou do item (as unidades).
    saidaMensagem.textContent = "Pedido recusado. " + erro.message;
  }
  mostrarItens();
}

botaoRetirar.addEventListener("click", aoRetirar);

// As saídas começam vazias no HTML; esta chamada mostra os dois itens ao abrir.
mostrarItens();
```

A classe `Item` não mudou desde o tema anterior, e a classe `Inventario` vem logo a seguir. Por baixo, o inventário nasce com os dois itens, e a página encontra os seus elementos e pede tudo ao inventário, numa só função de clique.

## Se alguma coisa falhar

Primeiro, as verificações de sempre: a pasta aberta é a `inventario-composicao`, os ficheiros estão guardados, a página foi recarregada e o último erro provocado está desfeito. Se não souberes onde se vê cada uma, procura no [laboratório do tema 01](01-primeira-pagina-com-javascript-laboratorio.md#se-alguma-coisa-falhar). Se te perderes, volta aos três ficheiros do ponto de partida. Põe a classe `Inventario`, do ficheiro da paragem 4, por baixo da `Item`, e o bloco do passo 3 da fase 2 por baixo da linha da tocha. Recomeça na fase 4.

### A consola mostra `Uncaught TypeError: Cannot read properties of null (reading 'addEventListener')`, ao abrir a página

O script procura um elemento que o `index.html` não tem. Ou mudaste o `index.html` e falta o passo 4 da fase 4, ou um `id` está escrito de maneira diferente nos dois ficheiros. Confirma que os `id` do `index.html` são `codigo`, `unidades`, `botao-retirar`, `mensagem`, `saida-flecha` e `saida-tocha`, como os do script.

### A consola mostra `Uncaught ReferenceError: Cannot access 'Inventario' before initialization`, ao abrir a página

As linhas que criam o inventário estão por cima da classe `Inventario`, e o script usa a classe antes de ela existir. Põe-nas por baixo da classe, como no passo 3 da fase 2.

### A consola mostra `Uncaught Error: Já existe um item com o código A01.`, ao abrir a página

O script regista dois itens com o A01: ou a linha do `registar` da flecha está repetida, ou a da tocha tem `A01` no lugar de `A02`.

### A consola mostra `Uncaught ReferenceError: flecha is not defined`, ao abrir a página

Depois do passo 2 da fase 4, a `mostrarItens` ainda usa a `flecha`. Confirma as duas linhas dela com as do passo 1 da fase 4.

### A mensagem diz `Pedido recusado. flecha is not defined`

Uma função de clique ainda faz o pedido à `flecha`, que já não existe. O `catch` apanhou o erro e mostrou-o como uma recusa. Confirma a função com a do passo 1 da fase 4, ou, depois do passo 4, com a `aoRetirar`.

### A página mostra 6 flechas, depois de `inventario.retirar("A01", 2)` na consola

Nas fases 2 e 3 é o esperado: a página mostra a `flecha` de fora do inventário, que é outro objeto. Da fase 4 em diante, a página só muda quando a função `mostrarItens` corre, e um pedido feito na consola não a chama.

## Desafios

1. O total de unidades. Acrescenta ao inventário um método `totalDeUnidades()`, com JSDoc, que devolve a soma das quantidades de todos os itens. Mostra-a numa saída nova da página, por baixo dos itens, como `Total de unidades: 8`, e confirma que muda depois de cada pedido aceite. Pista: é uma soma como a das moedas, da ficha do tema 01, num `for...of` que percorre o array privado.
2. Adicionar pelo código. Acrescenta à classe `Item` um método `adicionar(unidades)`, com JSDoc, que soma unidades ao item. Um pedido que não seja um número inteiro de 1 ou mais é recusado com um erro, com uma mensagem própria. Acrescenta ao inventário um `adicionar(codigo, unidades)`, que passa o pedido ao item, e à página um segundo botão, "Adicionar", que usa os mesmos dois campos. Testa com `A01` e `3`, com `A07` e `1`, e com `A02` e `0`. Pista: o inventário só trata do código.

## Antes de terminares

- [ ] A pasta `inventario-composicao` tem o `index.html`, o `estilos.css` e o `inventario.js`, e a página abre sem erros na consola.
- [ ] Não há nenhum item fora do inventário.
- [ ] Na consola, `inventario.registar("A01", "Carvão", 3)` dá `Uncaught Error: Já existe um item com o código A01.`.
- [ ] A sequência do passo 5 da fase 4 dá as mensagens e as saídas da tabela.
- [ ] Sabes que tipo de erro é cada um dos que provocaste: o `this.#itens = []` em falta e o `#procurar` sem o `this.`.
- [ ] Sabes explicar porque é que o `Inventario` não herda do `Item`, e porque é que é ele que recusa o código repetido.

![Rodapé](../../imagens/rodape.png)
