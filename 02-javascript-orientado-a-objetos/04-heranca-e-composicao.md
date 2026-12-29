![Cabeçalho](../imagens/cabecalho.png)

# Herança e composição em JavaScript

Neste guia, passas para JavaScript as duas maneiras de construir uma classe a partir de outras que conheces do M10. Com a herança, as notificações derivam de uma classe base, com `extends` e `super`. Com a composição, o inventário passa a criar e a guardar os seus itens, e a página faz-lhe os pedidos pelo código.

Vais usar as notificações e o inventário do M10 e a classe `Item` do tema anterior. Rever: [Uma classe derivada que herda tudo](../01-programacao-orientada-objetos/05-heranca-polimorfismo.md#uma-classe-derivada-que-herda-tudo), [Uma variante com um dado novo e o `super()`](../01-programacao-orientada-objetos/05-heranca-polimorfismo.md#uma-variante-com-um-dado-novo-e-o-super), [O inventário passa os pedidos aos itens](../01-programacao-orientada-objetos/04-composicao-modelacao.md#o-inventário-passa-os-pedidos-aos-itens) e [O campo privado guarda a quantidade](03-interface-publica-e-campos-privados.md#o-campo-privado-guarda-a-quantidade). Para praticar: [laboratório](laboratorios/04-heranca-e-composicao-laboratorio.md) e [ficha de exercícios](exercicios/04-heranca-e-composicao-exercicios.md).

## Neste guia

1. [Parte 1: As notificações com herança](#parte-1-as-notificações-com-herança)
2. [Parte 2: O inventário guarda os seus itens](#parte-2-o-inventário-guarda-os-seus-itens)
3. [Exemplo guiado: a página pede ao inventário](#exemplo-guiado-a-página-pede-ao-inventário)

## Parte 1: As notificações com herança

Esta parte escreve em JavaScript as notificações do M10. São as de um servidor do jogo, onde várias pessoas jogam ao mesmo tempo. Os programas correm numa página de treino, como a da ficha do tema anterior, e o que mostram aparece na consola.

### Uma classe derivada, com `extends`

Em Python, a classe base ia entre parênteses, a seguir ao nome da classe derivada. Em JavaScript, vai depois da palavra **`extends`** (em inglês, estende): `class NotificacaoBreve extends Notificacao` lê-se "a classe `NotificacaoBreve`, que é uma `Notificacao`". A classe derivada recebe da base todos os métodos, também o `constructor`.

A `NotificacaoBreve` deste programa tem as chavetas vazias. O `new NotificacaoBreve("Começou a chover")` funciona? E o que mostra o `breve.apresentar()`?

```js
/**
 * Uma mensagem do jogo, preparada para ser apresentada a um jogador.
 */
class Notificacao {
  /**
   * Cria uma notificação com o texto que recebe.
   * @param {string} texto o texto da notificação, como "Começou a chover"
   */
  constructor(texto) {
    this.texto = texto;
  }

  /**
   * Devolve o texto da notificação, pronto a mostrar.
   * @returns {string} o texto, tal como está guardado
   */
  apresentar() {
    return this.texto;
  }
}

/**
 * Notificação que apresenta só o texto: faz tudo como a classe base.
 */
class NotificacaoBreve extends Notificacao {}

/**
 * Notificação que apresenta o texto com um aviso antes.
 */
class NotificacaoDetalhada extends Notificacao {
  /**
   * Devolve o texto com "Aviso do servidor: " antes.
   * @returns {string} o texto com o aviso, como "Aviso do servidor: Reinício às 20h"
   */
  apresentar() {
    return "Aviso do servidor: " + this.texto;
  }
}

const breve = new NotificacaoBreve("Começou a chover");
const detalhada = new NotificacaoDetalhada("Reinício às 20h");

console.log(breve.apresentar());
console.log(detalhada.apresentar());
console.log(breve instanceof NotificacaoBreve);
console.log(breve instanceof Notificacao);
console.log(breve instanceof NotificacaoDetalhada);
```

```text
Começou a chover
Aviso do servidor: Reinício às 20h
true
true
false
```

Funciona, e a breve apresenta-se só com o texto. Como a breve não tem `constructor`, o `new` corre o da `Notificacao`, e o texto fica guardado no objeto novo.

As três últimas linhas usam o **`instanceof`** (em inglês, instância de), que faz o papel do `isinstance` do M10. A breve é uma `NotificacaoBreve`, a classe de onde foi criada, e é também uma `Notificacao`. Não é uma `NotificacaoDetalhada`: as duas classes derivadas são irmãs, e nenhuma é a outra.

| Python, no M10 | JavaScript |
| --- | --- |
| `class NotificacaoBreve(Notificacao):` | `class NotificacaoBreve extends Notificacao {` |
| Uma docstring, para o corpo não ficar vazio | `{}`, as chavetas vazias |
| `isinstance(breve, Notificacao)` | `breve instanceof Notificacao` |

### A variante redefine o método

A `NotificacaoDetalhada` recebeu da base um `apresentar`, mas escreveu o seu, com o mesmo nome: redefine o método, como no M10. A [regra de procura](../01-programacao-orientada-objetos/05-heranca-polimorfismo.md#uma-variante-que-redefine-um-método) também é a mesma. O JavaScript procura o método primeiro na classe do objeto e, se não o encontrar lá, na classe base. O `detalhada.apresentar()` corre o da detalhada, e o `breve.apresentar()` corre o da `Notificacao`, com a breve no `this`.

O erro típico é escrever o método da variante com outro nome, como `apresenta`. Não aparece erro nenhum: a regra de procura não encontra `apresentar` na detalhada, e ela passa a apresentar-se como a base, sem o aviso.

### O `super` chama o `constructor` da base

A notificação assinada guarda também quem a enviou, a origem, e por isso escreve o seu `constructor`, com dois parâmetros. No M10, a primeira linha do construtor era `super().__init__(texto)`, para o construtor da base guardar o texto. Em JavaScript, escreve-se só **`super(texto)`**: dentro de um `constructor`, o `super` com os parênteses chama o `constructor` da classe base. Esta classe vai por baixo das outras três, no mesmo script, no lugar das linhas de teste:

```js partial
/**
 * Notificação que diz, no fim, quem a enviou.
 */
class NotificacaoAssinada extends Notificacao {
  /**
   * Cria uma notificação assinada: o texto fica guardado pelo constructor da base.
   * @param {string} texto o texto da notificação, como "Vem jogar"
   * @param {string} origem quem a enviou, como "Rita"
   */
  constructor(texto, origem) {
    // O super corre o constructor da Notificacao, que guarda o texto.
    // Tem de vir antes de qualquer this: até ele acabar, o objeto ainda não está pronto.
    super(texto);
    this.origem = origem;
  }

  /**
   * Devolve o texto seguido da origem, entre parênteses.
   * @returns {string} o texto assinado, como "Vem jogar (enviada por: Rita)"
   */
  apresentar() {
    return this.texto + " (enviada por: " + this.origem + ")";
  }
}

const assinada = new NotificacaoAssinada("Vem jogar", "Rita");
console.log(assinada.apresentar());
```

```text
Vem jogar (enviada por: Rita)
```

O `new NotificacaoAssinada(...)` corre o `constructor` da assinada. A primeira linha dele pede ao da base que guarde o texto, e só depois a segunda guarda a origem.

Em Python, esquecer o `super().__init__(texto)` só dava erro mais tarde, na primeira linha que lia o texto. Em JavaScript, o `super` é obrigatório: uma classe derivada que escreve o seu `constructor` tem de chamar o `super` antes de usar o `this`. Sem a linha do `super`, ou com ela depois do `this.origem`, o programa para logo no `new`:

```text
Uncaught ReferenceError: Must call super constructor in derived class before accessing 'this' or returning from derived constructor
```

A mensagem quer dizer que, numa classe derivada, é preciso chamar o `constructor` da base antes de usar o `this` ou de acabar o `constructor`. A consola aponta para a linha do `this.origem`, a primeira que usa o `this`.

<details>
<summary>Para ires mais longe: o `super` noutros métodos</summary>

Fora do `constructor`, o `super` com um ponto chama um método da classe base, para o mesmo objeto. Assim, o `apresentar` da assinada aproveita o da base, que devolve o texto, e só lhe junta a origem:

```js partial
  apresentar() {
    return super.apresentar() + " (enviada por: " + this.origem + ")";
  }
```

O resultado é o mesmo. É o `super().descricao()` das [resoluções dos temas de treino](../projeto/temas-de-treino-resolucoes.md#coleção-de-jogos), em JavaScript.

</details>

### O mesmo pedido a todas as variantes

Por baixo das quatro classes, no lugar das linhas de teste, junta-se uma notificação de cada variante num array, e um `for...of` pede a cada uma que se apresente. O ciclo tem uma só linha de trabalho, igual nas três voltas:

```js partial
const avisos = [
  new NotificacaoBreve("Começou a chover"),
  new NotificacaoDetalhada("Reinício às 20h"),
  new NotificacaoAssinada("Vem jogar", "Rita")
];

for (const aviso of avisos) {
  console.log(aviso.apresentar());
}
```

```text
Começou a chover
Aviso do servidor: Reinício às 20h
Vem jogar (enviada por: Rita)
```

Em cada volta, o `aviso` aponta para um objeto de outra classe, e a regra de procura decide que `apresentar` corre. É o [polimorfismo do M10](../01-programacao-orientada-objetos/05-heranca-polimorfismo.md#o-mesmo-pedido-a-todas-as-variantes): o mesmo pedido, e cada objeto responde à sua maneira. O ciclo não pergunta de que variante é cada notificação, e uma variante nova entra no array sem mudar o ciclo.

O erro típico é fazer essa pergunta, com um `if` e um `instanceof` para cada classe. O programa funciona, mas cada variante nova obriga a mudar o ciclo.

### A regra da base vale para as variantes

Uma regra escrita no `constructor` da base vale também para as variantes, porque a criação de cada uma passa por ele. Esta versão da `Notificacao` não aceita um texto vazio, e guarda-o num campo privado, `#texto`, como o tema anterior guardou a quantidade. Tem só o getter, porque o texto não muda depois de a notificação ser criada. Substitui a `Notificacao` do script, e as três variantes ficam como estão:

```js partial
/**
 * Uma mensagem do jogo, preparada para ser apresentada a um jogador. O texto nunca fica vazio.
 */
class Notificacao {
  #texto;

  /**
   * Cria uma notificação com o texto que recebe.
   * Lança um erro, e a notificação não chega a existir, se o texto estiver vazio.
   * @param {string} texto o texto da notificação, como "Começou a chover"
   */
  constructor(texto) {
    if (texto === "") {
      throw new Error("O texto de uma notificação não pode ficar vazio.");
    }
    this.#texto = texto;
  }

  /**
   * Getter: devolve o texto da notificação, sem o mudar.
   * @returns {string} o texto guardado
   */
  get texto() {
    return this.#texto;
  }

  /**
   * Devolve o texto da notificação, pronto a mostrar.
   * @returns {string} o texto, tal como está guardado
   */
  apresentar() {
    return this.texto;
  }
}
```

O programa mostra o mesmo de antes. Com este excerto no fim, tenta criar uma assinada sem texto:

```js partial
try {
  const vazia = new NotificacaoAssinada("", "Rita");
  console.log(vazia.apresentar());
} catch (erro) {
  console.log("Recusada: " + erro.message);
}
```

```text
Recusada: O texto de uma notificação não pode ficar vazio.
```

A `NotificacaoAssinada` não faz nenhuma verificação, e mesmo assim a notificação vazia não chega a existir. O `new` corre o `constructor` da assinada, que chama o `super`, e o `throw` da base interrompe os dois. A linha que guarda a origem nunca corre.

### A variante lê o texto pelo getter

O `apresentar` da assinada lê o texto com `this.texto`, e não com `this.#texto`, mesmo sendo a assinada uma `Notificacao`. Com `this.#texto`, o browser recusava o script inteiro, com a mensagem do tema anterior:

```text
Uncaught SyntaxError: Private field '#texto' must be declared in an enclosing class
```

Um campo privado só se usa dentro da classe que o declara, e nem as classes derivadas lhe chegam:

| Onde está a linha | `this.#texto` | `this.texto`, o getter |
| --- | --- | --- |
| Na `Notificacao`, que declara o `#texto` | Lê o texto | Lê o texto |
| Na `NotificacaoAssinada`, que deriva dela | Erro de escrita: o script não corre | Lê o texto |

Em Python, um atributo com sublinhado, como o `_quantidade` do M10, era só um aviso, e uma classe derivada podia usá-lo à vontade. Em JavaScript, uma variante usa a interface pública da base, como o resto do programa.

## Parte 2: O inventário guarda os seus itens

Na página do tema anterior, a flecha e a tocha eram dois nomes soltos, e cada uma tinha o seu botão e a sua função de clique. Nada impedia dois itens com o mesmo código. No M10, a resposta foi um inventário que cria e guarda os seus objetos, numa relação de composição. Esta parte faz o mesmo em JavaScript.

Os programas desta parte correm numa página de treino com a classe `Item` do fim do tema anterior, igual, no início do script. Copia-a do `inventario.js` do laboratório desse tema, ou do ponto de partida [inventario-protegido](../exemplos/javascript-orientado-a-objetos/inventario-protegido/README.md). Os excertos vão por baixo dela.

### Um inventário não é um item

Com o `extends` à mão, pode parecer boa ideia pôr o inventário a herdar do item, para aproveitar o que ele já tem. Uma linha como `class Inventario extends Item {}` até corre, e um `new Inventario("I01", "Inventário", 0)` cria um objeto. Só que esse objeto tem um código, um nome, uma quantidade e o método `retirar`. Um `retirar(2)` responde `Não há unidades suficientes.`, como se o próprio inventário fosse um monte de flechas.

A frase "um inventário é um item" é falsa, como nas [heranças sem sentido](../01-programacao-orientada-objetos/05-heranca-polimorfismo.md#heranças-sem-sentido) do M10. A relação certa é "tem": um inventário tem itens. É uma [composição](../01-programacao-orientada-objetos/04-composicao-modelacao.md#o-nosso-inventário-composição). O objeto `Item` não é a flecha do jogo: é a linha do inventário que diz "Flecha, 6". Sem o inventário, essa linha não diz nada, e é ele que a cria. Se recebesse itens já criados, como a caixa de avisos do M10 recebe as notificações, seria uma agregação.

### O inventário guarda os itens num campo privado

Em Python, a lista do inventário tinha o nome começado por sublinhado, que era só um aviso. Em JavaScript, o array dos itens vai para um campo privado, `#itens`, e o código de fora não lhe chega de maneira nenhuma: tem de pedir ao inventário. O início da classe e o método `registar` vão por baixo da classe `Item`:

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
}
```

O `constructor` não recebe nada, e cada inventário nasce com o seu array, vazio. O `registar` faz três coisas, por esta ordem, como no M10. Primeiro, percorre os itens e lança um erro se algum já tiver o código pedido. Depois, cria o item. Por fim, junta-o ao array com o `push` (em inglês, empurrar), que é o `append` do Python. No jogo, 70 flechas ocupam dois espaços; aqui são um só item, com 70.

Por baixo da classe, o script cria o inventário e regista os dois itens:

```js partial
const inventario = new Inventario();
inventario.registar("A01", "Flecha", 6);
inventario.registar("A02", "Tocha", 2);
```

Na consola, escreve-se cada linha da tabela, por esta ordem:

| Na consola | O que mostra |
| --- | --- |
| `inventario` | `Inventario {#itens: Array(2)}` |
| `inventario.registar("A01", "Carvão", 3)` | `Uncaught Error: Já existe um item com o código A01.` |
| `inventario.registar("A03", "Pão", -1)` | `Uncaught Error: A quantidade tem de ser um número inteiro, 0 ou mais.` |
| `inventario.registar("A03", "Pão", 10)` | `undefined` |
| `inventario` | `Inventario {#itens: Array(3)}` |

As duas recusas vêm de classes diferentes. O código repetido é recusado pelo inventário, antes de criar o item, porque só ele conhece todos os códigos. A quantidade -1 é recusada pelo setter do item, dentro do `new Item(...)`, antes do `push`. Nos dois casos, o array fica como estava. No terceiro registo não houve erro, e por isso foi aceite. O `undefined` aparece porque o `registar` não devolve nada. O `Array(3)` é a forma de a consola dizer que o `#itens` é um array com 3 elementos.

### O inventário encontra o item e passa-lhe o pedido

Para retirar unidades ao A01, o inventário tem de encontrar o item com esse código. No M10, a procura ficava num método interno, `_procurar`, com o sublinhado. Em JavaScript, um método também pode ser privado. Um **método privado** é um método com o nome começado por `#`, como um campo privado, que só o código de dentro da classe pode chamar, com `this.#procurar(...)`. Os três métodos entram na classe, a seguir ao `registar`:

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

O `return` dentro do ciclo acaba o `#procurar` mal encontra o item. O `retirar` e o `descreverItem` fazem o mesmo caminho: o `#procurar` encontra o item, e o pedido passa para ele. É o encaminhamento do M10. O inventário não repete nenhuma regra das unidades, que são do item, e só trata do que só ele sabe: os códigos.

Com o script a criar o inventário e os dois itens, como na secção anterior, a consola dá isto, por esta ordem:

| Na consola | Quem responde | O que mostra |
| --- | --- | --- |
| `inventario.retirar("A01", 2)` | O item aceita | `4` |
| `inventario.retirar("A07", 1)` | O inventário recusa, no `#procurar` | `Uncaught Error: Não existe nenhum item com o código A07.` |
| `inventario.retirar("A02", 5)` | O item recusa, no seu `retirar` | `Uncaught Error: Não há unidades suficientes.` |
| `inventario.descreverItem("A01")` | O item descreve-se | `'A01 Flecha, quantidade: 4'` |

O código de fora não chega ao `#procurar`. Uma linha como `console.log(inventario.#procurar("A01"));`, no script, fora da classe, impede o script inteiro de correr, como no campo privado:

```text
Uncaught SyntaxError: Private field '#procurar' must be declared in an enclosing class
```

A mensagem fala de um campo (field, em inglês), mas é a mesma para os métodos. Na consola, o Chrome deixa chamá-lo, porque a consola é uma ferramenta de quem procura erros.

O inventário não tem nenhum `try`. A recusa do item atravessa-o até quem fez o pedido, como em [O caminho de uma recusa](../01-programacao-orientada-objetos/04-composicao-modelacao.md#o-caminho-de-uma-recusa), no M10.

### Quem está de fora pede pelo código do item

Com o inventário, o resto do programa deixa de ter um nome para cada item. Não há `flecha` nem `tocha`: fala-se só com o inventário, pelo código do item. Quem faz o pedido continua a apanhar a recusa com o `try` e o `catch` do tema anterior, sem precisar de saber quem recusou. Este excerto vai por baixo das linhas que criam o inventário:

```js partial
try {
  inventario.retirar("A07", 1);
  console.log("Pedido aceite.");
} catch (erro) {
  console.log("Pedido recusado. " + erro.message);
}
```

```text
Pedido recusado. Não existe nenhum item com o código A07.
```

Com `"A01"` em vez de `"A07"`, aparecia `Pedido aceite.`. Como o pedido leva o código do item, um só botão serve todos:

| Na página do tema anterior | Com o inventário |
| --- | --- |
| Um nome para cada item: `flecha` e `tocha` | Um só nome, `inventario`, e os itens pelo código |
| Um botão e uma função de clique por item | Um botão e uma função de clique para todos |
| Nada impede dois itens com o mesmo código | O `registar` recusa um código repetido |

## Exemplo guiado: a página pede ao inventário

O problema: na [página do tema anterior](03-interface-publica-e-campos-privados.md#exemplo-guiado-a-página-diz-porque-recusou), cada item tinha o seu botão. Agora a página tem um campo para o código do item, um campo para as unidades e um só botão, Retirar. O inventário cria a flecha A01 e a tocha A02, e a página só fala com ele. Num pedido recusado, mostra `Pedido recusado.` e a razão, venha ela do inventário ou do item.

### Passo 1: a página

A página ganha o campo do código, com o seu rótulo, por cima do das unidades, e os dois botões passam a um:

```html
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
```

As saídas continuam a ser três: a das mensagens e uma para cada item.

### Passo 2: as classes, o inventário e os elementos

O script começa pela classe `Item` do tema anterior, igual, e pela classe `Inventario` da Parte 2. Por baixo delas, as três linhas que criam o inventário e registam os dois itens tomam o lugar dos `const flecha` e `const tocha`, que saem do script. Nos elementos, o campo do código e o botão novo tomam o lugar dos dois botões antigos:

```js partial
const campoCodigo = document.querySelector("#codigo");
const botaoRetirar = document.querySelector("#botao-retirar");
```

A função `mostrarItens` pede a descrição de cada item ao inventário, pelo código:

```js partial
/**
 * Mostra na página a descrição dos dois itens, cada uma na sua saída.
 * Não devolve nada: muda o texto das duas saídas.
 */
function mostrarItens() {
  saidaFlecha.textContent = inventario.descreverItem("A01");
  saidaTocha.textContent = inventario.descreverItem("A02");
}
```

### Passo 3: o clique pede ao inventário

Uma só função de clique lê os dois campos e faz o pedido dentro de um `try`. O código entra como texto, tal como está, porque os códigos são textos. As unidades passam por `Number`, como no tema anterior:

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

As duas ligações dos botões antigos dão lugar a uma:

```js partial
botaoRetirar.addEventListener("click", aoRetirar);
```

A chamada do fim, `mostrarItens();`, fica igual. O ficheiro inteiro está no exemplo [inventario-composicao](../exemplos/javascript-orientado-a-objetos/inventario-composicao/README.md).

### Passo 4: testar a página

Com a página aberta, os pedidos da tabela fazem-se por esta ordem, sem recarregar:

| Pedido | Código | Unidades | A mensagem | As flechas | As tochas |
| --- | --- | --- | --- | --- | --- |
| Ao abrir | nada | nada | vazia | `A01 Flecha, quantidade: 6` | `A02 Tocha, quantidade: 2` |
| 1 | `A01` | `2` | vazia | `A01 Flecha, quantidade: 4` | `A02 Tocha, quantidade: 2` |
| 2 | `A07` | `1` | `Pedido recusado. Não existe nenhum item com o código A07.` | `A01 Flecha, quantidade: 4` | `A02 Tocha, quantidade: 2` |
| 3 | `A02` | `3` | `Pedido recusado. Não há unidades suficientes.` | `A01 Flecha, quantidade: 4` | `A02 Tocha, quantidade: 2` |
| 4 | `A02` | `abc` | `Pedido recusado. As unidades a retirar têm de ser um número inteiro, 1 ou mais.` | `A01 Flecha, quantidade: 4` | `A02 Tocha, quantidade: 2` |
| 5 | `A02` | `2` | vazia | `A01 Flecha, quantidade: 4` | `A02 Tocha, quantidade: 0` |

Quem recusa o pedido 2 é o inventário, e os pedidos 3 e 4 recusa-os o item. As três recusas chegam ao mesmo `catch`. Com o campo do código vazio, a mensagem diz `Pedido recusado. Não existe nenhum item com o código .`: o texto vazio também não é um código.

## Erros frequentes

### `Uncaught ReferenceError: Cannot access 'Notificacao' before initialization`

Aparece ao abrir a página, apontada à linha do `extends`. Quer dizer que o script não pode usar a `Notificacao` antes de ela ser criada: a classe derivada está escrita por cima da classe base. O `extends` corre quando a classe derivada é criada, e nessa altura a base ainda não existe. Escreve sempre a classe base primeiro, e as derivadas por baixo dela.

### `Uncaught SyntaxError: Unexpected identifier '#procurar'`

O browser recusa o script inteiro, e a página fica com as saídas vazias. Num método do inventário, a chamada está escrita `#procurar(codigo)`, sem o `this.` antes. Um método privado chama-se sempre sobre o objeto, como os outros: escreve `this.#procurar(codigo)`.

### `Uncaught TypeError: this[#itens] is not iterable`

Aparece no primeiro `registar`, apontada à linha do `for...of`. Quer dizer que o `#itens` não é uma coisa que o `for...of` consiga percorrer (iterable, em inglês). A consola escreve o campo como `this[#itens]`: é o `this.#itens` do teu código. A linha `#itens;` declara o campo, mas não lhe dá valor, e o campo fica `undefined`. Falta o `this.#itens = [];` no `constructor`.

### A mensagem diz `Pedido recusado. Não existe nenhum item com o código a01.`

O código foi escrito em minúsculas. O `#procurar` compara os códigos com o `===`, que compara os textos letra a letra, e `"a01"` não é `"A01"`. A página não tem erro: escreve o código como foi registado, `A01`.

## Palavras novas deste guia

- Método privado: um método com o nome começado por `#`, que só o código de dentro da classe pode chamar, como `this.#procurar(codigo)`.

## O que vem a seguir

No tema seguinte, O DOM e os elementos da página, vês que cada elemento da página é um objeto que o JavaScript lê e muda.

## Para saber mais

- [A herança de classes, na MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/extends): o `extends`, com exemplos, em inglês.
- [O `super`, na MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/super): o `super` no `constructor` e noutros métodos, em inglês.
- [O `push`, na MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/push): como se junta um valor no fim de um array, em inglês.

![Rodapé](../imagens/rodape.png)
