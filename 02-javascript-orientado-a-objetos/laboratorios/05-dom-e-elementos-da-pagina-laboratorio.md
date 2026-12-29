![Cabeçalho](../../imagens/cabecalho.png)

# Laboratório: O DOM e os elementos da página

## O que vais construir

A página do inventário passa a mostrar todos os itens numa lista e os códigos num menu. É o script que cria a lista e o menu, a partir do inventário, e o HTML não fala de nenhum item. Um item novo no inventário aparece sozinho nos dois.

![A página do inventário no browser, um painel cinzento sobre um fundo de relva e terra: o título Inventário, o parágrafo, o menu Código do item com A02 escolhido, o campo Unidades a retirar com 3 e o botão Retirar. Por baixo, a mensagem Pedido recusado. Não há unidades suficientes., o título Itens e três linhas com o aspeto dos espaços de um inventário: A01 Flecha, quantidade: 6, A02 Tocha, quantidade: 2 e A03 Pão, quantidade: 10.](../../imagens/dom-e-elementos-da-pagina-resultado.png)

A página tem os mesmos três ficheiros do laboratório anterior, e os três mudam.

1. [Fase 1: Cada elemento é um objeto, com propriedades](#fase-1-cada-elemento-é-um-objeto-com-propriedades)
2. [Fase 2: O inventário dá os textos, e não os itens](#fase-2-o-inventário-dá-os-textos-e-não-os-itens)
3. [Fase 3: A lista mostra todos os itens](#fase-3-a-lista-mostra-todos-os-itens)
4. [Fase 4: O nome entra como texto](#fase-4-o-nome-entra-como-texto)
5. [Fase 5: O menu dos códigos](#fase-5-o-menu-dos-códigos)

## O que precisas

- O VS Code e o browser dos laboratórios anteriores. As mensagens citadas aqui são as do Chrome e do Edge.
- A pasta `inventario-composicao`, do [laboratório anterior](04-heranca-e-composicao-laboratorio.md), com a página a funcionar. Se não a tiveres, cria-a com os ficheiros do ponto de partida [inventario-composicao](../../exemplos/javascript-orientado-a-objetos/inventario-composicao/README.md), como explica o "Como correr" do README.

## Preparar o projeto

1. Copia a pasta `inventario-composicao`, que fica como está, e muda o nome da cópia para `inventario-dom`. Abre a cópia no VS Code.

2. Abre o `index.html` da cópia no browser, e a consola. A página mostra `A01 Flecha, quantidade: 6` e `A02 Tocha, quantidade: 2`, sem erros, e um pedido de `1` ao `A07` é recusado, com a razão. Se a tua página fizer outra coisa, ou se o teu script tiver o código de algum desafio, usa nos três ficheiros o conteúdo do [ponto de partida](../../exemplos/javascript-orientado-a-objetos/inventario-composicao/README.md).

## Fase 1: Cada elemento é um objeto, com propriedades

Lês e mudas, na consola, as propriedades dos elementos da página, e vês que uma saída não é o item que mostra. Nada muda nos ficheiros. Rever: [Cada elemento é um objeto, com propriedades](../05-dom-e-elementos-da-pagina.md#cada-elemento-é-um-objeto-com-propriedades) e [Um elemento não é um item](../05-dom-e-elementos-da-pagina.md#um-elemento-não-é-um-item).

1. Na consola, escreve `campoUnidades`. O que deves ver: o campo escrito como HTML, `<input id="unidades" type="text">`. Passa o rato por cima dele: o campo fica destacado na página, porque é o mesmo objeto. Escreve depois `campoUnidades.id` e `campoUnidades.type`. O que deves ver: `'unidades'` e `'text'`, os atributos do HTML, agora como propriedades.

2. Escreve `5` no campo das unidades, na página, sem carregares no botão. Na consola, escreve `campoUnidades.value`. O que deves ver: `'5'`, com plicas, porque o `value` é sempre um texto.

3. Muda o botão a partir da consola. Escreve `botaoRetirar.textContent = "Tirar"` e, a seguir, `botaoRetirar.disabled = true`. O que deves ver: o botão passa a dizer Tirar. A cor não muda, porque é o `estilos.css` que lha dá, mas o botão está desativado: escreve `A01` e `2` nos campos e carrega nele, e nada acontece.

4. Vê a mudança na árvore. Abre o separador `Elements` das ferramentas do programador (num browser em português, `Elementos`) e, pelos triângulos, abre o `<main>` e o parágrafo do botão. O que deves ver: `<button id="botao-retirar" type="button" disabled>Tirar</button>`. O `disabled` aparece sem valor, como o `defer` do `script`. No VS Code, o `index.html` continua a dizer Retirar: a mudança está no DOM, e não no ficheiro.

   Antes de recarregares, prevê: depois de recarregar, o botão continua a dizer Tirar? Recarrega.

   O que deves ver: o botão diz outra vez Retirar e responde. Ao recarregar, o browser lê o ficheiro e cria objetos novos, e as mudanças estavam só nos objetos antigos.

5. Mostra que uma saída não é o item. Recarrega a página, para a flecha voltar a ter 6. Na consola, escreve `saidaFlecha.textContent = "A01 Flecha, quantidade: 99"`, e depois `inventario.descreverItem("A01")`.

   O que deves ver: a página passa a mostrar 99, mas a consola responde `'A01 Flecha, quantidade: 6'`. O texto de uma saída não tem regras, e qualquer linha lhe põe o que quiser. A quantidade vive no item, protegida pelo setter.

   Faz agora, pela página, um pedido de `1` ao `A01`: a saída mostra `A01 Flecha, quantidade: 5`. A `mostrarItens` escreveu outra vez o que o inventário diz, e o 99 desapareceu.

### Paragem 1

Os ficheiros estão como no início. Viste que cada elemento é um objeto, com propriedades que se leem e se mudam, e que mudar um elemento não muda nenhum item.

## Fase 2: O inventário dá os textos, e não os itens

Acrescentas ao inventário dois métodos, que dão à página um array com a descrição de cada item e outro com os códigos, sem lhe entregar os itens. Rever: [O inventário dá os textos, e não os itens](../05-dom-e-elementos-da-pagina.md#o-inventário-dá-os-textos-e-não-os-itens).

1. No `inventario.js`, na classe `Inventario`, a seguir ao método `descreverItem`, depois da chaveta que o fecha, acrescenta:

   ```js partial

     /**
      * Devolve um array novo com o texto que descreve cada item, pela ordem em que foram registados.
      * Os itens ficam no inventário: quem recebe o array só recebe textos.
      * @returns {string[]} um texto por item, como "A01 Flecha, quantidade: 6"
      */
     descricoes() {
       const textos = [];
       for (const item of this.#itens) {
         textos.push(item.descrever());
       }
       return textos;
     }
   ```

   Guarda e recarrega. A página não muda, porque ninguém chama ainda o método. Na consola, `inventario.descricoes()` dá `(2) ['A01 Flecha, quantidade: 6', 'A02 Tocha, quantidade: 2']`. O `(2)` é o número de textos do array.

   O método podia devolver o próprio `#itens`, que já é um array. Mas quem o recebesse podia juntar-lhe um item com um código repetido, sem passar pelo `registar`. Os textos chegam para mostrar, e os itens ficam protegidos.

2. A seguir ao `descricoes`, depois da chaveta que o fecha, acrescenta o método dos códigos:

   ```js partial

     /**
      * Devolve um array novo com o código de cada item, pela ordem em que foram registados.
      * @returns {string[]} um código por item, como "A01"
      */
     codigos() {
       const todos = [];
       for (const item of this.#itens) {
         todos.push(item.codigo);
       }
       return todos;
     }
   ```

   Guarda e recarrega. Na consola, `inventario.codigos()` dá `(2) ['A01', 'A02']`.

3. Antes de experimentares, prevê: se juntares um texto ao array que o `descricoes()` devolve, o inventário fica com mais um item? Na consola, escreve `inventario.descricoes().push("A09 Falso, quantidade: 1")` e depois `inventario.descricoes().length`.

   O que deves ver: `3`, que é o comprimento do array a que o `push` juntou o texto, e depois `2`. Cada chamada cria um array novo: o primeiro ganhou um texto e perdeu-se, e o inventário continua com os seus dois itens.

### Paragem 2

A página funciona como no início, e o inventário tem os dois métodos novos, que nenhuma linha da página usa ainda.

## Fase 3: A lista mostra todos os itens

Experimentas o `createElement` na consola e depois trocas as duas saídas fixas por uma lista, que o script cria a partir do inventário. Rever: [O createElement cria um elemento novo](../05-dom-e-elementos-da-pagina.md#o-createelement-cria-um-elemento-novo) e [A lista mostra todos os itens](../05-dom-e-elementos-da-pagina.md#a-lista-mostra-todos-os-itens).

1. Na consola, escreve uma linha de cada vez: `const novo = document.createElement("p")`, `novo.textContent = "Experiência"` e `document.querySelector("main").append(novo)`.

   O que deves ver: as duas primeiras não mudam a página, porque o elemento existe fora da árvore. Depois do `append`, aparece `Experiência` no fim da página. Recarrega, e ele desaparece, porque estava só no DOM.

2. Troca as saídas pela lista, nos dois ficheiros, e só depois recarrega. No `index.html`, substitui os dois parágrafos das saídas da flecha e da tocha por estas duas linhas:

   ```html
         <h2>Itens</h2>
         <ul id="lista-itens"></ul>
   ```

   No `inventario.js`, substitui as duas linhas `const saidaFlecha` e `const saidaTocha` por esta:

   ```js partial
   const listaItens = document.querySelector("#lista-itens");
   ```

   E substitui a função `mostrarItens` inteira, com o JSDoc dela, por esta:

   ```js partial
   /**
    * Mostra na página a lista de todos os itens do inventário, uma linha por item.
    * Não devolve nada: cria uma linha por item e junta-a à lista.
    */
   function mostrarItens() {
     for (const texto of inventario.descricoes()) {
       const linha = document.createElement("li");
       // O textContent põe o texto tal como está: um nome com < e > não passa a HTML.
       linha.textContent = texto;
       listaItens.append(linha);
     }
   }
   ```

   No fim do ficheiro, o comentário por cima da chamada `mostrarItens();` ainda fala das saídas. Substitui-o por este:

   ```js partial
   // A lista começa vazia no HTML; esta chamada mostra os itens ao abrir.
   ```

   Guarda os dois ficheiros e recarrega. O que deves ver: o título Itens e, por baixo, a lista com `A01 Flecha, quantidade: 6` e `A02 Tocha, quantidade: 2`, cada um com um ponto à esquerda.

3. Dá às linhas o aspeto dos espaços de um inventário. No `estilos.css`, antes da regra que começa por `input:focus-visible,`, acrescenta estas duas:

   ```css
   ul {
     list-style: none;
     padding: 0;
   }

   li {
     background-color: #a8a8a8;
     border: 3px inset #dcdcdc;
     margin-bottom: 0.5rem;
     padding: 0.5rem 1rem;
   }

   ```

   Guarda e recarrega. O que deves ver: as duas linhas sem o ponto, cada uma dentro de um retângulo. O script não mudou: qualquer `<li>` que ele crie recebe estas regras.

4. Antes de experimentares, prevê: o que tem a lista depois de um pedido de `2` ao `A01`? Faz o pedido.

   O que deves ver: quatro linhas, as duas de antes e, por baixo, `A01 Flecha, quantidade: 4` e `A02 Tocha, quantidade: 2`. A `mostrarItens` juntou as linhas novas às que lá estavam. Para a lista começar vazia em cada chamada, acrescenta estas duas linhas de código no início da função `mostrarItens`, antes do ciclo:

   ```js partial
     // Sem o replaceChildren, cada chamada juntava os itens outra vez aos que já lá estavam.
     listaItens.replaceChildren();
   ```

   No JSDoc dela, substitui a linha que começa por `* Não devolve nada` por esta:

   ```js partial
    * Não devolve nada: tira as linhas que a lista tinha e cria-as outra vez, com as quantidades de agora.
   ```

   Guarda, recarrega e repete o pedido. O que deves ver: duas linhas, com a flecha a 4. O `replaceChildren` corre uma vez, antes do ciclo. Se estivesse dentro do ciclo, esvaziava a lista em cada volta, e no fim só ficava o último item.

5. Regista um terceiro item. No `inventario.js`, a seguir à linha `inventario.registar("A02", "Tocha", 2);`, acrescenta:

   ```js partial
   inventario.registar("A03", "Pão", 10);
   ```

   O comentário por cima dos registos fala de dois itens. Substitui-o por este, que serve para quantos houver:

   ```js partial
   // O inventário nasce vazio, e os itens nascem dentro dele.
   ```

   Guarda e recarrega. O que deves ver: a lista com três linhas, a última `A03 Pão, quantidade: 10`. Retira 4 unidades ao `A03`: ficas com 6 pães. Não mudaste o HTML.

### Paragem 3

A página mostra todos os itens do inventário numa lista, criada pelo script, e o código continua a escrever-se no campo.

A função `mostrarItens`, como deve estar agora:

```js partial
/**
 * Mostra na página a lista de todos os itens do inventário, uma linha por item.
 * Não devolve nada: tira as linhas que a lista tinha e cria-as outra vez, com as quantidades de agora.
 */
function mostrarItens() {
  // Sem o replaceChildren, cada chamada juntava os itens outra vez aos que já lá estavam.
  listaItens.replaceChildren();
  for (const texto of inventario.descricoes()) {
    const linha = document.createElement("li");
    // O textContent põe o texto tal como está: um nome com < e > não passa a HTML.
    linha.textContent = texto;
    listaItens.append(linha);
  }
}
```

Esvazia a lista e cria uma linha por descrição, ao abrir e depois de cada pedido.

## Fase 4: O nome entra como texto

Registas na consola um item com `<` e `>` no nome e comparas o `textContent` com o `innerHTML`. No fim, o ficheiro fica como na paragem 3. Rever: [O nome entra como texto](../05-dom-e-elementos-da-pagina.md#o-nome-entra-como-texto).

1. No jogo, um jogador pode dar um nome à sua espada. Na consola, escreve `inventario.registar("A04", "Espada <Excalibur>", 1)` e depois `mostrarItens()`. O que deves ver: uma quarta linha, `A04 Espada <Excalibur>, quantidade: 1`, com os sinais `<` e `>` à vista.

2. Provoca um erro de propósito. Na `mostrarItens`, substitui as quatro linhas de dentro do ciclo, do `const linha` ao `listaItens.append(linha);`, por esta:

   ```js partial
       listaItens.innerHTML += "<li>" + texto + "</li>";
   ```

   Guarda e recarrega. A lista parece igual. Na consola, volta a escrever `inventario.registar("A04", "Espada <Excalibur>", 1)` e `mostrarItens()`.

   O que deves ver: `A04 Espada , quantidade: 1`, sem o `Excalibur` e sem nenhuma mensagem. O `innerHTML` leu o `<Excalibur>` como uma etiqueta que o browser não conhece. É um erro de lógica: o programa corre e mostra um nome errado.

   Com o `innerHTML`, quem escreve o nome escreve HTML. Se o nome viesse de um campo da página, essa pessoa podia meter lá um botão ou uma imagem. Com o `textContent`, tudo o que escrever fica como texto. Volta a pôr as quatro linhas do `createElement`, como na paragem 3, guarda e recarrega.

### Paragem 4

A página está como na paragem 3. O script cria cada linha com o `createElement` e põe-lhe o texto com o `textContent`.

## Fase 5: O menu dos códigos

Trocas o campo do código por um menu, com uma opção para cada código, que o script cria a partir do inventário. Rever: [O menu dos códigos](../05-dom-e-elementos-da-pagina.md#o-menu-dos-códigos).

1. Muda a página. No `index.html`, o parágrafo por baixo do título Inventário passa a ser este:

   ```html
         <p>Escolhe o código do item, escreve quantas unidades queres retirar e carrega em Retirar.</p>
   ```

   No mesmo ficheiro, substitui a linha `<input id="codigo" type="text">` por esta:

   ```html
           <select id="codigo"></select>
   ```

   No `estilos.css`, na regra do `font: inherit`, acrescenta a linha `select,` a seguir à linha `input,`. Na regra do `:focus-visible`, acrescenta a linha `select:focus-visible,` a seguir à linha `input:focus-visible,`.

   Guarda os dois ficheiros e recarrega. O que deves ver: um menu vazio no lugar do campo do código. Escreve `1` nas unidades e carrega no botão: aparece `Pedido recusado. Não existe nenhum item com o código .`. O menu não tem opções, e o seu `value` é um texto vazio.

2. Põe o script a encher o menu. São cinco mudanças no `inventario.js`, e só se recarrega no fim:

   1. A segunda linha do ficheiro, o comentário do topo, passa a dizer: `// O inventário cria e guarda os itens, e o script cria na página a lista dos itens e o menu dos códigos.`.
   2. Substitui a linha `const campoCodigo = document.querySelector("#codigo");` por esta:

      ```js partial
      const menuCodigos = document.querySelector("#codigo");
      ```

   3. A seguir à linha `const listaItens = document.querySelector("#lista-itens");`, deixa uma linha em branco e acrescenta a função que enche o menu:

      ```js partial
      /**
       * Põe no menu uma opção para cada código do inventário.
       * Não devolve nada: cria os elementos option e junta-os ao menu.
       */
      function preencherCodigos() {
        for (const codigo of inventario.codigos()) {
          const opcao = document.createElement("option");
          // O value é o que o menu dá quando a opção está escolhida; o textContent é o que se vê.
          opcao.value = codigo;
          opcao.textContent = codigo;
          menuCodigos.append(opcao);
        }
      }
      ```

   4. Na função do clique, substitui a linha `const codigo = campoCodigo.value;` por esta, e muda a primeira linha do JSDoc dela de "do código escrito" para "do código escolhido":

      ```js partial
        const codigo = menuCodigos.value;
      ```

   5. Substitui as duas últimas linhas do ficheiro, o comentário e a chamada `mostrarItens();`, por estas três:

      ```js partial
      // O menu e a lista começam vazios no HTML; estas chamadas enchem-nos ao abrir.
      preencherCodigos();
      mostrarItens();
      ```

   Guarda e recarrega. O que deves ver: o menu com o `A01` escolhido. Ao abri-lo, aparecem o `A01`, o `A02` e o `A03`. Na consola, `menuCodigos.value` dá `'A01'`.

   A `preencherCodigos` não esvazia o menu, porque só corre uma vez, ao abrir. Experimenta chamá-la outra vez, na consola: os códigos aparecem repetidos. Recarrega, para o menu voltar ao normal.

3. Faz os pedidos da tabela, por esta ordem e sem recarregar. Escolhe o código no menu antes de cada um:

   | Pedido | Código | Unidades | A mensagem | A lista |
   | --- | --- | --- | --- | --- |
   | 1 | `A01` | `2` | vazia | Flecha com 4, tocha com 2, pão com 10 |
   | 2 | `A02` | `3` | `Pedido recusado. Não há unidades suficientes.` | Igual |
   | 3 | `A02` | `abc` | `Pedido recusado. As unidades a retirar têm de ser um número inteiro, 1 ou mais.` | Igual |
   | 4 | `A03` | `10` | vazia | Flecha com 4, tocha com 2, pão com 0 |
   | 5 | `A03` | `1` | `Pedido recusado. Não há unidades suficientes.` | Igual |

   A lista tem sempre três linhas, e, pela página, nenhum pedido pode chegar com um código que não existe.

### Paragem 5

A página está completa: o menu e a lista nascem do inventário, e nenhum item está escrito no HTML.

O corpo do `index.html`, como deve estar agora. O `head` não mudou:

```html
  <body>
    <main>
      <h1>Inventário</h1>
      <p>Escolhe o código do item, escreve quantas unidades queres retirar e carrega em Retirar.</p>
      <p>
        <label for="codigo">Código do item</label>
        <select id="codigo"></select>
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
      <h2>Itens</h2>
      <ul id="lista-itens"></ul>
    </main>
  </body>
```

O `estilos.css` completo:

```css
/* estilos.css: a apresentação da página do inventário. */

body {
  font-family: "Lucida Console", Monaco, monospace;
  line-height: 1.5;
  color: #1f1f1f;
  background-color: #6b4a2f;
  border-top: 3rem solid #5a8a34;
  margin: 0;
}

main {
  background-color: #c6c6c6;
  border: 4px outset #dcdcdc;
  max-width: 44rem;
  margin: 2rem;
  padding: 1rem 1.5rem;
}

input,
select,
button {
  font: inherit;
  padding: 0.5rem;
}

button {
  color: #ffffff;
  background-color: #5c5c5c;
  border: 3px outset #9a9a9a;
}

ul {
  list-style: none;
  padding: 0;
}

li {
  background-color: #a8a8a8;
  border: 3px inset #dcdcdc;
  margin-bottom: 0.5rem;
  padding: 0.5rem 1rem;
}

input:focus-visible,
select:focus-visible,
button:focus-visible {
  outline: 3px solid #a33c00;
  outline-offset: 2px;
}
```

O `inventario.js` completo:

```js
// inventario.js: o comportamento da página do inventário.
// O inventário cria e guarda os itens, e o script cria na página a lista dos itens e o menu dos códigos.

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

  /**
   * Devolve um array novo com o texto que descreve cada item, pela ordem em que foram registados.
   * Os itens ficam no inventário: quem recebe o array só recebe textos.
   * @returns {string[]} um texto por item, como "A01 Flecha, quantidade: 6"
   */
  descricoes() {
    const textos = [];
    for (const item of this.#itens) {
      textos.push(item.descrever());
    }
    return textos;
  }

  /**
   * Devolve um array novo com o código de cada item, pela ordem em que foram registados.
   * @returns {string[]} um código por item, como "A01"
   */
  codigos() {
    const todos = [];
    for (const item of this.#itens) {
      todos.push(item.codigo);
    }
    return todos;
  }
}

// O inventário nasce vazio, e os itens nascem dentro dele.
const inventario = new Inventario();
inventario.registar("A01", "Flecha", 6);
inventario.registar("A02", "Tocha", 2);
inventario.registar("A03", "Pão", 10);

const menuCodigos = document.querySelector("#codigo");
const campoUnidades = document.querySelector("#unidades");
const botaoRetirar = document.querySelector("#botao-retirar");
const saidaMensagem = document.querySelector("#mensagem");
const listaItens = document.querySelector("#lista-itens");

/**
 * Põe no menu uma opção para cada código do inventário.
 * Não devolve nada: cria os elementos option e junta-os ao menu.
 */
function preencherCodigos() {
  for (const codigo of inventario.codigos()) {
    const opcao = document.createElement("option");
    // O value é o que o menu dá quando a opção está escolhida; o textContent é o que se vê.
    opcao.value = codigo;
    opcao.textContent = codigo;
    menuCodigos.append(opcao);
  }
}

/**
 * Mostra na página a lista de todos os itens do inventário, uma linha por item.
 * Não devolve nada: tira as linhas que a lista tinha e cria-as outra vez, com as quantidades de agora.
 */
function mostrarItens() {
  // Sem o replaceChildren, cada chamada juntava os itens outra vez aos que já lá estavam.
  listaItens.replaceChildren();
  for (const texto of inventario.descricoes()) {
    const linha = document.createElement("li");
    // O textContent põe o texto tal como está: um nome com < e > não passa a HTML.
    linha.textContent = texto;
    listaItens.append(linha);
  }
}

/**
 * Trata o clique no botão: pede ao inventário que retire as unidades ao item do código escolhido.
 * Não devolve nada: muda a quantidade desse item, ou mostra porque o pedido foi recusado.
 */
function aoRetirar() {
  const codigo = menuCodigos.value;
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

// O menu e a lista começam vazios no HTML; estas chamadas enchem-nos ao abrir.
preencherCodigos();
mostrarItens();
```

As duas classes não mudaram, além dos dois métodos novos do inventário. Por baixo, o inventário nasce com os três itens, e a página encontra os elementos, enche o menu, mostra a lista e trata o clique.

## Se alguma coisa falhar

Primeiro, as verificações de sempre: a pasta aberta é a `inventario-dom`, os ficheiros estão guardados, a página foi recarregada e o erro provocado da fase 4 está desfeito. Se não souberes onde se vê cada uma, procura no [laboratório do tema 01](01-primeira-pagina-com-javascript-laboratorio.md#se-alguma-coisa-falhar). Se te perderes, compara os teus ficheiros com os da paragem 5, ou volta aos do ponto de partida.

### A consola mostra `Uncaught TypeError: Cannot set properties of null (setting 'textContent')`, ao abrir a página

Na fase 3, o `index.html` já não tem as saídas, mas o script ainda as procura e escreve nelas. Falta mudar o `inventario.js`, como no passo 2 da fase 3, ou não o guardaste.

### A consola mostra `Uncaught TypeError: Cannot read properties of null (reading 'append')`, ao abrir a página

O `inventario.js` já procura a lista, mas o `index.html` ainda não a tem. Confirma que mudaste e guardaste o `index.html`, como no passo 2 da fase 3.

### A consola mostra `Uncaught ReferenceError: saidaFlecha is not defined`, ao abrir a página

Na fase 3, os `const` das saídas saíram, mas a `mostrarItens` antiga ainda escreve nelas. Confirma que substituíste a função inteira.

### A consola mostra `Uncaught ReferenceError: campoCodigo is not defined`, ao carregar no botão

Na fase 5, o `const campoCodigo` passou a `menuCodigos`, mas a função do clique ainda lê o `campoCodigo`. Confirma a mudança 4 do passo 2.

### O menu fica vazio, e os pedidos dizem `Não existe nenhum item com o código .`

Falta a chamada `preencherCodigos();` no fim do ficheiro, a mudança 5 do passo 2 da fase 5.

### O menu tem uma letra mais pequena do que a dos campos e do botão

O `estilos.css` não tem o `select` na regra do `font: inherit`, como no passo 1 da fase 5.

## Desafios

1. O número de itens no título. O título da lista passa a dizer quantos itens há, como `Itens (3)`, e muda sozinho quando se regista outro item no script. Pista: o `h2` também é um objeto, com um `textContent`, e o array das descrições tem um `length`.
2. O botão Atualizar. Um item registado na consola só aparece na lista depois do pedido seguinte, e nunca aparece no menu. Acrescenta à página um botão "Atualizar", que mostra outra vez a lista e o menu com todos os itens, sem códigos repetidos. Pista: o menu também se esvazia, como a lista.

## Antes de terminares

- [ ] A pasta `inventario-dom` tem os três ficheiros, e a página abre sem erros na consola.
- [ ] O `index.html` não tem nenhum item escrito: a lista e o menu estão vazios no HTML.
- [ ] A lista mostra os três itens, e a sequência do passo 3 da fase 5 dá as mensagens e a lista da tabela.
- [ ] Sabes explicar porque é que mudar o texto de uma saída não muda o item, e porque é que o inventário dá textos e não os itens.
- [ ] Sabes que tipo de erro é o do `innerHTML` da fase 4, e porque é que o `textContent` não o tem.

![Rodapé](../../imagens/rodape.png)
