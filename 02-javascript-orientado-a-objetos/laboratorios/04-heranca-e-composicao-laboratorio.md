![Cabeçalho](../../imagens/cabecalho.png)

# Laboratório: Herança e composição em JavaScript

## O que vais construir

Pões os artigos da página dentro de um inventário. A classe `Inventario` cria o caderno e a pasta, recusa um código repetido, encontra cada artigo pelo código e passa-lhe os pedidos. No fim, a página tem um campo para o código do artigo e um só botão. Diz porque recusou um pedido, quer a recusa venha do inventário, quer do artigo.

![A página do inventário no browser: o título Inventário da sala, o parágrafo, o rótulo Código do artigo com A07 escrito no campo, o rótulo Unidades a retirar com 1 escrito no campo, o botão Retirar e, por baixo, a mensagem Pedido recusado. Não existe nenhum artigo com o código A07., e as frases A01 Caderno, quantidade: 6 e A02 Pasta, quantidade: 2.](../../imagens/heranca-e-composicao-resultado.png)

A pasta `inventario-composicao` fica com os três ficheiros do tema anterior, e só o `estilos.css` não muda. A herança treina-la na ficha; aqui, vês porque o inventário não a usa.

```text
inventario-composicao/
├── index.html
├── estilos.css
└── inventario.js
```

1. [Fase 1: Um inventário não é um artigo](#fase-1-um-inventário-não-é-um-artigo)
2. [Fase 2: O inventário guarda os artigos num campo privado](#fase-2-o-inventário-guarda-os-artigos-num-campo-privado)
3. [Fase 3: O inventário encontra o artigo e passa-lhe o pedido](#fase-3-o-inventário-encontra-o-artigo-e-passa-lhe-o-pedido)
4. [Fase 4: Quem está de fora pede pelo código](#fase-4-quem-está-de-fora-pede-pelo-código)

## O que precisas

- O VS Code e o browser de sempre. As mensagens de erro citadas aqui são as do Chrome e do Edge.
- A pasta `inventario-protegido`, do [laboratório do tema anterior](03-interface-publica-e-campos-privados-laboratorio.md), com a página a funcionar. Se não a tiveres, usa o ponto de partida [inventario-protegido](../../exemplos/javascript-orientado-a-objetos/inventario-protegido/README.md), como diz o passo 1 de [Preparar o projeto](#preparar-o-projeto).

## Preparar o projeto

1. Copia a página do tema anterior, para a deixares intacta. Na janela de ficheiros do computador, copia a pasta `inventario-protegido` e cola-a na mesma pasta onde ela está. A cópia aparece com outro nome: muda-o para `inventario-composicao`, sem espaços nem acentos. Se não tiveres a pasta `inventario-protegido`, cria a pasta `inventario-composicao` e abre-a no VS Code, no menu `File`, com `Open Folder...`. Cria lá dentro os três ficheiros do [ponto de partida](../../exemplos/javascript-orientado-a-objetos/inventario-protegido/README.md), com o conteúdo de cada um, como diz o "Como correr" do README.

2. Abre a pasta no VS Code. No menu `File`, escolhe `Open Folder...` e seleciona a pasta `inventario-composicao`. No `Explorer` aparece o nome da pasta, em maiúsculas, com os três ficheiros por baixo.

3. Confirma primeiro que a página funciona. Abre o `index.html` com duplo clique, na janela de ficheiros, e a consola do browser. Devem aparecer `A01 Caderno, quantidade: 6` e `A02 Pasta, quantidade: 2`, sem erros na consola. Escreve `2.5` no campo e carrega em "Retirar do caderno": aparece `Pedido recusado. As unidades a retirar têm de ser um número inteiro, 1 ou mais.`. Compara também o teu `inventario.js` com o do ponto de partida. A classe `Artigo` tem o campo privado, o getter, o setter, o validador `quantidadeValida`, o `retirar` e o `descrever`. Há duas funções de clique, cada uma com o seu `try`. Se o teu tiver mais, como um desafio do laboratório anterior, usa nos três ficheiros o conteúdo do ponto de partida. Se o JSDoc do teu `descrever` tiver outro número de linhas, as linhas das mensagens de erro deste laboratório mudam na mesma diferença.

## Fase 1: Um inventário não é um artigo

Experimentas pôr o inventário a herdar do artigo e vês, na consola, o que essa herança faz. No fim, a experiência sai do ficheiro. Rever: [Um inventário não é um artigo](../04-heranca-e-composicao.md#um-inventário-não-é-um-artigo).

1. No `inventario.js`, a seguir à chaveta `}` sozinha que fecha a classe `Artigo`, e antes do comentário que começa por `// O new cria`, acrescenta:

   ```js partial
   // Experiência: um inventário que herda do artigo.
   class Inventario extends Artigo {}
   ```

   Guarda e recarrega. O que deves ver: a página como antes, sem erros na consola. Escrever a classe não cria nenhum objeto.

2. Antes de experimentares, prevê: o `new Inventario()` cria um inventário? Na consola, escreve `new Inventario()` e carrega em Enter.

   O que deves ver: `Uncaught Error: A quantidade tem de ser um número inteiro, 0 ou mais.`. O `Inventario` recebeu o `constructor` do `Artigo`, e sem valores o setter recusou a quantidade `undefined`. Para o JavaScript, um inventário precisa de uma quantidade, como um artigo.

3. Na consola, escreve uma linha de cada vez, com Enter: `const sala = new Inventario("I01", "Inventário da sala", 0)`, depois `sala` e, por fim, `sala.retirar(2)`.

   O que deves ver: `undefined`, depois `Inventario {#quantidade: 0, codigo: 'I01', nome: 'Inventário da sala'}` e, por fim, `Uncaught Error: Não há unidades suficientes.`. Com três valores, o inventário é criado, mas é um artigo com 0 unidades, e o `retirar(2)` tenta tirar 2 unidades ao próprio inventário.

4. Apaga as duas linhas que acrescentaste no passo 1, guarda e recarrega. A página volta a ser a do início. Na consola, `Inventario` dá `Uncaught ReferenceError: Inventario is not defined`, porque a classe já não existe.

### Paragem 1

A página está como no início, e o `inventario.js` também: é o do ponto de partida.

Pensa antes de continuares: o que tinha o inventário da experiência que um inventário não deve ter, e o que lhe faltava? A resposta: tinha um código, um nome, uma quantidade e o `retirar(unidades)`, que são de um artigo. Faltava-lhe o que um inventário faz, guardar os artigos e encontrá-los pelo código. A relação certa é "tem", e é essa que a fase seguinte escreve.

## Fase 2: O inventário guarda os artigos num campo privado

Escreves a classe `Inventario`, que guarda os artigos num array privado e os cria no método `registar`, sem deixar repetir um código. Rever: [O inventário guarda os artigos num campo privado](../04-heranca-e-composicao.md#o-inventário-guarda-os-artigos-num-campo-privado).

1. Escreve a primeira versão da classe. No sítio onde estava a experiência, a seguir à chaveta que fecha a classe `Artigo`, deixa uma linha em branco e acrescenta:

   ```js partial
   /**
    * O inventário da sala: cria, guarda e controla os seus artigos.
    * Garante a regra que nenhum artigo garante sozinho: não há dois artigos com o mesmo código.
    * Os pedidos sobre um artigo passam para esse artigo, que continua a proteger a sua quantidade.
    */
   class Inventario {
     // Os artigos ficam num array privado: só o inventário lhes chega.
     #artigos;

     /**
      * Cria um inventário vazio, ainda sem artigos.
      */
     constructor() {
       this.#artigos = [];
     }
   }
   ```

   Guarda e recarrega. A página não muda, porque ainda ninguém usa a classe nova. Na consola, `new Inventario()` dá `Inventario {#artigos: Array(0)}`: um inventário com o array privado, ainda vazio.

2. Acrescenta o método que cria os artigos. Na classe `Inventario`, a seguir ao `constructor`, depois da chaveta que o fecha, acrescenta:

   ```js partial

     /**
      * Cria um artigo novo e guarda-o no inventário. Não devolve nada.
      * Lança um erro, sem mudar nada, se a quantidade for inválida (quem a recusa é o setter do artigo).
      * @param {string} codigo o código do artigo novo, como "A01"
      * @param {string} nome o nome do artigo novo, como "Caderno"
      * @param {number} quantidade as unidades com que o artigo começa
      */
     registar(codigo, nome, quantidade) {
       // É o inventário que cria o artigo: o artigo nasce dentro dele.
       const novo = new Artigo(codigo, nome, quantidade);
       this.#artigos.push(novo);
     }
   ```

   O `push` junta o artigo novo no fim do array: é o `append` do Python. Guarda e recarrega. A página continua igual, porque o `registar` ainda não é chamado.

3. Cria o inventário com os dois artigos. A seguir à linha `const pasta = new Artigo("A02", "Pasta", 2);`, deixa uma linha em branco e acrescenta:

   ```js partial
   // O inventário nasce vazio, e os dois artigos nascem dentro dele.
   const inventario = new Inventario();
   inventario.registar("A01", "Caderno", 6);
   inventario.registar("A02", "Pasta", 2);
   ```

   Guarda e recarrega. Por agora, a página continua a usar o `caderno` e a `pasta` de fora do inventário, e o inventário tem os seus. Na fase 4, a página passa a usar os do inventário, e esses dois nomes saem.

   Antes de experimentares, prevê: o inventário aceita um segundo artigo com o código A01? Na consola, escreve `inventario.registar("A01", "Cola", 3)` e depois `inventario`.

   O que deves ver: `undefined`, que quer dizer que o registo foi aceite, e depois `Inventario {#artigos: Array(3)}`. O inventário ficou com dois artigos com o código A01, porque o `registar` ainda não verifica nada.

4. Põe o `registar` a recusar um código repetido. Substitui o método `registar` inteiro, com o JSDoc dele, por este:

   ```js partial
     /**
      * Cria um artigo novo e guarda-o no inventário. Não devolve nada.
      * Lança um erro, sem mudar nada, se já existir um artigo com este código,
      * ou se a quantidade for inválida (quem a recusa é o setter do artigo).
      * @param {string} codigo o código do artigo novo, como "A01"
      * @param {string} nome o nome do artigo novo, como "Caderno"
      * @param {number} quantidade as unidades com que o artigo começa
      */
     registar(codigo, nome, quantidade) {
       for (const artigo of this.#artigos) {
         if (artigo.codigo === codigo) {
           throw new Error("Já existe um artigo com o código " + codigo + ".");
         }
       }
       // É o inventário que cria o artigo: o artigo nasce dentro dele.
       const novo = new Artigo(codigo, nome, quantidade);
       this.#artigos.push(novo);
     }
   ```

   Guarda e recarrega, para o inventário voltar a ter só os dois artigos. Na consola, escreve cada linha da tabela, pela ordem, com Enter:

   | Na consola | O que deves ver |
   | --- | --- |
   | `inventario.registar("A01", "Cola", 3)` | `Uncaught Error: Já existe um artigo com o código A01.` |
   | `inventario.registar("A03", "Régua", -1)` | `Uncaught Error: A quantidade tem de ser um número inteiro, 0 ou mais.` |
   | `inventario.registar("A03", "Régua", 10)` | `undefined` |
   | `inventario` | `Inventario {#artigos: Array(3)}` |

   O código repetido é recusado pelo inventário, e a quantidade -1 pelo setter do artigo. A régua com 10 unidades é aceite, e o inventário fica com três artigos.

5. Provoca um erro de propósito: no `constructor` do inventário, apaga a linha `this.#artigos = [];`. Guarda e recarrega.

   O que deves ver: as duas saídas vazias, e na consola, apontada à linha 106:

   ```text
   Uncaught TypeError: this[#artigos] is not iterable
   ```

   A mensagem quer dizer que o `#artigos` não é uma coisa que o `for...of` consiga percorrer (iterable, em inglês). Sem essa linha, o campo fica `undefined`, e o primeiro `registar` do script falha logo no `for...of`. É um erro de execução: o script começou a correr e parou no registo do caderno, antes de mostrar os artigos. Volta a pôr a linha, guarda e recarrega.

### Paragem 2

A página funciona como no início. O script tem também um inventário, com o caderno A01 e a pasta A02, que recusa um código repetido, mas a página ainda não o usa.

A classe `Inventario`, como deve estar agora:

```js partial
/**
 * O inventário da sala: cria, guarda e controla os seus artigos.
 * Garante a regra que nenhum artigo garante sozinho: não há dois artigos com o mesmo código.
 * Os pedidos sobre um artigo passam para esse artigo, que continua a proteger a sua quantidade.
 */
class Inventario {
  // Os artigos ficam num array privado: só o inventário lhes chega.
  #artigos;

  /**
   * Cria um inventário vazio, ainda sem artigos.
   */
  constructor() {
    this.#artigos = [];
  }

  /**
   * Cria um artigo novo e guarda-o no inventário. Não devolve nada.
   * Lança um erro, sem mudar nada, se já existir um artigo com este código,
   * ou se a quantidade for inválida (quem a recusa é o setter do artigo).
   * @param {string} codigo o código do artigo novo, como "A01"
   * @param {string} nome o nome do artigo novo, como "Caderno"
   * @param {number} quantidade as unidades com que o artigo começa
   */
  registar(codigo, nome, quantidade) {
    for (const artigo of this.#artigos) {
      if (artigo.codigo === codigo) {
        throw new Error("Já existe um artigo com o código " + codigo + ".");
      }
    }
    // É o inventário que cria o artigo: o artigo nasce dentro dele.
    const novo = new Artigo(codigo, nome, quantidade);
    this.#artigos.push(novo);
  }
}
```

O array privado nasce vazio no `constructor`, e só o `registar` lhe junta artigos, depois de confirmar que o código está livre. Por baixo da linha da pasta, o script cria o inventário e regista os dois artigos, como no passo 3.

Pensa antes de continuares: porque é que é o inventário que recusa o código repetido, e não o setter do artigo? A resposta: um artigo só conhece os seus dados e não sabe que outros artigos existem. Só o inventário conhece todos os códigos, e por isso só ele pode garantir que não se repetem.

## Fase 3: O inventário encontra o artigo e passa-lhe o pedido

Acrescentas o método privado `#procurar`, que encontra um artigo pelo código, e dois métodos que passam os pedidos ao artigo encontrado. Rever: [O inventário encontra o artigo e passa-lhe o pedido](../04-heranca-e-composicao.md#o-inventário-encontra-o-artigo-e-passa-lhe-o-pedido).

1. Acrescenta o método privado. Na classe `Inventario`, a seguir ao `registar`, depois da chaveta que o fecha, acrescenta:

   ```js partial

     /**
      * Método privado: devolve o artigo com este código.
      * Lança um erro se não houver nenhum artigo com este código.
      * @param {string} codigo o código do artigo, como "A01"
      * @returns {Artigo} o artigo guardado com esse código
      */
     #procurar(codigo) {
       for (const artigo of this.#artigos) {
         if (artigo.codigo === codigo) {
           return artigo;
         }
       }
       // Só se chega aqui quando nenhuma volta encontrou o código.
       throw new Error("Não existe nenhum artigo com o código " + codigo + ".");
     }
   ```

   Guarda e recarrega. O que deves ver: a página como antes, porque ninguém chama ainda o `#procurar`. Na consola, `inventario.procurar("A01")` dá `Uncaught TypeError: inventario.procurar is not a function`: o método chama-se `#procurar` e é privado.

2. Acrescenta os dois métodos que passam os pedidos. A seguir ao `#procurar`, depois da chaveta que o fecha, acrescenta:

   ```js partial

     /**
      * Passa um pedido de retirada ao artigo com este código e devolve a quantidade que fica.
      * Lança um erro, sem mudar nada, se o código não existir ou se o artigo recusar o pedido.
      * @param {string} codigo o código do artigo, como "A01"
      * @param {number} unidades as unidades que se querem retirar
      * @returns {number} a quantidade que fica no artigo
      */
     retirar(codigo, unidades) {
       const artigo = this.#procurar(codigo);
       return artigo.retirar(unidades);
     }

     /**
      * Devolve o texto que descreve o artigo com este código.
      * Lança um erro se o código não existir.
      * @param {string} codigo o código do artigo, como "A01"
      * @returns {string} o texto do artigo, como "A01 Caderno, quantidade: 6"
      */
     descreverArtigo(codigo) {
       const artigo = this.#procurar(codigo);
       return artigo.descrever();
     }
   ```

   Guarda e recarrega. Na consola, experimenta as linhas da tabela, uma de cada vez e por esta ordem:

   | Na consola | O que deves ver |
   | --- | --- |
   | `inventario.retirar("A01", 2)` | `4` |
   | `inventario.descreverArtigo("A01")` | `'A01 Caderno, quantidade: 4'` |
   | `inventario.retirar("A07", 1)` | `Uncaught Error: Não existe nenhum artigo com o código A07.` |
   | `inventario.retirar("A02", 5)` | `Uncaught Error: Não há unidades suficientes.` |

   O A07 é recusado pelo `#procurar` do inventário, e o pedido de 5 pelo `retirar` do artigo. A página continua a mostrar o caderno com 6, porque mostra o `caderno` de fora do inventário. São dois objetos diferentes com o código A01, e a fase 4 acaba com isso.

3. Provoca um erro de propósito: no `retirar` do inventário, tira o `this.` antes do `#procurar`, para a linha ficar `const artigo = #procurar(codigo);`. Guarda e recarrega.

   O que deves ver: as duas saídas vazias, e na consola, apontada à linha 141:

   ```text
   Uncaught SyntaxError: Unexpected identifier '#procurar'
   ```

   A mensagem quer dizer que o browser encontrou um nome que não esperava naquele sítio, o `#procurar`. Um método privado chama-se sempre sobre o objeto, com o `this.` antes. É um erro de escrita: o browser recusou o script inteiro antes de correr a primeira linha. Volta a pôr o `this.`, guarda e recarrega.

### Paragem 3

A classe `Inventario` está completa, mas a página ainda não a usa.

A classe `Inventario` completa, como deve estar agora:

```js partial
/**
 * O inventário da sala: cria, guarda e controla os seus artigos.
 * Garante a regra que nenhum artigo garante sozinho: não há dois artigos com o mesmo código.
 * Os pedidos sobre um artigo passam para esse artigo, que continua a proteger a sua quantidade.
 */
class Inventario {
  // Os artigos ficam num array privado: só o inventário lhes chega.
  #artigos;

  /**
   * Cria um inventário vazio, ainda sem artigos.
   */
  constructor() {
    this.#artigos = [];
  }

  /**
   * Cria um artigo novo e guarda-o no inventário. Não devolve nada.
   * Lança um erro, sem mudar nada, se já existir um artigo com este código,
   * ou se a quantidade for inválida (quem a recusa é o setter do artigo).
   * @param {string} codigo o código do artigo novo, como "A01"
   * @param {string} nome o nome do artigo novo, como "Caderno"
   * @param {number} quantidade as unidades com que o artigo começa
   */
  registar(codigo, nome, quantidade) {
    for (const artigo of this.#artigos) {
      if (artigo.codigo === codigo) {
        throw new Error("Já existe um artigo com o código " + codigo + ".");
      }
    }
    // É o inventário que cria o artigo: o artigo nasce dentro dele.
    const novo = new Artigo(codigo, nome, quantidade);
    this.#artigos.push(novo);
  }

  /**
   * Método privado: devolve o artigo com este código.
   * Lança um erro se não houver nenhum artigo com este código.
   * @param {string} codigo o código do artigo, como "A01"
   * @returns {Artigo} o artigo guardado com esse código
   */
  #procurar(codigo) {
    for (const artigo of this.#artigos) {
      if (artigo.codigo === codigo) {
        return artigo;
      }
    }
    // Só se chega aqui quando nenhuma volta encontrou o código.
    throw new Error("Não existe nenhum artigo com o código " + codigo + ".");
  }

  /**
   * Passa um pedido de retirada ao artigo com este código e devolve a quantidade que fica.
   * Lança um erro, sem mudar nada, se o código não existir ou se o artigo recusar o pedido.
   * @param {string} codigo o código do artigo, como "A01"
   * @param {number} unidades as unidades que se querem retirar
   * @returns {number} a quantidade que fica no artigo
   */
  retirar(codigo, unidades) {
    const artigo = this.#procurar(codigo);
    return artigo.retirar(unidades);
  }

  /**
   * Devolve o texto que descreve o artigo com este código.
   * Lança um erro se o código não existir.
   * @param {string} codigo o código do artigo, como "A01"
   * @returns {string} o texto do artigo, como "A01 Caderno, quantidade: 6"
   */
  descreverArtigo(codigo) {
    const artigo = this.#procurar(codigo);
    return artigo.descrever();
  }
}
```

O `registar` cria os artigos, o `#procurar` encontra-os, e o `retirar` e o `descreverArtigo` passam-lhes os pedidos. Só o `registar` e o `#procurar` mexem no array privado.

Pensa antes de continuares: o `retirar` do inventário não verifica as unidades. Um pedido de 2.5 unidades ao A01 é aceite? A resposta: não. O inventário passa o pedido ao artigo, e o `retirar` do artigo recusa-o com a mensagem das unidades. A regra está escrita uma só vez, no artigo.

## Fase 4: Quem está de fora pede pelo código

Pões a página a falar só com o inventário, primeiro com os dois botões e depois com um campo para o código e um só botão. Rever: [Quem está de fora pede pelo código](../04-heranca-e-composicao.md#quem-está-de-fora-pede-pelo-código).

1. Põe a página a pedir ao inventário. Na função `aoCarregarNoCaderno`, substitui a linha `caderno.retirar(unidades);` por esta:

   ```js partial
       inventario.retirar("A01", unidades);
   ```

   Na função `aoCarregarNaPasta`, substitui a linha `pasta.retirar(unidades);` por esta:

   ```js partial
       inventario.retirar("A02", unidades);
   ```

   Na função `mostrarArtigos`, substitui as duas linhas que estão dentro dela por estas:

   ```js partial
     saidaCaderno.textContent = inventario.descreverArtigo("A01");
     saidaPasta.textContent = inventario.descreverArtigo("A02");
   ```

   Guarda e recarrega. Faz um pedido de `2` ao caderno, e depois um de `3` à pasta. O que deves ver: o caderno com 4, e depois `Pedido recusado. Não há unidades suficientes.`, com a pasta igual. A página já mostra e muda os artigos do inventário.

2. Tira os nomes soltos. Apaga estas três linhas, que criam o caderno e a pasta de fora do inventário, e a linha em branco por baixo delas:

   ```js partial
   // O new cria um objeto novo da classe e chama o constructor com estes três valores.
   const caderno = new Artigo("A01", "Caderno", 6);
   const pasta = new Artigo("A02", "Pasta", 2);
   ```

   Guarda e recarrega. O que deves ver: a página como antes. Na consola, `caderno` dá `Uncaught ReferenceError: caderno is not defined`. Os artigos só existem dentro do inventário.

3. Muda a página para um só botão. No `index.html`, substitui o parágrafo de texto, por baixo do título, por este:

   ```html
         <p>O caderno A01 começa com 6 unidades, e a pasta A02 com 2. Escreve o código do artigo e quantas unidades queres retirar, e carrega em Retirar.</p>
   ```

   A seguir a esse parágrafo, antes do parágrafo do campo das unidades, acrescenta o campo do código:

   ```html
         <p>
           <label for="codigo">Código do artigo</label>
           <input id="codigo" type="text">
         </p>
   ```

   Substitui o parágrafo dos dois botões por este, só com um:

   ```html
         <p>
           <button id="botao-retirar" type="button">Retirar</button>
         </p>
   ```

   Guarda o `index.html`. Se recarregares agora, as saídas ficam vazias e a consola mostra `Uncaught TypeError: Cannot read properties of null (reading 'addEventListener')`, apontada à linha 210. O script ainda procura o botão do caderno, que já não existe. O passo seguinte acerta o script.

4. Acerta o script ao `index.html`. No `inventario.js`, faz estas cinco mudanças, e só depois recarrega:

   1. A segunda linha do ficheiro, o comentário do topo, passa a dizer: `// O inventário cria e guarda os artigos, e o botão pede-lhe que retire unidades pelo código.`.
   2. Antes da linha `const campoUnidades = document.querySelector("#unidades");`, acrescenta a do campo do código:

      ```js partial
      const campoCodigo = document.querySelector("#codigo");
      ```

   3. Troca as duas linhas dos botões, `const botaoCaderno` e `const botaoPasta`, por esta, a do botão novo:

      ```js partial
      const botaoRetirar = document.querySelector("#botao-retirar");
      ```

   4. Substitui as duas funções de clique, `aoCarregarNoCaderno` e `aoCarregarNaPasta`, cada uma com o seu JSDoc, por esta, que serve todos os artigos:

      ```js partial
      /**
       * Trata o clique no botão: pede ao inventário que retire as unidades ao artigo do código escrito.
       * Não devolve nada: muda a quantidade desse artigo, ou mostra porque o pedido foi recusado.
       */
      function aoCarregarEmRetirar() {
        const codigo = campoCodigo.value;
        const unidades = Number(campoUnidades.value);
        try {
          inventario.retirar(codigo, unidades);
          saidaMensagem.textContent = "";
        } catch (erro) {
          // A recusa pode vir do inventário (o código) ou do artigo (as unidades).
          saidaMensagem.textContent = "Pedido recusado. " + erro.message;
        }
        mostrarArtigos();
      }
      ```

   5. Substitui o comentário que começa por `// Cada botão recebe uma função` e as duas linhas do `addEventListener` por esta:

      ```js partial
      botaoRetirar.addEventListener("click", aoCarregarEmRetirar);
      ```

   Guarda e recarrega. O que deves ver: a página com os dois campos, o botão Retirar, o caderno com 6 e a pasta com 2, e a consola sem erros.

5. Faz os pedidos da tabela, por esta ordem e sem recarregar, e confirma depois de cada um a mensagem e as duas saídas:

   | Pedido | Código | Unidades | A mensagem | O caderno | A pasta |
   | --- | --- | --- | --- | --- | --- |
   | 1 | `A01` | `2` | vazia | `A01 Caderno, quantidade: 4` | `A02 Pasta, quantidade: 2` |
   | 2 | `A07` | `1` | `Pedido recusado. Não existe nenhum artigo com o código A07.` | `A01 Caderno, quantidade: 4` | `A02 Pasta, quantidade: 2` |
   | 3 | `A02` | `3` | `Pedido recusado. Não há unidades suficientes.` | `A01 Caderno, quantidade: 4` | `A02 Pasta, quantidade: 2` |
   | 4 | `A02` | `abc` | `Pedido recusado. As unidades a retirar têm de ser um número inteiro, 1 ou mais.` | `A01 Caderno, quantidade: 4` | `A02 Pasta, quantidade: 2` |
   | 5 | `A02` | `2` | vazia | `A01 Caderno, quantidade: 4` | `A02 Pasta, quantidade: 0` |
   | 6 | `a01` | `1` | `Pedido recusado. Não existe nenhum artigo com o código a01.` | `A01 Caderno, quantidade: 4` | `A02 Pasta, quantidade: 0` |

   O pedido 2 é recusado pelo inventário, e os pedidos 3 e 4 pelo artigo. O pedido 6 também é recusado pelo inventário: o `===` compara os códigos letra a letra, e `a01` não é `A01`.

### Paragem 4

A página está completa: só fala com o inventário, e um só botão serve todos os artigos.

O `index.html` completo, para conferires o teu:

```html
<!doctype html>
<html lang="pt-PT">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Inventário da sala</title>
    <link rel="stylesheet" href="estilos.css">
    <script src="inventario.js" defer></script>
  </head>
  <body>
    <main>
      <h1>Inventário da sala</h1>
      <p>O caderno A01 começa com 6 unidades, e a pasta A02 com 2. Escreve o código do artigo e quantas unidades queres retirar, e carrega em Retirar.</p>
      <p>
        <label for="codigo">Código do artigo</label>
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
        <output id="saida-caderno"></output>
      </p>
      <p>
        <output id="saida-pasta"></output>
      </p>
    </main>
  </body>
</html>
```

O ficheiro `inventario.js` completo:

```js
// inventario.js: o comportamento da página do inventário.
// O inventário cria e guarda os artigos, e o botão pede-lhe que retire unidades pelo código.

/**
 * Um artigo do inventário da sala: um material com código, nome e quantidade.
 */
class Artigo {
  // O # torna o campo privado: só o código de dentro da classe o lê ou o muda.
  #quantidade;

  /**
   * Cria um artigo com os três dados que recebe.
   * @param {string} codigo o código do artigo, como "A01"
   * @param {string} nome o nome do artigo, como "Caderno"
   * @param {number} quantidade as unidades que existem
   */
  constructor(codigo, nome, quantidade) {
    this.codigo = codigo;
    this.nome = nome;
    // Sem o #, passa pelo setter: um artigo com uma quantidade inválida nunca chega a existir.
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
    // O throw para o setter aqui: com um valor inválido, a linha que guarda nunca corre.
    if (!Artigo.quantidadeValida(valor)) {
      throw new Error("A quantidade tem de ser um número inteiro, 0 ou mais.");
    }
    this.#quantidade = valor;
  }

  /**
   * Diz se um valor serve para quantidade de um artigo: um número inteiro, 0 ou mais.
   * É static: pertence à classe, e chama-se com o nome dela, como Artigo.quantidadeValida(4).
   * @param {number} valor o valor a verificar
   * @returns {boolean} true se o valor serve, false se não serve
   */
  static quantidadeValida(valor) {
    return Number.isInteger(valor) && valor >= 0;
  }

  /**
   * Retira unidades a este artigo e devolve a quantidade que fica.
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
    // A quantidade muda pelo setter, que guarda a invariante.
    this.quantidade = this.quantidade - unidades;
    return this.quantidade;
  }

  /**
   * Devolve o texto que descreve este artigo, com o código, o nome e a quantidade.
   * @returns {string} o texto do artigo, como "A01 Caderno, quantidade: 6"
   */
  descrever() {
    return this.codigo + " " + this.nome + ", quantidade: " + this.quantidade;
  }
}

/**
 * O inventário da sala: cria, guarda e controla os seus artigos.
 * Garante a regra que nenhum artigo garante sozinho: não há dois artigos com o mesmo código.
 * Os pedidos sobre um artigo passam para esse artigo, que continua a proteger a sua quantidade.
 */
class Inventario {
  // Os artigos ficam num array privado: só o inventário lhes chega.
  #artigos;

  /**
   * Cria um inventário vazio, ainda sem artigos.
   */
  constructor() {
    this.#artigos = [];
  }

  /**
   * Cria um artigo novo e guarda-o no inventário. Não devolve nada.
   * Lança um erro, sem mudar nada, se já existir um artigo com este código,
   * ou se a quantidade for inválida (quem a recusa é o setter do artigo).
   * @param {string} codigo o código do artigo novo, como "A01"
   * @param {string} nome o nome do artigo novo, como "Caderno"
   * @param {number} quantidade as unidades com que o artigo começa
   */
  registar(codigo, nome, quantidade) {
    for (const artigo of this.#artigos) {
      if (artigo.codigo === codigo) {
        throw new Error("Já existe um artigo com o código " + codigo + ".");
      }
    }
    // É o inventário que cria o artigo: o artigo nasce dentro dele.
    const novo = new Artigo(codigo, nome, quantidade);
    this.#artigos.push(novo);
  }

  /**
   * Método privado: devolve o artigo com este código.
   * Lança um erro se não houver nenhum artigo com este código.
   * @param {string} codigo o código do artigo, como "A01"
   * @returns {Artigo} o artigo guardado com esse código
   */
  #procurar(codigo) {
    for (const artigo of this.#artigos) {
      if (artigo.codigo === codigo) {
        return artigo;
      }
    }
    // Só se chega aqui quando nenhuma volta encontrou o código.
    throw new Error("Não existe nenhum artigo com o código " + codigo + ".");
  }

  /**
   * Passa um pedido de retirada ao artigo com este código e devolve a quantidade que fica.
   * Lança um erro, sem mudar nada, se o código não existir ou se o artigo recusar o pedido.
   * @param {string} codigo o código do artigo, como "A01"
   * @param {number} unidades as unidades que se querem retirar
   * @returns {number} a quantidade que fica no artigo
   */
  retirar(codigo, unidades) {
    const artigo = this.#procurar(codigo);
    return artigo.retirar(unidades);
  }

  /**
   * Devolve o texto que descreve o artigo com este código.
   * Lança um erro se o código não existir.
   * @param {string} codigo o código do artigo, como "A01"
   * @returns {string} o texto do artigo, como "A01 Caderno, quantidade: 6"
   */
  descreverArtigo(codigo) {
    const artigo = this.#procurar(codigo);
    return artigo.descrever();
  }
}

// O inventário nasce vazio, e os dois artigos nascem dentro dele.
const inventario = new Inventario();
inventario.registar("A01", "Caderno", 6);
inventario.registar("A02", "Pasta", 2);

const campoCodigo = document.querySelector("#codigo");
const campoUnidades = document.querySelector("#unidades");
const botaoRetirar = document.querySelector("#botao-retirar");
const saidaMensagem = document.querySelector("#mensagem");
const saidaCaderno = document.querySelector("#saida-caderno");
const saidaPasta = document.querySelector("#saida-pasta");

/**
 * Mostra na página a descrição dos dois artigos, cada uma na sua saída.
 * Não devolve nada: muda o texto das duas saídas.
 */
function mostrarArtigos() {
  saidaCaderno.textContent = inventario.descreverArtigo("A01");
  saidaPasta.textContent = inventario.descreverArtigo("A02");
}

/**
 * Trata o clique no botão: pede ao inventário que retire as unidades ao artigo do código escrito.
 * Não devolve nada: muda a quantidade desse artigo, ou mostra porque o pedido foi recusado.
 */
function aoCarregarEmRetirar() {
  const codigo = campoCodigo.value;
  const unidades = Number(campoUnidades.value);
  try {
    inventario.retirar(codigo, unidades);
    saidaMensagem.textContent = "";
  } catch (erro) {
    // A recusa pode vir do inventário (o código) ou do artigo (as unidades).
    saidaMensagem.textContent = "Pedido recusado. " + erro.message;
  }
  mostrarArtigos();
}

botaoRetirar.addEventListener("click", aoCarregarEmRetirar);

// As saídas começam vazias no HTML; esta chamada mostra os dois artigos ao abrir.
mostrarArtigos();
```

A classe `Artigo` não mudou desde o tema anterior, e a classe `Inventario` vem logo a seguir. Por baixo, o inventário nasce com os dois artigos, e a página encontra os seus elementos e pede tudo ao inventário, numa só função de clique.

Pensa antes de terminares: para a página poder retirar unidades a um terceiro artigo, a régua A03, o que tens de mudar? A resposta: basta registá-la, com `inventario.registar("A03", "Régua", 10);` por baixo das outras duas. O botão e a função de clique servem qualquer código. Para a régua aparecer na página, faltavam uma saída no `index.html`, o `const` que a encontra e uma linha na `mostrarArtigos`.

## Se alguma coisa falhar

1. A barra lateral do VS Code mostra `INVENTARIO-COMPOSICAO`? Se não, abre a pasta certa como no passo 2 de [Preparar o projeto](#preparar-o-projeto).
2. Guardaste os ficheiros? Um separador com uma bola no lugar da cruz quer dizer que esse ficheiro ainda não foi guardado.
3. Recarregaste a página, na janela do browser? O endereço do separador tem de acabar em `inventario-composicao/index.html`, e não na página do tema anterior.
4. Há erros na consola? Procura a mensagem vermelha nos sintomas de baixo.
5. Desfizeste o último erro provocado? Os passos seguintes contam com os ficheiros sem o erro. Se te perderes, copia a última classe ou o último ficheiro completo e refaz os passos a partir daí.

### A consola mostra `Uncaught TypeError: Cannot read properties of null (reading 'addEventListener')`, ao abrir a página

Na fase 4, o script procura um elemento que o `index.html` não tem. Ou mudaste o `index.html` e falta o passo 4, ou um `id` está escrito de maneira diferente nos dois ficheiros. Confirma que os `id` do `index.html` são `codigo`, `unidades`, `botao-retirar`, `mensagem`, `saida-caderno` e `saida-pasta`, como os do script.

### A consola mostra `Uncaught TypeError: this[#artigos] is not iterable`, ao abrir a página

Falta, no `constructor` do inventário, a linha `this.#artigos = [];`, como no passo 5 da fase 2.

### A consola mostra `Uncaught SyntaxError: Unexpected identifier '#procurar'`

Uma chamada ao `#procurar` não tem o `this.` antes, como no passo 3 da fase 3. Escreve `this.#procurar(codigo)`.

### A consola mostra `Uncaught ReferenceError: Cannot access 'Inventario' before initialization`, ao abrir a página

As linhas que criam o inventário estão por cima da classe `Inventario`, e o script usa a classe antes de ela existir. Põe-nas por baixo da classe, como no passo 3 da fase 2.

### A consola mostra `Uncaught Error: Já existe um artigo com o código A01.`, ao abrir a página

O script regista o A01 duas vezes, por exemplo porque o bloco do passo 3 da fase 2 foi colado duas vezes. Deixa só um bloco que cria o inventário.

### A consola mostra `Uncaught ReferenceError: caderno is not defined`, ao abrir a página

Depois do passo 2 da fase 4, a `mostrarArtigos` ainda usa o `caderno`. Confirma as duas linhas dela com as do passo 1 da fase 4.

### A mensagem diz `Pedido recusado. caderno is not defined`

Uma função de clique ainda faz o pedido ao `caderno`, que já não existe. O `catch` apanhou o erro e mostrou-o como uma recusa. Confirma a função com a do passo 1 da fase 4, ou, depois do passo 4, com a `aoCarregarEmRetirar`.

### A página mostra o caderno com 6, depois de `inventario.retirar("A01", 2)` na consola

Nas fases 2 e 3 é o esperado: a página mostra o `caderno` de fora do inventário, que é outro objeto. Da fase 4 em diante, confirma a `mostrarArtigos` com a do passo 1 da fase 4.

## Desafios

1. O total de unidades. Acrescenta ao inventário um método `totalDeUnidades()`, com JSDoc, que devolve a soma das quantidades de todos os artigos. Mostra-a numa saída nova da página, por baixo dos artigos, como `Total de unidades: 8`, e confirma que muda depois de cada pedido aceite. Pista: é a soma do tema 01, num `for...of` que percorre o array privado.
2. Adicionar pelo código. Acrescenta à classe `Artigo` um método `adicionar(unidades)`, com JSDoc, que soma unidades ao artigo. Um pedido que não seja um número inteiro de 1 ou mais é recusado com um erro, com uma mensagem própria. Acrescenta ao inventário um `adicionar(codigo, unidades)`, que passa o pedido ao artigo, e à página um segundo botão, "Adicionar", que usa os mesmos dois campos. Testa com `A01` e `3`, com `A07` e `1`, e com `A02` e `0`. Pista: o inventário só trata do código.

## Antes de terminares

- [ ] A pasta `inventario-composicao` tem o `index.html`, o `estilos.css` e o `inventario.js`, e a página abre com um duplo clique.
- [ ] A página abre sem erros na consola, e não há nenhum artigo fora do inventário.
- [ ] Na consola, `inventario.registar("A01", "Cola", 3)` dá `Uncaught Error: Já existe um artigo com o código A01.`.
- [ ] A sequência do passo 5 da fase 4 dá as mensagens e as saídas da tabela.
- [ ] Sabes que tipo de erro é cada um dos que provocaste: o `this.#artigos = []` em falta e o `#procurar` sem o `this.`.
- [ ] Sabes explicar porque é que o `Inventario` não herda do `Artigo`, e porque é que é ele que recusa o código repetido.

![Rodapé](../../imagens/rodape.png)
