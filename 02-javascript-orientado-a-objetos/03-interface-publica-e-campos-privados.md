![Cabeçalho](../imagens/cabecalho.png)

# Interface pública e campos privados

Neste guia, a classe `Item` passa a proteger a sua quantidade, como fizeste em Python no M10. Guardas a quantidade num campo privado, recusas os valores impossíveis com um erro e apanhas a recusa, para a página dizer porque não aceitou um pedido.

Vais usar a classe `Item` do tema anterior e as ideias do encapsulamento do M10. Rever: [As regras que devem continuar verdadeiras](../01-programacao-orientada-objetos/03-encapsulamento-contratos.md#as-regras-que-devem-continuar-verdadeiras), [Recusar a sério, com `raise`](../01-programacao-orientada-objetos/03-encapsulamento-contratos.md#recusar-a-sério-com-raise), [A propriedade `quantidade`](../01-programacao-orientada-objetos/03-encapsulamento-contratos.md#a-propriedade-quantidade) e [Tratar a recusa com `try` e `except`](../01-programacao-orientada-objetos/03-encapsulamento-contratos.md#tratar-a-recusa-com-try-e-except). Para praticar: [laboratório](laboratorios/03-interface-publica-e-campos-privados-laboratorio.md) e [ficha de exercícios](exercicios/03-interface-publica-e-campos-privados-exercicios.md).

## Neste guia

1. [Parte 1: A quantidade protegida](#parte-1-a-quantidade-protegida)
2. [Parte 2: O pedido com contrato](#parte-2-o-pedido-com-contrato)
3. [Exemplo guiado: a página diz porque recusou](#exemplo-guiado-a-página-diz-porque-recusou)

## Parte 1: A quantidade protegida

No fim do tema anterior, a página aceitou um pedido de `2.5`, e ficaste com 3.5 flechas. Na consola, `flecha.quantidade = -5` também era aceite. No M10 viste que a quantidade tem uma invariante, "é sempre um número inteiro, 0 ou mais", e que é o próprio objeto quem a deve fazer cumprir. Esta parte faz o mesmo em JavaScript.

Os programas desta parte e da seguinte correm numa página de treino, como a da ficha do tema anterior. Cada programa novo substitui o que lá estava no script, e o que mostra aparece na consola.

### O campo privado guarda a quantidade

Em Python, a quantidade ficava em `_quantidade`, e o sublinhado era só um aviso: o código de fora podia mexer nela na mesma. Em JavaScript, há uma forma de guardar um valor a que o código de fora não chega de maneira nenhuma.

Um **campo privado** é um valor guardado no objeto, com um nome começado por `#`, que só o código de dentro da classe pode ler ou mudar. Não tem nada que ver com o campo de texto da página, onde se escrevem as unidades. Declara-se no início da classe, e usa-se sempre com o `this.` e o `#`. Para o resto do programa ler a quantidade, a classe dá-lhe um getter: um método com `get` antes do nome, que se lê sem parênteses, como o `@property` do M10.

```js
/**
 * Um item do inventário do jogo, com a quantidade guardada num campo privado.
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
    this.#quantidade = quantidade;
  }

  /**
   * Getter: devolve a quantidade atual, sem a mudar.
   * @returns {number} as unidades que existem
   */
  get quantidade() {
    return this.#quantidade;
  }
}

const flecha = new Item("A01", "Flecha", 6);
console.log(flecha.quantidade);
flecha.quantidade = -5;
console.log(flecha.quantidade);
```

A penúltima linha tenta pôr a quantidade em -5. O que mostra o segundo `console.log`?

```text
6
6
```

O `flecha.quantidade` chama o getter, que devolve o `#quantidade`. A classe ainda não tem um setter, e por isso a atribuição de fora é ignorada, sem mensagem. A quantidade só muda dentro da classe, onde se escreve `this.#quantidade`.

O código de fora também não consegue escrever o nome com o `#`. Uma linha como `console.log(flecha.#quantidade);`, no script, fora da classe, impede o script inteiro de correr:

```text
Uncaught SyntaxError: Private field '#quantidade' must be declared in an enclosing class
```

A mensagem quer dizer que o campo privado `#quantidade` tem de estar declarado numa classe que envolva aquela linha. É um erro de escrita: o browser recusa o script antes de correr a primeira linha. A mesma mensagem aparece dentro da classe, quando falta a linha que declara o campo, `#quantidade;`.

<details>
<summary>Para ires mais longe: a consola mostra o campo privado</summary>

Se escreveres `flecha` na consola do Chrome, aparece `Item {#quantidade: 6, codigo: 'A01', nome: 'Flecha'}`. A consola deixa ver, e até mudar, um campo privado, porque é uma ferramenta para quem procura erros. O código da página não consegue.

</details>

### O `throw` recusa um pedido

Só com o getter, ninguém de fora consegue corrigir a quantidade, mesmo com um valor válido. Falta um setter, que aceite os valores bons e recuse os maus, e para isso é preciso saber recusar. No M10, recusava-se com o `raise`.

Em JavaScript, recusa-se com o **`throw`** (em inglês, atirar): lança um erro, e a função acaba nessa linha. O erro cria-se com `new Error`, com a mensagem entre parênteses. O que o Python chamava exceção, o JavaScript chama erro.

Esta função, ainda sem nenhuma classe, faz as contas às tochas que colocas na parede:

```js
/**
 * Devolve as tochas que ficam depois de colocares algumas na parede.
 * Lança um erro se quiseres colocar mais do que as que tens.
 * @param {number} tochas as tochas que tens
 * @param {number} quantas as tochas que queres colocar
 * @returns {number} as tochas que ficam
 */
function colocarTochas(tochas, quantas) {
  if (quantas > tochas) {
    throw new Error("Não tens tochas suficientes.");
  }
  return tochas - quantas;
}

console.log(colocarTochas(8, 3));
console.log(colocarTochas(8, 9));
console.log("Fim do programa.");
```

A consola mostra duas coisas, e não três:

```text
5
Uncaught Error: Não tens tochas suficientes.
```

Linha a linha, as duas chamadas fazem isto:

| Linha da função | `colocarTochas(8, 3)` | `colocarTochas(8, 9)` |
| --- | --- | --- |
| `if (quantas > tochas)` | `3 > 8` é `false`: salta o bloco | `9 > 8` é `true`: entra no bloco |
| `throw new Error(…)` | Não corre | Lança o erro, e a função acaba aqui |
| `return tochas - quantas;` | Devolve `5` | Não corre |
| O `console.log` que a chamou | Mostra `5` | Não mostra nada: não recebeu nenhum valor |

O `Fim do programa.` também não aparece. No tema 01 viste que o `Uncaught` quer dizer "não apanhado": ninguém tratou o erro, e o script parou nessa linha.

Sem o `throw`, a segunda chamada devolvia -1, um número de tochas que não existe, e o programa continuava com ele. Um `return` com uma mensagem também não resolvia: quem chamou a função recebia um texto no lugar de um número. O `throw` separa as duas coisas. Se a função devolve um valor, o pedido foi aceite. Se lança um erro, foi recusado.

### O setter recusa com um erro

Em JavaScript, o setter é um método com `set` antes do nome, com o mesmo nome do getter. Corre sempre que se escreve `flecha.quantidade = valor`, e o valor chega no parâmetro. Na classe `Item`, entra a seguir ao getter, e recusa com o `throw`:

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

O `Number.isInteger(valor)` dá `true` se o valor for um número inteiro, e faz o papel do `isinstance(valor, int)` do M10. A condição lê-se "se o valor não é inteiro, ou é negativo". Para experimentar o setter, o programa fica com a classe e a linha que cria a flecha, sem os dois `console.log` e a atribuição do fim. A consola dá isto, por esta ordem:

| Na consola | O que acontece | `flecha.quantidade` a seguir |
| --- | --- | ---: |
| `flecha.quantidade = 10` | Aceite | `10` |
| `flecha.quantidade = 0` | Aceite: as flechas acabaram | `0` |
| `flecha.quantidade = -1` | `Uncaught Error: A quantidade tem de ser um número inteiro, 0 ou mais.` | `0` |
| `flecha.quantidade = 2.5` | O mesmo erro | `0` |
| `flecha.quantidade = "6"` | O mesmo erro: com aspas, é um texto | `0` |

O 0 e o -1 são os dois lados da fronteira da regra: o 0 é o último valor aceite, e o -1 o primeiro recusado. Depois de cada recusa, a quantidade continua a ser a última que foi aceite. No jogo, um item que se gasta todo desaparece do inventário. No nosso programa continua, com 0, para se saber o que falta ir buscar.

```mermaid
flowchart TD
    pedido["flecha.quantidade = valor"] --> setter["set quantidade(valor)"]
    setter --> pergunta["o valor é inteiro, 0 ou mais?"]
    pergunta -- "não" --> erro["throw new Error<br>a quantidade fica como estava"]
    pergunta -- "sim" --> guarda["this.#quantidade = valor"]
```

A atribuição chama o setter, e o setter faz a pergunta antes de guardar. Se a resposta for não, o `throw` manda o erro para trás, e o campo privado não muda.

<details>
<summary>Para ires mais longe: outros tipos de erro</summary>

O `Error` é o tipo de erro mais geral. O JavaScript tem outros, mais específicos, como o `RangeError`, para um número fora dos limites, e o `TypeError`, para um valor do tipo errado. Também se lançam com `throw new RangeError("…")`. Nesta disciplina, uma recusa usa sempre o `Error`, porque a mensagem já diz o que está mal.

</details>

### Uma construção inválida não cria nenhum item

O setter protege as atribuições, mas o `constructor` de cima guarda o valor diretamente em `this.#quantidade`, sem verificar. Um `new Item("A03", "Pão", -1)` criava um item com -1 pães, errado desde o primeiro momento.

A solução é a do M10: o `constructor` também passa pelo setter. Basta escrever `this.quantidade = quantidade;`, sem o `#`. Assim, a regra está escrita num só sítio, e serve para a criação e para as alterações. Com essa mudança, este excerto vai a seguir à linha que cria a flecha:

```js partial
const pao = new Item("A03", "Pão", -1);
console.log("O pão foi criado.");
```

```text
Uncaught Error: A quantidade tem de ser um número inteiro, 0 ou mais.
```

O `throw` do setter interrompe o `constructor` e o `new`. O pão nunca chega a existir, e o `console.log` de baixo nunca corre.

À direita da mensagem, a consola aponta para a linha do `throw`, dentro do setter. Por baixo, lista as chamadas que levaram ao erro, como o traceback do Python, mas pela ordem contrária. Primeiro vem o setter, depois o `new Item` e, no fim, a linha do `new`, onde está a causa. A linha da mensagem é uma pista, e não a resposta. Antes de continuares, tira estas duas linhas do programa.

### Um método ou um setter

A quantidade também se podia corrigir com um método normal, `alterarQuantidade(valor)`, com a mesma verificação e o mesmo `throw`. As duas formas protegem o item da mesma maneira, e mudam na forma de as usar:

| | Com o método | Com o setter |
| --- | --- | --- |
| Corrigir a quantidade | `flecha.alterarQuantidade(10);` | `flecha.quantidade = 10;` |
| Ler a quantidade | Precisa de outro método, ou do getter | `flecha.quantidade`, com o getter |
| O que se vê no código | Que corre um método | Uma atribuição, que corre o setter sem se ver |

Nesta disciplina, a quantidade usa o setter, como o `@property` do M10. Lê-se e escreve-se com o mesmo nome, e o `constructor` e os métodos da classe também passam por ele, com `this.quantidade = …`. O método fica para as operações que não são "pôr um valor", como retirar unidades.

### O validador `static`

O setter pergunta se um valor serve para quantidade. É uma pergunta que não precisa de nenhum item: o 2.5 não serve para nenhum. O próprio `Number.isInteger` é assim. O `Number` é o mesmo que converte o texto do campo num número, e também tem métodos seus. Chamam-se com o nome dele antes do ponto, como em `Number.isInteger(2.5)`, e não com um número.

Os métodos normais também estão escritos na classe, mas chamam-se com um item antes do ponto, que passa a ser o `this`. Um método **`static`** (em inglês, estático) pertence só à classe: declara-se com `static` antes do nome e chama-se com o nome da classe antes do ponto. Como não há nenhum item antes do ponto, não há quantidade para ler: o método só trabalha com o valor que recebe. Este validador entra na classe, a seguir ao setter:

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

O setter passa a usá-lo, com `if (!Item.quantidadeValida(valor)) {`. Na consola:

| Na consola | O que mostra |
| --- | --- |
| `Item.quantidadeValida(4)` | `true` |
| `Item.quantidadeValida(-1)` | `false` |
| `Item.quantidadeValida("4")` | `false` |
| `flecha.quantidadeValida(4)` | `Uncaught TypeError: flecha.quantidadeValida is not a function` |

O último erro quer dizer que `flecha.quantidadeValida` não é uma função: um método `static` só se chama com `Item` antes do ponto, e um item não o tem. A regra fica escrita uma vez, com um nome que diz o que verifica, e pode usar-se antes de criar um item.

### A interface pública do item

No M10, a [interface pública](../01-programacao-orientada-objetos/03-encapsulamento-contratos.md#interface-pública-aquilo-que-o-objeto-deixa-usar) de um objeto era o que ele deixa usar a quem está de fora. O item protegido deixa ler e escrever o `codigo`, o `nome` e a quantidade, esta sempre pelo getter e pelo setter. Deixa também chamar os métodos `retirar` e `descrever`, que vêm do tema anterior.

```mermaid
flowchart LR
    fora["o código de fora<br>as funções dos cliques<br>e o resto do script"] --> publico
    subgraph item["um item"]
        publico["a interface pública<br>codigo, nome<br>get e set quantidade<br>retirar, descrever"] --> privado["#quantidade"]
    end
    fora -. "não chega" .-> privado
```

O código de fora só usa a interface pública, e é ela que lê e escreve o `#quantidade`, sempre pelas regras da classe. A seta tracejada é o acesso direto, que o `#` impede. O validador fica fora do desenho, porque pertence à classe, e não a cada item.

## Parte 2: O pedido com contrato

A quantidade está protegida, mas o método `retirar` ainda recusa os pedidos sem dizer nada: devolve a quantidade igual, e quem fez o pedido não sabe porquê. Esta parte dá-lhe um contrato, como o do M10, e mostra como o código que faz o pedido fica a saber da recusa.

### O pedido verifica-se no método

No M10 viste que há [dois zeros diferentes](../01-programacao-orientada-objetos/01-entidades-estado-acoes.md#uma-operação-tem-de-respeitar-regras). Ficar com 0 unidades é um estado válido; retirar 0 unidades é um pedido inválido. A regra do estado está no setter. As regras do pedido ficam no próprio método: as unidades a retirar têm de ser um número inteiro, 1 ou mais, e não podem passar do que existe.

No M10, a falta de unidades ficava para o setter, e a recusa chegava com a mensagem da quantidade, que não diz a quem pede o que correu mal. Aqui, o `retirar` verifica-a antes, para dar a mensagem certa. Este `retirar` substitui o do tema anterior, na classe, a seguir ao validador:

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

O método verifica as duas regras do pedido antes de mudar alguma coisa, cada uma com a sua mensagem. Com a flecha acabada de criar, escreve-se cada linha da tabela, por esta ordem, sem recarregar:

| Na consola | O que acontece |
| --- | --- |
| `flecha.retirar(2)` | Aceite: devolve `4` |
| `flecha.retirar(0)` | `Uncaught Error: As unidades a retirar têm de ser um número inteiro, 1 ou mais.` |
| `flecha.retirar(2.5)` | O mesmo erro |
| `flecha.retirar(5)` | `Uncaught Error: Não há unidades suficientes.` |
| `flecha.retirar(4)` | Aceite: devolve `0` |

O `4`, com 4 flechas, é a fronteira do "não pode passar do que existe": retirar tudo é aceite. Nenhuma recusa mexe na quantidade.

### Quem faz o pedido apanha a recusa

Uma recusa que ninguém apanha faz parar o script. Numa página, a função do clique fica a meio, e a pessoa não vê mensagem nenhuma.

Para apanhar o erro, usa-se o `try` (tentar) e o **`catch`** (apanhar), que fazem o papel do `try` e do `except` do Python. O código que pode ser recusado vai dentro do `try`. Este excerto vai por baixo do programa da secção anterior, com a flecha acabada de criar:

```js partial
try {
  flecha.retirar(2);
  console.log("Pedido aceite.");
} catch (erro) {
  console.log("Pedido recusado. " + erro.message);
}
console.log("Ficas com " + flecha.quantidade + " flechas.");
```

O pedido é possível, e a consola mostra:

```text
Pedido aceite.
Ficas com 4 flechas.
```

Agora troca o `2` por `9` e recarrega. O que mostra?

```text
Pedido recusado. Não há unidades suficientes.
Ficas com 6 flechas.
```

As duas versões correm linhas diferentes:

| Linha | Com `retirar(2)` | Com `retirar(9)` |
| --- | --- | --- |
| `flecha.retirar(…);` | Fica com 4 e devolve | Lança o erro, e o `try` fica por aqui |
| `console.log("Pedido aceite.");` | Corre | Não corre |
| `} catch (erro) {` | O bloco é saltado | Recebe o erro em `erro` |
| `console.log("Pedido recusado. " …)` | Não corre | Corre, com a mensagem do `throw` |
| `console.log("Ficas com " …)` | Corre | Corre |

Num `try`, corre sempre um de dois caminhos: ou as linhas todas do `try`, ou as do `try` até ao erro e as do `catch`. O que vem depois corre nos dois casos, porque o erro foi apanhado. O `erro` é o objeto que o `new Error` criou, e a mensagem está na propriedade `message`.

| Python, no M10 | JavaScript |
| --- | --- |
| `raise ValueError("…")` | `throw new Error("…");` |
| `try:` | `try {` |
| `except ValueError as erro:` | `} catch (erro) {` |
| `print(erro)` | `console.log(erro.message);` |

Há uma diferença: o `except ValueError` só apanhava esse tipo de exceção. O `catch` apanha qualquer erro de execução que aconteça dentro do `try`, também os que vêm de um engano teu, como chamar um método com o nome mal escrito. Por isso, o `try` fica só com o pedido e com as linhas que dependem dele.

<details>
<summary>Para ires mais longe: recusar devolvendo a mensagem</summary>

As [resoluções dos temas de treino](../projeto/temas-de-treino-resolucoes.md) do projeto recusam sem erros: cada pedido devolve um texto vazio quando é aceite, ou a mensagem da recusa. Em JavaScript, o `retirar` também podia ser assim, e quem faz o pedido via se o texto vinha vazio. Só que um setter e um `constructor` não conseguem devolver uma mensagem a quem os chamou. Com essa forma, um `new Item("A03", "Pão", -1)` criava o item na mesma, e por isso a classe recusa com o `throw`.

</details>

## Exemplo guiado: a página diz porque recusou

O problema: a [página do tema anterior](02-do-objeto-literal-a-classe.md#exemplo-guiado-a-flecha-e-a-tocha-na-mesma-página), com as flechas e as tochas, aceitava o `2.5` e recusava os pedidos impossíveis sem dizer nada. Agora a classe protege a quantidade, e a página tem uma saída para as mensagens. Num pedido recusado, mostra `Pedido recusado.` e a razão, e as quantidades ficam iguais. Num pedido aceite, a mensagem apaga-se.

### Passo 1: a classe protegida, testada na consola

A classe junta o que as duas partes construíram: o campo privado, o getter, o setter, o validador `static` e o `retirar` com contrato. O `descrever` fica igual ao do tema anterior, e o `this.quantidade` dele passa agora pelo getter. O script começa pela classe e pelos dois itens:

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
```

Com o `index.html` do tema anterior e um `inventario.js` só com este bloco, testa-se a classe na consola, pela ordem da tabela:

| Na consola | O que se espera, pelas regras | O que a consola mostra |
| --- | --- | --- |
| `tocha.retirar(1)` | Pedido possível: fica 1 | `1` |
| `tocha.retirar(2)` | Mais do que o que existe | `Uncaught Error: Não há unidades suficientes.` |
| `flecha.retirar(2.5)` | Não é um número inteiro | `Uncaught Error: As unidades a retirar têm de ser um número inteiro, 1 ou mais.` |
| `flecha.quantidade = -3` | Uma quantidade impossível | `Uncaught Error: A quantidade tem de ser um número inteiro, 0 ou mais.` |
| `flecha.descrever()` | A flecha não mudou | `'A01 Flecha, quantidade: 6'` |

As recusas aparecem como `Uncaught Error`, porque na consola ninguém as apanha. Na página, as funções dos cliques vão apanhá-las.

### Passo 2: a saída das mensagens

A página é a do tema anterior, com uma saída a mais, por baixo do parágrafo dos botões:

```html
      <p>
        <output id="mensagem"></output>
      </p>
```

No script, por baixo dos dois itens, estão os elementos do tema anterior, e entra mais um:

```js partial
const saidaMensagem = document.querySelector("#mensagem");
```

A função `mostrarItens`, que escreve a descrição dos dois itens, fica como estava.

### Passo 3: os cliques apanham a recusa

Cada função de clique faz o pedido dentro de um `try`. Se o pedido for aceite, a mensagem apaga-se. Se for recusado, o `catch` escreve a razão na saída das mensagens. Nos dois casos, a página volta a mostrar os itens.

```mermaid
flowchart LR
    clique["clique em Retirar flechas"] --> funcao["aoRetirarFlechas"]
    funcao -- "dentro do try" --> metodo["flecha.retirar(unidades)"]
    metodo -- "pedido aceite" --> vazia["a mensagem apaga-se"]
    metodo -- "pedido inválido" --> lanca["throw new Error"]
    lanca --> apanha["catch (erro)"]
    apanha --> mensagem["a saída mostra erro.message"]
```

O erro nasce no `throw` do `retirar`, dentro da classe, e volta para trás até ao `catch` da função do clique, que o mostra na página:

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

As ligações dos botões e a chamada do fim, `mostrarItens();`, ficam iguais às do tema anterior. O ficheiro inteiro está no exemplo [inventario-protegido](../exemplos/javascript-orientado-a-objetos/inventario-protegido/README.md).

### Passo 4: testar a página

Com a página aberta, faz-se esta sequência de pedidos, sem recarregar:

| Pedido | Escreves no campo | Carregas em | A mensagem | As flechas | As tochas |
| --- | --- | --- | --- | --- | --- |
| Ao abrir | nada | nada | vazia | `A01 Flecha, quantidade: 6` | `A02 Tocha, quantidade: 2` |
| 1 | `2.5` | Retirar flechas | `Pedido recusado. As unidades a retirar têm de ser um número inteiro, 1 ou mais.` | `A01 Flecha, quantidade: 6` | `A02 Tocha, quantidade: 2` |
| 2 | `2` | Retirar flechas | vazia | `A01 Flecha, quantidade: 4` | `A02 Tocha, quantidade: 2` |
| 3 | `3` | Retirar tochas | `Pedido recusado. Não há unidades suficientes.` | `A01 Flecha, quantidade: 4` | `A02 Tocha, quantidade: 2` |
| 4 | `abc` | Retirar tochas | `Pedido recusado. As unidades a retirar têm de ser um número inteiro, 1 ou mais.` | `A01 Flecha, quantidade: 4` | `A02 Tocha, quantidade: 2` |
| 5 | `2` | Retirar tochas | vazia | `A01 Flecha, quantidade: 4` | `A02 Tocha, quantidade: 0` |

O pedido 1 é o `2.5` que o tema anterior aceitava, e agora é recusado com a razão. O `abc` dá `NaN` no `Number`, e o `NaN` não é um número inteiro. O pedido 5 deixa as tochas a 0, um estado válido, e a mensagem apaga-se.

## Erros frequentes

### `Uncaught RangeError: Maximum call stack size exceeded`

Aparece logo ao abrir a página, e as saídas ficam vazias. Quer dizer que se passou o tamanho máximo da pilha de chamadas: o setter chamou-se a si próprio, uma vez dentro da outra, vezes demais. Acontece quando o setter guarda o valor em `this.quantidade`, sem o `#`. Escrever em `this.quantidade` chama o setter outra vez, que volta a escrever e a chamar-se, sem fim, até o browser desistir. É o `RecursionError` do M10. Dentro do setter, guarda sempre no campo privado, com `this.#quantidade = valor;`.

### A mensagem diz `Pedido recusado. undefined`

O `catch` escreveu `erro.mensagem`, em português. A propriedade do erro com a mensagem chama-se `message`, em inglês, e uma propriedade que não existe dá `undefined`, sem aviso. Escreve `erro.message`.

### Todos os pedidos são recusados, mesmo o `2`

A página diz `Pedido recusado. As unidades a retirar têm de ser um número inteiro, 1 ou mais.` para qualquer valor. Falta o `Number` na função do clique, e o método recebe o texto `"2"`, que não é um número inteiro. No tema anterior, o `<=` convertia o texto sozinho, e o engano não se via. Converte o valor do campo com `Number(campoUnidades.value)`.

### `Uncaught TypeError: Cannot set property quantidade of #<Item> which has only a getter`

A mensagem aparece ao abrir a página e quer dizer que não se pode dar um valor à propriedade `quantidade`, porque ela só tem getter. Dentro da classe, uma linha escreve `this.quantidade = …` antes de existir o setter, ou o setter tem outro nome. Enquanto só houver getter, a classe escreve com o `#`, como em `this.#quantidade = quantidade;`. Com o setter, confirma que se chama `quantidade`, como o getter.

### A mensagem diz `Pedido recusado. flecha.retira is not a function`

A página trata um nome mal escrito como uma recusa do item. O método `retira` não existe, e o `catch`, que apanha qualquer erro do `try`, mostrou a mensagem dele. A consola não mostra nada, porque o erro foi apanhado. Compara o nome do método com o da classe, letra a letra.

## Palavras novas deste guia

- Campo privado: um valor guardado no objeto, com um nome começado por `#`, que só o código de dentro da classe pode ler ou mudar.
- `static`: a palavra que faz de um método um método da classe, e não de cada objeto; chama-se com o nome da classe, como `Item.quantidadeValida(4)`.

## O que vem a seguir

No tema seguinte, Herança e composição em JavaScript, uma classe passa a derivar de outra, com as notificações do M10, e o inventário guarda os seus itens.

## Para saber mais

- [Campos privados, na MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/Private_elements): os campos e os métodos com `#`, e o que dá erro fora da classe, em inglês.
- [Getters e setters, na MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/set): o `set`, com exemplos, e a ligação para o `get`, em inglês.
- [O `try...catch`, na MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/try...catch): como se apanha um erro e o que fica no parâmetro do `catch`, em inglês.

![Rodapé](../imagens/rodape.png)
