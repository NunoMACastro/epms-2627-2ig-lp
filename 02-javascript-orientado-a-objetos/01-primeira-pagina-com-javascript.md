![Cabeçalho](../imagens/cabecalho.png)

# A primeira página com JavaScript

Neste guia escreves o teu primeiro JavaScript, a partir do que já sabes de Python, e pões o botão de uma página a chamar uma função tua. No fim, a página do inventário retira flechas quando alguém carrega em Retirar.

Vais usar a página de HTML e CSS do outro guia deste tema, [A primeira página com JavaScript: a página, em HTML e CSS](01-primeira-pagina-com-javascript-html-e-css.md), e a função `retirar` do M10. Rever: [Os controlos da página](01-primeira-pagina-com-javascript-html-e-css.md#os-controlos-da-página) e [A maneira habitual nos primeiros programas: programação estruturada](../01-programacao-orientada-objetos/01-entidades-estado-acoes.md#a-maneira-habitual-nos-primeiros-programas-programação-estruturada). Para praticar: as fases 4 a 7 do [laboratório](laboratorios/01-primeira-pagina-com-javascript-laboratorio.md) e os exercícios 3 a 17 da [ficha de exercícios](exercicios/01-primeira-pagina-com-javascript-exercicios.md).

## Neste guia

1. [Parte 1: O JavaScript, a partir do Python](#parte-1-o-javascript-a-partir-do-python)
2. [Parte 2: A página responde ao clique](#parte-2-a-página-responde-ao-clique)
3. [Exemplo guiado: retirar flechas na página](#exemplo-guiado-retirar-flechas-na-página)

## Parte 1: O JavaScript, a partir do Python

Para experimentares um programa desta parte, põe-no sozinho no ficheiro do script de uma página, no lugar do anterior, e vê o resultado na consola, que a primeira secção apresenta.

### O script e a consola do browser

O **JavaScript** é a linguagem que os browsers sabem correr. Não substitui o Python: é outra ferramenta, feita para trabalhar dentro das páginas. A página carrega-o com o elemento `script`, no `head`, a seguir ao `link`:

```html
<script src="inventario.js" defer></script>
```

O `src` (de *source*, origem) é o caminho do ficheiro, como o `href` do `link`. O `script` leva sempre etiqueta de fecho, mesmo vazio. O `defer` (em inglês, adiar) não leva valor e manda o browser correr o script só depois de ler o HTML todo. Sem ele, o script do `head` corria antes de o browser chegar ao `body`, e não encontrava o campo nem o botão.

Um primeiro `inventario.js` pode ser só isto:

```js
// inventario.js: o comportamento da página do inventário.

console.log("O script está a correr.");
console.log(6 - 2);
```

Na página, não aparece nada de novo. O `console.log` escreve na **consola** do browser, onde aparecem as mensagens do script e os erros. Não é a do editor, onde aparecia o `print`. Está nas ferramentas do programador, no separador `Console` (num browser em português, `Consola`), que abres na [fase 4 do laboratório](laboratorios/01-primeira-pagina-com-javascript-laboratorio.md#fase-4-o-script-e-a-consola-do-browser). Com este script, mostra:

```text
O script está a correr.
4
```

O `console.log` faz o que o `print` fazia, mas escreve num sítio que quem usa a página normalmente não vê: serve a quem programa. O comentário começa por `//`, como o `#` do Python, e cada instrução acaba com um ponto e vírgula.

Na linha de baixo da consola também se escreve JavaScript, e ela mostra o valor de cada instrução:

| Escreves na consola | O que ela mostra | Porquê |
| --- | --- | --- |
| `6 - 2` | `4` | É o valor da conta |
| `"Flecha"` | `'Flecha'` | As plicas, ou aspas, só dizem que é um texto |
| `console.log("olá")` | `olá` e, por baixo, `undefined` | O `console.log` escreve, mas não devolve nada |

Em JavaScript, a falta de valor é o `undefined`, que faz o papel do `None`.

A consola conhece as funções do script e as variáveis que estão fora das funções. Depois de a página carregar, podes chamar uma função tua, com os valores que quiseres, e ver o que devolve. Escreve à mão o que pões na consola: na primeira vez, o Chrome e o Edge não deixam colar código, por segurança.

Este JavaScript corre no browser, com a página aberta, porque é com a página que trabalha. No editor, onde corrias os ficheiros de Python, não há página nenhuma.

O erro típico é um `src` que não é igual ao nome do ficheiro, como `inventaro.js`. Nada do script corre, e a consola mostra `Failed to load resource: net::ERR_FILE_NOT_FOUND`, com o nome que o browser procurou.

<details>
<summary>Para ires mais longe: o JavaScript fora do browser</summary>

O JavaScript também corre fora do browser, num programa chamado Node. No Node não há páginas, mas há ficheiros, e é para isso que o vais usar mais tarde.

</details>

### Do Python ao JavaScript, a função `retirar`

A regra de um pedido de retirada já está pensada e testada em Python. Para a usar na página, escreve-se em JavaScript, com a mesma lógica. Esta é a função do M10:

```python
def retirar(quantidade, unidades):
    """Devolve a quantidade que fica depois de um pedido de retirada.

    Se o pedido for possível, devolve a quantidade menos as unidades pedidas.
    Se não for possível, devolve a quantidade que recebeu, sem mudanças.
    """
    if unidades > 0 and unidades <= quantidade:
        return quantidade - unidades
    return quantidade
```

Em JavaScript, fica assim:

```js
/**
 * Devolve a quantidade que fica depois de um pedido de retirada.
 * Se o pedido for possível, devolve a quantidade menos as unidades pedidas.
 * Se não for possível, devolve a quantidade que recebeu, sem mudanças.
 * @param {number} quantidade as unidades que existem
 * @param {number} unidades as unidades que se querem retirar
 * @returns {number} a quantidade que fica depois do pedido
 */
function retirar(quantidade, unidades) {
  if (unidades > 0 && unidades <= quantidade) {
    return quantidade - unidades;
  }
  return quantidade;
}
```

| Python | JavaScript | O que mudou |
| --- | --- | --- |
| `def retirar(quantidade, unidades):` | `function retirar(quantidade, unidades) {` | `function` em vez de `def`; chaveta em vez de dois pontos |
| A docstring, dentro da função | O JSDoc, entre `/**` e `*/`, antes da função | O sítio, e o tipo de cada parâmetro |
| `if unidades > 0 and unidades <= quantidade:` | `if (unidades > 0 && unidades <= quantidade) {` | Parênteses na condição; `&&` em vez de `and`; chaveta |
| `return quantidade - unidades` | `return quantidade - unidades;` | O ponto e vírgula, e a chaveta que fecha o `if` |
| `return quantidade` | `return quantidade;` | O ponto e vírgula, e a chaveta que fecha a função |

Em JavaScript, são as chavetas, `{` e `}`, que marcam onde um bloco começa e acaba, e não a indentação. A indentação continua, para as pessoas verem os blocos, e nesta disciplina leva dois espaços por nível.

O JSDoc faz o papel da docstring. A primeira parte diz o que a função faz. Cada `@param` diz o tipo entre chavetas, o nome e o significado de um parâmetro, e o `@returns` diz o que a função devolve. O `number` é o tipo dos números em JavaScript. O VS Code mostra este texto quando passas o rato pelo nome da função, e nesta disciplina todas as funções levam JSDoc.

Na consola, `retirar(6, 2)` dá `4` e `retirar(4, 5)` dá `4`, como em Python. O erro típico é esquecer um argumento. Com `retirar(6)`, o Python recusava a chamada com um `TypeError`. O JavaScript aceita: o parâmetro em falta fica com `undefined`, a condição dá `false`, e a função devolve `6`, sem mensagem nenhuma.

### `const` para o que não muda, `let` para o que muda

Em Python, uma variável nascia na primeira atribuição. Em JavaScript, uma variável nova anuncia-se com uma palavra antes do nome, e a isto chama-se **declarar** a variável. O `const` (de constante) declara um nome que fica sempre com o mesmo valor, e o `let` (em inglês, deixa) declara um nome que pode receber outro.

```js
const codigo = "A01";
let quantidade = 6;

quantidade = quantidade - 2;
console.log(codigo, quantidade);
```

A consola mostra `A01 4`, com os dois valores separados por um espaço, como o `print`. A linha `quantidade = quantidade - 2;` já não leva `let`, porque a variável se declara uma só vez.

Um `const` não aceita outro valor: `codigo = "A02";` para o script com um erro de execução. Assim, quem lê o código sabe que aquele nome vale o mesmo em todo o lado. Nesta disciplina usa-se o `const` sempre que se pode, e o `let` só quando o nome recebe mesmo outro valor.

O erro típico é não escrever nenhuma das duas palavras. O `quantidade = 6` também funciona numa variável nova, e o browser não avisa. Mas assim um nome mal escrito passa a ser uma variável nova, e o engano fica escondido.

### Os operadores que enganam quem vem do Python

A maior parte dos operadores escreve-se igual nas duas linguagens: `+`, `-`, `*`, `/`, `%`, `**`, `<`, `>`, `<=` e `>=`. Estes mudam:

| Python | JavaScript | Exemplo | Resultado |
| --- | --- | --- | --- |
| `//` | Não existe: `//` abre um comentário | `7 // 2` | `7`, na consola |
| `==` | `===` | `6 === 6` | `true` |
| `!=` | `!==` | `6 !== 2` | `true` |
| `and` | `&&` | `true && false` | `false` |
| `or` | `\|\|` | `true \|\| false` | `true` |
| `not` | `!` | `!true` | `false` |

A barra vertical do `||`, no teclado português do Windows, escreve-se com Shift e a tecla à esquerda do 1.

O JavaScript tem duas igualdades. O `==` converte os valores para o mesmo tipo antes de comparar, e `"7" == 7` dá `true`. O `===` compara sem converter, e `"7" === 7` dá `false`, porque um texto nunca é igual a um número. A conversão do `==` esconde enganos, e por isso usamos sempre o `===` e o `!==`.

O `+` também engana. Entre um texto e um número, o Python recusava com um `TypeError`, e o JavaScript converte o número em texto e junta os dois. Com vários `+`, as contas fazem-se da esquerda para a direita. O `*` e o `/` fazem-se antes do `+`, como em Python:

| Expressão | O primeiro passo dá | Resultado |
| --- | --- | --- |
| `"Flechas: " + 6` | | `"Flechas: 6"` |
| `"2" + 3` | | `"23"`, porque o `"2"` é um texto |
| `"Flechas: " + 6 + 1` | `"Flechas: 6"`, um texto | `"Flechas: 61"` |
| `6 + 1 + " flechas"` | `7`, um número | `"7 flechas"` |
| `"Flechas: " + (6 + 1)` | `7`, por causa dos parênteses | `"Flechas: 7"` |
| `"Flechas: " + 6 * 2` | `12`, porque o `*` se faz antes | `"Flechas: 12"` |

Quando um resultado tem algarismos colados, como `23` em vez de `5`, desconfia de um texto no meio da conta.

<details>
<summary>Para ires mais longe: a divisão inteira</summary>

O `/` dá sempre a parte decimal: `7 / 2` dá `3.5`. Para a divisão inteira do `//` do Python, com números positivos, arredonda-se para baixo: `Math.floor(7 / 2)` dá `3`.

</details>

### Escolher entre vários casos, com o `else if`

O `elif` do Python escreve-se `else if`, com duas palavras. As condições levam parênteses, e cada bloco, chavetas. Este programa diz o que acontece a um pedido de flechas:

```js
const quantidade = 6;
const unidades = 8;

if (unidades <= 0) {
  console.log("Tens de pedir pelo menos 1.");
} else if (unidades > quantidade) {
  console.log("Não há flechas suficientes.");
} else {
  console.log("Pedido aceite.");
}
```

As condições verificam-se de cima para baixo, e só corre o bloco da primeira que for verdadeira. Com três valores diferentes para as `unidades`:

| `unidades` | `unidades <= 0` | `unidades > quantidade` | O que aparece |
| ---: | --- | --- | --- |
| 8 | `false` | `true` | `Não há flechas suficientes.` |
| 0 | `true` | não se verifica | `Tens de pedir pelo menos 1.` |
| 6 | `false` | `false` | `Pedido aceite.` |

O `else` final apanha tudo o que sobrou, e não leva condição. O erro típico é escrever `elif` por hábito: nada do script corre, e a consola mostra um `SyntaxError`.

### Repetir com o `while`

O `while` só ganha os parênteses na condição e as chavetas no corpo. No jogo, um pão faz-se com 3 trigos. Este programa conta quantos pães se fazem com 10:

```js
let trigo = 10;
let paes = 0;

while (trigo >= 3) {
  trigo = trigo - 3;
  paes = paes + 1;
}

console.log("Pães: " + paes + ", sobra trigo: " + trigo);
```

A consola mostra `Pães: 3, sobra trigo: 1`. A condição verifica-se antes de cada volta:

| Volta | `trigo` antes | `trigo >= 3` | `trigo` depois | `paes` depois |
| --- | ---: | --- | ---: | ---: |
| 1 | 10 | `true` | 7 | 1 |
| 2 | 7 | `true` | 4 | 2 |
| 3 | 4 | `true` | 1 | 3 |
| acaba | 1 | `false` | | |

O erro típico é esquecer a linha que muda o `trigo`. A condição nunca deixa de ser verdadeira, o ciclo não acaba, e a página deixa de responder. Fecha o separador, corrige o ficheiro e volta a abrir a página.

### Os ciclos `for` do JavaScript

O `for` muda mais do que o `while`, e tem duas formas. Quando se sabe quantas voltas se dão, usa-se um contador. Em Python, `for i in range(1, 4):` repetia com o `i` a valer 1, 2 e 3. Em JavaScript, o mesmo ciclo escreve-se assim:

```js
for (let i = 1; i <= 3; i++) {
  console.log("Volta " + i);
}
```

Os parênteses do `for` têm três partes, separadas por `;`. O `let i = 1` corre uma vez, no início. O `i <= 3` é a condição, que se verifica antes de cada volta. O `i++` corre no fim de cada volta e soma 1 ao `i`, como `i = i + 1`. O contador é `let`, porque muda. Passo a passo:

| Momento | `i` | `i <= 3` | O que aparece |
| --- | ---: | --- | --- |
| Início: `let i = 1` | 1 | `true` | `Volta 1` |
| Depois do primeiro `i++` | 2 | `true` | `Volta 2` |
| Depois do segundo `i++` | 3 | `true` | `Volta 3` |
| Depois do terceiro `i++` | 4 | `false` | Nada: o ciclo acaba |

O `i` chega a 4, mas com 4 a condição é falsa e a volta não se faz. É o 4 do `range(1, 4)`, que marca onde parar e não entra.

Para percorrer os valores de uma lista, um a um, usa-se o `for...of` (`of` quer dizer de), que é o `for pedido in pedidos:` do Python. A lista chama-se **array** em JavaScript. Este programa conta os pedidos maiores do que 3 unidades:

```js
const pedidos = [2, 5, 1];
let grandes = 0;

for (const pedido of pedidos) {
  if (pedido > 3) {
    grandes = grandes + 1;
  }
}

console.log("Pedidos: " + pedidos.length);
console.log("Maiores do que 3: " + grandes);
```

| Volta | `pedido` | `pedido > 3` | `grandes` depois |
| --- | ---: | --- | ---: |
| 1 | 2 | `false` | 0 |
| 2 | 5 | `true` | 1 |
| 3 | 1 | `false` | 1 |

A consola mostra `Pedidos: 3` e `Maiores do que 3: 1`. O `.length` (comprimento) faz o que o `len` fazia. O `pedido` pode ser `const`, porque cada volta tem um `pedido` novo, que não muda dentro dela. O `pedidos` também é `const`, porque o nome aponta sempre para o mesmo array. No JSDoc, um array de números escreve-se `{number[]}`, e um de textos, `{string[]}`.

O erro típico é escrever `in` em vez de `of`, como em Python. O ciclo dá as posições, `0`, `1` e `2`, e não os valores, sem nenhuma mensagem.

### O resto do Python, escrito em JavaScript

O resto do Python que já sabes muda pouco. Esta tabela serve de consulta:

| O que fazes | Python | JavaScript |
| --- | --- | --- |
| Mostrar um valor | `print(total)` | `console.log(total);` |
| Escrever um comentário | `# texto` | `// texto` |
| Criar uma variável | `quantidade = 6` | `let quantidade = 6;` ou `const codigo = "A01";` |
| Dar um nome com várias palavras | `quantidade_flecha` | `quantidadeFlecha` |
| Escrever os valores lógicos | `True`, `False` | `true`, `false` |
| Escrever "sem valor" | `None` | `undefined` |
| Juntar mais uma condição | `elif x < 0:` | `} else if (x < 0) {` |
| Escrever o caso contrário | `else:` | `} else {` |
| Repetir enquanto | `while x >= 2:` | `while (x >= 2) {` |
| Escrever uma lista | `[2, 5, 1]` | `[2, 5, 1]`, a que se chama array |
| Saber o tamanho de uma lista | `len(pedidos)` | `pedidos.length` |
| Saber o tipo de um valor | `type(x)` | `typeof x` |

Os números são todos do tipo `number`, com ou sem parte decimal: não há `int` e `float` separados. Os textos são do tipo `string`, sempre com aspas duplas nesta disciplina. O `typeof "6"` dá `string`, e não `number`: com aspas, é um texto, mesmo sendo só um algarismo. Os valores lógicos são do tipo `boolean`. O primeiro valor de um array também está na posição 0.

Nos nomes com várias palavras, a convenção do JavaScript junta as palavras e começa cada nova com maiúscula. Chama-se *camelCase*, porque as maiúsculas no meio lembram as bossas de um camelo. Os nomes continuam em português e sem acentos, e as maiúsculas contam: `quantidade` e `Quantidade` são nomes diferentes.

### Os comentários dizem porquê

O JavaScript tem três formas de comentário. O `//` vai até ao fim da linha, e o `/*` e o `*/` ficam à volta de várias linhas. O `/**` abre o JSDoc de uma função. Um comentário diz o que o código não diz sozinho. Compara estes dois excertos, que não são programas completos:

```js partial
// Soma 1 ao i.
i++;
```

```js partial
// A quantidade muda a cada pedido aceite, por isso é let e não const.
let quantidadeFlecha = 6;
```

O primeiro comentário repete por palavras o que o `i++` já diz. O segundo explica uma escolha, e é esse que te faz falta quando voltares ao código daqui a uma semana.

## Parte 2: A página responde ao clique

### O script encontra os elementos da página

Até aqui, o JavaScript escrevia na consola. Para a página reagir a um clique, o script tem primeiro de encontrar os elementos com que vai trabalhar. Esta página pequena mostra o nome de um item que alguém escreve. Fica numa pasta só dela, `mostrar-nome`. O `index.html`:

```html
<!doctype html>
<html lang="pt-PT">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Mostrar o nome</title>
    <script src="mostrar.js" defer></script>
  </head>
  <body>
    <main>
      <h1>Mostrar o nome</h1>
      <p>
        <label for="nome">Nome do item</label>
        <input id="nome" type="text">
      </p>
      <p>
        <button id="mostrar" type="button">Mostrar</button>
      </p>
      <p>
        <output id="resultado"></output>
      </p>
    </main>
  </body>
</html>
```

E o `mostrar.js`, na mesma pasta:

```js
// mostrar.js: mostra na página o nome que se escreveu no campo.

const campoNome = document.querySelector("#nome");
const botaoMostrar = document.querySelector("#mostrar");
const saida = document.querySelector("#resultado");

/**
 * Trata o clique no botão Mostrar: copia o texto do campo para a saída.
 * Não devolve nada: muda o texto da saída da página.
 */
function aoMostrar() {
  saida.textContent = "Escreveste: " + campoNome.value;
}

botaoMostrar.addEventListener("click", aoMostrar);
```

As três primeiras instruções encontram os elementos. O **`document`** é a página, tal como o browser a guarda enquanto a mostra. É um objeto, e o **`querySelector`** é um método dele. O `document.querySelector("#nome")` procura na página o primeiro elemento que corresponde ao seletor entre aspas. Um seletor escolhe elementos, como no início de uma regra de CSS, e o `#` quer dizer "o elemento com este `id`". Cada elemento fica guardado num `const`, porque o campo, o botão e a saída são sempre os mesmos.

Dentro da `aoMostrar`, `campoNome.value` é o texto que está no campo, e `saida.textContent` é o texto da saída, que a linha muda. A última linha do ficheiro liga o botão à função, e é a secção seguinte que a explica.

```mermaid
flowchart LR
    rotulo["label for=#quot;nome#quot;<br>no HTML"] -- "aponta para" --> campo["input id=#quot;nome#quot;<br>no HTML"]
    procura["querySelector(#quot;#nome#quot;)<br>no JavaScript"] -- "encontra" --> campo
    procura -- "o resultado fica em" --> nome["const campoNome<br>no JavaScript"]
```

O `for` do rótulo e o `querySelector` chegam ao mesmo campo pelo seu `id`. O `id` é o nome do elemento no HTML, com hífen entre as palavras. O `const` é o nome no JavaScript, em camelCase, e não tem de ser igual ao `id`: o `const saida` guarda o elemento com `id="resultado"`.

Quando nenhum elemento corresponde ao seletor, porque o `id` é outro ou falta o `#`, o `querySelector` devolve **`null`**, sem se queixar. É outro valor de "nada", ao lado do `undefined`: quer dizer "nenhum objeto". A mensagem só aparece mais abaixo, na linha que tenta usar esse `null`, como mostra o [erro frequente](#uncaught-typeerror-cannot-read-properties-of-null-reading-addeventlistener).

### O botão chama a função

Com os elementos encontrados, falta dizer ao browser o que fazer quando alguém carrega no botão. Até agora, cada linha de um programa corria assim que chegava a vez dela. Esta é diferente: a função tem de correr mais tarde, quando a pessoa quiser, e as vezes que ela quiser.

Um **evento** é uma coisa que acontece na página, como um clique. O **`addEventListener`** (à letra, acrescenta quem ouve o evento) diz ao browser: quando houver um `"click"` neste botão, chama esta função. O browser guarda o recado e fica à espera. Com a página `mostrar-nome`:

| Momento | O que corre | A saída mostra |
| --- | --- | --- |
| A página abre | O script todo, de cima para baixo. A `aoMostrar` fica entregue ao botão, mas não corre | nada |
| Escreve-se `Tocha` no campo | Nada: o browser está à espera do clique | nada |
| Primeiro clique | A `aoMostrar`, que lê o campo nesse momento | `Escreveste: Tocha` |
| Troca-se o campo para `Pão` | Nada | `Escreveste: Tocha` |
| Segundo clique | A `aoMostrar`, outra vez desde o início | `Escreveste: Pão` |

O script correu uma vez, e a função correu duas. O `"click"` acontece também quando se carrega no botão com Enter ou com a barra de espaço. Por isso, a página funciona com o teclado sem mais nenhuma linha.

O nome da função vai sem parênteses. Com parênteses, a função é chamada logo ali:

| A última linha do script | Ao abrir a página | Em cada clique |
| --- | --- | --- |
| `botaoMostrar.addEventListener("click", aoMostrar);` | A função não corre | A função corre |
| `botaoMostrar.addEventListener("click", aoMostrar());` | A função corre uma vez, com o campo vazio, e a saída mostra `Escreveste: ` | Nada |

Na segunda forma, o browser recebe o que a função devolveu, `undefined`, e fica sem nada para chamar. Não aparece nenhum erro. É a diferença entre ligares agora a alguém e deixares-lhe o teu número, para te ligar quando precisar.

O que uma função guarda numa variável sua perde-se quando ela acaba. O que tem de durar de um clique para o seguinte fica numa variável fora das funções. Na mesma página, este excerto conta os cliques. Entra no `mostrar.js` no lugar da função `aoMostrar` e da linha que a liga ao botão:

```js partial
let cliques = 0;

/**
 * Trata o clique no botão Mostrar: conta mais um clique e mostra o total.
 */
function aoContar() {
  cliques = cliques + 1;
  saida.textContent = "Cliques: " + cliques;
}

botaoMostrar.addEventListener("click", aoContar);
```

O primeiro clique mostra `Cliques: 1`, e o segundo `Cliques: 2`. Com o `let cliques = 0;` dentro da função, mostrava sempre `Cliques: 1`, porque cada clique começava outra vez do zero.

### O que se escreve no campo entra como texto

Dentro da função, `campoNome.value` é o texto que está no campo nesse momento, e lê-se com o ponto, como o atributo de um objeto do M10. O **`value`** (valor) de um campo é sempre um texto, uma `string`, mesmo quando lá se escreve um número. Do outro lado, `saida.textContent = ...` muda o texto da saída. O **`textContent`** (conteúdo de texto) é o texto que está dentro de um elemento, e um valor novo substitui o que lá estava.

O `<b>` é a etiqueta do HTML para o negrito. Se alguém escrever `<b>Tocha</b>` no campo e carregar em Mostrar, aparece `Escreveste: <b>Tocha</b>`, com os sinais `<` e `>` à vista, e nada fica em negrito. Com o `textContent`, o texto entra sempre como texto simples, e o browser não o lê como HTML. Ninguém consegue meter na página, a partir de um campo, uma imagem ou um botão falso.

Existe outra forma de escrever num elemento, o `innerHTML`, que lê o texto como HTML. Por isso, nunca se usa com o que a pessoa escreveu.

O erro típico é esquecer o `.value`. Com `"Escreveste: " + campoNome`, a saída mostra `Escreveste: [object HTMLInputElement]`, o elemento em vez do texto que lá está, sem nenhuma mensagem. Outro é ler o campo fora da função: o valor lê-se uma vez, ao abrir, com o campo ainda vazio.

### O `Number` converte o texto num número

No inventário, o campo traz as unidades a retirar, mas o `value` é sempre texto. Antes das contas, converte-se o texto em número com o `Number`. O `>`, o `<=` e o `-` convertem o texto sozinhos, mas o `+` junta-o em vez de somar, como no `"2" + 3`. Com o `Number`, a conta usa sempre um número, e a conversão fica à vista no código:

| O texto do campo | `Number(texto)` | Porquê |
| --- | --- | --- |
| `"2"` | `2` | |
| `"2.5"` | `2.5` | Aceita a parte decimal, com ponto |
| `""` | `0` | Um campo vazio vale zero |
| `"abc"` | `NaN` | Não é um número |
| `"2,5"` | `NaN` | A vírgula não serve |

O **`NaN`**, de *Not a Number* (em inglês, não é um número), é um valor do tipo `number` que quer dizer "isto não era um número". Onde o `int("abc")` do Python parava o programa com um erro, o `Number` dá `NaN`, e o programa continua.

Qualquer comparação com `NaN`, feita com `<`, `>`, `<=`, `>=` ou `===`, dá `false`. Tanto `NaN > 0` como `NaN <= 6` dão `false`. Por isso, na `retirar`, um pedido `NaN` falha a condição e é recusado, sem mensagem nenhuma.

### Quando a página não faz o que devia

Quando a página não faz o que esperavas, não mudes linhas ao acaso até funcionar. Segue a rotina de sempre, com a consola aberta:

1. Observar e reproduzir o erro: o que fizeste, o que esperavas ver, tirado do enunciado e não do código, e o que viste.
2. Formular uma hipótese, numa frase que os valores podem confirmar ou desmentir. Por exemplo: "o `querySelector` não encontrou o botão, porque o `id` está escrito de outra maneira".
3. Verificar a hipótese no caso mais curto que ainda mostra o erro. Na consola, o nome de uma variável que está fora das funções, seguido de Enter, mostra o valor dela. Para uma variável de dentro de uma função, que a consola não conhece, acrescenta um `console.log`. Cuidado com os nomes iguais a um `id`: com `unidades`, a consola mostra o campo da página, e não uma variável.
4. Corrigir a causa, uma de cada vez, e não o sítio onde o erro se vê.
5. Voltar a testar tudo: recarregar a página e repetir todos os casos, também os que já funcionavam.

No browser, cada tipo de erro vê-se de maneira diferente:

| Tipo de erro | O que se vê na consola | O que corre do script |
| --- | --- | --- |
| De escrita | Uma mensagem com `SyntaxError` (erro de sintaxe), logo ao abrir a página | Nenhuma linha |
| De execução | Uma mensagem com `TypeError` (erro de tipo) ou `ReferenceError` (erro de referência), apontada a uma linha | Para nessa linha, no script ou na função do clique; o que correu antes fica feito |
| De lógica | Nenhuma mensagem | Tudo, com o resultado errado |

À direita de cada mensagem aparecem o ficheiro e a linha onde o browser deu pelo erro, como `inventario.js:46`. É uma pista, e não a resposta: a causa pode estar numa linha anterior. As mensagens deste guia são as do Chrome e do Edge, que escrevem igual. O Firefox usa outras palavras, mas mostra-as no mesmo sítio, com o ficheiro e a linha.

## Exemplo guiado: retirar flechas na página

O problema: o inventário começa com 6 flechas. A pessoa escreve quantas unidades quer retirar e carrega em Retirar. Um pedido positivo e não maior do que o que existe é aceite, e qualquer outro é recusado, sem mexer na quantidade. Depois de cada pedido, a página mostra as flechas que ficam. Os resultados têm de ser os do programa de Python: com 6 unidades, retirar 2 deixa 4, e a seguir um pedido de 5 deixa as 4.

### Passo 1: a página

A página é a do [exemplo guiado do outro guia](01-primeira-pagina-com-javascript-html-e-css.md#exemplo-guiado-a-página-do-inventário), com o campo `unidades`, o botão `botao-retirar` e a saída `resultado`. No `head`, a seguir ao `link`, ganha a linha do script:

```html
    <script src="inventario.js" defer></script>
```

### Passo 2: testar a regra na consola

A regra é a função `retirar`, já traduzida em [Do Python ao JavaScript, a função `retirar`](#do-python-ao-javascript-a-função-retirar). Antes de a ligar à página, confirma-se que dá os mesmos resultados que em Python. Para isso, o `inventario.js` começa só com a função, e cada chamada escreve-se na consola:

| Chamada na consola | O que se espera, pelas regras | O que a consola mostra |
| --- | --- | ---: |
| `retirar(6, 2)` | Pedido possível: ficam 4 | `4` |
| `retirar(4, 5)` | Pedido maior do que o que existe: fica tudo igual | `4` |
| `retirar(4, 4)` | Pedido igual ao que existe: é possível, e fica 0 | `0` |
| `retirar(6, 0)` | Pedido de zero: não é positivo, fica tudo igual | `6` |

Os dois primeiros casos são os do M10. Os outros dois testam as fronteiras da condição: o `<=` deixa retirar tudo o que existe, e o `> 0` recusa o zero.

### Passo 3: o estado e os elementos

A quantidade de flechas tem de durar de um clique para o seguinte, e por isso fica numa variável fora das funções. Por baixo, o script encontra os três elementos:

```js partial
// A quantidade muda a cada pedido aceite, por isso é let e não const.
let quantidadeFlecha = 6;

const campoUnidades = document.querySelector("#unidades");
const botaoRetirar = document.querySelector("#botao-retirar");
const saida = document.querySelector("#resultado");
```

### Passo 4: mostrar, tratar o clique e ligar

A quantidade mostra-se em dois momentos, ao abrir a página e depois de cada pedido. Por isso fica numa função, `mostrarQuantidade`, chamada nos dois sítios. O clique é tratado por outra, `aoRetirar`, que lê o campo e o converte em número, pede a retirada e mostra o resultado:

```js partial
/**
 * Mostra na saída da página a quantidade atual de flechas.
 * Não devolve nada: muda o texto do elemento de saída.
 */
function mostrarQuantidade() {
  saida.textContent = "Flechas: " + quantidadeFlecha;
}

/**
 * Trata o clique no botão Retirar: lê o campo, faz o pedido e mostra o resultado.
 * Não devolve nada: muda a quantidade de flechas e o texto da saída.
 */
function aoRetirar() {
  // O campo dá sempre texto, como "2", e a retirar espera um número: o Number converte-o no número 2.
  const unidades = Number(campoUnidades.value);
  quantidadeFlecha = retirar(quantidadeFlecha, unidades);
  mostrarQuantidade();
}

// Sem parênteses: o browser chama a função em cada clique, e não agora.
botaoRetirar.addEventListener("click", aoRetirar);

// A saída começa vazia no HTML; esta chamada mostra a quantidade inicial.
mostrarQuantidade();
```

Dentro do clique, `quantidadeFlecha = retirar(quantidadeFlecha, unidades);` lê-se da direita para a esquerda: a função calcula o que fica, e a atribuição guarda-o na variável. Sem o `quantidadeFlecha =`, o resultado perdia-se, e ficavas sempre com 6 flechas. O diagrama segue um pedido de 2:

```mermaid
flowchart TB
    campo["no campo, o texto #quot;2#quot;"] -- "Number" --> numero["o número 2"]
    numero -- "retirar(6, 2)" --> quatro["4"]
    quatro -- "a atribuição guarda-o em" --> variavel["quantidadeFlecha"]
    variavel -- "mostrarQuantidade" --> saida["na saída, Flechas: 4"]
```

O ficheiro inteiro, com a função `retirar` no início, está na [paragem 7 do laboratório](laboratorios/01-primeira-pagina-com-javascript-laboratorio.md#paragem-7).

### Passo 5: testar a página com os mesmos casos

Com a página aberta, faz-se esta sequência de pedidos, sem recarregar entre eles:

| Pedido | Escreves no campo | O que se espera | A saída mostra |
| --- | --- | --- | --- |
| Ao abrir a página | nada | As 6 flechas do início | `Flechas: 6` |
| 1 | `2` | Aceite: ficam 4 | `Flechas: 4` |
| 2 | `5` | Recusado: ficam 4 | `Flechas: 4` |
| 3 | `4` | Aceite: fica 0 | `Flechas: 0` |
| 4 | `1` | Recusado: fica 0 | `Flechas: 0` |

Falta experimentar o que alguém pode escrever por engano. Recarregar a página volta a correr o script desde a primeira linha, e o inventário volta às 6 flechas. Depois de recarregar:

| Pedido | Escreves no campo | `Number` dá | A saída mostra |
| --- | --- | --- | --- |
| 1 | `abc` | `NaN` | `Flechas: 6` |
| 2 | nada | `0` | `Flechas: 6` |
| 3 | `-1` | `-1` | `Flechas: 6` |
| 4 | `2,5` | `NaN` | `Flechas: 6` |
| 5 | `2.5` | `2.5` | `Flechas: 3.5` |

Os quatro primeiros são recusados. O quinto mostra o que a página ainda não protege: o `2.5` é positivo e não passa de 6, e ficas com 3.5 flechas, uma quantidade impossível. O programa de Python do M10 tinha a mesma falha, porque a função não verifica se o pedido é inteiro. E quem faz um pedido recusado não sabe que foi recusado, porque a página mostra sempre a mesma frase.

## Erros frequentes

### `Uncaught SyntaxError: Unexpected identifier 'unidades'`

Logo ao abrir a página, a consola mostra esta mensagem, e nada do script corre. O `Uncaught` (à letra, não apanhado) aparece à frente das mensagens de erro do script, e o resto quer dizer erro de sintaxe, com um nome inesperado. É muitas vezes um hábito do Python, como `if unidades > 0 and unidades <= quantidade:`. O browser leu o `if`, esperava um parêntese e encontrou o nome que aparece entre plicas. Vai à linha indicada e escreve a condição com os parênteses, o `&&` e a chaveta.

### `Uncaught SyntaxError: Unexpected end of input`

O ficheiro acabou antes do que o browser esperava. Falta fechar uma chaveta ou um parêntese, e a falta está antes da linha indicada. Põe o cursor ao lado de cada `{` e vê, na marca do VS Code, qual é a `}` que lhe corresponde.

### `Uncaught TypeError: Cannot read properties of null (reading 'addEventListener')`

A mensagem quer dizer que não se consegue ler o `addEventListener` de `null`. O `querySelector` não encontrou o botão e devolveu `null`, e o script só parou na linha que o usa. A causa costuma ser um `id` escrito de outra maneira, como `#botao-retira` no script e `id="botao-retirar"` no HTML. Escreve na consola o nome do `const`, como `botaoRetirar`. Se aparecer `null`, compara o seletor com o `id`, letra a letra.

### `Uncaught TypeError: Assignment to constant variable.`

A página abre bem, mas um clique mostra esta mensagem, e a quantidade não muda. Quer dizer atribuição a uma variável constante: a variável foi declarada com `const`, e a função do clique tenta dar-lhe outro valor. Declara-a com `let`.

### `Uncaught SyntaxError: Identifier 'quantidade' has already been declared`

Quer dizer que o nome `quantidade` já está declarado. O script tem dois `let` ou dois `const` com o mesmo nome, como quando se cola um programa por baixo do anterior. Nada do script corre. Em Python, a segunda atribuição só mudava o valor. Apaga o programa antigo, ou tira o segundo `let`, se só querias mudar o valor.

### `Uncaught ReferenceError: quantidade is not defined`

O nome `quantidade` não existe naquele sítio. Está mal escrito, como `quantidade` em vez de `quantidadeFlecha`, ou nunca foi declarado. Compara-o com o nome da declaração, letra a letra, também nas maiúsculas. É o `NameError` do Python, com outro nome.

### `ReferenceError: document is not defined`

Tentaste correr o `inventario.js` no editor, como um ficheiro de Python. Fora do browser não há página, e por isso o `document` não existe. Abre o `index.html` no browser, que carrega o script com a página.

## Palavras novas deste guia

- JavaScript: a linguagem que diz o que a página faz quando alguém a usa, e que os browsers sabem correr.
- Consola: a parte das ferramentas do programador onde aparecem os `console.log` e as mensagens de erro.
- Declarar: anunciar uma variável nova, com `const`, se o nome não recebe outro valor, ou com `let`, se recebe.
- Array: o nome que o JavaScript dá a uma lista.
- `document`: a página, tal como o browser a guarda enquanto a mostra.
- `querySelector`: procura na página o primeiro elemento que corresponde a um seletor, como `"#unidades"`, ou devolve `null`.
- `null`: o valor que quer dizer "nenhum objeto", que o `querySelector` devolve quando não encontra o elemento.
- Evento: uma coisa que acontece na página, como um clique.
- `addEventListener`: pede ao browser que chame uma função sempre que um evento acontece num elemento.
- `value`: o texto que está escrito num campo, sempre uma `string`.
- `textContent`: o texto dentro de um elemento, que se escreve sempre como texto simples, e nunca como HTML.
- `NaN`: o valor que o `Number` dá quando o texto não é um número. Com ele, o `<`, o `>`, o `<=`, o `>=` e o `===` dão sempre `false`.

## O que vem a seguir

No tema seguinte, Do objeto literal à classe, a flecha deixa a variável solta e passa a ser um objeto, como no M10, agora com as classes do JavaScript.

## Para saber mais

- [Guia de JavaScript, na MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide): as variáveis, as condições, os ciclos e as funções do JavaScript explicados com mais pormenor, em inglês.
- [O `addEventListener`, na MDN](https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener): como se liga uma função a um evento, com exemplos, em inglês.

![Rodapé](../imagens/rodape.png)
