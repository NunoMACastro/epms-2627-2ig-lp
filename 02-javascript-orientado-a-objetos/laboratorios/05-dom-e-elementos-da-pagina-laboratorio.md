![Cabeçalho](../../imagens/cabecalho.png)

# Laboratório: O DOM e os elementos da página

## O que vais construir

Pões o script da página do inventário a criar elementos. A lista dos artigos e o menu dos códigos passam a nascer do inventário, e um artigo novo aparece sozinho nos dois, sem mudar o HTML.

![A página do inventário no browser: o título Inventário da sala, o parágrafo, o rótulo Código do artigo com o menu no A02, o rótulo Unidades a retirar com 3 escrito no campo, o botão Retirar, a mensagem Pedido recusado. Não há unidades suficientes., o título Artigos e, por baixo, a lista com A01 Caderno, quantidade: 6, A02 Pasta, quantidade: 2 e A03 Régua, quantidade: 10.](../../imagens/dom-e-elementos-da-pagina-resultado.png)

A pasta `inventario-dom` fica com os três ficheiros do tema anterior, e todos mudam: o `estilos.css` só na fase 5.

```text
inventario-dom/
├── index.html
├── estilos.css
└── inventario.js
```

1. [Fase 1: Cada elemento é um objeto, com propriedades](#fase-1-cada-elemento-é-um-objeto-com-propriedades)
2. [Fase 2: O inventário dá os textos, e não os artigos](#fase-2-o-inventário-dá-os-textos-e-não-os-artigos)
3. [Fase 3: A lista mostra todos os artigos](#fase-3-a-lista-mostra-todos-os-artigos)
4. [Fase 4: O nome entra como texto](#fase-4-o-nome-entra-como-texto)
5. [Fase 5: O menu dos códigos](#fase-5-o-menu-dos-códigos)

## O que precisas

- O VS Code e o browser dos laboratórios anteriores, com a consola aberta. As mensagens citadas aqui são as do Chrome e do Edge.
- A pasta `inventario-composicao`, do [laboratório do tema anterior](04-heranca-e-composicao-laboratorio.md), com a página a funcionar. Se não a tiveres, usa o ponto de partida [inventario-composicao](../../exemplos/javascript-orientado-a-objetos/inventario-composicao/README.md), como diz o passo 1 de [Preparar o projeto](#preparar-o-projeto).

## Preparar o projeto

1. Faz uma cópia da pasta do tema anterior, que fica como está. Na janela de ficheiros do computador, copia a pasta `inventario-composicao` e cola-a na mesma pasta onde ela está. Muda o nome da cópia para `inventario-dom`, sem espaços nem acentos. Se não tiveres a pasta `inventario-composicao`, cria a pasta `inventario-dom`. Lá dentro, cria os três ficheiros do [ponto de partida](../../exemplos/javascript-orientado-a-objetos/inventario-composicao/README.md), com o conteúdo de cada um, como explica o "Como correr" do README.

2. Abre a pasta `inventario-dom` no VS Code, com `File` e `Open Folder...`. No `Explorer` aparecem os três ficheiros.

3. Confirma que a página funciona. Abre o `index.html` com duplo clique e abre a consola do browser. A página mostra `A01 Caderno, quantidade: 6` e `A02 Pasta, quantidade: 2`, e a consola não tem erros. Um pedido de `1` ao `A07` mostra `Pedido recusado. Não existe nenhum artigo com o código A07.`. Se o teu `inventario.js` tiver mais do que o do ponto de partida, como um desafio do laboratório anterior, substitui o conteúdo dos três ficheiros pelo do ponto de partida.

## Fase 1: Cada elemento é um objeto, com propriedades

Lês e mudas, na consola, as propriedades dos elementos da página, e vês que uma saída não é o artigo que mostra. Nada muda nos ficheiros. Rever: [Cada elemento é um objeto, com propriedades](../05-dom-e-elementos-da-pagina.md#cada-elemento-é-um-objeto-com-propriedades) e [Um elemento não é um artigo](../05-dom-e-elementos-da-pagina.md#um-elemento-não-é-um-artigo).

1. Na consola, escreve `campoUnidades` e carrega em Enter. O que deves ver: o campo escrito como HTML, `<input id="unidades" type="text">`. Passa o rato por cima dele: o campo fica destacado na página, porque é o mesmo objeto. Escreve depois `campoUnidades.id` e `campoUnidades.type`. O que deves ver: `'unidades'` e `'text'`, os atributos do HTML, agora como propriedades.

2. Escreve `5` no campo das unidades, na página, sem carregar no botão. Na consola, escreve `campoUnidades.value`. O que deves ver: `'5'`, com plicas, porque o `value` é sempre um texto.

3. Muda o botão a partir da consola. Escreve `botaoRetirar.textContent = "Tirar"` e, a seguir, `botaoRetirar.disabled = true`. O que deves ver: o botão passa a dizer Tirar. A cor não muda, porque o `estilos.css` lhe dá o azul, mas o botão está desativado: escreve `A01` e `2` nos campos e carrega nele, e nada acontece.

4. Vê a mudança na árvore. Abre o separador `Elements` das ferramentas do programador (num browser em português, `Elementos`) e, pelos triângulos, abre o `<main>` e o parágrafo do botão. O que deves ver: `<button id="botao-retirar" type="button" disabled>Tirar</button>`. No VS Code, o `index.html` continua a dizer Retirar: a mudança está no DOM, e não no ficheiro.

   Antes de recarregares, prevê: depois de recarregar, o botão continua a dizer Tirar? Recarrega.

   O que deves ver: o botão diz outra vez Retirar e responde. Ao recarregar, o browser lê o ficheiro e cria objetos novos, e as mudanças estavam só nos objetos antigos.

5. Mostra que uma saída não é o artigo. Na consola, escreve `saidaCaderno.textContent = "A01 Caderno, quantidade: 99"`, e depois `inventario.descreverArtigo("A01")`.

   O que deves ver: a página passa a mostrar 99, mas a consola responde `'A01 Caderno, quantidade: 6'`. Faz agora, pela página, um pedido de `1` ao `A01`: a saída mostra `A01 Caderno, quantidade: 5`. A `mostrarArtigos` escreveu outra vez o que o inventário diz, e o 99 desapareceu.

### Paragem 1

Os ficheiros estão como no início. Viste que cada elemento é um objeto, com propriedades que se leem e se mudam, e que mudar um elemento não muda nenhum artigo.

Pensa antes de continuares: porque é que a quantidade não se guarda no texto da saída, que até se consegue mudar? A resposta: o texto da saída não tem regras. Qualquer linha do script, ou a consola, lhe põe o que quiser, como o 99. A quantidade vive no artigo, protegida pelo setter, e a página só a mostra.

## Fase 2: O inventário dá os textos, e não os artigos

Acrescentas ao inventário dois métodos, que dão à página um array com a descrição de cada artigo e outro com os códigos, sem lhe entregar os artigos. Rever: [O inventário dá os textos, e não os artigos](../05-dom-e-elementos-da-pagina.md#o-inventário-dá-os-textos-e-não-os-artigos).

1. No `inventario.js`, na classe `Inventario`, a seguir ao método `descreverArtigo`, depois da chaveta que o fecha, acrescenta:

   ```js partial

     /**
      * Devolve um array novo com o texto que descreve cada artigo, pela ordem em que foram registados.
      * Os artigos ficam no inventário: quem recebe o array só recebe textos.
      * @returns {string[]} um texto por artigo, como "A01 Caderno, quantidade: 6"
      */
     descricoes() {
       const textos = [];
       for (const artigo of this.#artigos) {
         textos.push(artigo.descrever());
       }
       return textos;
     }
   ```

   Guarda e recarrega. A página não muda, porque ninguém chama ainda o método. Na consola, `inventario.descricoes()` dá `(2) ['A01 Caderno, quantidade: 6', 'A02 Pasta, quantidade: 2']`. O `(2)` é o número de textos do array.

2. A seguir ao `descricoes`, depois da chaveta que o fecha, acrescenta o método dos códigos:

   ```js partial

     /**
      * Devolve um array novo com o código de cada artigo, pela ordem em que foram registados.
      * @returns {string[]} um código por artigo, como "A01"
      */
     codigos() {
       const lista = [];
       for (const artigo of this.#artigos) {
         lista.push(artigo.codigo);
       }
       return lista;
     }
   ```

   Guarda e recarrega. Na consola, `inventario.codigos()` dá `(2) ['A01', 'A02']`.

3. Antes de experimentares, prevê: se juntares um texto ao array que o `descricoes()` devolve, o inventário fica com mais um artigo? Na consola, escreve `inventario.descricoes().push("A09 Falso, quantidade: 1")` e depois `inventario.descricoes().length`.

   O que deves ver: `3`, que é o comprimento do array a que o `push` juntou o texto, e depois `2`. Cada chamada cria um array novo: o primeiro ganhou um texto e perdeu-se, e o inventário continua com os seus dois artigos.

### Paragem 2

A página funciona como no início, e o inventário tem os dois métodos novos, que nenhuma linha da página usa ainda.

Pensa antes de continuares: porque é que o inventário não devolve o próprio `#artigos`, que já é um array? A resposta: com o array dos artigos, quem está de fora podia fazer-lhe `push` de um artigo com um código repetido, ou mudar um artigo sem passar pelo inventário. Os textos e os códigos chegam para mostrar, e os artigos ficam protegidos.

## Fase 3: A lista mostra todos os artigos

Experimentas o `createElement` na consola e depois trocas as duas saídas fixas por uma lista, que o script cria a partir do inventário. Rever: [O createElement cria um elemento novo](../05-dom-e-elementos-da-pagina.md#o-createelement-cria-um-elemento-novo) e [A lista mostra todos os artigos](../05-dom-e-elementos-da-pagina.md#a-lista-mostra-todos-os-artigos).

1. Na consola, escreve uma linha de cada vez, com Enter: `const item = document.createElement("li")`, `item.textContent = "Experiência"` e `document.querySelector("main").append(item)`.

   O que deves ver: as duas primeiras linhas não mudam a página, porque o item existe fora da árvore. Depois do `append`, aparece `Experiência` no fim da página. Recarrega, e o item desaparece, porque estava só no DOM.

2. Troca as saídas pela lista, nos dois ficheiros, e só depois recarrega. No `index.html`, substitui os dois parágrafos das saídas do caderno e da pasta por estas duas linhas:

   ```html
         <h2>Artigos</h2>
         <ul id="lista-artigos"></ul>
   ```

   No `inventario.js`, substitui as duas linhas `const saidaCaderno` e `const saidaPasta` por esta:

   ```js partial
   const listaArtigos = document.querySelector("#lista-artigos");
   ```

   E substitui a função `mostrarArtigos` inteira, com o JSDoc dela, por esta:

   ```js partial
   /**
    * Mostra na página a lista de todos os artigos do inventário, um item por artigo.
    * Não devolve nada: cria um item por artigo e junta-o à lista.
    */
   function mostrarArtigos() {
     for (const texto of inventario.descricoes()) {
       const item = document.createElement("li");
       // O textContent põe o texto tal como está: um nome com < e > não passa a HTML.
       item.textContent = texto;
       listaArtigos.append(item);
     }
   }
   ```

   No fim do ficheiro, o comentário de cima da chamada `mostrarArtigos();` ainda fala das saídas. Substitui-o por este:

   ```js partial
   // A lista começa vazia no HTML; esta chamada mostra os artigos ao abrir.
   ```

   Guarda os dois ficheiros e recarrega. O que deves ver: o título Artigos e, por baixo, a lista com `A01 Caderno, quantidade: 6` e `A02 Pasta, quantidade: 2`, cada um com um ponto à esquerda.

3. Antes de experimentares, prevê: o que tem a lista depois de um pedido de `2` ao `A01`? Faz o pedido.

   O que deves ver: quatro itens, os dois de antes e, por baixo, `A01 Caderno, quantidade: 4` e `A02 Pasta, quantidade: 2`. A `mostrarArtigos` juntou os itens novos aos que lá estavam. Para a lista começar vazia em cada chamada, substitui outra vez a função `mostrarArtigos` inteira, agora por esta:

   ```js partial
   /**
    * Mostra na página a lista de todos os artigos do inventário, um item por artigo.
    * Não devolve nada: tira os itens que a lista tinha e cria-os outra vez, com as quantidades de agora.
    */
   function mostrarArtigos() {
     // Sem esta linha, cada chamada juntava os artigos outra vez aos que já lá estavam.
     listaArtigos.replaceChildren();
     for (const texto of inventario.descricoes()) {
       const item = document.createElement("li");
       // O textContent põe o texto tal como está: um nome com < e > não passa a HTML.
       item.textContent = texto;
       listaArtigos.append(item);
     }
   }
   ```

   Guarda, recarrega e repete o pedido. O que deves ver: dois itens, com o caderno a 4.

4. Regista um terceiro artigo. No `inventario.js`, a seguir à linha `inventario.registar("A02", "Pasta", 2);`, acrescenta:

   ```js partial
   inventario.registar("A03", "Régua", 10);
   ```

   O comentário de cima dos registos fala de dois artigos. Substitui-o por este, que serve para quantos houver:

   ```js partial
   // O inventário nasce vazio, e os artigos nascem dentro dele.
   ```

   Guarda e recarrega. O que deves ver: a lista com três itens, o último `A03 Régua, quantidade: 10`. Escreve `A03` e `4` nos campos e carrega no botão: a régua fica com 6. Não mudaste o HTML.

### Paragem 3

A página mostra todos os artigos do inventário numa lista, criada pelo script, e o código continua a escrever-se no campo.

A parte do `inventario.js` por baixo das duas classes, como deve estar agora:

```js partial
// O inventário nasce vazio, e os artigos nascem dentro dele.
const inventario = new Inventario();
inventario.registar("A01", "Caderno", 6);
inventario.registar("A02", "Pasta", 2);
inventario.registar("A03", "Régua", 10);

const campoCodigo = document.querySelector("#codigo");
const campoUnidades = document.querySelector("#unidades");
const botaoRetirar = document.querySelector("#botao-retirar");
const saidaMensagem = document.querySelector("#mensagem");
const listaArtigos = document.querySelector("#lista-artigos");

/**
 * Mostra na página a lista de todos os artigos do inventário, um item por artigo.
 * Não devolve nada: tira os itens que a lista tinha e cria-os outra vez, com as quantidades de agora.
 */
function mostrarArtigos() {
  // Sem esta linha, cada chamada juntava os artigos outra vez aos que já lá estavam.
  listaArtigos.replaceChildren();
  for (const texto of inventario.descricoes()) {
    const item = document.createElement("li");
    // O textContent põe o texto tal como está: um nome com < e > não passa a HTML.
    item.textContent = texto;
    listaArtigos.append(item);
  }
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

// A lista começa vazia no HTML; esta chamada mostra os artigos ao abrir.
mostrarArtigos();
```

O inventário regista os três artigos, e a `mostrarArtigos` esvazia a lista e cria um item por descrição, ao abrir e depois de cada pedido. O `const listaArtigos` ocupa o lugar dos dois `const` das saídas.

Pensa antes de continuares: porque é que o `replaceChildren` vem antes do ciclo, e não dentro dele? A resposta: dentro do ciclo, esvaziava a lista em cada volta, e no fim só ficava o último artigo. Antes do ciclo, esvazia-a uma vez, e o ciclo junta todos os itens.

## Fase 4: O nome entra como texto

Registas na consola um artigo com `<` e `>` no nome e comparas o `textContent` com o `innerHTML`. No fim, o ficheiro fica como na paragem 3. Rever: [O nome entra como texto](../05-dom-e-elementos-da-pagina.md#o-nome-entra-como-texto).

1. Na consola, escreve `inventario.registar("A04", "Lápis <HB>", 12)` e depois `mostrarArtigos()`. O que deves ver: um quarto item, `A04 Lápis <HB>, quantidade: 12`, com os sinais `<` e `>` à vista.

2. Provoca um erro de propósito. Na `mostrarArtigos`, substitui as quatro linhas de dentro do ciclo, do `const item` ao `listaArtigos.append(item);`, por esta:

   ```js partial
       listaArtigos.innerHTML += "<li>" + texto + "</li>";
   ```

   Guarda e recarrega. A lista parece igual. Na consola, volta a escrever `inventario.registar("A04", "Lápis <HB>", 12)` e `mostrarArtigos()`.

   O que deves ver: `A04 Lápis , quantidade: 12`, sem o `HB` e sem nenhuma mensagem. O `innerHTML` leu o `<HB>` como uma etiqueta que o browser não conhece. É um erro de lógica: o programa corre e mostra um nome errado. Volta a pôr as quatro linhas do `createElement`, como na paragem 3, guarda e recarrega.

### Paragem 4

A página está como na paragem 3. O script cria cada item com o `createElement` e põe-lhe o texto com o `textContent`.

Pensa antes de continuares: um dia, o nome de um artigo pode vir de um campo da página. Porque é que, aí, o perigo do `innerHTML` é maior do que um nome cortado? A resposta: com o `innerHTML`, quem escreve o nome escreve HTML, e pode meter na página um botão ou uma imagem que não são do inventário. Com o `textContent`, tudo o que a pessoa escrever fica como texto.

## Fase 5: O menu dos códigos

Trocas o campo do código por um menu, com uma opção para cada código, que o script cria a partir do inventário. Rever: [O menu dos códigos](../05-dom-e-elementos-da-pagina.md#o-menu-dos-códigos).

1. Muda a página. No `index.html`, o parágrafo por baixo do título passa a ser este:

   ```html
         <p>Escolhe o código do artigo, escreve quantas unidades queres retirar e carrega em Retirar.</p>
   ```

   No mesmo ficheiro, substitui a linha `<input id="codigo" type="text">` por esta:

   ```html
           <select id="codigo"></select>
   ```

   No `estilos.css`, na regra do `font: inherit`, acrescenta a linha `select,` a seguir à linha `input,`. Na regra do `:focus-visible`, acrescenta a linha `select:focus-visible,` a seguir à linha `input:focus-visible,`.

   Guarda os dois ficheiros e recarrega. O que deves ver: um menu vazio no lugar do campo do código. Escreve `1` nas unidades e carrega no botão: aparece `Pedido recusado. Não existe nenhum artigo com o código .`. O menu não tem opções, e o seu `value` é um texto vazio.

2. Põe o script a encher o menu. São cinco mudanças no `inventario.js`, e só se recarrega no fim:

   1. A segunda linha do ficheiro, o comentário do topo, passa a dizer: `// O inventário cria e guarda os artigos, e o script cria na página a lista dos artigos e o menu dos códigos.`.
   2. Substitui a linha `const campoCodigo = document.querySelector("#codigo");` por esta:

      ```js partial
      const menuCodigos = document.querySelector("#codigo");
      ```

   3. A seguir à linha `const listaArtigos = document.querySelector("#lista-artigos");`, deixa uma linha em branco e acrescenta a função que enche o menu:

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

   5. Substitui as duas últimas linhas do ficheiro, o comentário e a chamada `mostrarArtigos();`, por estas três:

      ```js partial
      // O menu e a lista começam vazios no HTML; estas chamadas enchem-nos ao abrir.
      preencherCodigos();
      mostrarArtigos();
      ```

   Guarda e recarrega. O que deves ver: o menu com o `A01` escolhido. Ao abri-lo, aparecem o `A01`, o `A02` e o `A03`. Na consola, `menuCodigos.value` dá `'A01'`.

3. Faz os pedidos da tabela, por esta ordem e sem recarregar. Escolhe o código no menu antes de cada um:

   | Pedido | Código | Unidades | A mensagem | A lista |
   | --- | --- | --- | --- | --- |
   | 1 | `A01` | `2` | vazia | Caderno com 4, pasta com 2, régua com 10 |
   | 2 | `A02` | `3` | `Pedido recusado. Não há unidades suficientes.` | Igual |
   | 3 | `A02` | `abc` | `Pedido recusado. As unidades a retirar têm de ser um número inteiro, 1 ou mais.` | Igual |
   | 4 | `A03` | `10` | vazia | Caderno com 4, pasta com 2, régua com 0 |
   | 5 | `A03` | `1` | `Pedido recusado. Não há unidades suficientes.` | Igual |

   A lista tem sempre três itens, e nenhum pedido pode chegar com um código que não existe.

### Paragem 5

A página está completa: o menu e a lista nascem do inventário, e nenhum artigo está escrito no HTML.

O ficheiro `index.html`, completo:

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
      <p>Escolhe o código do artigo, escreve quantas unidades queres retirar e carrega em Retirar.</p>
      <p>
        <label for="codigo">Código do artigo</label>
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
      <h2>Artigos</h2>
      <ul id="lista-artigos"></ul>
    </main>
  </body>
</html>
```

O `estilos.css` completo:

```css
/* estilos.css: a apresentação da página do inventário. */

body {
  font-family: system-ui, sans-serif;
  line-height: 1.5;
  color: #1f1f1f;
  background-color: #ffffff;
  margin: 2rem;
}

input,
select,
button {
  font: inherit;
  padding: 0.5rem;
}

button {
  color: #ffffff;
  background-color: #1f4e8c;
}

input:focus-visible,
select:focus-visible,
button:focus-visible {
  outline: 3px solid #b35c00;
  outline-offset: 2px;
}
```

O `inventario.js` completo. No teu, o JSDoc do `descrever` pode ser o que escreveste no laboratório 02:

```js
// inventario.js: o comportamento da página do inventário.
// O inventário cria e guarda os artigos, e o script cria na página a lista dos artigos e o menu dos códigos.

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

  /**
   * Devolve um array novo com o texto que descreve cada artigo, pela ordem em que foram registados.
   * Os artigos ficam no inventário: quem recebe o array só recebe textos.
   * @returns {string[]} um texto por artigo, como "A01 Caderno, quantidade: 6"
   */
  descricoes() {
    const textos = [];
    for (const artigo of this.#artigos) {
      textos.push(artigo.descrever());
    }
    return textos;
  }

  /**
   * Devolve um array novo com o código de cada artigo, pela ordem em que foram registados.
   * @returns {string[]} um código por artigo, como "A01"
   */
  codigos() {
    const lista = [];
    for (const artigo of this.#artigos) {
      lista.push(artigo.codigo);
    }
    return lista;
  }
}

// O inventário nasce vazio, e os artigos nascem dentro dele.
const inventario = new Inventario();
inventario.registar("A01", "Caderno", 6);
inventario.registar("A02", "Pasta", 2);
inventario.registar("A03", "Régua", 10);

const menuCodigos = document.querySelector("#codigo");
const campoUnidades = document.querySelector("#unidades");
const botaoRetirar = document.querySelector("#botao-retirar");
const saidaMensagem = document.querySelector("#mensagem");
const listaArtigos = document.querySelector("#lista-artigos");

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
 * Mostra na página a lista de todos os artigos do inventário, um item por artigo.
 * Não devolve nada: tira os itens que a lista tinha e cria-os outra vez, com as quantidades de agora.
 */
function mostrarArtigos() {
  // Sem esta linha, cada chamada juntava os artigos outra vez aos que já lá estavam.
  listaArtigos.replaceChildren();
  for (const texto of inventario.descricoes()) {
    const item = document.createElement("li");
    // O textContent põe o texto tal como está: um nome com < e > não passa a HTML.
    item.textContent = texto;
    listaArtigos.append(item);
  }
}

/**
 * Trata o clique no botão: pede ao inventário que retire as unidades ao artigo do código escolhido.
 * Não devolve nada: muda a quantidade desse artigo, ou mostra porque o pedido foi recusado.
 */
function aoCarregarEmRetirar() {
  const codigo = menuCodigos.value;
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

// O menu e a lista começam vazios no HTML; estas chamadas enchem-nos ao abrir.
preencherCodigos();
mostrarArtigos();
```

As duas classes não mudaram, além dos dois métodos novos do inventário. Por baixo, o inventário nasce com os três artigos, e a página encontra os elementos, enche o menu, mostra a lista e trata o clique.

Pensa antes de terminares: a `preencherCodigos` não começa pelo `replaceChildren`, como a `mostrarArtigos`. Porque é que não faz falta? A resposta: só corre uma vez, ao abrir, e nesta página os códigos não mudam. Se a chamasses outra vez, na consola, os códigos apareciam repetidos no menu.

## Se alguma coisa falhar

1. A barra lateral do VS Code mostra `INVENTARIO-DOM`? Se mostrar outra pasta, volta ao passo 2 de [Preparar o projeto](#preparar-o-projeto).
2. Guardaste tudo? A bola no separador de um ficheiro, no lugar da cruz, diz que ele tem mudanças por guardar.
3. Recarregaste a página? O endereço do separador tem de acabar em `inventario-dom/index.html`.
4. A consola mostra algum erro? Procura-o pelo texto nos sintomas de baixo.
5. Desfizeste o erro provocado da fase 4? Se te perderes antes da paragem 5, copia a parte do `inventario.js` da paragem 3 por cima da tua, a partir do comentário que cria o inventário. Depois, refaz os passos seguintes.

### A consola mostra `Uncaught TypeError: Cannot set properties of null (setting 'textContent')`, ao abrir a página

Na fase 3, o `index.html` já não tem as saídas, mas o script ainda as procura e escreve nelas. Falta mudar o `inventario.js`, como no passo 2 da fase 3, ou não o guardaste.

### A consola mostra `Uncaught TypeError: Cannot read properties of null (reading 'append')`, ao abrir a página

Na fase 3, o `inventario.js` já procura a lista, mas o `index.html` ainda não a tem. Confirma que mudaste e guardaste o `index.html`, como no passo 2 da fase 3.

### A consola mostra `Uncaught ReferenceError: saidaCaderno is not defined`, ao abrir a página

Na fase 3, os `const` das saídas saíram, mas a `mostrarArtigos` antiga ainda escreve nelas. Confirma que substituíste a função inteira.

### A lista repete os artigos depois de cada pedido

Falta a linha `listaArtigos.replaceChildren();` no início da `mostrarArtigos`, antes do ciclo, como no passo 3 da fase 3.

### A lista só mostra o último artigo

A linha `listaArtigos.replaceChildren();` está dentro do ciclo, e esvazia a lista em cada volta. Põe-na antes do `for`.

### A consola mostra `Uncaught ReferenceError: campoCodigo is not defined`, ao carregar no botão

Na fase 5, o `const campoCodigo` passou a `menuCodigos`, mas a função do clique ainda lê o `campoCodigo`. Confirma a linha do passo 2, mudança 4.

### O menu fica vazio, e os pedidos dizem `Não existe nenhum artigo com o código .`

Falta a chamada `preencherCodigos();` no fim do ficheiro, como no passo 2 da fase 5, mudança 5.

### O menu tem uma letra mais pequena do que a dos campos e do botão

O `estilos.css` não tem o `select` na regra do `font: inherit`, como no passo 1 da fase 5.

## Desafios

1. O número de artigos no título. O título da lista passa a dizer quantos artigos há, como `Artigos (3)`, e muda sozinho quando se regista outro artigo no script. Pista: o `h2` também é um objeto, com um `textContent`, e o array das descrições tem um `length`.
2. O botão Atualizar. Um artigo registado na consola só aparece na lista depois do pedido seguinte, e nunca aparece no menu. Acrescenta à página um botão "Atualizar", que mostra outra vez a lista e o menu com todos os artigos, sem códigos repetidos. Pista: o menu também se esvazia, como a lista.

## Antes de terminares

- [ ] A pasta `inventario-dom` tem os três ficheiros, e a página abre com um duplo clique, sem erros na consola.
- [ ] O `index.html` não tem nenhum artigo escrito: a lista e o menu estão vazios no HTML.
- [ ] A lista mostra os três artigos, e a sequência do passo 3 da fase 5 dá as mensagens e a lista da tabela.
- [ ] Sabes explicar porque é que mudar o texto de uma saída não muda o artigo, e porque é que o inventário dá textos e não os artigos.
- [ ] Sabes que tipo de erro é o do `innerHTML` da fase 4, e porque é que o `textContent` não o tem.

![Rodapé](../../imagens/rodape.png)
