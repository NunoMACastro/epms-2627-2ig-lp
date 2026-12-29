![Cabeçalho](../imagens/cabecalho.png)

# Do objeto literal à classe

Neste guia, a flecha deixa a variável solta e passa a ser um objeto do JavaScript. Primeiro escreve-se diretamente no código, e depois faz-se a partir de uma classe, como no M10. Vês o que muda do Python para o JavaScript na classe, no construtor e no `this`, e o que acontece quando um método se separa do seu objeto.

Vais usar as classes do M10 e a página do tema anterior. Rever: [Classe e instância](../01-programacao-orientada-objetos/02-objetos-classes-instancias.md#classe-e-instância), [O método retirar em Python](../01-programacao-orientada-objetos/02-objetos-classes-instancias.md#o-método-retirar-em-python), [Cada instância é um objeto diferente](../01-programacao-orientada-objetos/02-objetos-classes-instancias.md#cada-instância-é-um-objeto-diferente) e [Passo 4: mostrar, tratar o clique e ligar](01-primeira-pagina-com-javascript.md#passo-4-mostrar-tratar-o-clique-e-ligar). Para praticar: [laboratório](laboratorios/02-do-objeto-literal-a-classe-laboratorio.md) e [ficha de exercícios](exercicios/02-do-objeto-literal-a-classe-exercicios.md).

## Neste guia

1. [Parte 1: O objeto literal](#parte-1-o-objeto-literal)
2. [Parte 2: A classe Item em JavaScript](#parte-2-a-classe-item-em-javascript)
3. [Exemplo guiado: a flecha e a tocha na mesma página](#exemplo-guiado-a-flecha-e-a-tocha-na-mesma-página)

## Parte 1: O objeto literal

No tema anterior, a quantidade de flechas ficou numa variável solta, `quantidadeFlecha`, e o nome só aparecia no texto da página. No guia 01 do M10 viste o problema das variáveis soltas, e a resposta foi juntar os dados de cada item num objeto.

Os programas desta parte e da seguinte correm numa página de treino, como a da ficha do tema anterior. Cada programa novo substitui o que lá estava no script, e o que mostra aparece na consola. Só um excerto, que continua um programa, vai por baixo dele.

### Um objeto literal junta os dados do item

Para guardar a flecha em variáveis soltas, eram precisas três: `codigoFlecha`, `nomeFlecha` e `quantidadeFlecha`. Nada no código diz que as três pertencem ao mesmo item, e a tocha traria outras três.

Em JavaScript, um objeto pode escrever-se diretamente no código, entre chavetas, com os dados lá dentro. Chama-se **objeto literal**, porque o valor está ali escrito por inteiro, como o número `6` ou o texto `"A01"`:

```js
const flecha = {
  codigo: "A01",
  nome: "Flecha",
  quantidade: 6
};
```

Cada dado do objeto é uma **propriedade**, com um nome, dois pontos e o valor. As vírgulas separam as propriedades, e a última não leva vírgula. Propriedade é o nome que o JavaScript dá ao atributo do M10. Não tem nada que ver com o `@property` do Python, nem com as propriedades do CSS, que se separam com ponto e vírgula.

Uma propriedade lê-se e muda-se com o ponto, como os atributos em Python. Com a flecha acabada de criar, estas linhas correm por esta ordem:

| Linha | O que acontece | `flecha.quantidade` |
| --- | --- | ---: |
| `console.log(flecha.nome, flecha.quantidade);` | Mostra `Flecha 6` | 6 |
| `flecha.quantidade = flecha.quantidade - 2;` | Muda a propriedade | 4 |
| `console.log(flecha.raridade);` | Mostra `undefined`: o objeto não tem essa propriedade | 4 |
| `flecha = 4;` | Para o script, com `Assignment to constant variable.` | 4 |

A segunda linha não dá erro, apesar do `const`. O `const` garante que o nome `flecha` aponta sempre para o mesmo objeto, e não que o objeto fica igual. É a etiqueta colada na caixa, do M10: a etiqueta não muda de caixa, mas o que está lá dentro pode mudar. A quarta linha tenta mudar a etiqueta de sítio, e é isso que o `const` não deixa.

Na consola, o nome `flecha` mostra o objeto inteiro: `{codigo: 'A01', nome: 'Flecha', quantidade: 4}`.

### O método do objeto e o `this`

A função `retirar` do tema anterior fica fora do objeto. Cada chamada tem de lhe dar a quantidade e de guardar o resultado, com `flecha.quantidade = retirar(flecha.quantidade, unidades);`. Sem a atribuição, o resultado perde-se. No M10, a operação passou a ser um método do objeto, que muda os dados do próprio objeto.

Num objeto literal, um método escreve-se ao lado das propriedades, como uma função sem a palavra `function`:

```js
const flecha = {
  codigo: "A01",
  nome: "Flecha",
  quantidade: 6,

  /**
   * Retira unidades a este item, se o pedido for possível, e devolve a quantidade que fica.
   * Um pedido impossível deixa a quantidade como estava.
   * @param {number} unidades as unidades que se querem retirar
   * @returns {number} a quantidade que fica depois do pedido
   */
  retirar(unidades) {
    if (unidades > 0 && unidades <= this.quantidade) {
      this.quantidade = this.quantidade - unidades;
    }
    return this.quantidade;
  }
};
```

Dentro de um método, o **`this`** (em inglês, este) é o objeto que recebeu o pedido: o que está antes do ponto, na chamada. Em `flecha.retirar(2)`, o `this` é a flecha, e `this.quantidade` é a quantidade da flecha. Escreve-se `this`, e não `flecha`, para o método servir para qualquer objeto que o tenha. Dois pedidos seguidos correm assim:

| Chamada | `unidades` | `this.quantidade` antes | A condição | `this.quantidade` depois | Devolve |
| --- | ---: | ---: | --- | ---: | ---: |
| `flecha.retirar(2)` | 2 | 6 | `2 > 0 && 2 <= 6`: verdadeira | 4 | 4 |
| `flecha.retirar(5)` | 5 | 4 | `5 > 0 && 5 <= 4`: falsa | 4 | 4 |

A condição é a da função do tema anterior, com `this.quantidade` no lugar do parâmetro. Já não é preciso guardar o resultado numa variável, porque o método muda a quantidade dentro do objeto. O `return` só a devolve a quem quiser usar o valor. A vírgula depois do `6` é obrigatória: tudo o que está dentro do objeto se separa por vírgulas.

O `this` faz o papel do `self` do Python, com uma diferença: o `self` escrevia-se como primeiro parâmetro, e o `this` não se escreve. Existe sozinho em todos os métodos.

| Python, no M10 | JavaScript |
| --- | --- |
| `def retirar(self, unidades):` | `retirar(unidades) {` |
| `self.quantidade` | `this.quantidade` |
| `flecha.retirar(2)` | `flecha.retirar(2);` |

### Dois literais repetem tudo

A tocha A02 pode ser outro objeto literal. Para isso, copia-se a flecha inteira, com o método, e mudam-se os valores. Nesta cópia, alguém escreveu `quantidde`, sem o "a" depois do "d":

```js
const tocha = {
  codigo: "A02",
  nome: "Tocha",
  quantidde: 2,

  retirar(unidades) {
    if (unidades > 0 && unidades <= this.quantidade) {
      this.quantidade = this.quantidade - unidades;
    }
    return this.quantidade;
  }
};

console.log(tocha.retirar(1));
```

Há 2 tochas, e o pedido é de 1, mas a consola mostra `undefined`, sem mensagem de erro. O JavaScript aceitou a propriedade `quantidde`, porque nada diz que propriedades um item tem de ter. Dentro do método, `this.quantidade` não existe e vale `undefined`. A comparação `1 <= undefined` dá `false`, o pedido é recusado, e o `return` devolve o `undefined`.

O engano veio da cópia. Cada literal escreve-se por inteiro, e nada garante que todos os itens tenham as mesmas propriedades. O método também ficou escrito duas vezes. Uma mudança na regra tem de se fazer em todos os objetos, e um inventário cheio tem dezenas. No M10, a resposta a este problema foi a classe: a descrição comum, escrita uma só vez.

## Parte 2: A classe Item em JavaScript

As ideias são as do M10: a classe descreve todos os itens uma vez, e cada item é uma instância, com os seus próprios valores. Muda a maneira de escrever.

### A classe, o `constructor` e o `new`

Esta é a classe `Item`, com o método `retirar` da Parte 1, e os dois itens criados a partir dela:

```js
/**
 * Um item do inventário do jogo, com código, nome e quantidade.
 */
class Item {
  /**
   * Cria um item com os três dados que recebe.
   * @param {string} codigo o código do item, como "A01"
   * @param {string} nome o nome do item, como "Flecha"
   * @param {number} quantidade as unidades que existem
   */
  constructor(codigo, nome, quantidade) {
    this.codigo = codigo;
    this.nome = nome;
    this.quantidade = quantidade;
  }

  /**
   * Retira unidades a este item, se o pedido for possível, e devolve a quantidade que fica.
   * Um pedido impossível deixa a quantidade como estava.
   * @param {number} unidades as unidades que se querem retirar
   * @returns {number} a quantidade que fica depois do pedido
   */
  retirar(unidades) {
    if (unidades > 0 && unidades <= this.quantidade) {
      this.quantidade = this.quantidade - unidades;
    }
    return this.quantidade;
  }
}

const flecha = new Item("A01", "Flecha", 6);
const tocha = new Item("A02", "Tocha", 2);

console.log(flecha.nome, flecha.quantidade);
console.log(tocha.nome, tocha.quantidade);
```

A consola mostra `Flecha 6` e `Tocha 2`. O **`new`** (em inglês, novo) cria um objeto novo da classe e chama o **`constructor`**, o método que o prepara: é o `__init__` do Python, com o nome do JavaScript. A linha `const flecha = new Item("A01", "Flecha", 6);` corre assim:

| Momento | O que o objeto novo tem |
| --- | --- |
| O `new` cria o objeto | Nada |
| O `new` chama o `constructor`, com o objeto no `this` e os três valores nos parâmetros | Nada |
| `this.codigo = codigo;` | `codigo: 'A01'` |
| `this.nome = nome;` | `codigo: 'A01', nome: 'Flecha'` |
| `this.quantidade = quantidade;` | `codigo: 'A01', nome: 'Flecha', quantidade: 6` |
| O objeto pronto fica com o nome `flecha` | O mesmo |

Do Python para o JavaScript, muda isto:

| Python, no M10 | JavaScript |
| --- | --- |
| `class Item:` | `class Item {` |
| `def __init__(self, codigo, nome, quantidade):` | `constructor(codigo, nome, quantidade) {` |
| `self.codigo = codigo` | `this.codigo = codigo;` |
| `def retirar(self, unidades):` | `retirar(unidades) {` |
| `flecha = Item("A01", "Flecha", 6)` | `const flecha = new Item("A01", "Flecha", 6);` |

O corpo da classe fica entre chavetas. Os métodos escrevem-se como no objeto literal, sem `def` nem `function`, mas sem vírgulas entre eles. O construtor chama-se sempre `constructor`, em inglês, porque é o nome que o JavaScript procura. A classe escreve-se antes das linhas que a usam, como em Python: só existe a partir da linha onde está escrita.

O JSDoc da classe diz o que é um item. O do `constructor` diz com que valores se cria, e o de cada método diz o que ele faz e devolve. Juntos, são o contrato da classe: o que se pode pedir a um item e o que ele devolve, sem ler o código dos métodos. O VS Code mostra-o quando passas o rato por `Item` ou por `retirar`.

### Um objeto literal ou uma classe

Um objeto literal e uma instância são ambos objetos. Leem-se com o ponto, e os métodos dos dois usam o `this`. A consola mostra a diferença:

| Na consola | O que mostra |
| --- | --- |
| A flecha literal com o método, acabada de criar | `{codigo: 'A01', nome: 'Flecha', quantidade: 6, retirar: ƒ}` |
| A flecha feita com `new Item` | `Item {codigo: 'A01', nome: 'Flecha', quantidade: 6}` |

O `ƒ` quer dizer função. No literal, o método `retirar` está dentro do próprio objeto, e cada cópia leva o seu. Na instância, o método não aparece, porque está na classe, escrito uma vez para todos os itens. O nome da classe, antes das chavetas, diz de onde ela veio.

Um objeto literal serve para um objeto só, escrito por inteiro no código, como as opções de um jogo, o volume e a dificuldade. Uma classe serve quando há vários objetos com os mesmos dados e as mesmas operações, como os itens de um inventário.

### O mesmo método serve os dois itens

O método `retirar` está escrito uma só vez, na classe, e muda um item de cada vez. O `this` é, em cada chamada, o objeto que está antes do ponto. Com a flecha e a tocha acabadas de criar:

| Chamada | O `this` é | `flecha.quantidade` | `tocha.quantidade` |
| --- | --- | ---: | ---: |
| Antes dos pedidos | | 6 | 2 |
| `flecha.retirar(2)` | a flecha | 4 | 2 |
| `tocha.retirar(1)` | a tocha | 4 | 1 |

O argumento, entre parênteses, vai para o parâmetro `unidades`, e o objeto antes do ponto vai para o `this`, como ia para o `self` no [diagrama do M10](../01-programacao-orientada-objetos/02-objetos-classes-instancias.md#o-método-retirar-em-python).

### Cada instância é um objeto diferente

Cada `new` cria um objeto novo. Uma atribuição sem `new` não cria nenhum: dá outro nome a um objeto que já existe. Com a flecha e a tocha acabadas de criar, com 6 e 2 unidades:

```js partial
const mesmaFlecha = flecha;
mesmaFlecha.retirar(1);

console.log(flecha.quantidade);
console.log(flecha === mesmaFlecha);
console.log(flecha === tocha);
```

```text
5
true
false
```

O pedido foi feito pelo nome `mesmaFlecha`, mas a `flecha` também mostra 5, porque os dois nomes apontam para o mesmo objeto:

```mermaid
flowchart LR
    n1>"flecha"] --> o1["objeto Item: A01, Flecha, quantidade 5"]
    n2>"mesmaFlecha"] --> o1
    n3>"tocha"] --> o2["objeto Item: A02, Tocha, quantidade 2"]
```

Há três nomes e só dois objetos, porque o programa só tem dois `new`. Entre dois objetos, o `===` pergunta se são o mesmo objeto, como o `is` do Python, e não se têm os mesmos valores. Por isso, `new Item("A01", "Flecha", 5) === flecha` dá `false`: tem os mesmos valores, mas é outro objeto.

### O método separado do objeto perde o `this`

O `flecha.retirar`, sem parênteses, dá o método, mas não leva a flecha com ele. Na consola, separa-se um do outro:

```js partial
const retirarSolto = flecha.retirar;
retirarSolto(2);
```

```text
Uncaught TypeError: Cannot read properties of undefined (reading 'quantidade')
```

A mensagem quer dizer que não se conseguem ler propriedades de `undefined`, e que a propriedade que se queria ler era a `quantidade`. A chamada `retirarSolto(2)` não tem ponto, nem objeto antes dele, e o `this` fica `undefined`. O `this` decide-se no momento da chamada, pelo que está antes do ponto, e não no sítio onde o método foi escrito.

Este engano aparece ao ligar um botão. No tema anterior, o `addEventListener` recebia o nome de uma função, sem parênteses, e apetece dar-lhe logo o método da flecha. A linha que liga o botão das flechas é esta, com o que se dá ao botão no lugar das reticências:

```js partial
botaoFlecha.addEventListener("click", ...);
```

Chamemos `aoRetirarFlechas` à função do clique, que lê o campo e faz o pedido à flecha. Há três formas de acabar a linha, e fazem coisas diferentes:

| O que se dá ao botão | Ao abrir a página | Em cada clique |
| --- | --- | --- |
| `flecha.retirar` | Nada | O método corre sem a flecha: nada muda, e não há mensagem |
| `aoRetirarFlechas()` | A função corre uma vez, sem ninguém carregar | Nada: o botão não recebeu nenhuma função |
| `aoRetirarFlechas` | Nada | A função lê o campo e chama `flecha.retirar(unidades)` |

Na primeira, quem chama o método é o browser. Dá-lhe como `this` o próprio botão e, no lugar das unidades, um objeto com a informação do clique, que não é um número. A condição falha logo na primeira parte. Na segunda, os parênteses chamam a função naquele momento, e o botão fica com o que ela devolve, que é `undefined`. Só a terceira serve: a função é tua, lê o campo e faz o pedido com a flecha antes do ponto.

<details>
<summary>Para ires mais longe: o método solto de um objeto literal</summary>

Num objeto literal, o método solto não dá erro. Com a flecha literal da Parte 1, `retirarSolto(2)` devolve `undefined`, sem mensagem. Num script normal, o `this` de uma chamada sem objeto é a janela do browser, e a janela não tem quantidade. Numa classe, o `this` fica `undefined`, e o erro aparece logo, na linha que o usa. Nesta chamada, a classe avisa, e o literal não. Com o botão, nenhum dos dois avisa.

</details>

## Exemplo guiado: a flecha e a tocha na mesma página

O problema: a página do inventário passa a ter dois itens, a flecha A01, com 6 unidades, e a tocha A02, com 2. Tem um campo para as unidades e dois botões, "Retirar flechas" e "Retirar tochas". Cada item tem a sua saída, com o código, o nome e a quantidade, como `A01 Flecha, quantidade: 6`. A regra de um pedido é a de sempre, e o pedido feito a um item nunca muda o outro.

### Passo 1: a página

A página do tema anterior ganha um segundo botão e uma segunda saída, cada um com um `id` que diz o seu item. Por baixo do campo das unidades, que não muda, fica assim:

```html
      <p>
        <button id="botao-flecha" type="button">Retirar flechas</button>
        <button id="botao-tocha" type="button">Retirar tochas</button>
      </p>
      <p>
        <output id="saida-flecha"></output>
      </p>
      <p>
        <output id="saida-tocha"></output>
      </p>
```

A folha `estilos.css` é a do tema anterior, sem mudanças.

### Passo 2: a classe, com um método para se descrever

O `inventario.js` começa pela classe `Item` da Parte 2 e pelos dois itens. A página mostra cada item da mesma maneira, e a frase escreve-se num sítio só, num método novo da classe, a seguir ao `retirar`:

```js partial
  /**
   * Devolve o texto que descreve este item, com o código, o nome e a quantidade.
   * @returns {string} o texto do item, como "A01 Flecha, quantidade: 6"
   */
  descrever() {
    return this.codigo + " " + this.nome + ", quantidade: " + this.quantidade;
  }
```

Antes de ligar a classe à página, testa-se na consola. Cada linha escreve-se pela ordem, sem recarregar:

| Na consola | O que se espera, pelas regras | O que a consola mostra |
| --- | --- | --- |
| `flecha.descrever()` | A flecha com 6 | `'A01 Flecha, quantidade: 6'` |
| `tocha.retirar(1)` | Pedido possível: fica 1 | `1` |
| `tocha.retirar(5)` | Pedido maior do que o que existe: fica 1 | `1` |
| `flecha.descrever()` | A flecha não recebeu nenhum pedido | `'A01 Flecha, quantidade: 6'` |
| `tocha.descrever()` | A tocha com 1 | `'A02 Tocha, quantidade: 1'` |

### Passo 3: os elementos e o que a página mostra

Por baixo dos dois itens, o script encontra os cinco elementos da página:

```js partial
const campoUnidades = document.querySelector("#unidades");
const botaoFlecha = document.querySelector("#botao-flecha");
const botaoTocha = document.querySelector("#botao-tocha");
const saidaFlecha = document.querySelector("#saida-flecha");
const saidaTocha = document.querySelector("#saida-tocha");
```

A página mostra os dois itens ao abrir e depois de cada pedido. Por isso, essa parte fica numa função:

```js partial
/**
 * Mostra na página a descrição dos dois itens, cada uma na sua saída.
 * Não devolve nada: muda o texto das duas saídas.
 */
function mostrarItens() {
  saidaFlecha.textContent = flecha.descrever();
  saidaTocha.textContent = tocha.descrever();
}
```

### Passo 4: os cliques

Cada botão tem a sua função. A da flecha lê o campo, converte o texto em número, faz o pedido à flecha e mostra os itens:

```js partial
/**
 * Trata o clique no botão "Retirar flechas": retira à flecha as unidades escritas no campo.
 * Não devolve nada: muda a quantidade da flecha e o texto das saídas.
 */
function aoRetirarFlechas() {
  const unidades = Number(campoUnidades.value);
  // A flecha está antes do ponto, por isso é o this do método: só a quantidade dela muda.
  flecha.retirar(unidades);
  mostrarItens();
}
```

A `aoRetirarTochas` é igual, com a tocha antes do ponto. No fim do script, cada botão recebe a sua função, e uma chamada mostra os itens ao abrir:

```js partial
// Cada botão recebe uma função que lê o campo e faz o pedido, e não o método: assim o this é o item.
botaoFlecha.addEventListener("click", aoRetirarFlechas);
botaoTocha.addEventListener("click", aoRetirarTochas);

// As saídas começam vazias no HTML; esta chamada mostra os dois itens ao abrir.
mostrarItens();
```

O ficheiro inteiro está na [paragem 4 do laboratório](laboratorios/02-do-objeto-literal-a-classe-laboratorio.md#paragem-4).

### Passo 5: testar a página

Com a página aberta, os pedidos da tabela fazem-se por esta ordem, sem recarregar:

| Pedido | Unidades | Botão | O que se espera | A flecha | A tocha |
| --- | --- | --- | --- | ---: | ---: |
| Ao abrir | nada | nenhum | Os dois itens como começam | 6 | 2 |
| 1 | `2` | Retirar flechas | Aceite | 4 | 2 |
| 2 | `2` | Retirar tochas | Aceite | 4 | 0 |
| 3 | `1` | Retirar tochas | Recusado: não há tochas | 4 | 0 |
| 4 | `5` | Retirar flechas | Recusado: só há 4 | 4 | 0 |
| 5 | `4` | Retirar flechas | Aceite | 0 | 0 |

Em cada pedido, só muda o item do botão.

A classe ainda não protege a quantidade. Com a página acabada de abrir, um pedido de `2.5` flechas é aceite, e ficam 3.5, como na página do tema anterior. E um pedido recusado continua a não dizer que foi recusado.

## Erros frequentes

### `Uncaught SyntaxError: Unexpected identifier 'nome'`

A mensagem aparece logo ao abrir a página, e nada do script corre. Num objeto literal, falta a vírgula no fim da linha anterior, como em `codigo: "A01"` sem vírgula. O browser leu a propriedade `codigo` e esperava uma vírgula ou a chaveta que fecha, mas encontrou o nome `nome`.

### `Uncaught SyntaxError: Identifier 'flecha' has already been declared`

Quer dizer que o nome `flecha` já está declarado. O script tem dois `const flecha`, como quando se junta um programa novo ao anterior, na página de treino, em vez de o substituir. Nada do script corre. Apaga o programa antigo.

### `Uncaught ReferenceError: quantidade is not defined`

A página abre bem, mas o primeiro pedido mostra esta mensagem, e a quantidade não muda. Dentro do método, falta o `this.` antes de `quantidade`. Sem ele, o JavaScript procura uma variável chamada `quantidade`, que não existe. O erro só aparece quando o método corre.

### `Uncaught TypeError: Class constructor Item cannot be invoked without 'new'`

A mensagem quer dizer que a classe `Item` não pode ser chamada sem o `new`, como em `const flecha = Item("A01", "Flecha", 6);`. É um hábito do Python, onde a classe se chamava como uma função. O script para nessa linha, e as saídas ficam vazias.

### `Uncaught ReferenceError: Cannot access 'Item' before initialization`

Quer dizer que não se consegue usar o `Item` antes de ele estar preparado. A linha do `new` está escrita acima da classe. Põe a classe no início do ficheiro.

### `Uncaught TypeError: flecha.retira is not a function`

Quer dizer que `flecha.retira` não é uma função. O nome do método está mal escrito, como `retira` em vez de `retirar`. A mesma mensagem aparece quando se chama um método que o objeto não tem, como `flecha.descrever()` numa flecha literal sem esse método.

## Palavras novas deste guia

- Objeto literal: um objeto escrito diretamente no código, entre chavetas, com as propriedades lá dentro.
- `this`: dentro de um método, o objeto que recebeu o pedido, o que está antes do ponto na chamada.
- `new`: a palavra que cria um objeto novo a partir de uma classe e chama o `constructor`.

## O que vem a seguir

No tema seguinte, Interface pública e campos privados, o item passa a proteger a sua quantidade, e uma quantidade impossível, como 3.5, deixa de entrar.

## Para saber mais

- [Trabalhar com objetos, na MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Working_with_objects): os objetos literais, as propriedades e os métodos, com exemplos, em inglês.
- [Usar classes, na MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_classes): as classes do JavaScript, o `constructor` e o `new`, explicados com mais pormenor, em inglês.
- [O `this`, na MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/this): as regras do `this` em todas as formas de chamar uma função, em inglês.

![Rodapé](../imagens/rodape.png)
