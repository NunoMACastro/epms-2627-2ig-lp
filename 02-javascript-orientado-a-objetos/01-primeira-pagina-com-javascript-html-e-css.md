![Cabeçalho](../imagens/cabecalho.png)

# A primeira página com JavaScript: a página, em HTML e CSS

Neste guia fazes a tua primeira página web: o inventário de um jogador de Minecraft, com um campo para escrever, um botão e um sítio para o resultado. Escreves a estrutura em HTML e dás-lhe um aspeto legível com o CSS. A página ainda não faz nada: é o outro guia deste tema, [A primeira página com JavaScript](01-primeira-pagina-com-javascript.md), que põe o botão a trabalhar.

Não precisas de saber nada de HTML nem de CSS. Para praticar: as fases 1 a 3 do [laboratório](laboratorios/01-primeira-pagina-com-javascript-laboratorio.md) e os exercícios 1 e 2 da [ficha de exercícios](exercicios/01-primeira-pagina-com-javascript-exercicios.md). As outras etiquetas e propriedades estão nas consultas rápidas de [HTML](../consulta/html-esqueleto-e-etiquetas.md) e de [CSS](../consulta/css-formas-e-propriedades.md).

## Neste guia

1. [Parte 1: A estrutura, em HTML](#parte-1-a-estrutura-em-html)
2. [Parte 2: A apresentação, em CSS](#parte-2-a-apresentação-em-css)
3. [Exemplo guiado: a página do inventário](#exemplo-guiado-a-página-do-inventário)

## Parte 1: A estrutura, em HTML

### Uma página divide o trabalho por três ficheiros

Nos teus programas de Python, a mesma linguagem guardava os dados, fazia as contas e mostrava o resultado com o `print`. Uma página web divide esse trabalho por três ficheiros, cada um escrito numa linguagem própria. A página deste tema fica numa pasta assim:

```text
primeira-pagina/
├── index.html
├── estilos.css
└── inventario.js
```

O **HTML** diz o que a página tem: um título, um parágrafo, um campo, um botão. O **CSS** diz como a página se apresenta: a letra, as cores, os espaços. O JavaScript, a linguagem que vais aprender neste módulo, diz o que a página faz quando alguém a usa.

```mermaid
flowchart LR
    browser["browser"] -- "abre" --> html["index.html<br>a estrutura, em HTML"]
    html -- "carrega" --> css["estilos.css<br>a apresentação, em CSS"]
    html -- "carrega" --> js["inventario.js<br>o comportamento, em JavaScript"]
```

O browser abre o `index.html`, e a página diz-lhe que carregue os outros dois ficheiros. O browser junta os três e mostra o resultado.

### O editor escreve a página, e o browser mostra-a

No M10, o programa corria no editor, e o resultado aparecia lá. Uma página precisa de dois programas. O editor, o VS Code, serve para escrever e guardar os ficheiros. O browser, como o Chrome, o Edge ou o Firefox, lê os ficheiros, mostra a página e corre o JavaScript dela.

Para abrir a página, faz duplo clique no `index.html`, na janela de ficheiros do computador. No VS Code, o duplo clique abre o ficheiro para o editares, e não no browser. Para chegares à janela de ficheiros a partir do VS Code, carrega com o botão direito no nome do ficheiro e escolhe `Reveal in File Explorer` ou, no macOS, `Reveal in Finder`.

Com a página aberta, o endereço começa por `file:///`, seguido do caminho do ficheiro. A palavra `file` (em inglês, ficheiro) quer dizer que o browser mostra um ficheiro deste computador. A página não foi para a internet, e mais ninguém a vê.

A página aberta não muda sozinha. Cada alteração passa por três passos: mudar o ficheiro no editor, guardá-lo e recarregar a página no browser. Guarda-se com Ctrl+S (Cmd+S no macOS), e recarrega-se com F5 ou Ctrl+R (Cmd+R no macOS). No VS Code, o separador de um ficheiro por guardar tem uma bola no lugar da cruz.

### Os nomes e os caminhos dos ficheiros

Os nomes dos ficheiros escrevem-se em minúsculas, sem espaços nem acentos, para não darem problemas em nenhum computador. A extensão, a parte depois do ponto, diz que tipo de ficheiro é: `.html`, `.css` ou `.js`. Cria os ficheiros no VS Code, que mostra sempre o nome completo. A janela de ficheiros do Windows pode esconder a extensão, e um ficheiro que parece `index.html` pode chamar-se, na verdade, `index.html.txt`.

O `index.html` vai dizer ao browser onde estão os outros dois ficheiros, com um **caminho relativo**: um caminho que parte da pasta onde está a página. O caminho `estilos.css`, sozinho, quer dizer "o ficheiro `estilos.css` que está na mesma pasta". Se esse ficheiro estivesse numa pasta `css`, ao lado da página, o caminho seria `css/estilos.css`. O nome no caminho tem de ser igual ao do ficheiro, letra a letra.

### A estrutura da página em HTML

Num ficheiro de texto simples, tudo é texto igual, e o browser não sabe o que é um título e o que é um parágrafo. O HTML marca cada parte com o que ela é.

Uma parte marcada é um **elemento**. Escreve-se com uma **etiqueta** de abertura, o conteúdo e uma etiqueta de fecho. A etiqueta de abertura é o nome do elemento entre `<` e `>`, como `<h1>`, e a de fecho tem uma barra antes do nome, como `</h1>`. Em inglês, a etiqueta diz-se *tag*. Esta é a página mais pequena do inventário:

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

No browser, o separador mostra "Inventário". Dentro da página aparece a mesma palavra como título, em letra grande e grossa, e por baixo o parágrafo. O que está no `head` não aparece na página.

Cada elemento pode ter outros lá dentro, e a página lê-se de fora para dentro:

```mermaid
flowchart TB
    html["html: a página inteira"] --> head["head: informação sobre a página"]
    html --> body["body: o que aparece na página"]
    head --> meta["meta (dois): os acentos e o ecrã do telemóvel"]
    head --> title["title: o texto do separador"]
    body --> main["main: o conteúdo principal"]
    main --> h1["h1: o título principal"]
    main --> p["p: um parágrafo"]
```

O `h` do `h1` vem de *heading* (título), e há `h2` para os subtítulos, `h3` e assim por diante.

O resto escreve-se sempre igual. A primeira linha, `<!doctype html>`, diz que a página usa o HTML atual. O `lang="pt-PT"` diz a língua da página, para a pronúncia sair certa nos programas que a leem a quem vê mal. O `meta` com `charset="utf-8"` faz os acentos aparecerem bem, e o do `viewport` faz um telemóvel mostrar a página à largura do ecrã. Os `meta` não têm etiqueta de fecho.

Há duas diferenças em relação ao Python. Os espaços no início das linhas servem só para as pessoas verem o que está dentro de quê, e o browser ignora-os. E o browser não para num erro de HTML. Sem o `</h1>`, por exemplo, o parágrafo passa a fazer parte do título e aparece em letra grande e grossa, sem nenhuma mensagem.

### Os controlos da página

A página tem de perguntar quantas unidades se retiram e de mostrar o que fica. O campo e o botão são **controlos**, as partes da página com que a pessoa interage. Este excerto entra no `main`, por baixo do parágrafo:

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

| Elemento | Em português | Para que serve |
| --- | --- | --- |
| `label` | rótulo | Diz o que se escreve no campo |
| `input` | campo | É a caixa onde se escreve; não tem etiqueta de fecho |
| `button` | botão | Faz uma ação na página |
| `output` | saída | Mostra um resultado; começa vazia |

O rótulo com o campo, o botão e a saída ficam cada um dentro de um `p`, para aparecerem em linhas separadas. Sem os `p`, aparecia tudo seguido, na mesma linha.

As palavras dentro de uma etiqueta de abertura, como `id="unidades"`, são **atributos**: informação extra sobre o elemento, na forma `nome="valor"`. Não são os atributos das classes do M10: aqui é uma informação escrita no HTML. Cada um dos desta página faz isto:

| Atributo | O que faz |
| --- | --- |
| `id="unidades"` | Dá ao elemento um nome único na página, em minúsculas e com hífen entre as palavras. É por ele que o JavaScript vai encontrar cada elemento |
| `for="unidades"` | Liga o rótulo ao campo com esse `id`. Clicar no texto do rótulo põe o cursor no campo. É o `for` de "para", e não o ciclo |
| `type="text"` | O campo aceita qualquer texto. O JavaScript converte-o depois em número |
| `type="button"` | O botão só faz o que o JavaScript mandar |

O erro típico é um `for` diferente do `id`, como `for="unidade"`. O rótulo aparece na mesma, mas o clique nele deixa de pôr o cursor no campo, e não há nenhuma mensagem.

Carregar no botão ainda não faz nada, porque ninguém disse à página o que fazer com ele.

<details>
<summary>Para ires mais longe: o formulário</summary>

O HTML tem um elemento que junta vários campos para os enviar de uma vez, o `form` (formulário). Quando se carrega no botão de um formulário, o browser envia-o e recarrega a página. O que estava escrito desaparece, e o JavaScript volta a correr desde o início. A página deste tema tem um só campo e não envia nada, por isso não usa formulário. O `type="button"` garante que o botão nunca envia nada, mesmo que um dia fique dentro de um formulário.

</details>

### A página também se usa sem rato e sem ver o ecrã

Há pessoas que não veem bem o ecrã e pessoas que não usam o rato, por escolha ou por necessidade. Os controlos da página têm de servir a todas, e a isto chama-se acessibilidade.

Quem não vê bem usa um **leitor de ecrã**, um programa que lê a página em voz alta. Quando a pessoa chega ao campo, o leitor de ecrã diz o texto do rótulo, se o `for` estiver ligado ao `id`. Sem essa ligação, ouve só "campo de texto" e não sabe o que escrever. O `output` também ajuda: em muitos browsers, o leitor de ecrã diz o texto da saída quando ele muda.

Quem não usa o rato anda pela página com o teclado. O controlo que recebe as teclas, num dado momento, tem o **foco**. A tecla Tab passa o foco ao controlo seguinte, e Shift+Tab volta ao anterior. Com o foco no campo, o que escreves entra lá. Com o foco no botão, Enter ou a barra de espaço carregam nele. O `input` e o `button` já fazem isto sem trabalho nenhum teu. É uma razão para usar um botão a sério, e não um parágrafo com aspeto de botão.

Um erro frequente é pôr a explicação dentro do campo, com o atributo `placeholder` (à letra, marcador de lugar), em vez de um rótulo. O texto do `placeholder` desaparece quando se começa a escrever, e quem se distrai deixa de saber o que o campo pede. O rótulo fica sempre à vista.

## Parte 2: A apresentação, em CSS

### A apresentação com uma folha de CSS

Só com HTML, a página tem o aspeto que o browser escolhe: letras pretas num fundo branco, encostadas à margem da janela, e um botão cinzento com letra mais pequena.

O CSS escreve-se num ficheiro à parte, a **folha de estilos**. A página liga-a no `head`, a seguir ao `title`, com o elemento `link`, que não tem etiqueta de fecho:

```html
<link rel="stylesheet" href="estilos.css">
```

O `rel` (de relação) diz de que tipo é o ficheiro ligado, uma folha de estilos (`stylesheet`). O `href` (de referência) é o caminho relativo até ela.

A folha é feita de regras. Cada regra começa por um **seletor**, que escolhe os elementos, e diz entre chavetas o que muda neles, uma propriedade por linha, na forma `propriedade: valor;`. Esta folha dá à página o aspeto de um inventário do jogo, um painel cinzento sobre a relva e a terra:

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

main {
  background-color: #c6c6c6;
  border: 4px outset #dcdcdc;
  max-width: 44rem;
  margin: 2rem;
  padding: 1rem 1.5rem;
}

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

A primeira linha é um comentário de CSS, entre `/*` e `*/`, que o browser ignora. O seletor `body` escolhe o corpo da página, o `main` o conteúdo principal, e `input, button`, com a vírgula, escolhe os dois elementos. Cada propriedade faz isto:

| Propriedade | O que muda | Nesta folha |
| --- | --- | --- |
| `font-family` | O tipo de letra | `Lucida Console` ou, se faltar, `Monaco` ou outra letra em que todos os caracteres têm a mesma largura |
| `line-height` | A altura de cada linha | `1.5`, uma vez e meia a letra |
| `color` | A cor do texto | Quase preto na página, branco no botão |
| `background-color` | A cor do fundo | Castanho na página, cinzento no painel e no botão |
| `border` e `border-top` | A linha à volta, ou só em cima | Leva três valores: a grossura, o tipo de linha e a cor. O `solid` é uma linha contínua, e o `outset` dá um ar de relevo. A relva é uma linha verde muito grossa, em cima |
| `max-width` | A largura máxima | O painel nunca passa dos `44rem` |
| `margin` | O espaço por fora do elemento | `2rem` à volta do painel; no `body`, o `0` tira a margem que o browser põe, para a relva chegar à borda da janela |
| `padding` | O espaço por dentro, entre o texto e a borda | `1rem` em cima e em baixo, `1.5rem` dos lados |
| `font: inherit` | A letra do campo e do botão | A do elemento que os contém (`inherit` quer dizer herdar) |

As medidas em `px` são píxeis. O `rem` vale o tamanho da letra normal do browser, quase sempre 16 píxeis. Se a pessoa aumentar a letra nas definições do browser, o `rem` cresce, e os espaços acompanham.

Uma cor escreve-se com um `#` seguido de três pares de símbolos: um para o vermelho, um para o verde e um para o azul. Cada par vai de `00`, nada dessa cor, a `ff`, o máximo. O `#c6c6c6` tem os três iguais, e dá um cinzento.

<details>
<summary>Para ires mais longe: as cores em hexadecimal</summary>

Cada par de símbolos de uma cor é um número escrito em hexadecimal. O hexadecimal escreve os números com dezasseis algarismos: de 0 a 9 e de `a` a `f`. O `a` vale 10, e o `f` vale 15. O par `ff` vale 255, o máximo de cada cor. Por isso, `#ffffff` tem o máximo das três cores e dá o branco, e `#000000` não tem nenhuma e dá o preto. O `#5a8a34` tem mais verde (`8a`) do que vermelho (`5a`) e azul (`34`), e dá o verde da relva.

</details>

### O inspetor mostra as regras de cada elemento

Quando uma regra não faz o que esperavas, o browser mostra que regras se aplicam a cada elemento. Carrega com o botão direito num elemento e escolhe `Inspecionar` (num browser em inglês, `Inspect`). Abrem-se as **ferramentas do programador** (em inglês, *DevTools*), uma parte do browser feita para quem constrói páginas. Também se abrem com F12 no Windows, ou com Cmd+Option+I no macOS. De um lado fica o HTML da página, e do outro as regras de CSS do elemento escolhido.

No botão, aparece a regra `button`, com o texto branco. Mais abaixo, nas propriedades herdadas do `body` (`Inherited from body`), a cor quase preta aparece riscada. O `body` passa a sua cor aos elementos que estão dentro dele, e a isto chama-se **herança**. É a herança do CSS, que não tem nada que ver com a das classes do M10. A regra `button` escolhe o botão diretamente, e um valor dado diretamente ganha ao herdado.

É também por isso que a folha precisa do `font: inherit`. O browser dá diretamente ao campo e ao botão uma letra própria, mais pequena, e sem essa linha ela ganhava à letra da página.

O erro típico é uma propriedade mal escrita, como `colr`. O browser ignora-a e continua, sem nenhuma mensagem, e no inspetor ela aparece riscada, com um sinal de aviso.

### As cores escolhem-se pelo contraste

Um texto cinzento num fundo cinzento lê-se mal ao sol, com o brilho baixo ou com a vista cansada. Por isso, as cores escolhem-se também pelo **contraste**, a diferença de luminosidade entre a cor do texto e a do fundo. Mede-se de 1 para 1, quando as duas cores são iguais, a 21 para 1, o preto no branco. As regras de acessibilidade pedem pelo menos 4,5 para 1 no texto de tamanho normal.

| Texto | Fundo | Contraste | Chega aos 4,5 para 1? |
| --- | --- | ---: | --- |
| `#1f1f1f`, quase preto | `#c6c6c6`, o painel | 9,65 para 1 | Sim |
| `#ffffff`, branco | `#5c5c5c`, o botão | 6,69 para 1 | Sim |
| `#5c5c5c`, cinzento-escuro | `#c6c6c6`, o painel | 3,91 para 1 | Não |
| `#777777`, cinzento médio | `#ffffff`, branco | 4,48 para 1 | Não, por pouco |

A terceira linha usa o mesmo cinzento do botão, agora como cor do texto: o que conta é o par, e não cada cor sozinha. A olho, é fácil enganarmo-nos. O contraste mede-se numa calculadora, como a de "Para saber mais". No Chrome e no Edge, o inspetor também o mostra, quando se clica no quadrado da cor, ao lado do `color`.

<details>
<summary>Para ires mais longe: a cor não chega sozinha</summary>

Quem não distingue bem as cores perde tudo o que só a cor diz. Por isso, numa página, uma mensagem de erro não fica só vermelha: tem também um texto que diz o que está mal.

</details>

### O foco tem de se ver

Quem usa o teclado precisa de ver onde está o foco. O browser desenha uma linha à volta do controlo com o foco, o **contorno**, mas ela pode ser fina ou perder-se em certas cores. Esta regra entra na mesma folha e troca-a por uma mais grossa, com cor própria:

```css
input:focus-visible,
button:focus-visible {
  outline: 3px solid #a33c00;
  outline-offset: 2px;
}
```

O `:focus-visible`, colado ao nome do elemento, escolhe-o só quando tem o foco e o browser mostraria o contorno. Num botão, é quando se chega lá com o Tab; num campo de texto, é também quando se clica nele. O `outline` (contorno) é uma linha contínua de 3 píxeis, num laranja-escuro, e o `outline-offset` afasta-o 2 píxeis da borda. O contorno não é texto, e basta-lhe um contraste de 3 para 1 com o que está à volta: este tem 3,84 com o painel.

Nunca apagues o contorno com `outline: none` sem pores outro no lugar. Quem usa o teclado deixa de saber onde está.

## Exemplo guiado: a página do inventário

O problema: queremos a página de um inventário com 6 flechas, em que se escreve quantas se querem retirar. Tem de funcionar com o rato e com o teclado, e de se ler bem. O botão ainda não retira nada.

### Passo 1: o que a página tem

Antes de escrever, decide-se que elementos fazem falta, de cima para baixo:

| O que se vê | Elemento | O `id` |
| --- | --- | --- |
| O título | `h1` | não precisa |
| O que se pode fazer | `p` | não precisa |
| A pergunta e a caixa para responder | `label` e `input` | `unidades` |
| A ação | `button` | `botao-retirar` |
| O resultado | `output` | `resultado` |

Só levam `id` os elementos que o rótulo ou o JavaScript têm de encontrar.

### Passo 2: a página inteira

O `index.html` junta a estrutura e os controlos da Parte 1 com a ligação à folha de estilos:

```html
<!doctype html>
<html lang="pt-PT">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Inventário</title>
    <link rel="stylesheet" href="estilos.css">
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

O `estilos.css` tem as quatro regras de [A apresentação com uma folha de CSS](#a-apresentação-com-uma-folha-de-css) e a de [O foco tem de se ver](#o-foco-tem-de-se-ver).

### Passo 3: experimentar a página

| O que se faz | O que se espera ver |
| --- | --- |
| Abrir a página | O painel cinzento sobre a terra, com a relva em cima; a saída está vazia e não se vê |
| Clicar no texto "Unidades a retirar" | O cursor aparece no campo, com o contorno laranja à volta |
| Clicar numa parte vazia e carregar em Tab duas vezes | O contorno laranja no campo e depois no botão |
| Carregar no botão | Nada, porque ainda não há JavaScript |

Se o segundo teste falhar, o `for` e o `id` não são iguais. Se a página aparecer branca, o caminho do `href` não está certo.

## Erros frequentes

### `Failed to load resource: net::ERR_FILE_NOT_FOUND`

A página aparece sem estilos. As ferramentas do programador mostram esta mensagem no separador `Console`, com o caminho do ficheiro que o browser procurou. Quer dizer que o ficheiro não foi encontrado. O caminho do `href` não é igual ao nome do ficheiro, como `estilo.css` em vez de `estilos.css`, ou o ficheiro está noutra pasta.

## Palavras novas deste guia

- HTML: a linguagem que diz o que a página tem, a estrutura.
- CSS: a linguagem que diz como a página se apresenta.
- Caminho relativo: o caminho de um ficheiro a partir da pasta da página, como `estilos.css` ou `css/estilos.css`.
- Elemento: uma parte da página marcada com o que ela é, como um título ou um parágrafo.
- Etiqueta (*tag*): a marca que abre ou fecha um elemento, como `<p>` e `</p>`.
- Controlo: uma parte da página com que a pessoa interage, como o campo ou o botão.
- Atributo: a informação extra que vai na etiqueta de abertura, na forma `nome="valor"`, como `id="unidades"`.
- Leitor de ecrã: um programa que lê a página em voz alta, para quem não vê bem o ecrã.
- Foco: o controlo que recebe as teclas num dado momento; a tecla Tab passa-o ao seguinte.
- Folha de estilos: o ficheiro de CSS, que a página liga com o `link`.
- Seletor: o início de uma regra de CSS, que escolhe os elementos, como `body` ou `input, button`.
- Ferramentas do programador (*DevTools*): a parte do browser para quem constrói páginas, com as regras de cada elemento e as mensagens.
- Herança, no CSS: um elemento recebe uma propriedade do elemento que o contém, como a cor do texto do `body`.
- Contraste: a diferença de luminosidade entre o texto e o fundo, de 1 para 1 a 21 para 1.
- Contorno: a linha que o browser desenha à volta do controlo com o foco, o `outline`.

## O que vem a seguir

O outro guia deste tema, [A primeira página com JavaScript](01-primeira-pagina-com-javascript.md), parte desta página e põe o botão a retirar flechas.

## Para saber mais

- [HTML, na MDN](https://developer.mozilla.org/en-US/docs/Web/HTML): a referência de todos os elementos e atributos do HTML, com exemplos, em inglês.
- [CSS, na MDN](https://developer.mozilla.org/en-US/docs/Web/CSS): a referência das propriedades e dos seletores do CSS, em inglês.
- [Calculadora de contraste da WebAIM](https://webaim.org/resources/contrastchecker/): escreves duas cores em hexadecimal e vês o contraste entre elas e se chega aos mínimos.

![Rodapé](../imagens/rodape.png)
