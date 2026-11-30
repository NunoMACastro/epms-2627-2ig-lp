![Cabeçalho](../imagens/cabecalho.png)

# O DOM e os elementos da página

Neste guia, vês a página como o JavaScript a vê: uma árvore de objetos, cada um com as suas propriedades. Depois, o script passa a criar elementos novos, e a página do inventário mostra todos os artigos numa lista e os códigos num menu, sem nenhum artigo escrito no HTML.

Vais usar os elementos da página do tema 01 e o inventário do tema anterior. Rever: [O script encontra os elementos da página](01-primeira-pagina-com-javascript.md#o-script-encontra-os-elementos-da-página), [O que se escreve no campo entra como texto](01-primeira-pagina-com-javascript.md#o-que-se-escreve-no-campo-entra-como-texto) e [Quem está de fora pede pelo código](04-heranca-e-composicao.md#quem-está-de-fora-pede-pelo-código). Para praticar: [laboratório](laboratorios/05-dom-e-elementos-da-pagina-laboratorio.md) e [ficha de exercícios](exercicios/05-dom-e-elementos-da-pagina-exercicios.md).

## Neste guia

1. [Parte 1: A página é feita de objetos](#parte-1-a-página-é-feita-de-objetos)
2. [Parte 2: O JavaScript cria os elementos](#parte-2-o-javascript-cria-os-elementos)
3. [Exemplo guiado: a página mostra todo o inventário](#exemplo-guiado-a-página-mostra-todo-o-inventário)

## Parte 1: A página é feita de objetos

No tema 01, o `querySelector` encontrava um elemento, e o `value` e o `textContent` liam-no e mudavam-no. Esta parte mostra o que são esses elementos. Os exemplos correm na página do inventário do fim do tema anterior, com a consola aberta: cada linha das tabelas escreve-se na consola, seguida de Enter.

### A página é uma árvore de elementos

O script do inventário muda o texto das saídas a cada pedido, mas o `index.html` fica igual: o script nunca o lê nem o muda. Quando o browser abre a página, lê o HTML uma vez e cria um objeto para cada elemento. Os objetos ficam ligados uns aos outros como numa árvore genealógica: o `<main>` está dentro do `<body>`, e o `<h1>` e os parágrafos estão dentro do `<main>`. Esta árvore chama-se **DOM** (em inglês, *Document Object Model*, o modelo de objetos do documento). O `document` do tema 01 é o objeto do topo, e o que se vê no ecrã é desenhado a partir do DOM, e não do ficheiro.

```mermaid
flowchart TB
    doc["document"] --> html["html"]
    html --> head["head"]
    html --> body["body"]
    body --> main["main"]
    main --> h1["h1<br>Inventário da sala"]
    main --> p0["p, com as instruções"]
    main --> p1["p, com o label<br>e o input id=codigo"]
    main --> p2["p, com o label<br>e o input id=unidades"]
    main --> p3["p, com o button<br>id=botao-retirar"]
    main --> p4["p, com o output<br>id=mensagem"]
```

O desenho mostra uma parte da árvore da página. Cada caixa é um objeto, e cada seta liga um elemento aos que estão dentro dele, os seus filhos. Os parágrafos das duas saídas dos artigos ficam por baixo destes, e ficaram fora do desenho.

A árvore vê-se nas ferramentas do programador, no separador `Elements` (num browser em português, `Elementos`), o mesmo onde, no tema 01, viste as regras do CSS. Os triângulos abrem e fecham cada elemento. O que lá aparece é o DOM: quando o script muda um elemento, o separador mostra a mudança, e o ficheiro continua como estava.

### Cada elemento é um objeto, com propriedades

Cada elemento do DOM é um objeto, com propriedades e métodos, tal como cada artigo é um objeto. Já usaste duas propriedades, o `value` de um campo e o `textContent` de uma saída. Há outras com o nome de um atributo do HTML, como o `id` e o `type`. E há outras que dizem como o elemento está, como o `disabled` (desativado) de um botão. Com 5 escrito no campo das unidades, a consola dá isto, por esta ordem:

| Na consola | O que mostra |
| --- | --- |
| `campoUnidades` | O campo, escrito como HTML: `<input id="unidades" type="text">` |
| `campoUnidades.id` | `'unidades'` |
| `campoUnidades.type` | `'text'` |
| `campoUnidades.value` | `'5'` |
| `botaoRetirar.textContent = "Tirar"` | `'Tirar'`, e o botão passa a dizer Tirar |
| `botaoRetirar.disabled = true` | `true`, e o botão deixa de responder aos cliques |

O `campoUnidades` e o `botaoRetirar` são os `const` do script, e a consola conhece-os porque estão fora das funções. Ler uma propriedade não muda nada. Escrever numa propriedade muda o objeto, e o browser volta a desenhar a página. O botão desativado não muda de cor, porque a folha de estilos lhe dá o azul, mas o separador `Elements` mostra-lhe o atributo `disabled`. Ao passar o rato por cima do `<input ...>` que a consola escreveu, o campo fica destacado na página: é o mesmo objeto.

Depois destas duas mudanças, recarrega-se a página. O botão continua a dizer Tirar?

Não: volta a dizer Retirar e a responder. Ao recarregar, o browser lê outra vez o ficheiro e cria um DOM novo. As mudanças estavam só nos objetos, e os objetos antigos desapareceram com a página.

### Um elemento não é um artigo

A saída do caderno mostra `A01 Caderno, quantidade: 6`, e pode parecer o próprio artigo. É um elemento da página, com um texto. Com a página acabada de abrir:

| Na consola | O que mostra |
| --- | --- |
| `saidaCaderno.textContent = "A01 Caderno, quantidade: 99"` | `'A01 Caderno, quantidade: 99'`, e a página passa a mostrar 99 |
| `inventario.descreverArtigo("A01")` | `'A01 Caderno, quantidade: 6'` |

A página mente, e o artigo continua com 6. Um pedido de 1 ao A01, feito pela página, mostra `A01 Caderno, quantidade: 5`: a `mostrarArtigos` volta a escrever o que o inventário diz, e o 99 desaparece.

```mermaid
flowchart LR
    artigo["artigo A01, no #artigos<br>quantidade 6"] -- "descreverArtigo" --> mostrar["mostrarArtigos"]
    mostrar -- "textContent" --> saida["output saida-caderno<br>o elemento da página"]
    consola["a consola"] -. "textContent = ... 99" .-> saida
```

A seta vai sempre do artigo para a saída. Mudar a saída não chega ao artigo, e o pedido seguinte volta a escrever o que o artigo tem.

O inventário da sala, com os artigos e as suas regras, é o **domínio** do programa: o assunto de que ele trata. Os artigos são objetos do domínio, e a página só os mostra. Há quatro coisas que convém não confundir:

| O quê | O que é | Exemplo |
| --- | --- | --- |
| Um elemento da página | Um objeto do DOM, que o browser desenha | O `<output id="saida-caderno">`, no `const saidaCaderno` |
| Um artigo | Um objeto do domínio, com as regras do inventário | O artigo A01, no array privado do inventário |
| A classe `Artigo` | A descrição comum a todos os artigos | O `class Artigo { ... }` do script |
| Um componente | No M13, com o React: um pedaço da página que se escreve uma vez e se usa várias vezes | Ainda não existe nesta página |

Uma regra nunca se guarda num elemento. No M13, os componentes do React vão criar os elementos a partir dos dados. A divisão é a mesma: os dados e as regras de um lado, e a página que os mostra do outro.

## Parte 2: O JavaScript cria os elementos

Na página do tema anterior, cada artigo tinha uma saída escrita no HTML. Para uma régua aparecer, faltavam uma saída nova, um `const` e uma linha na `mostrarArtigos`. Esta parte põe o script a criar os elementos de uma lista e de um menu a partir do inventário, e um artigo novo aparece sozinho. Os excertos vão para o `inventario.js` da página do tema anterior.

### O inventário dá os textos, e não os artigos

Para mostrar todos os artigos, a página tem de saber quais são. Mas o inventário não entrega os seus artigos a quem está de fora: estão no campo privado `#artigos`, do tema anterior. Dá-lhe o que ela precisa de mostrar: um array com a descrição de cada artigo, e outro com os códigos. Os dois métodos entram na classe `Inventario`, a seguir ao `descreverArtigo`:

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

Cada método cria um array vazio, percorre os artigos e junta-lhe um texto em cada volta, com o `push`, e no fim devolve-o. O `{string[]}` do JSDoc quer dizer "um array de textos". Com o caderno e a pasta registados:

| Na consola | O que mostra |
| --- | --- |
| `inventario.descricoes()` | `(2) ['A01 Caderno, quantidade: 6', 'A02 Pasta, quantidade: 2']` |
| `inventario.codigos()` | `(2) ['A01', 'A02']` |
| `inventario.descricoes().push("A09 Falso, quantidade: 1")` | `3` |
| `inventario.descricoes().length` | `2` |

O `(2)` antes do array é o número de textos que ele tem. O `push` da terceira linha juntou um texto a um array, e devolveu o comprimento dele, 3. Mas cada chamada a `descricoes()` cria um array novo, e o inventário continua com os seus dois artigos: quem recebe o array só recebe textos.

### O createElement cria um elemento novo

O HTML não sabe quantos artigos há, mas o script sabe, e pode criar os elementos que fazem falta. O `document.createElement("li")` cria um elemento `<li>` novo e vazio, fora da página. O `append` (em inglês, juntar) é um método de cada elemento, que lhe junta outro elemento, no fim, como filho. Não é o `append` das listas do Python, que em JavaScript é o `push`: este junta um elemento a outro elemento da página. Só então o elemento novo entra na árvore e aparece no ecrã. Na consola, por esta ordem:

| Na consola | O que acontece na página |
| --- | --- |
| `const item = document.createElement("li")` | Nada: o item existe, fora da árvore |
| `item.textContent = "Experiência"` | Nada: o item tem texto, mas continua fora da árvore |
| `document.querySelector("main").append(item)` | Aparece `Experiência` no fim da página |

O `querySelector("main")`, sem o `#`, encontra o primeiro elemento `<main>` da página. Um seletor com o nome de uma etiqueta procura por etiqueta, e com o `#` procura pelo `id`.

Recarregar a página tira o item, porque estava só no DOM.

### A lista mostra todos os artigos

Com o `createElement`, as duas saídas fixas dão lugar a uma lista, vazia no HTML, com um título por cima:

```html
<h2>Artigos</h2>
<ul id="lista-artigos"></ul>
```

No script, o `const listaArtigos = document.querySelector("#lista-artigos");` encontra-a, e a `mostrarArtigos` passa a criar um `<li>` por descrição:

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

O `replaceChildren` (em inglês, substitui os filhos), chamado sem nada entre os parênteses, tira todos os elementos que a lista tinha. A `mostrarArtigos` corre ao abrir e depois de cada pedido, e cria sempre a lista toda outra vez, com as quantidades de agora. Ao abrir, com a lista vazia, o ciclo corre assim:

| Volta | `texto` | O que a lista tem depois da volta |
| --- | --- | --- |
| 1 | `'A01 Caderno, quantidade: 6'` | Um item, o do caderno |
| 2 | `'A02 Pasta, quantidade: 2'` | Dois itens, o do caderno e o da pasta |

Em cada volta, o `item` é um elemento novo: o `const` dentro do ciclo dá um `item` diferente a cada volta, como o `pedido` do `for...of` do tema 01. Agora basta um registo novo, `inventario.registar("A03", "Régua", 10);`, por baixo dos outros dois, para a régua aparecer na lista, sem mudar o HTML.

### O nome entra como texto

No tema 01 viste que o `innerHTML` lê o texto como HTML. Há uma forma de criar listas, comum em exemplos na internet, que o usa numa só linha: `listaArtigos.innerHTML += "<li>" + texto + "</li>";`. O `+=` junta o texto novo ao que já lá estava, como em Python. Com um artigo chamado `Lápis <HB>`, registado na consola com `inventario.registar("A04", "Lápis <HB>", 12)` e mostrado com `mostrarArtigos()`, as duas formas dão isto:

| Forma de criar o item | O que a lista mostra |
| --- | --- |
| `createElement` e `textContent` | `A04 Lápis <HB>, quantidade: 12` |
| `innerHTML +=` | `A04 Lápis , quantidade: 12` |

Com o `innerHTML`, o browser leu o `<HB>` como uma etiqueta que não conhece, e o nome perdeu um bocado sem nenhuma mensagem. É o que viste no tema 01 com os campos, e vale também para os dados: um texto entra sempre pelo `textContent`.

### O menu dos códigos

Escrever o código à mão dá enganos, como o `a01` do tema anterior. Um `<select>` é um menu que se abre com um clique e deixa escolher uma opção. Cada opção é um elemento `<option>`. No HTML, o campo do código passa a ser um menu vazio, com o mesmo `id`, e o rótulo continua a apontar para ele:

```html
<p>
  <label for="codigo">Código do artigo</label>
  <select id="codigo"></select>
</p>
```

A função `preencherCodigos` cria uma opção por código:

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

Nas opções deste menu, o `value` e o `textContent` são iguais. Ao abrir, fica escolhida a primeira opção, e o `value` do menu é o dela, um texto, como o de um campo. Por isso, a função do clique só muda numa linha, `const codigo = menuCodigos.value;`, com o `const menuCodigos` a encontrar o menu pelo `id`. A `preencherCodigos` corre uma só vez, ao abrir, porque nesta página os códigos não mudam.

Um código que não existe deixa de se poder pedir pela página. A recusa do `#procurar` continua na classe, para os pedidos que chegam de outro sítio, como a consola: as regras não dependem da página.

A folha de estilos ganha o `select` nas duas regras dos campos e do botão, para o menu ter a mesma letra e o mesmo contorno no foco:

```css
input,
select,
button {
  font: inherit;
  padding: 0.5rem;
}

input:focus-visible,
select:focus-visible,
button:focus-visible {
  outline: 3px solid #b35c00;
  outline-offset: 2px;
}
```

## Exemplo guiado: a página mostra todo o inventário

O problema: na página do tema anterior, o HTML tinha uma saída para cada artigo, e o código escrevia-se num campo. Agora a página mostra todos os artigos do inventário numa lista e os códigos num menu, criados pelo script. O inventário começa com o caderno A01, a pasta A02 e a régua A03, e o HTML não fala de nenhum.

### Passo 1: a página

O `index.html` completo, com o menu e a lista vazios:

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

O parágrafo de cima deixa de falar do caderno e da pasta, porque a página já não sabe que artigos há. A folha de estilos é a do tema anterior, com o `select` nas duas regras.

### Passo 2: o inventário e os três artigos

O script começa pela classe `Artigo`, igual à do tema anterior, e pela classe `Inventario`, com o `descricoes` e o `codigos` a seguir ao `descreverArtigo`. Por baixo, regista os três artigos:

```js partial
// O inventário nasce vazio, e os artigos nascem dentro dele.
const inventario = new Inventario();
inventario.registar("A01", "Caderno", 6);
inventario.registar("A02", "Pasta", 2);
inventario.registar("A03", "Régua", 10);
```

### Passo 3: os elementos, o menu e a lista

O script encontra os cinco elementos que usa: o menu, o campo, o botão, a saída das mensagens e a lista.

```js partial
const menuCodigos = document.querySelector("#codigo");
const campoUnidades = document.querySelector("#unidades");
const botaoRetirar = document.querySelector("#botao-retirar");
const saidaMensagem = document.querySelector("#mensagem");
const listaArtigos = document.querySelector("#lista-artigos");
```

A seguir vêm a `preencherCodigos` e a `mostrarArtigos`, as das secções [O menu dos códigos](#o-menu-dos-códigos) e [A lista mostra todos os artigos](#a-lista-mostra-todos-os-artigos).

### Passo 4: o clique e o ficheiro completo

A função do clique é a do tema anterior, com o código lido do menu. No fim do script, as duas chamadas enchem o menu e a lista ao abrir.

```mermaid
flowchart LR
    abrir["ao abrir"] --> preencher["preencherCodigos:<br>uma option por código"]
    abrir --> mostrar["mostrarArtigos:<br>um li por artigo"]
    clique["clique em Retirar"] --> pedido["inventario.retirar(menuCodigos.value, unidades)"]
    pedido --> mostrar
```

O menu enche-se uma vez, e a lista volta a criar-se depois de cada pedido. O `inventario.js` completo:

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

Leitura guiada: o ficheiro começa pelas duas classes, e a do inventário tem agora os dois métodos que dão os textos e os códigos. Por baixo, o inventário nasce com os três artigos. A parte da página encontra os elementos, enche o menu, mostra a lista e trata o clique, sem nenhum código nem nome de artigo escrito à mão.

### Passo 5: testar a página

Com a página aberta, a lista mostra os três artigos, e o menu tem o A01 escolhido. Os pedidos da tabela fazem-se por esta ordem, sem recarregar:

| Pedido | Código | Unidades | A mensagem | A lista |
| --- | --- | --- | --- | --- |
| 1 | `A01` | `2` | vazia | Caderno com 4, pasta com 2, régua com 10 |
| 2 | `A02` | `3` | `Pedido recusado. Não há unidades suficientes.` | Igual |
| 3 | `A02` | `abc` | `Pedido recusado. As unidades a retirar têm de ser um número inteiro, 1 ou mais.` | Igual |
| 4 | `A03` | `10` | vazia | Caderno com 4, pasta com 2, régua com 0 |

Depois de cada pedido, a lista continua com três itens, porque a `mostrarArtigos` começa por tirar os antigos. Um quarto artigo, registado no script, aparece no menu e na lista sem mais nenhuma linha.

## Erros frequentes

### A lista repete os artigos depois de cada pedido

Ao abrir, a lista está certa. Depois do primeiro pedido, tem os artigos duas vezes: os antigos, com as quantidades de antes, e os novos por baixo. Falta a linha `listaArtigos.replaceChildren();` no início da `mostrarArtigos`, e cada chamada junta os itens aos que já lá estavam. Põe-na antes do ciclo, e não dentro dele.

### O menu fica vazio

O menu não tem opções, e um pedido mostra `Pedido recusado. Não existe nenhum artigo com o código .`, porque um menu vazio tem o `value` vazio. A função `preencherCodigos` está escrita, mas ninguém a chama: falta a linha `preencherCodigos();` no fim do script.

## Palavras novas deste guia

- DOM: a árvore de objetos que o browser cria a partir do HTML, um objeto por elemento, e a partir da qual desenha a página.
- Domínio: o assunto de que o programa trata, com as suas regras, como o inventário da sala; um objeto do domínio, como um artigo, é um objeto desse assunto.

## O que vem a seguir

No tema seguinte, Eventos e formulários, a página ganha um formulário para registar artigos novos, e o menu e a lista passam a mudar com eles.

## Para saber mais

- [O `createElement`, na MDN](https://developer.mozilla.org/en-US/docs/Web/API/Document/createElement): como se cria um elemento novo, em inglês.
- [O `append`, na MDN](https://developer.mozilla.org/en-US/docs/Web/API/Element/append): como se junta um elemento a outro, em inglês.
- [O elemento `<select>`, na MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/select): o menu de opções e o seu `value`, em inglês.

![Rodapé](../imagens/rodape.png)
