![Cabeçalho](../imagens/cabecalho.png)

# Consulta rápida de HTML

Aqui tens o esqueleto de uma página e as etiquetas de HTML que mais vais usar, com o que fazem e um exemplo de cada uma.

## O esqueleto de uma página

Todas as páginas começam assim:

```html
<!doctype html>
<html lang="pt-PT">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Título do separador</title>
    <link rel="stylesheet" href="estilos.css">
    <script src="pagina.js" defer></script>
  </head>
  <body>
    <main>
      <h1>Título da página</h1>
      <p>O primeiro parágrafo.</p>
    </main>
  </body>
</html>
```

Se a página não tiver CSS ou JavaScript, tira a linha do `<link>` ou a do `<script>`.

- `<!doctype html>`: diz ao browser que a página usa o HTML atual. Vai sempre na primeira linha.
- `<html>`: contém a página inteira. O `lang="pt-PT"` diz que a página está em português de Portugal.
- `<head>`: guarda informação sobre a página, que não aparece nela.
- `<meta charset="utf-8">`: faz os acentos aparecerem bem. Não tem etiqueta de fecho.
- `<meta name="viewport" ...>`: faz o telemóvel mostrar a página à largura do ecrã. Não tem etiqueta de fecho.
- `<title>`: o texto que aparece no separador do browser.
- `<link rel="stylesheet" href="estilos.css">`: carrega a folha de CSS. O `href` é o caminho do ficheiro. Não tem etiqueta de fecho.
- `<script src="pagina.js" defer></script>`: carrega o JavaScript. O `src` é o caminho do ficheiro. O `defer` manda correr o script só depois de o browser ler a página toda. Leva sempre etiqueta de fecho, mesmo vazio.
- `<body>`: contém tudo o que aparece na página.
- `<main>`: contém o conteúdo principal.

## Texto

### `<h1>` a `<h6>`

Cria um título. O `<h1>` é o título principal da página, e os outros são subtítulos, do mais importante (`<h2>`) ao menos importante (`<h6>`). Usa um só `<h1>` por página.

Exemplo:

```html
<h1>Inventário</h1>
<h2>Itens em falta</h2>
```

### `<p>`

Cria um parágrafo.

Exemplo:

```html
<p>Isto é um parágrafo.</p>
```

### `<strong>`

Marca um texto como importante. Aparece em negrito.

Exemplo:

```html
<p>As tochas estão <strong>esgotadas</strong>.</p>
```

### `<em>`

Dá ênfase a um texto. Aparece em itálico.

Exemplo:

```html
<p>A loja abre <em>só</em> de manhã.</p>
```

### `<br>`

Muda de linha dentro de um parágrafo. Não tem etiqueta de fecho.

Exemplo:

```html
<p>Rua Direita, 10<br>Lisboa</p>
```

### `<hr>`

Desenha uma linha horizontal, que separa duas partes da página. Não tem etiqueta de fecho.

Exemplo:

```html
<p>Primeira parte.</p>
<hr>
<p>Segunda parte.</p>
```

## Listas

### `<ul>`

Cria uma lista com pontos, para quando a ordem não interessa. Cada item vai num `<li>`.

Exemplo:

```html
<ul>
  <li>Flecha</li>
  <li>Tocha</li>
</ul>
```

### `<ol>`

Cria uma lista numerada, para quando a ordem interessa. Cada item vai num `<li>`.

Exemplo:

```html
<ol>
  <li>Abre o ficheiro.</li>
  <li>Guarda as alterações.</li>
</ol>
```

### `<li>`

Cria um item de uma lista. Vai sempre dentro de um `<ul>` ou de um `<ol>`.

Exemplo:

```html
<li>Flecha</li>
```

## Ligações e imagens

### `<a>`

Cria uma ligação para outra página ou outro sítio. O texto entre as etiquetas é o que se clica.

Exemplo:

```html
<a href="contactos.html">Contactos</a>
<a href="https://www.example.com" target="_blank">Um sítio de exemplo</a>
```

Atributos:

- `href`: o endereço para onde a ligação leva. Pode ser um caminho relativo, como `contactos.html`, ou um endereço completo, como `https://www.example.com`.
- `target`: onde a ligação abre. Com `target="_blank"`, abre num separador novo.

### `<img>`

Mostra uma imagem. Não tem etiqueta de fecho.

Exemplo:

```html
<img src="imagens/flecha.png" alt="Flecha com ponta de pedra" width="300" height="200">
```

Atributos:

- `src`: o caminho da imagem.
- `alt`: o texto que diz o que a imagem mostra. Aparece se a imagem não carregar, e os leitores de ecrã leem-no em voz alta.
- `width` e `height`: a largura e a altura da imagem, em píxeis.

## Os controlos

São as partes da página com que se interage. Os que o JavaScript usa levam um `id`, um nome único na página.

### `<label>` e `<input>`

O `<input>` é um campo, a caixa onde se escreve. O `<label>` é o rótulo, o texto que diz o que se escreve lá. O `<input>` não tem etiqueta de fecho.

Exemplo:

```html
<label for="nome-jogador">Nome do jogador</label>
<input id="nome-jogador" type="text">
```

Atributos:

- `for`: no `<label>`, o `id` do campo a que o rótulo pertence. Têm de ser iguais, letra a letra. Clicar no rótulo põe o cursor no campo.
- `type`: o tipo do campo. Com `type="text"`, aceita qualquer texto.
- `value`: o texto com que o campo abre, se levar algum, como `value="Nia"`.

### `<button>`

Cria um botão. O texto entre as etiquetas é o que aparece nele.

Exemplo:

```html
<button id="botao-entrar" type="button">Entrar no mundo</button>
```

Com `type="button"`, o botão só faz o que o JavaScript mandar.

### `<output>`

Marca o sítio onde a página mostra um resultado. Começa vazio, e o JavaScript escreve lá o texto.

Exemplo:

```html
<output id="mensagem"></output>
```

### `<select>` e `<option>`

O `<select>` cria um menu, que se abre com um clique. Cada `<option>` é uma opção. O menu leva um `<label>`, como o campo.

Exemplo:

```html
<label for="dificuldade">Dificuldade</label>
<select id="dificuldade">
  <option value="facil">Fácil</option>
  <option value="normal">Normal</option>
  <option value="dificil">Difícil</option>
</select>
```

O `value` de uma opção é o valor que o JavaScript recebe quando ela está escolhida, e o texto entre as etiquetas é o que se vê no menu. Ao abrir, fica escolhida a primeira.

## A estrutura da página

### `<div>`

Agrupa elementos numa caixa, para lhes aplicar estilos ou organizar a disposição com CSS. Tem etiqueta de abertura e de fecho.

Exemplo:

```html
<div class="aviso">
  <p><strong>Itens em falta</strong></p>
  <p>Faltam 3 tochas.</p>
</div>
```

O atributo `class="aviso"` dá um nome ao grupo, que o CSS pode escolher com o seletor `.aviso`. A mesma classe pode aparecer em vários elementos.

Por omissão, o `<div>` começa numa linha nova e ocupa a largura disponível. Não acrescenta cor, borda nem espaçamento por si só.

O `<div>` não indica o significado do conteúdo. Quando o grupo é um menu, usa `<nav>`; quando é o conteúdo principal, usa `<main>`.

### `<header>`

Cria o cabeçalho da página, com o título e, muitas vezes, o menu.

Exemplo:

```html
<header>
  <h1>Inventário</h1>
</header>
```

### `<nav>`

Cria o menu, com as ligações para as outras páginas.

Exemplo:

```html
<nav>
  <a href="index.html">Início</a>
  <a href="itens.html">Itens</a>
</nav>
```

### `<main>`

Marca o conteúdo principal da página. Há só um por página.

Exemplo:

```html
<main>
  <h2>O que tenho</h2>
  <p>Tenho 12 flechas.</p>
</main>
```

### `<section>`

Cria uma parte do conteúdo, com o seu título.

Exemplo:

```html
<section>
  <h2>Itens em falta</h2>
  <p>Faltam 3 tochas.</p>
</section>
```

### `<article>`

Cria um conteúdo que faz sentido sozinho, como uma notícia ou o cartão de um item.

Exemplo:

```html
<article>
  <h3>Flecha</h3>
  <p>Código A01. Restam 6 unidades.</p>
</article>
```

### `<footer>`

Cria o rodapé da página.

Exemplo:

```html
<footer>
  <p>Inventário do jogador, 2026/2027</p>
</footer>
```

## Tabelas

### `<table>`

Cria uma tabela. Dentro dela vão as linhas e as células.

Exemplo:

```html
<table>
  <thead>
    <tr>
      <th>Código</th>
      <th>Nome</th>
      <th>Quantidade</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>A01</td>
      <td>Flecha</td>
      <td>6</td>
    </tr>
  </tbody>
</table>
```

### `<thead>`

Junta a linha dos cabeçalhos da tabela.

Exemplo:

```html
<thead>
  <tr>
    <th>Código</th>
    <th>Nome</th>
  </tr>
</thead>
```

### `<tbody>`

Junta as linhas com os dados da tabela.

Exemplo:

```html
<tbody>
  <tr>
    <td>A01</td>
    <td>Flecha</td>
  </tr>
</tbody>
```

### `<tr>`

Cria uma linha da tabela.

Exemplo:

```html
<tr>
  <td>A01</td>
  <td>Flecha</td>
</tr>
```

### `<th>`

Cria uma célula de cabeçalho. Aparece em negrito e centrada.

Exemplo:

```html
<th>Nome</th>
```

### `<td>`

Cria uma célula de dados.

Exemplo:

```html
<td>Flecha</td>
```

![Rodapé](../imagens/rodape.png)
