![Cabeçalho](../imagens/cabecalho.png)

# Herança e composição em JavaScript

Neste guia, passas para JavaScript as duas maneiras de construir uma classe a partir de outras que conheces do M10. Com a herança, as notificações derivam de uma classe base, com `extends` e `super`. Com a composição, o inventário passa a criar e a guardar os seus artigos, e a página faz-lhe os pedidos pelo código.

Vais usar as notificações e o inventário do M10 e a classe `Artigo` do tema anterior. Rever: [Uma classe derivada que herda tudo](../01-programacao-orientada-objetos/05-heranca-polimorfismo.md#uma-classe-derivada-que-herda-tudo), [Uma variante com um dado novo e o `super()`](../01-programacao-orientada-objetos/05-heranca-polimorfismo.md#uma-variante-com-um-dado-novo-e-o-super), [O inventário passa os pedidos aos artigos](../01-programacao-orientada-objetos/04-composicao-modelacao.md#o-inventário-passa-os-pedidos-aos-artigos) e [O campo privado guarda a quantidade](03-interface-publica-e-campos-privados.md#o-campo-privado-guarda-a-quantidade). Para praticar: [laboratório](laboratorios/04-heranca-e-composicao-laboratorio.md) e [ficha de exercícios](exercicios/04-heranca-e-composicao-exercicios.md).

## Neste guia

1. [Parte 1: As notificações com herança](#parte-1-as-notificações-com-herança)
2. [Parte 2: O inventário guarda os seus artigos](#parte-2-o-inventário-guarda-os-seus-artigos)
3. [Exemplo guiado: a página pede ao inventário](#exemplo-guiado-a-página-pede-ao-inventário)

## Parte 1: As notificações com herança

No M10, as notificações foram um exemplo à parte, porque nenhuma classe do inventário é um caso particular de outra. Esta parte escreve-as em JavaScript. Os programas correm numa página de treino, como a da ficha do tema anterior: cada programa vai inteiro para o script dela, e o que mostra aparece na consola.

### Uma classe derivada, com `extends`

No M10, a notificação breve e a detalhada repetiam o construtor, e a herança tirou a repetição. A classe base, `Notificacao`, guarda o texto e sabe apresentar-se, e cada variante escreve só o que muda. Em Python, a classe base ia entre parênteses, a seguir ao nome da classe derivada. Em JavaScript, vai depois da palavra **`extends`** (em inglês, estende): `class NotificacaoBreve extends Notificacao` lê-se "a classe `NotificacaoBreve`, que é uma `Notificacao`". A classe derivada recebe da base todos os métodos, também o `constructor`.

A `NotificacaoBreve` deste programa tem as chavetas vazias. O `new NotificacaoBreve("Contagem concluída")` funciona? E o que mostra o `breve.apresentar()`?

```js
/**
 * Uma mensagem preparada para ser apresentada a alguém.
 */
class Notificacao {
  /**
   * Cria uma notificação com o texto que recebe.
   * @param {string} texto o texto da notificação, como "Contagem concluída"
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
   * Devolve o texto com "Aviso interno: " antes.
   * @returns {string} o texto com o aviso, como "Aviso interno: Material em falta"
   */
  apresentar() {
    return "Aviso interno: " + this.texto;
  }
}

const breve = new NotificacaoBreve("Contagem concluída");
const detalhada = new NotificacaoDetalhada("Material em falta");

console.log(breve.apresentar());
console.log(detalhada.apresentar());
console.log(breve instanceof NotificacaoBreve);
console.log(breve instanceof Notificacao);
console.log(breve instanceof NotificacaoDetalhada);
```

```text
Contagem concluída
Aviso interno: Material em falta
true
true
false
```

Funciona, e a breve apresenta-se só com o texto. As chavetas vazias são permitidas: a classe recebe tudo da base. Em Python, o corpo de uma classe não podia ficar vazio, e a breve tinha só a docstring. Como a breve não tem `constructor`, o `new` corre o da `Notificacao`, e o texto fica guardado no objeto novo.

As três últimas linhas usam o **`instanceof`** (em inglês, instância de), que faz o papel do `isinstance` do M10. A breve é uma `NotificacaoBreve`, a classe de onde foi criada, e é também uma `Notificacao`. Não é uma `NotificacaoDetalhada`: as duas classes derivadas são irmãs, e nenhuma é a outra.

| Python, no M10 | JavaScript |
| --- | --- |
| `class NotificacaoBreve(Notificacao):` | `class NotificacaoBreve extends Notificacao {` |
| Uma docstring, para o corpo não ficar vazio | `{}`, as chavetas vazias |
| `isinstance(breve, Notificacao)` | `breve instanceof Notificacao` |

### A variante redefine o método

A `NotificacaoDetalhada` recebeu da base um `apresentar`, mas escreveu o seu, com o mesmo nome. Como no M10, diz-se que redefine o método. Para saber que `apresentar` corre em cada chamada, o JavaScript segue a regra de procura do Python. Procura o método primeiro na classe do objeto e, se não o encontrar lá, na classe base.

| Chamada | Classe do objeto | Essa classe escreve o `apresentar`? | Onde o JavaScript o encontra | Resultado |
| --- | --- | --- | --- | --- |
| `breve.apresentar()` | `NotificacaoBreve` | Não | Na classe base, `Notificacao` | `Contagem concluída` |
| `detalhada.apresentar()` | `NotificacaoDetalhada` | Sim | Na própria classe | `Aviso interno: Material em falta` |

Redefinir não apaga o método da base: a breve continua a usá-lo. Quando `breve.apresentar()` corre o método escrito na `Notificacao`, o `this` é a breve, o objeto que está antes do ponto, como nos métodos do tema 02. Por isso, o `this.texto` é o texto da breve.

O erro típico é escrever o método da variante com outro nome, como `apresenta`. Não aparece erro nenhum: a regra de procura não encontra `apresentar` na detalhada, e ela passa a apresentar-se como a base, sem o aviso.

### O `super` chama o `constructor` da base

A notificação assinada guarda também quem a enviou, a origem, e por isso escreve o seu `constructor`, com dois parâmetros. No M10, a primeira linha do construtor era `super().__init__(texto)`, para o construtor da base guardar o texto. Em JavaScript, escreve-se só **`super(texto)`**: dentro de um `constructor`, o `super` com os parênteses chama o `constructor` da classe base.

```js
/**
 * Uma mensagem preparada para ser apresentada a alguém.
 */
class Notificacao {
  /**
   * Cria uma notificação com o texto que recebe.
   * @param {string} texto o texto da notificação, como "Contagem concluída"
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
 * Notificação que diz, no fim, quem a enviou.
 */
class NotificacaoAssinada extends Notificacao {
  /**
   * Cria uma notificação assinada: o texto fica guardado pelo constructor da base.
   * @param {string} texto o texto da notificação, como "Encomenda recebida"
   * @param {string} origem quem a enviou, como "Secretaria"
   */
  constructor(texto, origem) {
    // O super corre o constructor da Notificacao, que guarda o texto.
    // Tem de vir antes de qualquer this: até ele acabar, o objeto ainda não está pronto.
    super(texto);
    this.origem = origem;
  }

  /**
   * Devolve o texto seguido da origem, entre parênteses.
   * @returns {string} o texto assinado, como "Encomenda recebida (enviada por: Secretaria)"
   */
  apresentar() {
    return this.texto + " (enviada por: " + this.origem + ")";
  }
}

const assinada = new NotificacaoAssinada("Encomenda recebida", "Secretaria");

console.log(assinada.texto);
console.log(assinada.origem);
console.log(assinada.apresentar());
```

```text
Encomenda recebida
Secretaria
Encomenda recebida (enviada por: Secretaria)
```

O `new NotificacaoAssinada(...)` corre o `constructor` da assinada. A primeira linha dele pede ao da base que guarde o texto, e só depois a segunda guarda a origem. O `apresentar` da assinada usa os dois.

Em Python, esquecer o `super().__init__(texto)` só dava erro mais tarde, na primeira linha que lia o texto. Em JavaScript, o `super` é obrigatório: uma classe derivada que escreve o seu `constructor` tem de chamar o `super` antes de usar o `this`. Sem a linha do `super`, o programa para logo no `new`:

```text
Uncaught ReferenceError: Must call super constructor in derived class before accessing 'this' or returning from derived constructor
```

A mensagem quer dizer que, numa classe derivada, é preciso chamar o `constructor` da base antes de usar o `this` ou de acabar o `constructor`. A consola aponta para a linha do `this.origem`, a primeira que usa o `this`. A mesma mensagem aparece com o `super` escrito depois dessa linha. É um erro de execução: o script começou a correr e parou no `new`.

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

No script ficam a classe `Notificacao` e as três variantes dos dois programas anteriores, a `NotificacaoBreve`, a `NotificacaoDetalhada` e a `NotificacaoAssinada`, com a base primeiro. Por baixo delas, junta-se uma notificação de cada num array, e um `for...of` pede a cada uma que se apresente. O ciclo tem uma só linha de trabalho, igual nas três voltas:

```js partial
const avisos = [
  new NotificacaoBreve("Contagem concluída"),
  new NotificacaoDetalhada("Material em falta"),
  new NotificacaoAssinada("Encomenda recebida", "Secretaria"),
];

for (const aviso of avisos) {
  console.log(aviso.apresentar());
}
```

```text
Contagem concluída
Aviso interno: Material em falta
Encomenda recebida (enviada por: Secretaria)
```

O array escreve-se com os três `new` lá dentro, um por linha, e a vírgula depois do último é permitida, como em Python. Em cada volta, o `aviso` aponta para um objeto de outra classe, e a regra de procura encontra o `apresentar` dessa classe. É o polimorfismo do M10: o mesmo pedido, feito da mesma maneira, e cada objeto responde à sua maneira. O ciclo não pergunta de que variante é cada notificação, e uma variante nova entra no array sem mudar o ciclo.

```mermaid
flowchart LR
    ciclo["o for...of pede a cada uma:<br>aviso.apresentar()"] --> b["a breve"] --> rb["Contagem concluída"]
    ciclo --> d["a detalhada"] --> rd["Aviso interno: Material em falta"]
    ciclo --> a["a assinada"] --> ra["Encomenda recebida (enviada por: Secretaria)"]
```

Cada notificação recebe o mesmo pedido e responde com o `apresentar` da sua classe.

### A regra da base vale para as variantes

No M10 viste que, com o `super`, uma regra escrita no construtor da base vale também para as variantes, e fica escrita num só sítio. Em JavaScript é igual, e aqui vê-se a funcionar, com uma regra para o texto: não pode ficar vazio.

A `Notificacao` deste programa protege o texto como o tema anterior protegeu a quantidade, num campo privado, `#texto`. Tem só o getter, porque o texto não muda depois de a notificação ser criada. O `constructor` recusa um texto vazio com o `throw`:

```js
/**
 * Uma mensagem preparada para ser apresentada a alguém. O texto nunca fica vazio.
 */
class Notificacao {
  // O texto fica privado: depois de criada, a notificação não muda.
  #texto;

  /**
   * Cria uma notificação com o texto que recebe.
   * Lança um erro, e a notificação não chega a existir, se o texto estiver vazio.
   * @param {string} texto o texto da notificação, como "Contagem concluída"
   */
  constructor(texto) {
    if (texto === "") {
      throw new Error("O texto de uma notificação não pode ficar vazio.");
    }
    this.#texto = texto;
  }

  /**
   * Getter: devolve o texto da notificação, sem o mudar.
   * @returns {string} o texto, tal como está guardado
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

/**
 * Notificação que diz, no fim, quem a enviou.
 */
class NotificacaoAssinada extends Notificacao {
  /**
   * Cria uma notificação assinada: o texto passa pela verificação da base.
   * @param {string} texto o texto da notificação, como "Encomenda recebida"
   * @param {string} origem quem a enviou, como "Secretaria"
   */
  constructor(texto, origem) {
    super(texto);
    this.origem = origem;
  }

  /**
   * Devolve o texto seguido da origem, entre parênteses.
   * @returns {string} o texto assinado, como "Encomenda recebida (enviada por: Secretaria)"
   */
  apresentar() {
    // O #texto é privado da Notificacao: aqui, o texto lê-se pelo getter.
    return this.texto + " (enviada por: " + this.origem + ")";
  }
}

const assinada = new NotificacaoAssinada("Encomenda recebida", "Secretaria");
console.log(assinada.apresentar());

try {
  const vazia = new NotificacaoAssinada("", "Secretaria");
  console.log("Criada: " + vazia.apresentar());
} catch (erro) {
  console.log("Recusada: " + erro.message);
}
```

```text
Encomenda recebida (enviada por: Secretaria)
Recusada: O texto de uma notificação não pode ficar vazio.
```

A `NotificacaoAssinada` não faz nenhuma verificação, e mesmo assim a notificação vazia não chega a existir. O `new` corre o `constructor` da assinada, que chama o `super`, e o `throw` da base interrompe os dois. A linha que guarda a origem nunca corre.

```mermaid
flowchart TB
    criar["new NotificacaoAssinada('', 'Secretaria')"] --> assinada["constructor da NotificacaoAssinada"]
    assinada -- "super(texto)" --> base["constructor da Notificacao:<br>o texto está vazio?"]
    base -- "não" --> guarda["guarda o #texto e volta:<br>a assinada guarda a origem"]
    base -- "sim" --> erro["throw new Error:<br>a notificação não chega a existir"]
```

A criação passa sempre pelo `constructor` da base, e é lá que a regra está.

### A variante lê o texto pelo getter

No programa de cima, o `apresentar` da assinada lê o texto com `this.texto`, e não com `this.#texto`, mesmo sendo a assinada uma `Notificacao`. Com `this.#texto`, o browser recusava o script inteiro, com a mensagem do tema anterior:

```text
Uncaught SyntaxError: Private field '#texto' must be declared in an enclosing class
```

O `#texto` está declarado na `Notificacao`, e a classe que envolve aquela linha é a `NotificacaoAssinada`. Um campo privado só se usa dentro da classe que o declara, e nem as classes derivadas lhe chegam. Em Python, um atributo com sublinhado, como o `_quantidade` do M10, era só um aviso, e uma classe derivada podia usá-lo à vontade. Em JavaScript, uma variante usa a interface pública da base, como o resto do programa: aqui, o getter `texto`.

## Parte 2: O inventário guarda os seus artigos

Na página do tema anterior, o caderno e a pasta eram dois nomes soltos, `caderno` e `pasta`, e cada um tinha o seu botão e a sua função de clique. Nada impedia dois artigos com o mesmo código. No M10, a resposta foi um inventário que cria e guarda os artigos, numa relação de composição. Esta parte faz o mesmo em JavaScript.

Os programas desta parte correm numa página de treino com a classe `Artigo` do fim do tema anterior, igual, no início do script. Copia-a do `inventario.js` do laboratório desse tema, ou do ponto de partida [inventario-protegido](../exemplos/javascript-orientado-a-objetos/inventario-protegido/README.md). Os excertos vão por baixo dela.

### Um inventário não é um artigo

Com o `extends` à mão, pode parecer boa ideia pôr o inventário a herdar do artigo, para aproveitar o que ele já tem. No M10, em [Heranças sem sentido](../01-programacao-orientada-objetos/05-heranca-polimorfismo.md#heranças-sem-sentido), a frase "um inventário é um artigo" já era falsa. Em JavaScript, vê-se o que essa herança faz. Com esta linha por baixo da classe `Artigo`, no script, escreve-se na consola cada linha da tabela, por esta ordem:

```js partial
class Inventario extends Artigo {}
```

| Na consola | O que mostra |
| --- | --- |
| `new Inventario()` | `Uncaught Error: A quantidade tem de ser um número inteiro, 0 ou mais.` |
| `const sala = new Inventario("I01", "Inventário da sala", 0)` | `undefined` |
| `sala.retirar(2)` | `Uncaught Error: Não há unidades suficientes.` |
| `sala` | `Inventario {#quantidade: 0, codigo: 'I01', nome: 'Inventário da sala'}` |

O `Inventario` recebeu o `constructor` do `Artigo`. O `new Inventario()` não lhe dá valores, e o setter recusa a quantidade `undefined`. Com três valores, o inventário é criado, mas é um artigo: tem um código, um nome e uma quantidade, e o `retirar(2)` tenta tirar 2 unidades ao próprio inventário. Retirar 2 unidades de quê?

A relação certa é "tem": um inventário tem artigos. No M10, em [O nosso inventário: composição](../01-programacao-orientada-objetos/04-composicao-modelacao.md#o-nosso-inventário-composição), viste que é uma composição: o inventário cria cada artigo, e um artigo só faz sentido dentro do seu inventário. Por isso, a classe `Inventario` não herda de nenhuma: guarda os artigos. É uma composição no sentido estrito do M10, porque o inventário cria os artigos. Se recebesse artigos já criados, como a caixa de avisos do M10 recebe as notificações, seria uma agregação. Antes de continuares, tira do script a linha do `extends`.

### O inventário guarda os artigos num campo privado

Em Python, o inventário guardava os artigos numa lista, `_artigos`, com o sublinhado de "interno". Em JavaScript, o array dos artigos vai para um campo privado, `#artigos`, e o código de fora não lhe chega de maneira nenhuma: tem de pedir ao inventário. O início da classe e o método `registar` vão por baixo da classe `Artigo`:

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

O `constructor` não recebe nada, e por isso o inventário cria-se com `new Inventario()`. Cada inventário recebe o seu array, vazio. O `registar` faz três coisas, por esta ordem, como no M10. Primeiro, percorre os artigos e lança um erro se algum já tiver o código pedido. Depois, cria o artigo, com `new Artigo(...)`: é o todo que cria a parte, e é aí que se vê a composição. Por fim, junta-o ao array com o `push` (em inglês, empurrar), que é o `append` do Python.

Por baixo da classe, o script cria o inventário e regista os dois artigos:

```js partial
const inventario = new Inventario();
inventario.registar("A01", "Caderno", 6);
inventario.registar("A02", "Pasta", 2);
```

Na consola, escreve-se cada linha da tabela, por esta ordem:

| Na consola | O que mostra |
| --- | --- |
| `inventario` | `Inventario {#artigos: Array(2)}` |
| `inventario.registar("A01", "Cola", 3)` | `Uncaught Error: Já existe um artigo com o código A01.` |
| `inventario.registar("A03", "Régua", -1)` | `Uncaught Error: A quantidade tem de ser um número inteiro, 0 ou mais.` |
| `inventario.registar("A03", "Régua", 10)` | `undefined` |
| `inventario` | `Inventario {#artigos: Array(3)}` |

As duas recusas vêm de classes diferentes. O código repetido é recusado pelo inventário, antes de criar o artigo, porque só ele conhece todos os códigos. A quantidade -1 é recusada pelo setter do artigo, dentro do `new Artigo(...)`, antes do `push`. Nos dois casos, o array fica como estava. O `undefined` do terceiro registo é o que o `registar` devolve: nada, porque aceitou. O `Array(3)` é a forma de a consola dizer que o `#artigos` é um array com 3 elementos.

```mermaid
flowchart LR
    n>"inventario"] --> inv["objeto Inventario"]
    inv --> lista["#artigos, o array privado"]
    lista -- "posição 0" --> a1["artigo A01, Caderno, 6"]
    lista -- "posição 1" --> a2["artigo A02, Pasta, 2"]
```

Depois dos dois primeiros registos, o script só tem um nome, `inventario`. Os artigos estão no array privado, e só se chega a eles através do inventário.

### O inventário encontra o artigo e passa-lhe o pedido

Para retirar unidades ao A01, o inventário tem de encontrar o artigo com esse código. No M10, a procura ficava num método interno, `_procurar`, com o sublinhado. Em JavaScript, um método também pode ser privado. Um **método privado** é um método com o nome começado por `#`, como um campo privado, que só o código de dentro da classe pode chamar, com `this.#procurar(...)`. Os três métodos entram na classe, a seguir ao `registar`:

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

O `return` dentro do ciclo acaba o `#procurar` mal encontra o artigo, como no M10. O `retirar` e o `descreverArtigo` fazem o mesmo caminho: o `#procurar` encontra o artigo, e o pedido passa para ele. É o encaminhamento do M10. O inventário não repete nenhuma regra das unidades, que são do artigo, e só trata do que só ele sabe: os códigos.

Com o script a criar o inventário e os dois artigos, como na secção anterior, a consola dá isto, por esta ordem:

| Na consola | O que mostra |
| --- | --- |
| `inventario.retirar("A01", 2)` | `4` |
| `inventario.retirar("A07", 1)` | `Uncaught Error: Não existe nenhum artigo com o código A07.` |
| `inventario.retirar("A02", 5)` | `Uncaught Error: Não há unidades suficientes.` |
| `inventario.descreverArtigo("A01")` | `'A01 Caderno, quantidade: 4'` |
| `inventario.procurar("A01")` | `Uncaught TypeError: inventario.procurar is not a function` |

A primeira recusa vem do `#procurar` do inventário, e a segunda do `retirar` do artigo. O último pedido falha porque o método se chama `#procurar` e é privado: sem o `#`, não existe.

```mermaid
flowchart TB
    pedido["inventario.retirar('A02', 5)"] --> inv["retirar do inventário"]
    inv -- "this.#procurar('A02')" --> proc["#procurar: devolve o artigo A02"]
    proc --> inv2["retirar do inventário"]
    inv2 -- "artigo.retirar(5)" --> art["retirar do artigo A02:<br>5 é mais do que as 2 unidades"]
    art -. "throw: o erro volta" .-> inv2
    inv2 -. "sem catch: o erro continua" .-> fora["quem fez o pedido"]
```

O pedido desce até ao artigo, que o recusa. O inventário não tem nenhum `try`, e a recusa atravessa-o até quem fez o pedido, como no M10.

### Quem está de fora pede pelo código

Com o inventário, o resto do programa deixa de ter um nome para cada artigo. Não há `caderno` nem `pasta`: fala-se só com o inventário, pelo código. Quem faz o pedido continua a apanhar a recusa com o `try` e o `catch` do tema anterior, sem precisar de saber quem recusou. Este excerto vai por baixo das linhas que criam o inventário:

```js partial
try {
  inventario.retirar("A07", 1);
  console.log("Pedido aceite.");
} catch (erro) {
  console.log("Pedido recusado. " + erro.message);
}
```

```text
Pedido recusado. Não existe nenhum artigo com o código A07.
```

Com `"A01"` em vez de `"A07"`, aparecia `Pedido aceite.`, e a mensagem de uma recusa do artigo, como a falta de unidades, chegava ao mesmo `catch`. Na página, isto quer dizer que um só botão serve todos os artigos: a função do clique lê o código e as unidades nos campos e faz este pedido. No tema anterior, cada artigo precisava do seu botão e da sua função de clique.

| Na página do tema anterior | Com o inventário |
| --- | --- |
| Um nome para cada artigo: `caderno` e `pasta` | Um só nome, `inventario`, e os artigos pelo código |
| Um botão e uma função de clique por artigo | Um botão e uma função de clique para todos |
| Nada impede dois artigos com o mesmo código | O `registar` recusa um código repetido |

## Exemplo guiado: a página pede ao inventário

O problema: na página do tema anterior, cada artigo tinha o seu botão. Agora a página tem um campo para o código do artigo, um campo para as unidades e um só botão, Retirar. O inventário cria o caderno A01 e a pasta A02, e a página só fala com ele. Num pedido recusado, mostra `Pedido recusado.` e a razão, venha ela do inventário ou do artigo, e as quantidades ficam iguais.

### Passo 1: a página

A página ganha o campo do código, com o seu rótulo, e os dois botões passam a um. O `index.html` completo:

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

O `estilos.css` não muda. As saídas continuam a ser três: a das mensagens e uma para cada artigo.

### Passo 2: as duas classes e o inventário

O script começa pela classe `Artigo` do tema anterior, igual, e pela classe `Inventario` da Parte 2, com o `#artigos`, o `registar`, o `#procurar`, o `retirar` e o `descreverArtigo`. Por baixo das duas classes, o script cria o inventário e regista os dois artigos:

```js partial
// O inventário nasce vazio, e os dois artigos nascem dentro dele.
const inventario = new Inventario();
inventario.registar("A01", "Caderno", 6);
inventario.registar("A02", "Pasta", 2);
```

Os `const caderno` e `const pasta` do tema anterior saem do script, porque os artigos passam a ser do inventário.

### Passo 3: os elementos e o que a página mostra

O script encontra os seis elementos da página, com o campo do código e o botão novo:

```js partial
const campoCodigo = document.querySelector("#codigo");
const campoUnidades = document.querySelector("#unidades");
const botaoRetirar = document.querySelector("#botao-retirar");
const saidaMensagem = document.querySelector("#mensagem");
const saidaCaderno = document.querySelector("#saida-caderno");
const saidaPasta = document.querySelector("#saida-pasta");
```

A função `mostrarArtigos` pede a descrição de cada artigo ao inventário, pelo código:

```js partial
/**
 * Mostra na página a descrição dos dois artigos, cada uma na sua saída.
 * Não devolve nada: muda o texto das duas saídas.
 */
function mostrarArtigos() {
  saidaCaderno.textContent = inventario.descreverArtigo("A01");
  saidaPasta.textContent = inventario.descreverArtigo("A02");
}
```

### Passo 4: o clique pede ao inventário

A função do clique lê os dois campos e faz o pedido dentro de um `try`. O código entra como texto, tal como está, porque os códigos são textos. As unidades passam por `Number`, como no tema anterior.

```mermaid
flowchart LR
    clique["clique em Retirar"] --> funcao["aoCarregarEmRetirar<br>lê o código e as unidades"]
    funcao -- "dentro do try" --> inv["inventario.retirar(codigo, unidades)"]
    inv -- "código que não existe" --> erro["throw new Error"]
    inv -- "passa o pedido" --> art["retirar do artigo"]
    art -- "unidades inválidas" --> erro
    art -- "pedido aceite" --> vazia["a mensagem apaga-se"]
    erro --> apanha["catch (erro):<br>a saída mostra erro.message"]
```

As duas recusas, a do inventário e a do artigo, chegam ao mesmo `catch`. O `inventario.js` completo:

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

Comparado com o do tema anterior, o ficheiro tem a classe `Inventario` a seguir à classe `Artigo`, que não mudou. Cria o inventário em vez do caderno e da pasta. Por baixo, há um `const` para o campo do código, o botão novo no lugar dos dois, a `mostrarArtigos` a pedir ao inventário e uma só função de clique.

### Passo 5: testar a página

Com a página aberta, os pedidos da tabela fazem-se por esta ordem, sem recarregar:

| Pedido | Código | Unidades | A mensagem | O caderno | A pasta |
| --- | --- | --- | --- | --- | --- |
| Ao abrir | nada | nada | vazia | `A01 Caderno, quantidade: 6` | `A02 Pasta, quantidade: 2` |
| 1 | `A01` | `2` | vazia | `A01 Caderno, quantidade: 4` | `A02 Pasta, quantidade: 2` |
| 2 | `A07` | `1` | `Pedido recusado. Não existe nenhum artigo com o código A07.` | `A01 Caderno, quantidade: 4` | `A02 Pasta, quantidade: 2` |
| 3 | `A02` | `3` | `Pedido recusado. Não há unidades suficientes.` | `A01 Caderno, quantidade: 4` | `A02 Pasta, quantidade: 2` |
| 4 | `A02` | `abc` | `Pedido recusado. As unidades a retirar têm de ser um número inteiro, 1 ou mais.` | `A01 Caderno, quantidade: 4` | `A02 Pasta, quantidade: 2` |
| 5 | `A02` | `2` | vazia | `A01 Caderno, quantidade: 4` | `A02 Pasta, quantidade: 0` |

O pedido 2 é recusado pelo inventário, e os pedidos 3 e 4 pelo artigo, mas a página trata as três recusas da mesma maneira. Com o campo do código vazio, a mensagem diz `Pedido recusado. Não existe nenhum artigo com o código .`: o texto vazio também não é um código.

## Erros frequentes

### `Uncaught ReferenceError: Cannot access 'Notificacao' before initialization`

Aparece ao abrir a página, apontada à linha do `extends`. Quer dizer que o script não pode usar a `Notificacao` antes de ela ser criada: a classe derivada está escrita por cima da classe base. O `extends` corre quando a classe derivada é criada, e nessa altura a base ainda não existe. Escreve sempre a classe base primeiro, e as derivadas por baixo dela.

### `Uncaught SyntaxError: Unexpected identifier '#procurar'`

O browser recusa o script inteiro, e a página fica com as saídas vazias. Num método do inventário, a chamada está escrita `#procurar(codigo)`, sem o `this.` antes. Um método privado chama-se sempre sobre o objeto, como os outros: escreve `this.#procurar(codigo)`.

### `Uncaught TypeError: this[#artigos] is not iterable`

Aparece no primeiro `registar`, apontada à linha do `for...of`. Quer dizer que o `#artigos` não é uma coisa que o `for...of` consiga percorrer (iterable, em inglês). A consola escreve o campo como `this[#artigos]`: é o `this.#artigos` do teu código. A linha `#artigos;` declara o campo, mas não lhe dá valor, e o campo fica `undefined`. Falta o `this.#artigos = [];` no `constructor`.

### A mensagem diz `Pedido recusado. Não existe nenhum artigo com o código a01.`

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
