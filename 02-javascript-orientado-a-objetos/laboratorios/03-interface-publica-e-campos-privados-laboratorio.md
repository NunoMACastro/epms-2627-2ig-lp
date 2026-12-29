![Cabeçalho](../../imagens/cabecalho.png)

# Laboratório: Interface pública e campos privados

## O que vais construir

Proteges a quantidade da classe `Item` da página do inventário. A quantidade passa para um campo privado, com um getter e um setter que recusa os valores impossíveis, e o `retirar` passa a recusar os pedidos inválidos com um erro. No fim, a página apanha cada recusa e diz porque não aceitou o pedido.

![A página do inventário no browser, um painel cinzento sobre um fundo de relva e terra: o título Inventário, o parágrafo, o rótulo Unidades a retirar com 2.5 escrito no campo e os botões Retirar flechas e Retirar tochas. Por baixo, a mensagem Pedido recusado. As unidades a retirar têm de ser um número inteiro, 1 ou mais., e as frases A01 Flecha, quantidade: 6 e A02 Tocha, quantidade: 2.](../../imagens/interface-publica-e-campos-privados-resultado.png)

A página tem os mesmos três ficheiros do laboratório anterior. O `estilos.css` não muda, o `index.html` ganha uma saída para as mensagens, e o `inventario.js` muda em todas as fases.

1. [Fase 1: O campo privado guarda a quantidade](#fase-1-o-campo-privado-guarda-a-quantidade)
2. [Fase 2: O setter recusa com um erro](#fase-2-o-setter-recusa-com-um-erro)
3. [Fase 3: O validador `static`](#fase-3-o-validador-static)
4. [Fase 4: O pedido verifica-se no método](#fase-4-o-pedido-verifica-se-no-método)
5. [Fase 5: Quem faz o pedido apanha a recusa](#fase-5-quem-faz-o-pedido-apanha-a-recusa)

## O que precisas

- O VS Code e o browser dos laboratórios anteriores. As mensagens de erro deste texto são as do Chrome e do Edge.
- A pasta `inventario-objetos`, do [laboratório anterior](02-do-objeto-literal-a-classe-laboratorio.md), com a página a funcionar. Se não a tiveres, cria-a com os ficheiros do ponto de partida [inventario-objetos](../../exemplos/javascript-orientado-a-objetos/inventario-objetos/README.md), como explica o "Como correr" do README.

## Preparar o projeto

1. Copia a pasta `inventario-objetos`, para a página do tema anterior ficar como está, e muda o nome da cópia para `inventario-protegido`. Abre a cópia no VS Code.

2. Abre o `index.html` da cópia no browser, e a consola. O que deves ver: `A01 Flecha, quantidade: 6` e `A02 Tocha, quantidade: 2`, e a consola sem erros. Se a tua página mostrar outra coisa, ou se o teu script tiver o código de algum desafio, troca o conteúdo dos três ficheiros pelo do [ponto de partida](../../exemplos/javascript-orientado-a-objetos/inventario-objetos/README.md).

## Fase 1: O campo privado guarda a quantidade

Passas a quantidade para um campo privado, que só a classe lê e muda, e dás ao resto do programa um getter para a ler. Rever: [O campo privado guarda a quantidade](../03-interface-publica-e-campos-privados.md#o-campo-privado-guarda-a-quantidade).

1. Declara o campo privado. No `inventario.js`, logo a seguir à linha `class Item {`, acrescenta:

   ```js partial
     // O # torna o campo privado: só o código de dentro da classe o lê ou o muda.
     #quantidade;

   ```

2. Põe a classe a escrever no campo privado. No `constructor`, substitui a linha `this.quantidade = quantidade;` por esta:

   ```js partial
       this.#quantidade = quantidade;
   ```

   No método `retirar`, substitui a linha `this.quantidade = this.quantidade - unidades;` por esta:

   ```js partial
         this.#quantidade = this.quantidade - unidades;
   ```

   Guarda e recarrega. O que deves ver: `A01 Flecha, quantidade: undefined` e `A02 Tocha, quantidade: undefined`. A quantidade está guardada no `#quantidade`, mas o `descrever` lê `this.quantidade`, que já não existe. Falta dar ao resto do programa uma forma de a ler.

3. Acrescenta o getter. A seguir ao `constructor`, depois da chaveta que o fecha, acrescenta:

   ```js partial

     /**
      * Getter: devolve a quantidade atual, sem a mudar.
      * @returns {number} as unidades que existem
      */
     get quantidade() {
       return this.#quantidade;
     }
   ```

   Guarda, recarrega e retira 2 flechas. O que deves ver: `A01 Flecha, quantidade: 4`, como no tema anterior. O `this.quantidade` do `descrever` e do `retirar` chama agora o getter, que devolve o `#quantidade`.

4. Experimenta escrever na quantidade a partir de fora da classe. Antes disso, prevê: ficaste com 4 flechas; quantas tens depois de `flecha.quantidade = -5`? Na consola, escreve essa linha e, a seguir, `flecha.quantidade`.

   O que deves ver: a consola repete o `-5` que escreveste, mas `flecha.quantidade` continua a dar `4`. A classe ainda não tem um setter, e a atribuição de fora não muda nada. Escreve também `flecha`: aparece `Item {#quantidade: 4, codigo: 'A01', nome: 'Flecha'}`. O campo privado está à vista porque a consola é uma ferramenta de quem procura erros.

5. Vê o que o campo privado ainda não resolve: na página, retira `2.5` flechas. O que deves ver: `A01 Flecha, quantidade: 1.5`. O `#` trava o código de fora, mas a própria classe ainda guarda qualquer valor. É disso que tratam as fases seguintes.

6. Provoca um erro de propósito: na função `mostrarItens`, muda a linha `saidaFlecha.textContent = flecha.descrever();` para `saidaFlecha.textContent = flecha.#quantidade;`. Guarda e recarrega.

   O que deves ver: as duas saídas vazias, e na consola, apontada à linha da `mostrarItens` que mudaste (a 68, com o ficheiro do ponto de partida):

   ```text
   Uncaught SyntaxError: Private field '#quantidade' must be declared in an enclosing class
   ```

   A mensagem quer dizer que o campo privado tem de estar declarado numa classe que envolva essa linha. A `mostrarItens` está fora da classe, e por isso não pode usar o `#quantidade`. É um erro de escrita: o browser recusou o script inteiro. Volta a pôr `flecha.descrever()`, guarda e recarrega.

### Paragem 1

A página funciona como no tema anterior, mas a quantidade está num campo privado, e o código de fora só a lê, pelo getter.

O início da classe `Item`, como deve estar agora. Mais abaixo, só mudou a linha do `retirar` que escreve no `#quantidade`:

```js partial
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
    this.#quantidade = quantidade;
  }

  /**
   * Getter: devolve a quantidade atual, sem a mudar.
   * @returns {number} as unidades que existem
   */
  get quantidade() {
    return this.#quantidade;
  }
```

O campo declara-se antes do `constructor`, que escreve nele, e o getter devolve-o.

## Fase 2: O setter recusa com um erro

Acrescentas um setter, que verifica cada valor antes de o guardar e recusa os impossíveis com o `throw`, e pões o `constructor` a passar por ele. Rever: [O setter recusa com um erro](../03-interface-publica-e-campos-privados.md#o-setter-recusa-com-um-erro) e [Uma construção inválida não cria nenhum item](../03-interface-publica-e-campos-privados.md#uma-construção-inválida-não-cria-nenhum-item).

1. Acrescenta o setter. A seguir ao getter, depois da chaveta que o fecha, acrescenta:

   ```js partial

     /**
      * Setter: guarda a quantidade, se for um número inteiro, 0 ou mais; senão, lança um erro.
      * @param {number} valor a nova quantidade
      */
     set quantidade(valor) {
       // O throw interrompe o setter aqui: com um valor inválido, a linha que guarda nunca corre.
       if (!Number.isInteger(valor) || valor < 0) {
         throw new Error("A quantidade tem de ser um número inteiro, 0 ou mais.");
       }
       this.#quantidade = valor;
     }
   ```

   Repara na última linha: dentro do setter, escreve-se no `#quantidade`, com o `#`. Com `this.quantidade = valor;`, o setter chamava-se a si próprio, sem parar, até o browser desistir.

2. Põe o `constructor` a passar pelo setter. No `constructor`, substitui a linha `this.#quantidade = quantidade;` por estas duas:

   ```js partial
       // Sem o #, passa pelo setter: um item com uma quantidade inválida nunca chega a existir.
       this.quantidade = quantidade;
   ```

   Guarda e recarrega. O que deves ver: a página como antes, com 6 e 2, porque as duas quantidades iniciais são válidas.

3. Experimenta a fronteira da regra na consola, pela ordem da tabela:

   | Na consola | O que deves ver |
   | --- | --- |
   | `flecha.quantidade = 10` | `10` |
   | `flecha.quantidade` | `10`: desta vez, o valor ficou guardado |
   | `flecha.quantidade = 0` | `0` |
   | `flecha.quantidade = -1` | `Uncaught Error: A quantidade tem de ser um número inteiro, 0 ou mais.` |
   | `flecha.quantidade = 2.5` | O mesmo erro |
   | `flecha.quantidade = "6"` | O mesmo erro |
   | `flecha.quantidade` | `0` |

   O 0 é aceite e o -1 é recusado: são os dois lados da fronteira da regra. Depois das três recusas, a quantidade continua a ser 0, o último valor aceite. A página ainda mostra 6, porque só muda quando a função `mostrarItens` corre. Recarrega-a, para voltares a ter as 6 flechas que ela mostra.

4. Provoca um erro de propósito: na linha da tocha, troca o `2` por `-2`, para ficar `const tocha = new Item("A02", "Tocha", -2);`. Guarda e recarrega.

   O que deves ver: as duas saídas vazias, e na consola, apontada à linha 39:

   ```text
   Uncaught Error: A quantidade tem de ser um número inteiro, 0 ou mais.
   ```

   O `new` da tocha chamou o `constructor`, o `constructor` chamou o setter, e o setter recusou o -2. A tocha nunca chegou a existir, e o script parou ali, antes de mostrar os itens. É um erro de execução. A linha da mensagem é a do `throw`, dentro do setter, mas a causa está na linha da tocha. Volta a pôr o `2`, guarda e recarrega.

### Paragem 2

A página funciona como na paragem 1. O `constructor` já escreve pelo setter, e um valor impossível é recusado com um erro. O `retirar` ainda escreve diretamente no `#quantidade`: muda na fase 4.

A classe `Item` completa, como deve estar agora:

```js partial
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
    if (!Number.isInteger(valor) || valor < 0) {
      throw new Error("A quantidade tem de ser um número inteiro, 0 ou mais.");
    }
    this.#quantidade = valor;
  }

  /**
   * Retira unidades a este item, se o pedido for possível, e devolve a quantidade que fica.
   * Um pedido impossível deixa a quantidade como estava.
   * @param {number} unidades as unidades que se querem retirar
   * @returns {number} a quantidade que fica depois do pedido
   */
  retirar(unidades) {
    if (unidades > 0 && unidades <= this.quantidade) {
      this.#quantidade = this.quantidade - unidades;
    }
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
```

O setter ficou entre o getter e o `retirar`. O JSDoc do `descrever` é o do guia do tema anterior; no teu ficheiro pode estar o que escreveste.

## Fase 3: O validador `static`

Passas a pergunta "este valor serve para quantidade?" para um método `static`, que pertence à classe, e o setter passa a usá-lo. Rever: [O validador `static`](../03-interface-publica-e-campos-privados.md#o-validador-static).

1. Vê na consola um método `static` do próprio JavaScript. Escreve, uma linha de cada vez, `Number.isInteger(4)`, `Number.isInteger(2.5)` e `Number.isInteger("4")`.

   O que deves ver: `true`, `false` e `false`. O `isInteger` chama-se com o nome `Number` antes do ponto, e não com um número: pertence ao próprio `Number`.

2. Escreve o validador da classe. A seguir ao setter, depois da chaveta que o fecha, acrescenta:

   ```js partial

     /**
      * Diz se um valor serve para quantidade de um item: um número inteiro, 0 ou mais.
      * É static: pertence à classe, e chama-se com o nome dela, como Item.quantidadeValida(4).
      * @param {number} valor o valor a verificar
      * @returns {boolean} true se o valor serve, false se não serve
      */
     static quantidadeValida(valor) {
       return Number.isInteger(valor) && valor >= 0;
     }
   ```

3. Põe o setter a usar o validador. No setter, substitui a linha `if (!Number.isInteger(valor) || valor < 0) {` por esta:

   ```js partial
       if (!Item.quantidadeValida(valor)) {
   ```

   A condição lê-se "se o valor não serve para quantidade". O comentário do `throw`, por cima, fica como está. Guarda e recarrega. O que deves ver: a página como antes, com 6 e 2.

4. Experimenta o validador na consola. Escreve, uma linha de cada vez, `Item.quantidadeValida(4)`, `Item.quantidadeValida(-1)` e `flecha.quantidadeValida(4)`.

   O que deves ver: `true`, `false` e, na terceira, `Uncaught TypeError: flecha.quantidadeValida is not a function`. O método `static` está na classe, e não em cada item, e chama-se sempre com o nome `Item` antes do ponto. Por isso, também não tem nenhum `this.quantidade` para ler: só conhece o valor que recebe.

### Paragem 3

A página funciona como na paragem 2. A regra da quantidade está escrita uma só vez, no validador, e o setter pergunta-lhe se o valor serve.

## Fase 4: O pedido verifica-se no método

Trocas o `retirar` por um com contrato, que verifica as regras do pedido e recusa com um erro, e que muda a quantidade pelo setter. Rever: [O pedido verifica-se no método](../03-interface-publica-e-campos-privados.md#o-pedido-verifica-se-no-método).

1. Substitui o método `retirar` inteiro, com o JSDoc dele, por este:

   ```js partial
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
   ```

   As duas verificações são as regras do pedido, e vêm antes de qualquer mudança.

2. Guarda e recarrega. Retira 2 flechas, e depois tenta retirar 5.

   O que deves ver: o pedido de 2 deixa `A01 Flecha, quantidade: 4`. O de 5 deixa a página igual, e a consola mostra, apontada à linha 66:

   ```text
   Uncaught Error: Não há unidades suficientes.
   ```

   O `retirar` recusou o pedido, e ninguém apanhou o erro. A função do clique parou na linha do `retirar`, antes de chamar `mostrarItens`, e a página não mostra mensagem nenhuma. É um erro de execução.

3. Experimenta o `2.5`, que o tema anterior aceitava, e o `abc`, que recusava sem dizer nada.

   O que deves ver: a quantidade igual, e na consola a mesma mensagem nos dois pedidos, `Uncaught Error: As unidades a retirar têm de ser um número inteiro, 1 ou mais.`. A consola pode juntá-las numa só linha, com um 2 à esquerda. O `2.5` não é um número inteiro, e o `abc` dá `NaN` no `Number`, que também não é.

4. Retira agora as 4 flechas que sobram, a fronteira do que é possível. O que deves ver: `A01 Flecha, quantidade: 0`. O 4 não passa do que existe, e o setter aceita o 0 que fica. Ao contrário do que acontece no jogo, o item não desaparece: fica com 0, e assim sabes o que te falta ir buscar.

### Paragem 4

A classe protege a quantidade e recusa os pedidos inválidos, mas a página ainda não diz nada: as recusas só aparecem na consola.

A classe tem agora, por esta ordem, o campo privado, o `constructor`, o getter, o setter, o validador, o `retirar` e o `descrever`. Só o setter escreve no campo privado.

## Fase 5: Quem faz o pedido apanha a recusa

Dás à página uma saída para as mensagens, e cada função de clique passa a fazer o pedido dentro de um `try`. O `catch` mostra a razão da recusa. Rever: [Quem faz o pedido apanha a recusa](../03-interface-publica-e-campos-privados.md#quem-faz-o-pedido-apanha-a-recusa).

1. Dá à página uma saída para as mensagens. No `index.html`, a seguir ao parágrafo dos dois botões, acrescenta:

   ```html
         <p>
           <output id="mensagem"></output>
         </p>
   ```

   No `inventario.js`, a seguir à linha `const botaoTocha = document.querySelector("#botao-tocha");`, acrescenta:

   ```js partial
   const saidaMensagem = document.querySelector("#mensagem");
   ```

   Guarda os dois ficheiros e recarrega. O que deves ver: a página como antes, porque a saída nova começa vazia.

2. Põe o botão das flechas a apanhar a recusa. Substitui a função `aoRetirarFlechas` inteira, com o JSDoc dela, por esta:

   ```js partial
   /**
    * Trata o clique no botão "Retirar flechas": tenta retirar as unidades do campo.
    * Não devolve nada: muda a quantidade da flecha, ou mostra porque o pedido foi recusado.
    */
   function aoRetirarFlechas() {
     const unidades = Number(campoUnidades.value);
     try {
       flecha.retirar(unidades);
       saidaMensagem.textContent = "";
     } catch (erro) {
       // O retirar recusou o pedido: o erro traz a mensagem que o throw escreveu.
       saidaMensagem.textContent = "Pedido recusado. " + erro.message;
     }
     mostrarItens();
   }
   ```

   A chamada `mostrarItens();` fica depois do `catch`, e não dentro do `try`. Assim corre nos dois casos, e a página mostra sempre as quantidades verdadeiras.

   Guarda e recarrega. Antes de experimentares, prevê: tens 6 flechas; o que acontece quando carregas duas vezes seguidas em "Retirar flechas", com `5` no campo? Experimenta.

   O que deves ver: o primeiro clique deixa 1 flecha, e a mensagem vazia. O segundo mostra `Pedido recusado. Não há unidades suficientes.`, e continuas com 1. A consola não mostra nenhum erro: o `catch` apanhou-o.

3. Põe também o botão das tochas a apanhar a recusa. Substitui a função `aoRetirarTochas` inteira, com o JSDoc dela, por esta:

   ```js partial
   /**
    * Trata o clique no botão "Retirar tochas": tenta retirar as unidades do campo.
    * Não devolve nada: muda a quantidade da tocha, ou mostra porque o pedido foi recusado.
    */
   function aoRetirarTochas() {
     const unidades = Number(campoUnidades.value);
     try {
       tocha.retirar(unidades);
       saidaMensagem.textContent = "";
     } catch (erro) {
       saidaMensagem.textContent = "Pedido recusado. " + erro.message;
     }
     mostrarItens();
   }
   ```

4. Guarda e recarrega. Faz esta sequência de pedidos, sem recarregar entre eles, e confirma a mensagem e as duas saídas depois de cada um:

   | Pedido | Escreves no campo | Carregas em | A mensagem | As flechas | As tochas |
   | --- | --- | --- | --- | --- | --- |
   | 1 | `2.5` | Retirar flechas | `Pedido recusado. As unidades a retirar têm de ser um número inteiro, 1 ou mais.` | `A01 Flecha, quantidade: 6` | `A02 Tocha, quantidade: 2` |
   | 2 | `2` | Retirar flechas | vazia | `A01 Flecha, quantidade: 4` | `A02 Tocha, quantidade: 2` |
   | 3 | `3` | Retirar tochas | `Pedido recusado. Não há unidades suficientes.` | `A01 Flecha, quantidade: 4` | `A02 Tocha, quantidade: 2` |
   | 4 | `abc` | Retirar tochas | `Pedido recusado. As unidades a retirar têm de ser um número inteiro, 1 ou mais.` | `A01 Flecha, quantidade: 4` | `A02 Tocha, quantidade: 2` |
   | 5 | `2` | Retirar tochas | vazia | `A01 Flecha, quantidade: 4` | `A02 Tocha, quantidade: 0` |

   Cada recusa diz a sua razão, e as quantidades ficam como estavam. Um pedido aceite apaga a mensagem do pedido anterior.

5. Provoca um erro de propósito: na função `aoRetirarTochas`, troca `erro.message` por `erro.mensagem`. Guarda, recarrega e tenta retirar 3 tochas.

   O que deves ver: `Pedido recusado. undefined`, e nenhuma mensagem na consola. A propriedade do erro com a mensagem chama-se `message`, em inglês, e uma propriedade que não existe dá `undefined`. É um erro de lógica. Volta a pôr `erro.message`, guarda e recarrega.

### Paragem 5

A página está completa: protege as quantidades e diz porque recusa cada pedido.

O corpo do `index.html`, como deve estar agora. O `head` não mudou:

```html
  <body>
    <main>
      <h1>Inventário</h1>
      <p>Começas com 6 flechas e 2 tochas. Escreve quantas unidades queres retirar e carrega no botão do item.</p>
      <p>
        <label for="unidades">Unidades a retirar</label>
        <input id="unidades" type="text">
      </p>
      <p>
        <button id="botao-flecha" type="button">Retirar flechas</button>
        <button id="botao-tocha" type="button">Retirar tochas</button>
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
// Cada item é um objeto da classe Item, e cada botão retira unidades a um deles.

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

// O new cria um objeto novo da classe e chama o constructor com estes três valores.
const flecha = new Item("A01", "Flecha", 6);
const tocha = new Item("A02", "Tocha", 2);

const campoUnidades = document.querySelector("#unidades");
const botaoFlecha = document.querySelector("#botao-flecha");
const botaoTocha = document.querySelector("#botao-tocha");
const saidaMensagem = document.querySelector("#mensagem");
const saidaFlecha = document.querySelector("#saida-flecha");
const saidaTocha = document.querySelector("#saida-tocha");

/**
 * Mostra na página a descrição dos dois itens, cada uma na sua saída.
 * Não devolve nada: muda o texto das duas saídas.
 */
function mostrarItens() {
  saidaFlecha.textContent = flecha.descrever();
  saidaTocha.textContent = tocha.descrever();
}

/**
 * Trata o clique no botão "Retirar flechas": tenta retirar as unidades do campo.
 * Não devolve nada: muda a quantidade da flecha, ou mostra porque o pedido foi recusado.
 */
function aoRetirarFlechas() {
  const unidades = Number(campoUnidades.value);
  try {
    flecha.retirar(unidades);
    saidaMensagem.textContent = "";
  } catch (erro) {
    // O retirar recusou o pedido: o erro traz a mensagem que o throw escreveu.
    saidaMensagem.textContent = "Pedido recusado. " + erro.message;
  }
  mostrarItens();
}

/**
 * Trata o clique no botão "Retirar tochas": tenta retirar as unidades do campo.
 * Não devolve nada: muda a quantidade da tocha, ou mostra porque o pedido foi recusado.
 */
function aoRetirarTochas() {
  const unidades = Number(campoUnidades.value);
  try {
    tocha.retirar(unidades);
    saidaMensagem.textContent = "";
  } catch (erro) {
    saidaMensagem.textContent = "Pedido recusado. " + erro.message;
  }
  mostrarItens();
}

// Cada botão recebe uma função que lê o campo e faz o pedido, e não o método: assim o this é o item.
botaoFlecha.addEventListener("click", aoRetirarFlechas);
botaoTocha.addEventListener("click", aoRetirarTochas);

// As saídas começam vazias no HTML; esta chamada mostra os dois itens ao abrir.
mostrarItens();
```

A classe protegida vem primeiro, e logo a seguir os dois itens. Por baixo, os elementos, com a saída das mensagens, e as duas funções dos cliques, cada uma com o seu `try` e o seu `catch`.

## Se alguma coisa falhar

Primeiro, as verificações de sempre: a pasta aberta é a `inventario-protegido`, os ficheiros estão guardados, a página foi recarregada e o último erro provocado está desfeito. Se não souberes onde se vê cada uma, procura no [laboratório do tema 01](01-primeira-pagina-com-javascript-laboratorio.md#se-alguma-coisa-falhar). Se não souberes em que passo ficaste, copia a classe da paragem 2 e recomeça na fase 3. O ficheiro completo, para comparares, está na paragem 5.

### A consola mostra `Uncaught SyntaxError: Private field '#quantidade' must be declared in an enclosing class`

O nome `#quantidade` está fora da classe, numa função como a `mostrarItens`, ou falta a linha que o declara, como no passo 1 da fase 1. Fora da classe, a quantidade lê-se com `flecha.quantidade`, sem o `#`.

### A consola mostra `Uncaught TypeError: Cannot set property quantidade of #<Item> which has only a getter`

Uma linha da classe escreve `this.quantidade = …`, e ainda não há setter. Na fase 1, o `constructor` e o `retirar` escrevem com o `#`, como no passo 2. Da fase 2 em diante, confirma que o setter existe e se chama `quantidade`, como o getter.

### A consola mostra `Uncaught RangeError: Maximum call stack size exceeded`

A última linha do setter não tem o `#`, e o setter chama-se a si próprio. Rever: [o erro no guia](../03-interface-publica-e-campos-privados.md#uncaught-rangeerror-maximum-call-stack-size-exceeded).

### A consola mostra `Uncaught Error: A quantidade tem de ser um número inteiro, 0 ou mais.`, ao abrir a página

Um dos `new Item` tem uma quantidade impossível, como o `-2` do passo 4 da fase 2. Confirma que a flecha tem `6` e a tocha tem `2`.

### Um pedido recusado mostra `Uncaught Error` na consola, e a página não diz nada

Depois da fase 5, isto quer dizer que a função desse botão ainda não tem o `try` e o `catch`. Confirma as duas funções dos cliques com as dos passos 2 e 3 da fase 5.

### A consola mostra `Uncaught TypeError: Cannot set properties of null (setting 'textContent')`, ao carregar num botão

O script não encontrou a saída das mensagens: o `index.html` não tem o `<output id="mensagem">` do passo 1 da fase 5, ou não foi guardado. O pedido pode ter mudado a quantidade antes do erro, mesmo que a página não o mostre.

### Todos os pedidos são recusados, mesmo o `2`

Falta o `Number` na primeira linha da função do clique. Rever: [o erro no guia](../03-interface-publica-e-campos-privados.md#todos-os-pedidos-são-recusados-mesmo-o-2).

## Desafios

1. Corrigir a contagem. Foste apanhar as flechas que ficaram espalhadas, e agora a página não bate certo com o que tens. Acrescenta um botão "Corrigir as flechas", que usa o mesmo campo e põe a flecha com essa quantidade, pelo setter. Uma quantidade impossível é recusada, com a mensagem na saída das mensagens. Testa com `10`, `-1`, `2.5` e `0`. Pista: o setter já recusa com um erro; falta apanhá-lo, como nas funções de retirar.
2. O `adicionar` com contrato. Acrescenta à classe um método `adicionar(unidades)`, com JSDoc, que soma unidades ao item e devolve a quantidade que fica. Recusa com um erro, e com uma mensagem própria, um pedido que não seja um número inteiro de 1 ou mais. Testa-o na consola nos dois itens, com `3`, `0` e `2.5`. Pista: as unidades a adicionar têm a mesma regra que as unidades a retirar, mas não há limite de cima.
3. A mensagem de um pedido aceite. Num pedido aceite, a saída das mensagens fica vazia. Muda as duas funções dos cliques para que, num pedido aceite, a mensagem diga `Pedido aceite. Flechas que ficam: 4.`, ou tochas, com a quantidade certa. Pista: o `retirar` devolve a quantidade que fica.

## Antes de terminares

- [ ] A pasta `inventario-protegido` tem o `index.html`, o `estilos.css` e o `inventario.js`, e a página abre sem erros na consola.
- [ ] Na consola, `flecha.quantidade = -1` dá `Uncaught Error`, e a quantidade fica como estava.
- [ ] A sequência do passo 4 da fase 5 dá as mensagens e as saídas da tabela.
- [ ] Sabes que tipo de erro é cada um dos que provocaste: o `#quantidade` fora da classe, a tocha com -2, o pedido de 5 sem `try` e o `erro.mensagem`.
- [ ] Sabes explicar porque é que o `constructor` passa pelo setter, e porque é que o validador é `static`.

![Rodapé](../../imagens/rodape.png)
