![Cabeçalho](../../imagens/cabecalho.png)

# Ficha de exercícios: Entidades, estado e ações

Decides o que é entidade num problema e que informação leva uma ficha, segues pedidos num traço e escreves pedidos em Python. Os exercícios 1 a 8 são obrigatórios. Os exercícios fazem-se em papel: escreve numa folha o número de cada exercício, a resposta e a razão de cada decisão. Para rever: o [guia do tema](../01-entidades-estado-acoes.md) e o [laboratório](../laboratorios/01-entidades-estado-acoes-laboratorio.md).

## A informação e as operações

### Exercício 1: A ficha de um canal

Uma aplicação de vídeos guarda, para cada canal, o código, o nome e o número de subscritores. Quem vê um canal pode subscrevê-lo ou deixar de o subscrever.

1. Faz a ficha de um canal inventado por ti, com 3 subscritores, numa tabela como a da ficha A01 do guia.
2. Escreve as três operações que se podem pedir a um canal. Diz, para cada uma, se só lê a ficha ou se a muda.

Rever: [A informação que interessa guardar](../01-entidades-estado-acoes.md#a-informação-que-interessa-guardar) e [Comportamento: o que podemos pedir que aconteça](../01-entidades-estado-acoes.md#comportamento-o-que-podemos-pedir-que-aconteça).

### Exercício 2: As entidades de um torneio

A associação de estudantes vai organizar um torneio de futsal entre as turmas da escola. Quer um programa que responda a duas perguntas. Primeira: que jogos estão marcados, com a data e as duas equipas de cada jogo? Segunda: quantos pontos tem cada equipa na classificação?

1. Para cada uma destas cinco coisas, diz se é uma entidade neste programa: as equipas, os jogos, a bola, as bancadas do pavilhão e os jogadores de cada equipa. Justifica cada uma numa frase, a partir das duas perguntas.
2. Das coisas que são entidades, há alguma em que não se possa tocar? Porque é que isso não a impede de ser uma entidade?
3. A associação acrescenta uma terceira pergunta: quem é o melhor marcador do torneio? Que resposta da alínea 1 muda, e porquê?

Rever: [Entidade: aquilo que escolhemos representar](../01-entidades-estado-acoes.md#entidade-aquilo-que-escolhemos-representar).

<details>
<summary>Pista</summary>

Para cada coisa, procura que informação sobre ela o programa tem de guardar para responder às perguntas.

</details>

### Exercício 3: Os comandos da consola

A sala de convívio da escola tem quatro comandos de consola, que os alunos pedem emprestados. Cada comando tem um número colado. O programa tem de responder a uma só pergunta: um certo comando está livre ou emprestado?

1. A ficha A01 do guia guarda uma quantidade. A ficha de um comando precisa de uma quantidade, ou há outra informação que responde melhor à pergunta? Decide e justifica.
2. Faz a ficha de um dos comandos, só com a informação de que o programa precisa. Por baixo, diz para que serve cada linha.
3. Escreve as operações que fazem sentido para um comando, e diz se cada uma só lê a ficha ou se a muda.

Rever: [A informação que interessa guardar](../01-entidades-estado-acoes.md#a-informação-que-interessa-guardar) e [Comportamento: o que podemos pedir que aconteça](../01-entidades-estado-acoes.md#comportamento-o-que-podemos-pedir-que-aconteça).

<details>
<summary>Pista</summary>

Escreve as duas respostas que o programa pode dar à pergunta. Depois pensa que informação, guardada na ficha, dá logo uma delas.

</details>

## Os pedidos, passo a passo

Nos exercícios 4 a 6 valem as regras do inventário. A quantidade é um número inteiro, 0 ou mais. Só se aceita um pedido de um número inteiro, 1 ou mais.

### Exercício 4: O primeiro traço

A ficha A04, "Maçã", começa com 3 unidades e recebe três pedidos, uns a seguir aos outros: adicionar 2, retirar 4 e retirar 3. Faz o traço, com as colunas do exemplo guiado.

Rever: [Exemplo guiado: seguir os valores passo a passo](../01-entidades-estado-acoes.md#exemplo-guiado-seguir-os-valores-passo-a-passo).

### Exercício 5: O pedido que falta

Um cartão de um parque de diversões começa com 5 viagens. Cada carrossel gasta viagens, e na bilheteira carregam-se mais. O número de viagens segue as mesmas regras da quantidade de um item.

| Passo | Pedido | O que acontece | Viagens depois |
| --- | --- | --- | ---: |
| Início | Nenhum | O cartão tem 5 viagens | 5 |
| 1 | Gastar 2 | A completar | A completar |
| 2 | Gastar 4 | A completar | A completar |
| 3 | Carregar 2 | A completar | A completar |
| 4 | A completar | A completar | 0 |
| 5 | Gastar 1 | A completar | A completar |

1. Completa o traço na tua folha. No passo 4 falta também o pedido: sabes apenas que, depois dele, o cartão ficou com 0 viagens.
2. Explica porque é que, no passo 4, só há um pedido possível.

Rever: [Uma operação tem de respeitar regras](../01-entidades-estado-acoes.md#uma-operação-tem-de-respeitar-regras).

<details>
<summary>Pista</summary>

Para a alínea 2, pensa no que aconteceria se carregasses o cartão, se gastasses mais do que há, se gastasses menos ou se gastasses 0.

</details>

### Exercício 6: Os erros no traço de um colega

Um colega fez o traço da ficha A10, "Carvão", que começa com 4 unidades e recebe cinco pedidos em sequência. Enganou-se a aplicar as regras em duas linhas.

| Passo | Pedido | O que acontece | Quantidade depois |
| --- | --- | --- | ---: |
| Início | Nenhum | A ficha indica 4 unidades | 4 |
| 1 | Retirar 1 | 1 é um inteiro positivo e não passa de 4; fazemos 4 - 1 | 3 |
| 2 | Retirar 0 | 0 não passa de 3; fazemos 3 - 0 | 3 |
| 3 | Retirar 5 | 5 é um inteiro positivo, mas só existem 3; o pedido é recusado | 3 |
| 4 | Adicionar 5 | 5 é mais do que 3; o pedido é recusado | 3 |
| 5 | Retirar 6 | 6 é um inteiro positivo, mas só existem 3; o pedido é recusado | 3 |

1. Encontra as duas linhas em que o colega aplicou mal as regras. Para cada uma, diz o que devia ter acontecido e porquê.
2. Faz o traço corrigido.

Rever: [Uma operação tem de respeitar regras](../01-entidades-estado-acoes.md#uma-operação-tem-de-respeitar-regras) e [Exemplo guiado: seguir os valores passo a passo](../01-entidades-estado-acoes.md#exemplo-guiado-seguir-os-valores-passo-a-passo).

<details>
<summary>Pista</summary>

Verifica cada linha do colega com a quantidade que ele escreveu na linha de cima. Olha para a coluna "O que acontece", e não só para os números. No traço corrigido, parte da quantidade da tua linha de cima.

</details>

## Os pedidos em Python

Os exercícios 7 e 8 e os desafios 2 e 3 usam a função `retirar` do guia:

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

### Exercício 7: Um pedido

Por baixo da função, um programa tem estas duas linhas:

```python partial
nome_maca = "Maçã"
quantidade_maca = 5
```

Escreve as duas linhas que faltam: a que retira 2 maçãs e a que mostra o nome e a quantidade que fica. Escreve também o que aparece no ecrã.

Rever: [A função devolve um valor, e a atribuição guarda-o](../01-entidades-estado-acoes.md#a-função-devolve-um-valor-e-a-atribuição-guarda-o).

### Exercício 8: De quem é cada variável

Outro programa usa a mesma função para as moedas de dois jogadores. No guia, as três variáveis de cada item estavam juntas. Aqui, primeiro vêm os códigos dos dois jogadores, depois os nomes e por fim as moedas.

```python partial
c1 = "J01"
c2 = "J02"
n1 = "Nia"
n2 = "Leo"
q1 = 3
q2 = 10

q1 = retirar(q1, 4)
q2 = retirar(q2, 6)
print(n1, q1)
print(n2, q2)
```

1. Faz uma tabela com as seis variáveis. Para cada uma, escreve de que jogador é, e se guarda o código, o nome ou as moedas.
2. Descobre, sem executar, as duas linhas que o programa mostra. Diz também, para cada chamada a `retirar`, se o pedido é aceite ou recusado.
3. Escreve as duas linhas que, no fim do programa, retiram 3 moedas ao Leo e mostram o nome dele e as moedas que tem. Escreve também a linha nova que aparece.

Se tiveres o computador contigo, podes executar o programa e confirmar as alíneas 2 e 3.

Rever: [O problema das variáveis soltas](../01-entidades-estado-acoes.md#o-problema-das-variáveis-soltas) e [A maneira habitual nos primeiros programas: programação estruturada](../01-entidades-estado-acoes.md#a-maneira-habitual-nos-primeiros-programas-programação-estruturada).

<details>
<summary>Pista</summary>

Antes de cada chamada, vê que valor tem nesse momento a variável que vai para a função. Depois aplica o `if` a esse valor e às unidades pedidas.

</details>

## Desafios

### Desafio 1: Uma ficha tua

Escolhe uma coisa que se conte num jogo de que gostes, diferente das do guia, e faz a sua ficha, com o código, o nome e a quantidade inicial. Depois, faz o traço de três pedidos a essa ficha. Pelo menos um tem de ser aceite, pelo menos um tem de ser recusado, e um dos aceites tem de levar a quantidade a zero.

Por baixo do traço, diz o que, no teu trabalho, é o estado da ficha e o que é o comportamento.

Rever: [Estado: como está a informação neste momento](../01-entidades-estado-acoes.md#estado-como-está-a-informação-neste-momento) e [Comportamento: o que podemos pedir que aconteça](../01-entidades-estado-acoes.md#comportamento-o-que-podemos-pedir-que-aconteça).

<details>
<summary>Pista</summary>

Decide primeiro a ordem dos três pedidos, e só depois escolhe os números.

</details>

### Desafio 2: Retirar 0 com 0 unidades

Uma ficha tem 0 unidades e chega o pedido "retirar 0". Um colega diz que o pedido é aceite, porque não se está a retirar mais do que existe. Outro diz que é recusado. Quem tem razão?

Depois, segue `retirar(0, 0)` linha a linha, sem executar. Qual das duas condições do `if` decide, e que `return` se executa?

Rever: [Uma operação tem de respeitar regras](../01-entidades-estado-acoes.md#uma-operação-tem-de-respeitar-regras).

<details>
<summary>Pista</summary>

Diz se cada condição do `if` é verdadeira ou falsa.

</details>

### Desafio 3: Os valores pela ordem trocada

Um colega quis retirar 3 flechas à ficha A01, que tem 6. Por baixo da função `retirar`, escreveu os dois valores da chamada pela ordem trocada:

```python partial
nome_flecha = "Flecha"
quantidade_flecha = 6

quantidade_flecha = retirar(3, quantidade_flecha)
print(nome_flecha, quantidade_flecha)
```

Executou, viu `Flecha 3` e concluiu que a linha está certa, porque 6 - 3 dá 3.

1. Segue a função com os valores que ela recebeu de facto, e explica porque é que apareceu 3.
2. Propõe outro número de unidades para o pedido, com o qual o engano se veja no resultado. Diz o que o programa mostraria e o que devia mostrar.

Rever: [A maneira habitual nos primeiros programas: programação estruturada](../01-entidades-estado-acoes.md#a-maneira-habitual-nos-primeiros-programas-programação-estruturada).

<details>
<summary>Pista</summary>

Escreve ao lado de cada parâmetro da função o valor que ele recebeu nesta chamada.

</details>

## Critérios de conclusão

- Fizeste os exercícios 1 a 8, com a razão de cada decisão escrita, e não só o resultado.
- Cada ficha tem só a informação de que alguma pergunta ou operação precisa.
- Nos teus traços, cada linha parte da quantidade com que a anterior acabou, e cada pedido passa pelas regras antes de qualquer conta.
- As linhas que escreveste nos exercícios 7 e 8 guardam o resultado da função na variável certa.
- Entregas a folha, pelo meio que o professor indicar.

![Rodapé](../../imagens/rodape.png)
