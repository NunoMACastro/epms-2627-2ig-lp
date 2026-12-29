![Cabeçalho](../../../imagens/cabecalho.png)

# O inventário com composição

É a página do inventário no fim do [laboratório do tema 04](../../../02-javascript-orientado-a-objetos/laboratorios/04-heranca-e-composicao-laboratorio.md). A classe `Inventario` cria e guarda a flecha A01 e a tocha A02, e a página tem um campo para o código do item e um só botão. É o ponto de partida do [laboratório do tema 05, O DOM e os elementos da página](../../../02-javascript-orientado-a-objetos/laboratorios/05-dom-e-elementos-da-pagina-laboratorio.md), para quem não tem a sua pasta `inventario-composicao`.

## O que está nesta pasta

- [`index.html`](index.html): a estrutura da página, com o campo do código, o campo das unidades, o botão, a saída das mensagens e uma saída para cada item.
- [`estilos.css`](estilos.css): a apresentação da página, com o painel cinzento sobre a relva e a terra.
- [`inventario.js`](inventario.js): a classe `Item` e a classe `Inventario`, com o array privado, o `registar`, o `#procurar`, o `retirar` e o `descreverItem`. Tem também o inventário com os dois itens e a função do clique.

## Como correr

Para teres a página no teu computador, cria uma pasta e, dentro dela, os três ficheiros, com os mesmos nomes. Cria-os no VS Code, que mostra o nome completo de cada ficheiro. Depois abre cada ficheiro da lista de cima, aqui no GitHub. Carrega no botão `Copy raw file` (copiar o ficheiro), por cima do código, à direita, e cola o conteúdo no ficheiro com o mesmo nome. Guarda os três.

A página abre-se com duplo clique no `index.html`, na janela de ficheiros do computador, sem servidor nem instalações.

O que deves ver: o título Inventário, os campos "Código do item" e "Unidades a retirar" e o botão "Retirar". Por baixo, aparecem `A01 Flecha, quantidade: 6` e `A02 Tocha, quantidade: 2`. Com `A07` e `1` nos campos, um clique em "Retirar" mostra `Pedido recusado. Não existe nenhum item com o código A07.`, e a consola do browser não mostra erros.

## Versões e compatibilidade

Corre num browser atual, como o Chrome, o Edge ou o Firefox, aberto como ficheiro local. O script é um script normal, com `defer`, e não precisa de servidor.

![Rodapé](../../../imagens/rodape.png)
