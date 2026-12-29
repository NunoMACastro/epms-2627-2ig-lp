![Cabeçalho](../../imagens/cabecalho.png)

# Laboratório: A primeira página com JavaScript

## O que vais construir

Constróis, a partir de uma pasta vazia, a página do inventário de um jogador de Minecraft. Escreves quantas flechas queres retirar, carregas em Retirar, e a página mostra as que ficam, pela regra da função `retirar` do M10, traduzida para JavaScript.

![A página do inventário no browser, um painel cinzento sobre um fundo de relva e terra: o título Inventário, o parágrafo, o rótulo Unidades a retirar com 2 escrito no campo, rodeado por um contorno laranja, o botão Retirar e, por baixo, a frase Flechas: 4.](../../imagens/primeira-pagina-com-javascript-resultado.png)

No fim, a pasta tem três ficheiros, que dividem o trabalho: o `index.html` diz o que a página tem, o `estilos.css` como se apresenta e o `inventario.js` o que faz.

1. [Fase 1: A estrutura da página em HTML](#fase-1-a-estrutura-da-página-em-html)
2. [Fase 2: Os controlos da página](#fase-2-os-controlos-da-página)
3. [Fase 3: A apresentação com uma folha de CSS](#fase-3-a-apresentação-com-uma-folha-de-css)
4. [Fase 4: O script e a consola do browser](#fase-4-o-script-e-a-consola-do-browser)
5. [Fase 5: Do Python ao JavaScript, a função `retirar`](#fase-5-do-python-ao-javascript-a-função-retirar)
6. [Fase 6: O script encontra os elementos da página](#fase-6-o-script-encontra-os-elementos-da-página)
7. [Fase 7: O botão chama a função](#fase-7-o-botão-chama-a-função)

## O que precisas

- O VS Code. Os nomes dos menus deste texto estão em inglês, como no VS Code acabado de instalar.
- Um browser atual, o Chrome, o Edge ou o Firefox. As mensagens de erro deste texto são as do Chrome e do Edge.

## Preparar o projeto

1. Cria uma pasta vazia, com o nome `primeira-pagina`, e abre-a no VS Code, com `File` e `Open Folder...`. Se o VS Code perguntar se confias nos autores dos ficheiros, escolhe que sim: a pasta é tua.

## Fase 1: A estrutura da página em HTML

Escreves em HTML a página mais pequena do inventário, com um título e um parágrafo, e abre-la no browser. Rever: [A estrutura da página em HTML](../01-primeira-pagina-com-javascript-html-e-css.md#a-estrutura-da-página-em-html) e [O editor escreve a página, e o browser mostra-a](../01-primeira-pagina-com-javascript-html-e-css.md#o-editor-escreve-a-página-e-o-browser-mostra-a).

1. No VS Code, cria o ficheiro `index.html`, com este conteúdo:

   ```html
   <!doctype html>
   <html lang="pt-PT">
     <head>
       <meta charset="utf-8">
       <meta name="viewport" content="width=device-width, initial-scale=1">
       <title>Inventário</title>
     </head>
     <body>
       <main>
         <h1>Inventário</h1>
         <p>Começas com 6 flechas. Escreve quantas queres retirar e carrega em Retirar.</p>
       </main>
     </body>
   </html>
   ```

   Enquanto escreves, o VS Code fecha sozinho algumas etiquetas: quando escreves `<h1>`, aparece logo `</h1>`. No fim, confirma que nada ficou a dobrar, e guarda, com Ctrl+S (Cmd+S no macOS).

2. Abre a página no browser. No VS Code, carrega com o botão direito em `index.html` e escolhe `Reveal in File Explorer`, no Windows, ou `Reveal in Finder`, no macOS. Na janela que se abre, faz duplo clique no `index.html`.

   O que deves ver: a palavra "Inventário" no separador do browser, que vem do `title`, e outra vez dentro da página, em letra grande, que vem do `h1`. Por baixo, o parágrafo. O endereço começa por `file:///`: a página está neste computador, e não na internet. Se aparecer o código em vez da página, vê [O duplo clique abre o código, e não a página](#o-duplo-clique-abre-o-código-e-não-a-página).

3. Experimenta o que acontece quando mudas a página. No VS Code, muda o `h1` para "Baú", e não guardes. Olha para o browser. Depois guarda, e olha outra vez. Por fim, recarrega a página no browser, com F5 ou Ctrl+R (Cmd+R no macOS).

   O que deves ver: a página só muda depois de guardares e de recarregares. O separador continua a dizer "Inventário", porque só mudaste o `h1`. Volta a pôr "Inventário" no `h1`, guarda e recarrega.

### Paragem 1

A página abre no browser, com o título e o parágrafo. Para veres uma mudança, mudas no editor, guardas e recarregas.

## Fase 2: Os controlos da página

Acrescentas à página o rótulo, o campo, o botão e a saída, e experimentas os controlos com o rato e com o teclado. Rever: [Os controlos da página](../01-primeira-pagina-com-javascript-html-e-css.md#os-controlos-da-página) e [A página também se usa sem rato e sem ver o ecrã](../01-primeira-pagina-com-javascript-html-e-css.md#a-página-também-se-usa-sem-rato-e-sem-ver-o-ecrã).

1. No `index.html`, a seguir à linha do parágrafo e antes de `</main>`, acrescenta:

   ```html
         <p>
           <label for="unidades">Unidades a retirar</label>
           <input id="unidades" type="text">
         </p>
         <p>
           <button id="botao-retirar" type="button">Retirar</button>
         </p>
         <p>
           <output id="resultado"></output>
         </p>
   ```

   O `label` é o rótulo, o `input` o campo, o `button` o botão e o `output` a saída. Cada `id` é um nome único na página, e o `for` do rótulo aponta para o `id` do campo.

2. Guarda e recarrega. Antes de experimentares, prevê duas coisas: o que acontece quando clicas no texto "Unidades a retirar", e o que acontece quando carregas no botão?

   O que deves ver: ao clicares no rótulo, o cursor aparece dentro do campo, por causa do `for`. Ao carregares no botão, não acontece nada, porque ainda ninguém disse à página o que fazer com ele. A saída não se vê, porque está vazia.

3. Experimenta a página só com o teclado. Clica numa parte vazia da página, carrega em Tab duas vezes e depois em Shift+Tab.

   O que deves ver: o foco passa para o campo e depois para o botão, com uma linha à volta, e o Shift+Tab leva-o para trás. O foco é o elemento que recebe as teclas. Se saltar o botão, vê [O Tab salta o botão, num Mac](#o-tab-salta-o-botão-num-mac).

4. Provoca um erro de propósito. No rótulo, muda `for="unidades"` para `for="unidade"`, sem o "s". Guarda, recarrega e clica no texto do rótulo.

   O que deves ver: o cursor já não vai para o campo, e não aparece nenhuma mensagem. O browser compara o `for` com o `id` letra a letra, também nas maiúsculas, e não encontra nenhum elemento `unidade`. Um leitor de ecrã, o programa que lê a página em voz alta a quem não a vê bem, também deixa de dizer o rótulo. Volta a pôr `for="unidades"`, guarda e recarrega.

### Paragem 2

A página tem o título, o parágrafo, o campo com o rótulo, o botão e a saída. O botão ainda não faz nada.

O `index.html` completo, como deve estar agora:

```html
<!doctype html>
<html lang="pt-PT">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Inventário</title>
  </head>
  <body>
    <main>
      <h1>Inventário</h1>
      <p>Começas com 6 flechas. Escreve quantas queres retirar e carrega em Retirar.</p>
      <p>
        <label for="unidades">Unidades a retirar</label>
        <input id="unidades" type="text">
      </p>
      <p>
        <button id="botao-retirar" type="button">Retirar</button>
      </p>
      <p>
        <output id="resultado"></output>
      </p>
    </main>
  </body>
</html>
```

## Fase 3: A apresentação com uma folha de CSS

Crias a folha de estilos, com cores escolhidas pelo contraste e um contorno de foco que se vê bem, e liga-la à página. Rever: [A apresentação com uma folha de CSS](../01-primeira-pagina-com-javascript-html-e-css.md#a-apresentação-com-uma-folha-de-css), [As cores escolhem-se pelo contraste](../01-primeira-pagina-com-javascript-html-e-css.md#as-cores-escolhem-se-pelo-contraste) e [O foco tem de se ver](../01-primeira-pagina-com-javascript-html-e-css.md#o-foco-tem-de-se-ver).

1. Na mesma pasta, cria o ficheiro `estilos.css`, com a regra da página inteira:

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
   ```

   Depois liga a folha à página. No `index.html`, dentro do `head`, a seguir à linha do `title`, acrescenta:

   ```html
       <link rel="stylesheet" href="estilos.css">
   ```

   Guarda os dois ficheiros e recarrega. O que deves ver: a terra, em castanho, e por cima a relva, que é uma linha verde muito grossa. O texto lê-se mal no castanho, e a regra seguinte resolve-o.

2. No fim do `estilos.css`, deixa uma linha em branco e acrescenta a regra do painel:

   ```css
   main {
     background-color: #c6c6c6;
     border: 4px outset #dcdcdc;
     max-width: 44rem;
     margin: 2rem;
     padding: 1rem 1.5rem;
   }
   ```

   Guarda e recarrega. O que deves ver: o texto num painel cinzento, com um ar de relevo. O contraste passou para 9,65 para 1, acima dos 4,5 que o texto pede.

3. Da mesma maneira, acrescenta as duas regras dos controlos:

   ```css
   input,
   button {
     font: inherit;
     padding: 0.5rem;
   }

   button {
     color: #ffffff;
     background-color: #5c5c5c;
     border: 3px outset #9a9a9a;
   }
   ```

   Guarda e recarrega. O que deves ver: o campo e o botão com a letra da página, e o botão cinzento-escuro com letras brancas.

4. Por fim, acrescenta a regra do foco:

   ```css
   input:focus-visible,
   button:focus-visible {
     outline: 3px solid #a33c00;
     outline-offset: 2px;
   }
   ```

   Guarda, recarrega, clica numa parte vazia da página e carrega em Tab duas vezes. O que deves ver: o campo, e depois o botão, rodeados por uma linha laranja grossa, um pouco afastada da borda.

5. Vê que regras se aplicam ao botão Retirar. Carrega nele com o botão direito do rato e escolhe `Inspecionar` (num browser em inglês, `Inspect`). Abrem-se as ferramentas do programador, com o HTML da página e, no separador `Styles` (ou `Estilos`), as regras do elemento. Rever: [O inspetor mostra as regras de cada elemento](../01-primeira-pagina-com-javascript-html-e-css.md#o-inspetor-mostra-as-regras-de-cada-elemento).

   O que deves ver: a regra `button`, com a cor branca. Mais abaixo, nas propriedades que o botão herda do `body`, a cor quase preta está riscada, porque a cor dada diretamente ao botão ganha à herdada.

6. Provoca um erro de propósito: no `link`, muda `href="estilos.css"` para `href="estilo.css"`, sem o "s". Guarda e recarrega.

   O que deves ver: a página volta ao aspeto da fase 2, sem nenhuma mensagem na página. O browser procurou um ficheiro `estilo.css`, que não existe. Compara, letra a letra, o nome no `href` com o nome do ficheiro no VS Code. Volta a pôr `href="estilos.css"`, guarda e recarrega. Rever: [Os nomes e os caminhos dos ficheiros](../01-primeira-pagina-com-javascript-html-e-css.md#os-nomes-e-os-caminhos-dos-ficheiros).

### Paragem 3

A página tem o aspeto do jogo, e o Tab mostra o contorno laranja. A folha tem cinco regras, por esta ordem: a do `body`, a do `main`, as duas dos controlos e a do foco. No `index.html`, só entrou a linha do `link`.

## Fase 4: O script e a consola do browser

Crias o `inventario.js`, o ficheiro do JavaScript, liga-lo à página e lês as mensagens dele na consola do browser. Rever: [O script e a consola do browser](../01-primeira-pagina-com-javascript.md#o-script-e-a-consola-do-browser).

1. Cria o ficheiro `inventario.js`, com este conteúdo:

   ```js
   // inventario.js: o comportamento da página do inventário.

   console.log("O script está a correr.");
   console.log(6 - 2);
   ```

   O `//` abre um comentário, como o `#` do Python, e o `console.log` mostra o valor que recebe, como o `print`.

2. Liga o script à página. No `index.html`, dentro do `head`, a seguir à linha do `link`, acrescenta:

   ```html
       <script src="inventario.js" defer></script>
   ```

   Com o `defer`, o browser espera até ter lido o HTML todo para correr o script, e assim o script já encontra o campo e o botão.

3. Guarda os dois ficheiros e recarrega. A página fica igual, porque o `console.log` escreve na consola. Abre as ferramentas do programador, com F12 ou, no macOS, com Cmd+Option+I, e escolhe o separador `Console` (ou `Consola`). Se não vires as mensagens, recarrega com a consola aberta. O que deves ver:

   ```text
   O script está a correr.
   4
   ```

   À direita de cada mensagem aparecem o ficheiro e a linha que a escreveu, `inventario.js:3` e `inventario.js:4`.

4. Escreve JavaScript diretamente na consola, na linha de baixo. Escreve `6 - 2` e carrega em Enter. Depois, `console.log("olá")` e Enter. Escreve à mão, porque o Chrome e o Edge não deixam colar código na consola da primeira vez.

   O que deves ver: `4`, e depois `olá` e, por baixo, `undefined`. A consola mostra o valor de cada instrução, e o `console.log` não devolve nenhum. O `undefined` é a falta de valor, o `None` do JavaScript.

5. Provoca um erro de propósito: no `script` do `index.html`, muda `src="inventario.js"` para `src="inventaro.js"`, sem o "i" depois do "r". Guarda e recarrega, com a consola aberta.

   O que deves ver: as duas mensagens desaparecem, e no lugar delas aparece, a vermelho:

   ```text
   Failed to load resource: net::ERR_FILE_NOT_FOUND
   ```

   A mensagem quer dizer que o ficheiro não foi encontrado, e à direita está o nome que o browser procurou, `inventaro.js`. Volta a pôr `src="inventario.js"`, guarda e recarrega: as duas mensagens voltam.

### Paragem 4

A consola mostra `O script está a correr.` e `4`. O JavaScript desta página corre no browser, e não no VS Code: fora do browser não há página, e o script não teria campo nem botão para usar.

O `head` do `index.html` tem agora o `title`, o `link` e o `script`, por esta ordem. O resto do ficheiro é o da paragem 2, e já não muda:

```html
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Inventário</title>
    <link rel="stylesheet" href="estilos.css">
    <script src="inventario.js" defer></script>
  </head>
```

## Fase 5: Do Python ao JavaScript, a função `retirar`

Traduzes para JavaScript a função `retirar` do M10 e confirmas na consola que dá os mesmos resultados. Rever: [Do Python ao JavaScript, a função `retirar`](../01-primeira-pagina-com-javascript.md#do-python-ao-javascript-a-função-retirar), [`const` para o que não muda, `let` para o que muda](../01-primeira-pagina-com-javascript.md#const-para-o-que-não-muda-let-para-o-que-muda) e [Os ciclos `for` do JavaScript](../01-primeira-pagina-com-javascript.md#os-ciclos-for-do-javascript).

Esta é a função do M10, em Python:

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

1. No `inventario.js`, substitui todo o conteúdo por este:

   ```js
   // inventario.js: o comportamento da página do inventário.
   // Por agora, a função retirar e os testes que a confirmam na consola.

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

   // Os dois casos do guia 01 do M10: em Python, davam 4 e 4.
   console.log(retirar(6, 2));
   console.log(retirar(4, 5));
   ```

   A lógica é a do Python, e só muda a escrita: as chavetas, os parênteses e o `&&` do `if`, e o JSDoc no lugar da docstring. Guarda e recarrega, com a consola aberta. O que deves ver: `4` e `4`.

2. Acrescenta uma sequência de pedidos, como os cliques que a página vai receber. No fim do ficheiro, deixa uma linha em branco e acrescenta:

   ```js
   // Uma sequência de pedidos, como os cliques que a página vai receber.
   let quantidade = 6;
   const pedidos = [2, 5, 1];

   for (const pedido of pedidos) {
     quantidade = retirar(quantidade, pedido);
     console.log("Depois do pedido de " + pedido + ": ficam " + quantidade);
   }
   ```

   A `quantidade` é `let` porque muda a cada pedido; com `const`, o ciclo parava na primeira volta. O array dos pedidos é `const` porque é sempre o mesmo.

   Antes de recarregares, prevê as três linhas novas, a partir das regras do pedido. O que deves ver, por baixo dos dois `4`:

   ```text
   Depois do pedido de 2: ficam 4
   Depois do pedido de 5: ficam 4
   Depois do pedido de 1: ficam 3
   ```

   O pedido de 5 é maior do que 4, é recusado, e a quantidade fica igual.

3. Testa os limites da regra na consola, que conhece as funções do script:

   | Na consola | Pelas regras | O que deves ver |
   | --- | --- | ---: |
   | `retirar(4, 4)` | Pede tudo o que existe: é aceite, e fica 0 | `0` |
   | `retirar(6, 0)` | Pede zero, que não é positivo: fica igual | `6` |
   | `retirar(6, -1)` | Pede um número negativo: fica igual | `6` |

4. Provoca um erro de propósito, com um hábito do Python. Na linha 13, muda o `if` para a forma do Python, exatamente assim:

   ```js partial
     if unidades > 0 and unidades <= quantidade:
   ```

   Guarda e recarrega, com a consola aberta. O que deves ver: nenhuma das cinco linhas aparece, e no lugar delas aparece, a vermelho, com `inventario.js:13` à direita:

   ```text
   Uncaught SyntaxError: Unexpected identifier 'unidades'
   ```

   A mensagem quer dizer "erro de sintaxe: nome inesperado, `unidades`". Depois do `if`, o browser esperava um parêntese. Com um erro de escrita, não corre nenhuma linha do script, nem as que estão antes do erro. Repõe a linha 13, guarda e recarrega: as cinco linhas voltam. Rever: [Quando a página não faz o que devia](../01-primeira-pagina-com-javascript.md#quando-a-página-não-faz-o-que-devia).

### Paragem 5

A consola mostra `4`, `4` e a sequência que deixa 4, 4 e 3. A função fica no princípio do ficheiro, e os testes por baixo dela.

## Fase 6: O script encontra os elementos da página

Trocas os testes da fase 5 pelo código que encontra o campo, o botão e a saída da página, e pões o script a escrever na saída. Rever: [O script encontra os elementos da página](../01-primeira-pagina-com-javascript.md#o-script-encontra-os-elementos-da-página) e [O que se escreve no campo entra como texto](../01-primeira-pagina-com-javascript.md#o-que-se-escreve-no-campo-entra-como-texto).

1. No `inventario.js`, muda a segunda linha do ficheiro para esta:

   ```js
   // Guarda a quantidade de flechas e retira unidades quando se carrega no botão.
   ```

   Depois apaga tudo o que está a seguir à linha 17, a da chaveta que fecha a função `retirar`: são os testes. No lugar deles, deixa uma linha em branco e escreve:

   ```js
   // A quantidade muda a cada pedido aceite, por isso é let e não const.
   let quantidadeFlecha = 6;

   const campoUnidades = document.querySelector("#unidades");
   const botaoRetirar = document.querySelector("#botao-retirar");
   const saida = document.querySelector("#resultado");
   ```

   A `quantidadeFlecha` fica fora das funções, para durar de um clique para o seguinte. Cada `document.querySelector` procura na página o elemento cujo `id` vem depois do `#`.

   Guarda e recarrega. A página fica igual. Na consola, escreve `botaoRetirar`. O que deves ver: o botão, escrito como no HTML, `<button id="botao-retirar" type="button">Retirar</button>`. O script encontrou-o. Se aparecer `null`, compara o `id` entre aspas com o do `index.html`, letra a letra.

2. Mostra a quantidade na página. A seguir à linha do `const saida`, deixa uma linha em branco e acrescenta:

   ```js
   /**
    * Mostra na saída da página a quantidade atual de flechas.
    * Não devolve nada: muda o texto do elemento de saída.
    */
   function mostrarQuantidade() {
     saida.textContent = "Flechas: " + quantidadeFlecha;
   }

   // A saída começa vazia no HTML; esta chamada mostra a quantidade inicial.
   mostrarQuantidade();
   ```

   Guarda e recarrega. O que deves ver: por baixo do botão, `Flechas: 6`. No HTML, a saída está vazia: foi o JavaScript que escreveu esta frase, com o `textContent`, o texto que está dentro de um elemento.

3. Vê o que o `textContent` faz a um texto com etiquetas. O `<b>` é a etiqueta do negrito. Antes de experimentares, prevê o que a saída mostra depois de escreveres na consola `saida.textContent = "<b>Olá</b>"`.

   O que deves ver: a saída mostra `<b>Olá</b>`, com os sinais `<` e `>` à vista, e nada fica em negrito. O `textContent` escreve sempre texto simples, e um texto escrito num campo nunca passa a ser HTML da página. Recarrega para voltares ao início.

### Paragem 6

A página abre com `Flechas: 6`, escrito pelo script. O botão ainda não faz nada: o script encontrou-o, mas falta dizer ao browser que função chamar em cada clique.

## Fase 7: O botão chama a função

Ligas o botão a uma função que lê o campo, chama a `retirar` e mostra na saída o que fica. Rever: [O botão chama a função](../01-primeira-pagina-com-javascript.md#o-botão-chama-a-função) e [O `Number` converte o texto num número](../01-primeira-pagina-com-javascript.md#o-number-converte-o-texto-num-número).

1. Entre a função `mostrarQuantidade` e o comentário `// A saída começa vazia...`, acrescenta, com uma linha em branco antes e outra depois:

   ```js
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
   ```

   A última linha diz ao browser que, em cada `"click"` no botão, chame a `aoRetirar`. Dentro dela, é a atribuição, `quantidadeFlecha =`, que guarda o que fica: sem ela, a página mostrava sempre 6.

   Guarda e recarrega. Faz os pedidos da tabela, pela ordem e sem recarregar. Em cada um, apaga o que está no campo antes de escreveres.

   | Pedido | Escreves no campo | O que deves ver na saída |
   | --- | --- | --- |
   | 1 | `2` | `Flechas: 4` |
   | 2 | `5` | `Flechas: 4` |
   | 3 | `4` | `Flechas: 0` |
   | 4 | `1` | `Flechas: 0` |

   Os pedidos 1 e 2 dão o mesmo que o programa de Python. O 3 retira tudo, e o 4 é recusado, porque já não há flechas.

2. Faz um pedido só com o teclado. Recarrega a página, carrega em Tab até o foco chegar ao campo e escreve `2`. Carrega outra vez em Tab, para o foco passar ao botão, e carrega em Enter.

   O que deves ver: `Flechas: 4`, como com o rato. Num `button`, o Enter e a barra de espaço também dão um `"click"`.

3. Experimenta o que alguém pode escrever por engano. Recarrega e faz esta sequência, sem recarregar entre os pedidos. Antes de começares, prevê o que acontece com o `2.5`.

   | Pedido | Escreves no campo | O que o `Number` dá | O que deves ver na saída |
   | --- | --- | --- | --- |
   | 1 | `abc` | `NaN` | `Flechas: 6` |
   | 2 | nada (apaga o campo) | `0` | `Flechas: 6` |
   | 3 | `2,5` | `NaN` | `Flechas: 6` |
   | 4 | `2.5` | `2.5` | `Flechas: 3.5` |

   O `NaN` (em inglês, *Not a Number*, não é um número) é o que o `Number` dá a um texto que não é um número. As comparações do `retirar` dão sempre `false` com ele, e o pedido é recusado.

   O pedido 4 mostra o que a página ainda não protege: ficas com 3.5 flechas, uma quantidade impossível. A função do M10, em Python, deixava passar o mesmo pedido.

4. Provoca um erro de propósito, num `id`. Na linha 23 do `inventario.js`, a do `const botaoRetirar`, muda `"#botao-retirar"` para `"#botao-retira"`. Guarda e recarrega, com a consola aberta.

   O que deves ver: a saída fica vazia, e a consola mostra, com `inventario.js:46` à direita:

   ```text
   Uncaught TypeError: Cannot read properties of null (reading 'addEventListener')
   ```

   A mensagem quer dizer que não é possível ler o `addEventListener` de `null`. É um erro de execução: o script parou na linha 46, mas a causa está na linha 23, que foi a que mudaste. O `querySelector` não encontrou nenhum elemento com esse `id` e devolveu `null`, que quer dizer "nenhum objeto". O erro só aparece na linha que tenta usá-lo.

   Confirma na consola: escreve `botaoRetirar`, e aparece `null`. Repõe `"#botao-retirar"` na linha 23, guarda e recarrega.

5. Provoca outro erro, desta vez sem mensagem. Na linha 46, acrescenta parênteses ao nome da função:

   ```js partial
   botaoRetirar.addEventListener("click", aoRetirar());
   ```

   Guarda, recarrega, escreve `2` no campo e carrega em Retirar. O que deves ver: a saída mostra `Flechas: 6`, o clique não muda nada, e a consola não mostra nenhum erro. Com os parênteses, a função correu uma vez, quando a página abriu, com o campo vazio. O browser recebeu o que ela devolveu, `undefined`, e ficou sem função para chamar nos cliques. É um erro de lógica. Tira os parênteses, guarda, recarrega e confirma que o botão volta a funcionar.

### Paragem 7

A página está completa. Abre com `Flechas: 6`, e cada pedido válido retira unidades, com o rato ou com o teclado. Os pedidos impossíveis deixam a quantidade igual.

O `inventario.js` completo, como deve estar agora:

```js
// inventario.js: o comportamento da página do inventário.
// Guarda a quantidade de flechas e retira unidades quando se carrega no botão.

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

// A quantidade muda a cada pedido aceite, por isso é let e não const.
let quantidadeFlecha = 6;

const campoUnidades = document.querySelector("#unidades");
const botaoRetirar = document.querySelector("#botao-retirar");
const saida = document.querySelector("#resultado");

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

Primeiro vem a função `retirar`, igual desde a fase 5. Por baixo estão o estado e os elementos, as duas funções da página, a ligação do botão e a chamada que mostra a quantidade inicial.

## Se alguma coisa falhar

As verificações de sempre, por esta ordem:

1. A pasta aberta. O VS Code mostra o nome dela à esquerda, em maiúsculas: tem de ser a `primeira-pagina`, com os ficheiros lá dentro.
2. Os ficheiros guardados. Um separador do VS Code com uma bola no lugar da cruz tem alterações por guardar.
3. A página recarregada, na janela do browser, e não no VS Code. O endereço tem de acabar em `primeira-pagina/index.html`.
4. A consola. Lê a mensagem a vermelho e procura-a nos problemas desta secção ou nos erros frequentes dos guias, [de HTML e CSS](../01-primeira-pagina-com-javascript-html-e-css.md#erros-frequentes) e [de JavaScript](../01-primeira-pagina-com-javascript.md#erros-frequentes).
5. O último erro provocado, desfeito. Se te perderes, compara os teus ficheiros com os da última paragem que os mostra completos, ou com os da [página acabada](../../exemplos/javascript-orientado-a-objetos/primeira-pagina/README.md).

### O duplo clique abre o código, e não a página

Se o duplo clique foi dentro do VS Code, o ficheiro abre para editar: abre a página pela janela de ficheiros do computador. Se o nome do ficheiro acabar em `.txt`, como `index.html.txt`, o computador trata-o como texto: muda-lhe o nome no VS Code.

### O Tab salta o botão, num Mac

No Firefox de um Mac, o Tab só leva o foco aos botões quando está ligada a opção `Navegação através do teclado`, nas `Definições do Sistema`, em `Teclado`. A página não tem nenhum erro.

### A página aparece sem estilos, ou as mensagens do script não aparecem

A consola mostra `Failed to load resource: net::ERR_FILE_NOT_FOUND`, com o nome do ficheiro que o browser procurou. Compara-o, letra a letra, com o nome do ficheiro no VS Code, e confirma que os três ficheiros estão na mesma pasta.

### A consola está vazia, sem mensagens nem erros

Alguns browsers só mostram as mensagens que aparecem com a consola aberta: recarrega a página. Se continuar vazia, confirma que a caixa de filtro, no topo da consola, não tem nada escrito, e que o `script` está no `head`, como na paragem 4.

### A consola mostra `Cannot read properties of null` ou `Cannot set properties of null`

O nome entre parênteses, no fim da mensagem, diz o que o script tentou usar: `addEventListener` no botão, `textContent` na saída, `value` no campo. O `querySelector` desse elemento devolveu `null`. Compara o seletor do script com o `id` do HTML, letra a letra. Se estiverem iguais, compara a linha do `script` do teu `index.html` com a da paragem 4.

### O botão não faz nada, e a consola não mostra erros

Confirma primeiro que o campo só tem o número que queres e que o pedido é possível: um pedido recusado deixa a frase igual. Depois, vê se o nome da função está no `addEventListener` sem parênteses, como no passo 5 da fase 7.

### A saída mostra números colados, como `61`

Pode acontecer no desafio 2. Um dos valores da conta é um texto, e o `+` com um texto junta em vez de somar. Converte o texto em número com o `Number` antes da conta. Numa frase, põe a soma entre parênteses, como em `"Total: " + (a + b)`.

## Desafios

1. Avisar quando o pedido é recusado. Hoje, quem faz um pedido impossível vê a mesma frase de sempre. Muda a página para que, num pedido recusado, a saída mostre `Pedido recusado. Flechas: 6`, com a quantidade certa. Pista: guarda a quantidade antes do pedido numa variável e compara-a com a de depois.
2. Um botão para adicionar flechas. Acrescenta um segundo botão, "Adicionar", que usa o mesmo campo. Escreve primeiro uma função `adicionar(quantidade, unidades)`, com JSDoc, que só aceita pedidos positivos e devolve a quantidade sem mudanças nos outros casos. Pista: testa a função na consola com 6 e 3, 6 e 0 e 6 e -2 antes de lhe ligares o botão.
3. As tochas. Acrescenta à página as tochas, que começam em 2, com o seu próprio campo, o seu botão e a sua saída. Pista: conta tudo o que tiveste de repetir para as tochas, e imagina o mesmo para um inventário cheio.

## Antes de terminares

- [ ] A pasta `primeira-pagina` tem o `index.html`, o `estilos.css` e o `inventario.js`, e a página abre sem erros na consola.
- [ ] Clicar no rótulo põe o cursor no campo, e o Tab mostra o contorno laranja no campo e no botão.
- [ ] Na consola, `retirar(6, 2)` dá `4` e `retirar(4, 5)` dá `4`, como no programa de Python.
- [ ] Os pedidos 2, 5, 4 e 1, por esta ordem, deixam 4, 4, 0 e 0 flechas, com o rato e com o teclado.
- [ ] Sabes que tipo de erro é cada um dos que provocaste nas fases 5 e 7: o `if` à maneira do Python, o `id` errado e os parênteses.
- [ ] Sabes explicar o que faz cada um dos três ficheiros, e o caminho de um número desde o campo até à saída da página.

![Rodapé](../../imagens/rodape.png)
