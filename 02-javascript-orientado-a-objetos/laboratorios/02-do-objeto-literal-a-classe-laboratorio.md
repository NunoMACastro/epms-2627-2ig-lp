![Cabeçalho](../../imagens/cabecalho.png)

# Laboratório: Do objeto literal à classe

## O que vais construir

Transformas a página do inventário do tema anterior. A flecha passa a ser um objeto, primeiro literal e depois da classe `Item`, e a tocha A02 entra na página, com o seu botão e a sua saída. No fim, cada botão retira unidades a um item, e o outro fica como estava.

![A página do inventário no browser, um painel cinzento sobre um fundo de relva e terra: o título Inventário, o parágrafo, o rótulo Unidades a retirar com 2 escrito no campo e os botões Retirar flechas e Retirar tochas. Por baixo, as frases A01 Flecha, quantidade: 4 e A02 Tocha, quantidade: 2.](../../imagens/do-objeto-literal-a-classe-resultado.png)

A página tem os mesmos três ficheiros do laboratório anterior. O `estilos.css` não muda, o `index.html` muda na fase 4, e o `inventario.js` muda em todas.

1. [Fase 1: Um objeto literal junta os dados do item](#fase-1-um-objeto-literal-junta-os-dados-do-item)
2. [Fase 2: O método do objeto e o `this`](#fase-2-o-método-do-objeto-e-o-this)
3. [Fase 3: A classe, o `constructor` e o `new`](#fase-3-a-classe-o-constructor-e-o-new)
4. [Fase 4: O mesmo método serve os dois itens](#fase-4-o-mesmo-método-serve-os-dois-itens)
5. [Fase 5: O método separado do objeto perde o `this`](#fase-5-o-método-separado-do-objeto-perde-o-this)

## O que precisas

- O VS Code e o browser do [laboratório anterior](01-primeira-pagina-com-javascript-laboratorio.md). As mensagens de erro deste texto são as do Chrome e do Edge.
- A pasta `primeira-pagina`, desse laboratório, com a página a funcionar. Se não a tiveres, cria-a com os ficheiros do ponto de partida [primeira-pagina](../../exemplos/javascript-orientado-a-objetos/primeira-pagina/README.md), como explica o "Como correr" do README.

## Preparar o projeto

1. Na janela de ficheiros do computador, copia a pasta `primeira-pagina`, para a página do tema anterior ficar como está. Muda o nome da cópia para `inventario-objetos` e abre-a no VS Code.

2. Abre o `index.html` da cópia no browser, e a consola. O que deves ver: `Flechas: 6`, sem erros, e um pedido de `2` deixa `Flechas: 4`. Se a tua página fizer outra coisa, ou se o teu script tiver o código de algum desafio, usa nos três ficheiros o conteúdo do [ponto de partida](../../exemplos/javascript-orientado-a-objetos/primeira-pagina/README.md).

## Fase 1: Um objeto literal junta os dados do item

Trocas a variável solta da quantidade por um objeto literal, com o código, o nome e a quantidade da flecha, e a página passa a ler as propriedades dele. Rever: [Um objeto literal junta os dados do item](../02-do-objeto-literal-a-classe.md#um-objeto-literal-junta-os-dados-do-item).

1. Junta os dados da flecha num objeto. No `inventario.js`, substitui estas duas linhas:

   ```js partial
   // A quantidade muda a cada pedido aceite, por isso é let e não const.
   let quantidadeFlecha = 6;
   ```

   por estas:

   ```js partial
   // A flecha é um objeto: o código, o nome e a quantidade ficam juntos, num só nome.
   const flecha = {
     codigo: "A01",
     nome: "Flecha",
     quantidade: 6
   };
   ```

   Cada propriedade tem um nome, dois pontos e o valor, e as vírgulas separam as propriedades.

2. Põe a página a ler as propriedades do objeto, porque a variável `quantidadeFlecha` deixou de existir. Na função `mostrarQuantidade`, substitui a linha do `textContent` por esta:

   ```js partial
     saida.textContent = flecha.codigo + " " + flecha.nome + ", quantidade: " + flecha.quantidade;
   ```

   Na função `aoRetirar`, substitui a linha `quantidadeFlecha = retirar(quantidadeFlecha, unidades);` por esta:

   ```js partial
     flecha.quantidade = retirar(flecha.quantidade, unidades);
   ```

   A `retirar` continua a receber a quantidade e a devolver a que fica. O resultado guarda-se agora na propriedade da flecha.

3. Guarda e recarrega. O que deves ver: `A01 Flecha, quantidade: 6`, com o código e o nome lidos do objeto.

4. A `flecha` está declarada com `const`, e um pedido aceite muda-lhe a quantidade. Antes de experimentares, prevê: o pedido de `2` vai dar `Assignment to constant variable.`, como no tema anterior? Faz o pedido.

   O que deves ver: `A01 Flecha, quantidade: 4`, e a consola sem erros. O `const` só impede que o nome `flecha` passe a apontar para outro valor, como em `flecha = 4;`. O objeto continua a ser o mesmo, e as propriedades dele podem mudar.

5. Vê o objeto na consola: escreve `flecha` e, depois, `flecha.raridade`.

   O que deves ver: `{codigo: 'A01', nome: 'Flecha', quantidade: 4}`, e depois `undefined`. O objeto não tem a propriedade `raridade`, e o JavaScript não dá nenhum erro.

6. Provoca um erro de propósito: na função `mostrarQuantidade`, escreve `flecha.quantidde`, sem o "a" depois do "d". Guarda e recarrega.

   O que deves ver: `A01 Flecha, quantidade: undefined`, e nenhuma mensagem na consola. É um erro de lógica: o script corre até ao fim, com um valor que não existe. Volta a escrever `flecha.quantidade`, guarda e recarrega.

### Paragem 1

A página abre com `A01 Flecha, quantidade: 6`, e os pedidos funcionam como no tema anterior. Os dados da flecha estão num só objeto, e a regra continua na função `retirar`, fora dele.

## Fase 2: O método do objeto e o `this`

Passas a regra da função `retirar` para dentro da flecha, como um método, que usa o `this` para chegar à quantidade do objeto. Rever: [O método do objeto e o `this`](../02-do-objeto-literal-a-classe.md#o-método-do-objeto-e-o-this).

1. Acrescenta o método ao objeto. No `inventario.js`, substitui o objeto `flecha`, do comentário que está por cima dele até à chaveta e ao ponto e vírgula do fim, por este:

   ```js partial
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
       // O this é o objeto que recebeu o pedido: aqui, a flecha.
       if (unidades > 0 && unidades <= this.quantidade) {
         this.quantidade = this.quantidade - unidades;
       }
       return this.quantidade;
     }
   };
   ```

   O `6` ganhou uma vírgula, porque o método fica ao lado das propriedades, e tudo o que está dentro do objeto se separa por vírgulas. A condição é a da função `retirar`, com `this.quantidade` no lugar do parâmetro. Escreve-se `this`, e não `flecha`, para o método servir para qualquer objeto que o tenha.

2. Faz o pedido ao método. Na função `aoRetirar`, substitui a linha `flecha.quantidade = retirar(flecha.quantidade, unidades);` por esta:

   ```js partial
     flecha.retirar(unidades);
   ```

3. Apaga a função `retirar` do início do ficheiro, com o JSDoc dela e a linha em branco que vem a seguir. A regra passou para o método, e a função já não é usada.

4. A linha do passo 2 já não tem `flecha.quantidade =` à esquerda. Antes de experimentares, prevê: um pedido de `2` ainda muda a saída? Guarda, recarrega e faz um pedido de `2` e, depois, um de `5`.

   O que deves ver: `A01 Flecha, quantidade: 4` depois do pedido de 2, e o mesmo depois do de 5, que é recusado. A quantidade muda dentro do método, na linha `this.quantidade = this.quantidade - unidades;`, e por isso já não é preciso guardar o resultado.

5. Faz um pedido na consola, com `flecha.retirar(1)`.

   O que deves ver: `3`, o valor que o método devolve. A página continua a mostrar 4, porque só muda quando a função `mostrarQuantidade` corre. Faz um pedido de `0` no botão: é recusado, e a saída passa a mostrar 3.

6. Provoca um erro de propósito: na condição do método, apaga o `this.` de `unidades <= this.quantidade`, para ficar `unidades <= quantidade`. Guarda, recarrega e faz um pedido de `2`.

   O que deves ver: a página abre bem, mas o clique mostra na consola, apontada à linha 17:

   ```text
   Uncaught ReferenceError: quantidade is not defined
   ```

   Sem o `this.`, o JavaScript procura uma variável chamada `quantidade`, e não a propriedade do objeto. É um erro de execução: só aparece quando o método corre, no clique. Volta a escrever `this.quantidade`, guarda e recarrega.

### Paragem 2

A página funciona como na paragem 1. O objeto `flecha` tem agora os dados e a operação, e a função do clique só lhe faz o pedido.

## Fase 3: A classe, o `constructor` e o `new`

Trocas o objeto literal pela classe `Item`, escrita uma vez para todos os itens, e crias a flecha com o `new`. Rever: [A classe, o `constructor` e o `new`](../02-do-objeto-literal-a-classe.md#a-classe-o-constructor-e-o-new).

1. Escreve a classe. No `inventario.js`, substitui o objeto `flecha` inteiro, da linha do `const` até à chaveta e ao ponto e vírgula do fim, por isto:

   ```js partial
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

   // O new cria um objeto novo da classe e chama o constructor com estes três valores.
   const flecha = new Item("A01", "Flecha", 6);
   ```

   O `constructor` guarda os três valores nas propriedades do objeto novo, como o `__init__` do Python. O `retirar` é o da fase 2, sem a vírgula antes, porque numa classe os métodos não se separam por vírgulas. A classe fica antes da linha do `new`, porque só existe a partir da linha onde está escrita.

2. Guarda, recarrega e faz um pedido de `2`. O que deves ver: a página abre com 6 flechas e fica com 4, como antes. O resto do script não precisou de mudar, porque a instância tem as mesmas propriedades e o mesmo método do objeto literal.

3. Vê a diferença na consola: escreve `flecha`.

   O que deves ver: `Item {codigo: 'A01', nome: 'Flecha', quantidade: 4}`. O `Item` antes das chavetas é a classe de que o objeto foi feito. O método não aparece, porque não está dentro da flecha: está escrito uma vez, na classe. Com o literal da fase 2, aparecia também `retirar: ƒ`.

4. Provoca um erro de propósito: na linha do `new`, apaga a palavra `new`, para ficar `const flecha = Item("A01", "Flecha", 6);`. Guarda e recarrega.

   O que deves ver: a saída fica vazia, e a consola mostra, apontada à linha 35:

   ```text
   Uncaught TypeError: Class constructor Item cannot be invoked without 'new'
   ```

   A mensagem quer dizer que a classe `Item` não pode ser chamada sem o `new`. É um erro de execução: o script parou nessa linha, e nada do que está por baixo correu. Volta a pôr o `new`, guarda e recarrega.

### Paragem 3

A página funciona como na paragem 2, agora com a flecha feita a partir da classe `Item`.

O ficheiro `inventario.js` completo, como deve estar agora:

```js
// inventario.js: o comportamento da página do inventário.
// Guarda a quantidade de flechas e retira unidades quando se carrega no botão.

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

// O new cria um objeto novo da classe e chama o constructor com estes três valores.
const flecha = new Item("A01", "Flecha", 6);

const campoUnidades = document.querySelector("#unidades");
const botaoRetirar = document.querySelector("#botao-retirar");
const saida = document.querySelector("#resultado");

/**
 * Mostra na saída da página a quantidade atual de flechas.
 * Não devolve nada: muda o texto do elemento de saída.
 */
function mostrarQuantidade() {
  saida.textContent = flecha.codigo + " " + flecha.nome + ", quantidade: " + flecha.quantidade;
}

/**
 * Trata o clique no botão Retirar: lê o campo, faz o pedido e mostra o resultado.
 * Não devolve nada: muda a quantidade de flechas e o texto da saída.
 */
function aoRetirar() {
  // O campo dá sempre texto, como "2", e a retirar espera um número: o Number converte-o no número 2.
  const unidades = Number(campoUnidades.value);
  flecha.retirar(unidades);
  mostrarQuantidade();
}

// Sem parênteses: o browser chama a função em cada clique, e não agora.
botaoRetirar.addEventListener("click", aoRetirar);

// A saída começa vazia no HTML; esta chamada mostra a quantidade inicial.
mostrarQuantidade();
```

A classe ocupa o início do ficheiro, e a linha do `new` cria a flecha logo a seguir. Por baixo, a parte da página ficou como na paragem 2.

## Fase 4: O mesmo método serve os dois itens

Crias o segundo item, a tocha A02, com a mesma classe, e pões a página a mostrar os dois, com um botão para cada um. Rever: [O mesmo método serve os dois itens](../02-do-objeto-literal-a-classe.md#o-mesmo-método-serve-os-dois-itens).

1. Dá à classe um método que descreve o item, para a página mostrar os dois da mesma maneira. Na classe `Item`, a seguir ao método `retirar` e antes da chaveta que fecha a classe, acrescenta:

   ```js partial

     /**
      * Escreve aqui o que o método faz, numa frase.
      * @returns {tipo} e aqui o que ele devolve, com um exemplo
      */
     descrever() {
       return this.codigo + " " + this.nome + ", quantidade: " + this.quantidade;
     }
   ```

   O JSDoc fica para ti: troca as duas linhas do meio pela documentação do método, como a do `retirar`. O `descrever` não tem parâmetros, por isso não leva `@param`.

2. Cria a tocha. A seguir à linha `const flecha = new Item("A01", "Flecha", 6);`, acrescenta:

   ```js partial
   const tocha = new Item("A02", "Tocha", 2);
   ```

   Guarda e recarrega. O que deves ver: a página igual, porque ainda nada mostra a tocha.

3. Experimenta o mesmo método nos dois objetos. Antes de experimentares, prevê: depois de `tocha.retirar(1)`, o que mostram `flecha.descrever()` e `tocha.descrever()`? Escreve as três linhas na consola, uma de cada vez.

   O que deves ver: `1`, depois `'A01 Flecha, quantidade: 6'` e `'A02 Tocha, quantidade: 1'`. No pedido, o `this` era a tocha, e só a quantidade dela mudou.

4. Põe a página a mostrar os dois itens, cada um na sua saída. No `index.html`, substitui o parágrafo da saída, o `<p>` com o `<output>` dentro, por estes dois:

   ```html
         <p>
           <output id="saida-flecha"></output>
         </p>
         <p>
           <output id="saida-tocha"></output>
         </p>
   ```

   No `inventario.js`, substitui a linha `const saida = document.querySelector("#resultado");` por estas duas:

   ```js partial
   const saidaFlecha = document.querySelector("#saida-flecha");
   const saidaTocha = document.querySelector("#saida-tocha");
   ```

   Substitui também a função `mostrarQuantidade` inteira, com o JSDoc dela, por esta:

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

   A função mudou de nome, e por isso mudam também as duas chamadas. Na função `aoRetirar`, `mostrarQuantidade();` passa a `mostrarItens();`. No fim do ficheiro, substitui as duas últimas linhas, o comentário e a chamada, por estas:

   ```js partial
   // As saídas começam vazias no HTML; esta chamada mostra os dois itens ao abrir.
   mostrarItens();
   ```

   Guarda os dois ficheiros e recarrega. O que deves ver: `A01 Flecha, quantidade: 6` e, por baixo, `A02 Tocha, quantidade: 2`. Um pedido de `2` no botão muda só a linha da flecha, porque a função do clique ainda só faz pedidos à flecha.

5. Dá um botão a cada item, primeiro na página. No `index.html`, substitui o parágrafo do botão por este:

   ```html
         <p>
           <button id="botao-flecha" type="button">Retirar flechas</button>
           <button id="botao-tocha" type="button">Retirar tochas</button>
         </p>
   ```

   O parágrafo por baixo do título passa a ser este:

   ```html
         <p>Começas com 6 flechas e 2 tochas. Escreve quantas unidades queres retirar e carrega no botão do item.</p>
   ```

   Guarda, mas ainda não recarregues: o script ainda procura o botão antigo, e o passo seguinte trata disso.

6. Liga os dois botões no script. No `inventario.js`, substitui a linha `const botaoRetirar = document.querySelector("#botao-retirar");` por estas duas:

   ```js partial
   const botaoFlecha = document.querySelector("#botao-flecha");
   const botaoTocha = document.querySelector("#botao-tocha");
   ```

   Substitui a função `aoRetirar` inteira, com o JSDoc dela, por estas duas:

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

   /**
    * Trata o clique no botão "Retirar tochas": retira à tocha as unidades escritas no campo.
    * Não devolve nada: muda a quantidade da tocha e o texto das saídas.
    */
   function aoRetirarTochas() {
     const unidades = Number(campoUnidades.value);
     tocha.retirar(unidades);
     mostrarItens();
   }
   ```

   Substitui as duas linhas que ligam o botão, o comentário e o `addEventListener`, por estas três:

   ```js partial
   // Cada botão recebe uma função que lê o campo e faz o pedido, e não o método: assim o this é o item.
   botaoFlecha.addEventListener("click", aoRetirarFlechas);
   botaoTocha.addEventListener("click", aoRetirarTochas);
   ```

   Por fim, a segunda linha do ficheiro, o comentário do topo, passa a ser esta:

   ```js partial
   // Cada item é um objeto da classe Item, e cada botão retira unidades a um deles.
   ```

7. Guarda e recarrega. Faz esta sequência de pedidos, sem recarregar entre eles:

   | Pedido | Unidades | Botão | A saída da flecha | A saída da tocha |
   | --- | --- | --- | --- | --- |
   | 1 | `2` | Retirar flechas | `A01 Flecha, quantidade: 4` | `A02 Tocha, quantidade: 2` |
   | 2 | `2` | Retirar tochas | `A01 Flecha, quantidade: 4` | `A02 Tocha, quantidade: 0` |
   | 3 | `1` | Retirar tochas | `A01 Flecha, quantidade: 4` | `A02 Tocha, quantidade: 0` |
   | 4 | `5` | Retirar flechas | `A01 Flecha, quantidade: 4` | `A02 Tocha, quantidade: 0` |
   | 5 | `4` | Retirar flechas | `A01 Flecha, quantidade: 0` | `A02 Tocha, quantidade: 0` |

   Os pedidos 3 e 4 são recusados. As duas funções dos cliques só dizem a que item se faz o pedido. A regra está escrita uma só vez, no método `retirar`.

### Paragem 4

A página mostra os dois itens, e cada botão retira unidades ao seu.

O corpo do `index.html`, como deve estar agora:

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
        <output id="saida-flecha"></output>
      </p>
      <p>
        <output id="saida-tocha"></output>
      </p>
    </main>
  </body>
```

O ficheiro `inventario.js` completo. No teu, o `descrever` tem a documentação que escreveste:

```js
// inventario.js: o comportamento da página do inventário.
// Cada item é um objeto da classe Item, e cada botão retira unidades a um deles.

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
 * Trata o clique no botão "Retirar flechas": retira à flecha as unidades escritas no campo.
 * Não devolve nada: muda a quantidade da flecha e o texto das saídas.
 */
function aoRetirarFlechas() {
  const unidades = Number(campoUnidades.value);
  // A flecha está antes do ponto, por isso é o this do método: só a quantidade dela muda.
  flecha.retirar(unidades);
  mostrarItens();
}

/**
 * Trata o clique no botão "Retirar tochas": retira à tocha as unidades escritas no campo.
 * Não devolve nada: muda a quantidade da tocha e o texto das saídas.
 */
function aoRetirarTochas() {
  const unidades = Number(campoUnidades.value);
  tocha.retirar(unidades);
  mostrarItens();
}

// Cada botão recebe uma função que lê o campo e faz o pedido, e não o método: assim o this é o item.
botaoFlecha.addEventListener("click", aoRetirarFlechas);
botaoTocha.addEventListener("click", aoRetirarTochas);

// As saídas começam vazias no HTML; esta chamada mostra os dois itens ao abrir.
mostrarItens();
```

## Fase 5: O método separado do objeto perde o `this`

Separas o método do seu objeto, na consola e no botão da tocha, e vês o `this` deixar de ser o item. Rever: [O método separado do objeto perde o `this`](../02-do-objeto-literal-a-classe.md#o-método-separado-do-objeto-perde-o-this).

1. Separa o método da flecha. Recarrega a página e escreve na consola, uma linha de cada vez, `const retirarSolto = flecha.retirar` e `retirarSolto(2)`.

   O que deves ver, depois da segunda:

   ```text
   Uncaught TypeError: Cannot read properties of undefined (reading 'quantidade')
   ```

   A mensagem quer dizer que não se conseguem ler propriedades de `undefined`, e que se queria ler a `quantidade`. O `retirarSolto` é o método, mas sem a flecha: a chamada não tem ponto, nem objeto antes dele, e o `this` fica `undefined`.

2. Dá agora o método diretamente ao botão da tocha, um engano frequente. No `inventario.js`, a linha `botaoTocha.addEventListener("click", aoRetirarTochas);` passa a ser esta:

   ```js partial
   botaoTocha.addEventListener("click", tocha.retirar);
   ```

   Guarda e recarrega. Escreve `1` no campo. Antes de experimentares, prevê: o que acontece quando carregas em "Retirar tochas"? Experimenta.

   O que deves ver: a saída da tocha continua com 2, e a consola não mostra nenhuma mensagem. É um erro de lógica: o resultado está errado, e nada o avisa.

3. Descobre o que o método recebe nesse clique. No método `retirar`, logo a seguir à linha `retirar(unidades) {`, acrescenta esta linha:

   ```js partial
       console.log(this, unidades);
   ```

   Guarda, recarrega e carrega em "Retirar tochas". O que deves ver: a consola mostra o botão, `<button id="botao-tocha" type="button">Retirar tochas</button>`, e, a seguir, um objeto `PointerEvent`, com a informação do clique. Quem chama o método é o browser. Dá-lhe como `this` o botão e, como `unidades`, o próprio clique, e não o número do campo, que ninguém leu. A condição falha em `unidades > 0`, e nada muda.

   Escreve `1` no campo e carrega em "Retirar flechas". O que deves ver: o objeto da flecha e o número `1`. A `aoRetirarFlechas` leu o campo e chamou o método com a flecha antes do ponto.

4. Desfaz as duas alterações: apaga a linha do `console.log(this, unidades);` e volta a dar ao botão da tocha a `aoRetirarTochas`. Guarda e recarrega. O que deves ver: um pedido de `1` às tochas deixa `A02 Tocha, quantidade: 1`.

### Paragem 5

A página está completa, e os ficheiros estão como na paragem 4. Cada botão chama uma função tua, que lê o campo e faz o pedido com o item antes do ponto.

## Se alguma coisa falhar

Primeiro, as verificações de sempre: a pasta aberta é a `inventario-objetos`, os ficheiros estão guardados, a página foi recarregada e o último erro provocado está desfeito. Se não souberes onde se vê cada uma, procura no [laboratório do tema 01](01-primeira-pagina-com-javascript-laboratorio.md#se-alguma-coisa-falhar). Se não souberes em que passo ficaste, recomeça na fase 4, com o `inventario.js` da paragem 3 e o `index.html` do ponto de partida. Os ficheiros completos, para comparares, estão na paragem 4.

### A consola mostra `Uncaught SyntaxError: Unexpected identifier`, com um nome a seguir

O nome entre plicas é o que o browser não esperava, como `'retirar'`. Num objeto literal, falta quase sempre a vírgula no fim da propriedade que vem antes dele. Na fase 2, é a vírgula a seguir ao `6`.

### A consola mostra `Uncaught ReferenceError: Cannot access 'Item' before initialization`

A linha do `new` está por cima da classe. Põe a classe no início do ficheiro, como na paragem 3.

### A consola mostra `is not defined`, com um nome antigo, como `mostrarQuantidade`

Na fase 4, quatro nomes mudaram: `saida`, `botaoRetirar`, `mostrarQuantidade` e `aoRetirar`. Ficou uma linha com o nome antigo que a mensagem indica. Troca-o pelo novo, como nos passos 4 e 6.

### A consola mostra `Cannot read properties of null` ou `Cannot set properties of null`

Um `querySelector` não encontrou o seu elemento e devolveu `null`. Na fase 4, os `id` mudaram nos dois ficheiros. Confirma que guardaste o `index.html` e que cada seletor do script, como `"#saida-tocha"`, é igual ao `id` do HTML, letra a letra.

### Um botão não faz nada, e a consola não mostra erros

Um pedido recusado também deixa a saída igual: confirma primeiro que o pedido é possível. Depois, vê a linha do `addEventListener` desse botão. Tem de receber o nome de uma função tua, sem parênteses, e não o método de um item, como no passo 2 da fase 5.

## Desafios

1. Um terceiro item. Acrescenta à página o pão A03, que começa com 10 unidades, com o seu botão e a sua saída, sem mudares nada dentro da classe. Pista: segue a tocha pelo script todo, linha a linha.
2. O método `adicionar`. Acrescenta à classe um método `adicionar(unidades)`, com JSDoc, que soma unidades ao item, só quando o pedido é positivo, e devolve a quantidade que fica. Testa-o na consola nos dois itens, com `3`, `0` e `-2`, antes de lhe ligares um botão "Adicionar flechas". Pista: o `retirar` tem uma condição com duas partes, e este método só precisa de uma delas.
3. Uma função para os dois botões. As funções `aoRetirarFlechas` e `aoRetirarTochas` repetem as mesmas linhas. Escreve uma função `retirarDoCampo(item)`, com JSDoc, que recebe um item, lê o campo, faz-lhe o pedido e mostra os itens. Cada função do clique passa a ter uma só linha, uma chamada a `retirarDoCampo`. A sequência da fase 4 tem de dar o mesmo. Pista: dentro da função nova, o item que recebe é o que fica antes do ponto.

## Antes de terminares

- [ ] A pasta `inventario-objetos` tem o `index.html`, o `estilos.css` e o `inventario.js`, e a página abre sem erros na consola.
- [ ] A sequência do passo 7 da fase 4 dá as saídas da tabela, com cada botão a mudar só o seu item.
- [ ] O método `descrever` tem o JSDoc que escreveste, com o que faz e o `@returns`.
- [ ] Sabes que tipo de erro é cada um dos que provocaste: a propriedade mal escrita, o `this` esquecido, o `new` em falta e o método dado ao botão.
- [ ] Sabes explicar, com a flecha e a tocha, quem é o `this` em cada pedido, e porque é que um botão recebe uma função tua, e não o método.

![Rodapé](../../imagens/rodape.png)
