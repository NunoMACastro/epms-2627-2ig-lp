![Cabeçalho](../imagens/cabecalho.png)

# O DOM e os elementos da página

Neste guia, vês a página como o JavaScript a vê: uma árvore de objetos, cada um com as suas propriedades. Depois, o script passa a criar elementos novos, e a página do inventário mostra todos os itens numa lista e os códigos num menu, sem nenhum item escrito no HTML.

Vais usar os elementos da página do tema 01 e o inventário do tema anterior. Rever: [O script encontra os elementos da página](01-primeira-pagina-com-javascript.md#o-script-encontra-os-elementos-da-página), [O que se escreve no campo entra como texto](01-primeira-pagina-com-javascript.md#o-que-se-escreve-no-campo-entra-como-texto) e [Quem está de fora pede pelo código do item](04-heranca-e-composicao.md#quem-está-de-fora-pede-pelo-código-do-item). Para praticar: [laboratório](laboratorios/05-dom-e-elementos-da-pagina-laboratorio.md) e [ficha de exercícios](exercicios/05-dom-e-elementos-da-pagina-exercicios.md).

## Neste guia

1. [Parte 1: A página é feita de objetos](#parte-1-a-página-é-feita-de-objetos)
2. [Parte 2: O JavaScript cria os elementos](#parte-2-o-javascript-cria-os-elementos)
3. [Exemplo guiado: a página mostra todo o inventário](#exemplo-guiado-a-página-mostra-todo-o-inventário)

## Parte 1: A página é feita de objetos

No tema 01, o `querySelector` encontrava um elemento, e o `value` e o `textContent` liam-no e mudavam-no. Esta parte mostra o que são esses elementos. Os exemplos correm na página do inventário do fim do tema anterior, na consola, pela ordem das tabelas.

### A página é uma árvore de elementos

O script do inventário muda o texto das saídas a cada pedido, mas o `index.html` fica igual: o script nunca o lê nem o muda. Quando o browser abre a página, lê o HTML uma vez e cria um objeto para cada elemento. Os objetos ficam ligados uns aos outros como numa árvore genealógica: o `<main>` está dentro do `<body>`, e o `<h1>` e os parágrafos estão dentro do `<main>`.

Esta árvore chama-se **DOM** (em inglês, *Document Object Model*, o modelo de objetos do documento). O `document` do tema 01 é o objeto do topo, e o que se vê no ecrã é desenhado a partir do DOM, e não do ficheiro.

```mermaid
flowchart TB
    doc["document"] --> html["html"]
    html --> head["head"]
    html --> body["body"]
    body --> main["main"]
    main --> h1["h1<br>Inventário"]
    main --> p0["p, com as instruções"]
    main --> p1["p"]
    p1 --> l1["label<br>Código do item"]
    p1 --> i1["input<br>id=codigo"]
    main --> p2["p, com o label<br>e o input id=unidades"]
    main --> p3["p, com o button<br>id=botao-retirar"]
    main --> p4["p, com o output<br>id=mensagem"]
```

Cada seta liga um elemento aos que estão dentro dele, os seus filhos. O desenho só abre o parágrafo do código, com o `label` e o `input` em caixas próprias. Os outros parágrafos também têm elementos lá dentro, cada um com o seu objeto, e a caixa só os nomeia. As duas saídas dos itens ficaram de fora.

A árvore vê-se nas ferramentas do programador, no separador `Elements` (num browser em português, `Elementos`), o mesmo onde, no tema 01, viste as regras do CSS. Quando o script muda um elemento, o separador mostra a mudança, e o ficheiro continua como estava.

### Cada elemento é um objeto, com propriedades

Cada elemento do DOM é um objeto, com propriedades e métodos, tal como cada item é um objeto. Já usaste duas propriedades, o `value` de um campo e o `textContent` de uma saída. Há outras com o nome de um atributo do HTML, como o `id` e o `type`. E há outras que dizem como o elemento está, como o `disabled` (desativado) de um botão. Com 5 escrito no campo das unidades, a consola dá isto:

| Na consola | O que mostra |
| --- | --- |
| `campoUnidades` | O campo, escrito como HTML: `<input id="unidades" type="text">` |
| `campoUnidades.id` | `'unidades'` |
| `campoUnidades.type` | `'text'` |
| `campoUnidades.value` | `'5'` |
| `botaoRetirar.textContent = "Tirar"` | `'Tirar'`, e o botão passa a dizer Tirar |
| `botaoRetirar.disabled = true` | `true`, e o botão deixa de responder aos cliques |

O `campoUnidades` e o `botaoRetirar` são os `const` do script, e a consola conhece-os porque estão fora das funções. Ler uma propriedade não muda nada. Escrever numa propriedade muda o objeto, e o browser volta a desenhar a página.

O erro típico é enganares-te no nome. Com `botaoRetirar.disable = true`, sem o `d` do fim, a consola responde `true`, mas o botão continua ativo. O JavaScript criou no objeto uma propriedade nova, que o browser não usa, e não há nenhum erro.

Recarregar a página desfaz as duas mudanças: o botão volta a dizer Retirar e a responder. O browser lê outra vez o ficheiro e cria um DOM novo. As mudanças estavam só nos objetos, e os objetos antigos desapareceram com a página.

### Um elemento não é um item

A saída da flecha mostra `A01 Flecha, quantidade: 6`, e pode parecer o próprio item. É um elemento da página, com um texto. Com a página acabada de abrir:

| Passo | O que mostra a página | O que tem o item A01 |
| --- | --- | --- |
| Ao abrir | `A01 Flecha, quantidade: 6` | 6 |
| Na consola, `saidaFlecha.textContent = "A01 Flecha, quantidade: 99"` | `A01 Flecha, quantidade: 99` | 6 |
| Na página, um pedido de 1 ao A01 | `A01 Flecha, quantidade: 5` | 5 |

No segundo passo, a página mente, e o item continua com 6. No terceiro, a `mostrarItens` volta a escrever o que o inventário diz, e o 99 desaparece.

```mermaid
flowchart LR
    item["item A01, no #itens<br>quantidade 6"] -- "descreverItem" --> mostrar["mostrarItens"]
    mostrar -- "textContent" --> saida["output saida-flecha<br>o elemento da página"]
    consola["a consola"] -. "textContent = ... 99" .-> saida
```

A seta vai sempre do item para a saída. Mudar a saída não chega ao item.

O inventário, com os itens e as suas regras, é o **domínio** do programa: o assunto de que ele trata. Os itens são objetos do domínio, e a página só os mostra. Há quatro coisas que convém não confundir:

| O quê | O que é | Exemplo |
| --- | --- | --- |
| Um elemento da página | Um objeto do DOM, que o browser desenha | O `<output id="saida-flecha">`, no `const saidaFlecha` |
| Um item | Um objeto do domínio, com as regras do inventário | O item A01, no array privado do inventário |
| A classe `Item` | A descrição comum a todos os itens | O `class Item { ... }` do script |
| Um componente | Um pedaço da página que se escreve uma vez e se usa várias vezes, no React, a ferramenta para fazer páginas que vais usar no M13 | Ainda não existe nesta página |

O array que guarda os itens não é nenhuma destas quatro coisas: só junta os objetos do domínio. Os dados e as regras ficam de um lado, e a página que os mostra do outro. Por isso, a quantidade lê-se sempre do item, e nunca do texto de um elemento.

## Parte 2: O JavaScript cria os elementos

Na página do tema anterior, cada item tinha uma saída escrita no HTML. Para o pão aparecer, faltavam uma saída nova, um `const` e uma linha na `mostrarItens`. Esta parte põe o script a criar os elementos de uma lista e de um menu a partir do inventário, e um item novo aparece sozinho. Os excertos vão para o `inventario.js` da página do tema anterior.

### O inventário dá os textos, e não os itens

Para mostrar todos os itens, a página tem de saber quais são. Mas o inventário não entrega os seus itens a quem está de fora: estão no campo privado `#itens`. Dois métodos novos, o `descricoes` e o `codigos`, dão à página só textos: um array com a descrição de cada item e outro com os códigos. Entram na classe `Inventario`, a seguir ao `descreverItem`:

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

Cada método cria um array vazio, percorre os itens e junta-lhe um texto em cada volta, com o `push`, e no fim devolve-o. O `{string[]}` do JSDoc quer dizer "um array de textos". Com a flecha e a tocha registadas:

| Na consola | O que mostra |
| --- | --- |
| `inventario.descricoes()` | `(2) ['A01 Flecha, quantidade: 6', 'A02 Tocha, quantidade: 2']` |
| `inventario.codigos()` | `(2) ['A01', 'A02']` |
| `inventario.descricoes().push("A09 Falso, quantidade: 1")` | `3` |
| `inventario.descricoes().length` | `2` |

O `(2)` antes do array é o número de textos que ele tem. O `push` da terceira linha juntou um texto a um array, e devolveu o comprimento dele, 3. Mas cada chamada a `descricoes()` cria um array novo, e o inventário continua com os seus dois itens.

O erro típico é devolver o próprio `#itens`. Funciona, mas quem recebe esse array pode juntar-lhe um item com um código repetido, e o campo deixa de ser privado.

### O createElement cria um elemento novo

O HTML não sabe quantos itens há, mas o script sabe, e pode criar os elementos que fazem falta. O `document.createElement("p")` cria um elemento `<p>` novo e vazio, fora da página. O `append` (em inglês, juntar) é um método de cada elemento, que lhe junta outro elemento, no fim, como filho. Só então o elemento novo entra na árvore e aparece no ecrã.

| Na consola | Onde está o elemento | O que muda na página |
| --- | --- | --- |
| `const novo = document.createElement("p")` | Fora da árvore, vazio | Nada |
| `novo.textContent = "Experiência"` | Fora da árvore, com texto | Nada |
| `document.querySelector("main").append(novo)` | No fim do `<main>` | Aparece `Experiência` |

Este `append` não é o das listas do Python, que em JavaScript é o `push`: junta um elemento a outro elemento da página. O `querySelector("main")`, sem o `#`, encontra o primeiro elemento `<main>`. Um seletor com o nome de uma etiqueta procura por etiqueta, e com o `#` procura pelo `id`.

O erro típico é esquecer o `append`: o elemento existe, com o seu texto, mas a página não muda, e a consola não mostra nenhum erro.

### A lista mostra todos os itens

Em HTML, uma lista é um elemento `<ul>`, e cada linha dela é um `<li>`, dentro do `<ul>`. Com o `createElement`, as duas saídas fixas dão lugar a uma lista, vazia no HTML, com um título por cima:

```html
<h2>Itens</h2>
<ul id="lista-itens"></ul>
```

No script, o `const listaItens = document.querySelector("#lista-itens");` encontra-a, e a `mostrarItens` passa a criar um `<li>` por descrição:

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

O `replaceChildren` (em inglês, substitui os filhos), chamado sem nada entre os parênteses, tira todos os elementos que a lista tinha. A `mostrarItens` corre ao abrir e depois de cada pedido, e cria sempre a lista toda outra vez. Depois de um pedido de 2 ao A01, corre assim:

| Momento | `texto` | O que a lista tem |
| --- | --- | --- |
| Antes | nenhum | Duas linhas, com as quantidades antigas: 6 e 2 |
| `replaceChildren()` | nenhum | Nenhuma linha |
| Volta 1 | `'A01 Flecha, quantidade: 4'` | A linha da flecha |
| Volta 2 | `'A02 Tocha, quantidade: 2'` | As linhas da flecha e da tocha |

Em cada volta, a `linha` é um elemento novo. Agora basta um registo novo, `inventario.registar("A03", "Pão", 10);`, por baixo dos outros dois, para o pão aparecer na lista, sem mudar o HTML.

### O nome entra como texto

No tema 01 viste que o `innerHTML` lê o texto como HTML. Há uma forma de criar listas, comum em exemplos na internet, que o usa numa só linha: `listaItens.innerHTML += "<li>" + texto + "</li>";`. O `+=` junta o texto novo ao que já lá estava, como em Python.

No jogo, os jogadores dão nomes às suas armas e ferramentas. Com uma espada chamada `Espada <Excalibur>`, registada na consola com `inventario.registar("A04", "Espada <Excalibur>", 1)` e mostrada com `mostrarItens()`, as duas formas dão isto:

| Forma de criar a linha | O que a lista mostra |
| --- | --- |
| `createElement` e `textContent` | `A04 Espada <Excalibur>, quantidade: 1` |
| `innerHTML +=` | `A04 Espada , quantidade: 1` |

Com o `innerHTML`, o browser leu o `<Excalibur>` como uma etiqueta que não conhece, e o nome perdeu um bocado sem nenhuma mensagem. Um texto que vem dos dados, ou de quem usa a página, entra sempre pelo `textContent`.

### O menu dos códigos

Escrever o código à mão dá enganos, como o `a01` do tema anterior. Um `<select>` é um menu que se abre com um clique e deixa escolher uma opção. Cada opção é um elemento `<option>`. No HTML, o campo do código passa a ser um menu vazio, com o mesmo `id`, e o rótulo continua a apontar para ele:

```html
<p>
  <label for="codigo">Código do item</label>
  <select id="codigo"></select>
</p>
```

A função `preencherCodigos` cria uma opção por código, com o `const menuCodigos` a encontrar o menu pelo `id`:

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

Ao abrir, fica escolhida a primeira opção. O `value` do menu é o da opção escolhida, e muda com ela:

| Quem usa a página | O que o menu mostra | `menuCodigos.value` |
| --- | --- | --- |
| Ainda não fez nada | A01 | `'A01'` |
| Escolhe o A03 | A03 | `'A03'` |

O `value` é um texto, como o de um campo. Por isso, a função do clique só muda numa linha, `const codigo = menuCodigos.value;`. A `preencherCodigos` corre uma só vez, ao abrir, porque nesta página os códigos não mudam.

Um código que não existe deixa de se poder pedir pela página. A recusa do `#procurar` continua na classe, para os pedidos que chegam de outro sítio, como a consola: as regras não dependem da página.

## Exemplo guiado: a página mostra todo o inventário

O problema: na [página do tema anterior](04-heranca-e-composicao.md#exemplo-guiado-a-página-pede-ao-inventário), o HTML tinha uma saída para cada item, e o código escrevia-se num campo. Agora a página mostra todos os itens numa lista e os códigos num menu, criados pelo script. O inventário começa com a flecha A01, a tocha A02 e o pão A03, e o HTML não fala de nenhum.

### Passo 1: a página

No `index.html`, o parágrafo das instruções deixa de falar da flecha e da tocha, o campo do código passa a menu, e as duas saídas dão lugar à lista. Por baixo do `h1`, a página fica assim:

```html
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
```

No `estilos.css`, o `select` junta-se às regras do campo e do botão, para ter a mesma letra e o mesmo contorno no foco. As linhas da lista ganham o aspeto dos espaços de um inventário:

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

### Passo 2: o inventário e os elementos

A classe `Item` não muda, e a `Inventario` ganha o `descricoes` e o `codigos`. Por baixo, um terceiro registo junta o pão. Nos elementos, o menu e a lista tomam o lugar do campo do código e das duas saídas:

```js partial
const menuCodigos = document.querySelector("#codigo");
const listaItens = document.querySelector("#lista-itens");
```

A seguir vêm a `preencherCodigos` e a `mostrarItens`, das secções [O menu dos códigos](#o-menu-dos-códigos) e [A lista mostra todos os itens](#a-lista-mostra-todos-os-itens).

### Passo 3: o clique e o fim do script

A função do clique é a do tema anterior, com o código lido do menu. No fim do script, duas chamadas enchem o menu e a lista ao abrir:

```js partial
// O menu e a lista começam vazios no HTML; estas chamadas enchem-nos ao abrir.
preencherCodigos();
mostrarItens();
```

O menu enche-se uma vez, e a lista volta a criar-se depois de cada pedido, porque a função do clique acaba com a `mostrarItens();`. O ficheiro inteiro está na [paragem 5 do laboratório](laboratorios/05-dom-e-elementos-da-pagina-laboratorio.md#paragem-5).

### Passo 4: testar a página

Com a página aberta, a lista mostra os três itens, e o menu tem o A01 escolhido. Os pedidos da tabela fazem-se por esta ordem, sem recarregar:

| Pedido | Código | Unidades | A mensagem | A lista |
| --- | --- | --- | --- | --- |
| 1 | `A01` | `2` | vazia | Flecha com 4, tocha com 2, pão com 10 |
| 2 | `A02` | `3` | `Pedido recusado. Não há unidades suficientes.` | Igual |
| 3 | `A02` | `abc` | `Pedido recusado. As unidades a retirar têm de ser um número inteiro, 1 ou mais.` | Igual |
| 4 | `A03` | `10` | vazia | Flecha com 4, tocha com 2, pão com 0 |

Depois de cada pedido, a lista continua com três linhas, porque a `mostrarItens` começa por tirar as antigas. Um quarto item, registado no script, aparece no menu e na lista sem mais nenhuma linha de código.

## Erros frequentes

### A lista repete os itens depois de cada pedido

Ao abrir, a lista está certa. Depois do primeiro pedido, tem os itens duas vezes: os antigos, com as quantidades de antes, e os novos por baixo. Falta o `listaItens.replaceChildren();` no início da `mostrarItens`, e cada chamada junta as linhas às que já lá estavam. Põe-no antes do ciclo, e não dentro dele.

### O menu fica vazio

O menu não tem opções, e um pedido mostra `Pedido recusado. Não existe nenhum item com o código .`, porque um menu vazio tem o `value` vazio. A função `preencherCodigos` está escrita, mas ninguém a chama: falta a linha `preencherCodigos();` no fim do script.

## Palavras novas deste guia

- DOM: a árvore de objetos que o browser cria a partir do HTML, um objeto por elemento, e a partir da qual desenha a página.
- Domínio: o assunto de que o programa trata, com as suas regras, como o inventário; um objeto do domínio, como um item, é um objeto desse assunto.

## O que vem a seguir

No tema seguinte, Eventos e formulários, a página ganha um formulário para registar itens novos, e o menu e a lista passam a mudar com eles.

## Para saber mais

- [O `createElement`, na MDN](https://developer.mozilla.org/en-US/docs/Web/API/Document/createElement): como se cria um elemento novo, em inglês.
- [O `append`, na MDN](https://developer.mozilla.org/en-US/docs/Web/API/Element/append): como se junta um elemento a outro, em inglês.
- [O elemento `<select>`, na MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/select): o menu de opções e o seu `value`, em inglês.

![Rodapé](../imagens/rodape.png)
