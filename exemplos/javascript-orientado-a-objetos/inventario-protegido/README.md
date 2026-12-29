![Cabeçalho](../../../imagens/cabecalho.png)

# O inventário protegido

É a página do inventário no fim do [laboratório do tema 03](../../../02-javascript-orientado-a-objetos/laboratorios/03-interface-publica-e-campos-privados-laboratorio.md). Tem a classe `Item`, com a quantidade num campo privado, a flecha A01 e a tocha A02, e um botão para cada uma, e diz porque recusou um pedido. É o ponto de partida do [laboratório do tema 04, Herança e composição em JavaScript](../../../02-javascript-orientado-a-objetos/laboratorios/04-heranca-e-composicao-laboratorio.md), para quem não tem a sua pasta `inventario-protegido`.

## O que está nesta pasta

- [`index.html`](index.html): a estrutura da página, com o campo, os dois botões, a saída das mensagens e uma saída para cada item.
- [`estilos.css`](estilos.css): a apresentação da página, com o painel cinzento sobre a relva e a terra.
- [`inventario.js`](inventario.js): a classe `Item`, com o campo privado, o getter, o setter, o validador, o `retirar` e o `descrever`. Tem também os dois itens e as duas funções dos cliques, cada uma com o seu `try`.

## Como correr

Para teres a página no teu computador, cria uma pasta e, dentro dela, os três ficheiros, com os mesmos nomes. Cria-os no VS Code, que mostra o nome completo de cada ficheiro. Depois abre cada ficheiro da lista de cima, aqui no GitHub. Carrega no botão `Copy raw file` (copiar o ficheiro), por cima do código, à direita, e cola o conteúdo no ficheiro com o mesmo nome. Guarda os três.

A página abre-se com duplo clique no `index.html`, na janela de ficheiros do computador, sem servidor nem instalações.

O que deves ver: o título Inventário, o campo com o rótulo "Unidades a retirar" e os botões "Retirar flechas" e "Retirar tochas". Por baixo, aparecem `A01 Flecha, quantidade: 6` e `A02 Tocha, quantidade: 2`. Com `2.5` no campo, um clique em "Retirar flechas" mostra `Pedido recusado. As unidades a retirar têm de ser um número inteiro, 1 ou mais.`, e continuas com 6 flechas. A consola do browser não mostra erros.

## Versões e compatibilidade

Corre num browser atual, como o Chrome, o Edge ou o Firefox, aberto como ficheiro local. O script é um script normal, com `defer`, e não precisa de servidor.

![Rodapé](../../../imagens/rodape.png)
