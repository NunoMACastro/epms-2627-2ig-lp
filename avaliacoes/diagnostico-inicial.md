![Cabeçalho](../imagens/cabecalho.png)

# Diagnóstico inicial das bases do 10.º ano: o inventário do jogador

Revês, em seis tarefas, a programação do 10.º ano: valores, decisões, listas e ciclos, funções, encontrar um erro e dividir um problema, e ficheiros. É opcional: fazes por tua conta, quando quiseres, sem entrega e sem nota. No fim, sabes que exercício da [ficha de recuperação](../01-programacao-orientada-objetos/exercicios/bridge-raciocinio.md) te convém.

## O inventário do jogador

Um programa toma conta do inventário de um jogador de Minecraft: quantas unidades tem de cada item e quantas gasta. Neste programa, um item que se gastou todo fica na lista, com 0.

## Como se faz

Precisas do Python do 10.º ano e de uma folha. Leva cerca de 60 minutos: 45 para responder, sem o computador, e 15 para [confirmar no Python](#como-confirmas-as-tuas-respostas). Os tempos servem só para te orientares. Podes responder por palavras, com uma tabela, um desenho, pseudocódigo ou Python.

## O pseudocódigo

Como em Python, `=` dá um valor, `==` compara, e os blocos marcam-se pela indentação. As outras palavras passam para Python assim:

| Pseudocódigo | Python |
| --- | --- |
| `Se condição` | `if condição:` |
| `Senão` | `else:` |
| `Para cada x em lista` | `for x in lista:` |
| `Para i de 0 até 2` | `for i in range(0, 3):` |
| `Função nome(parâmetros)` | `def nome(parâmetros):` |
| `devolver valor` | `return valor` |
| `Escreve: valor` | `print(valor)` |
| `e` | `and` |

O `Para i de 0 até 2` inclui o 2. O `range(0, 3)` do Python dá 0, 1 e 2, porque para antes do 3. Por isso, o último número do `range` é o do `até` mais 1. Os índices de uma lista começam em 0.

## Tarefa 1: valores e operações (5 minutos)

Para cada item, o programa guarda a quantidade, o nome e se o jogador o tem na mão.

a) Escolhe um tipo de valor adequado para cada uma destas informações, com um exemplo inventado.

b) Neste algoritmo, `quantidade` conta baús, e cada baú tem cinco tochas. Indica os valores finais de `quantidade` e de `total`, e mostra as contas.

```text
quantidade = 4
quantidade = quantidade + 3
tochasPorBau = 5
total = quantidade * tochasPorBau
```

c) Explica a diferença entre guardar o número `4` e o texto `"4"`.

## Tarefa 2: decidir e ler código (5 minutos)

O jogador só pode disparar um número positivo de flechas, que não passe das que tem. O algoritmo decide assim:

```text
Se disparos > 0 e disparos <= flechas
    Escreve: "Disparo aceite"
Senão
    Escreve: "Verifica a quantidade"
```

a) Que mensagem aparece em cada caso? Justifica. Os casos são: 2 disparos e 5 flechas; 0 disparos e 5 flechas; 6 disparos e 5 flechas.

b) Escolhe um caso em que há tantos disparos como flechas. Segundo a regra, qual deve ser a decisão?

c) O algoritmo muda o número de flechas? Justifica com uma instrução que existe no algoritmo, ou que lhe falta.

## Tarefa 3: listas e ciclos (10 minutos)

```text
quantidades = [3, 0, 5]
total = 0
Para i de 0 até 2
    total = total + quantidades[i]
Escreve: total
```

a) Faz uma tabela com uma linha por passagem do ciclo: o índice, o valor consultado e o total depois dessa passagem.

b) Se a lista passasse a ter quatro valores, o que mudavas no limite do ciclo?

c) Descreve uma alteração ao algoritmo que conte quantos itens têm a quantidade zero. Podes descrevê-la por palavras.

## Tarefa 4: funções e parâmetros (5 minutos)

O programa usa uma função para saber quantas tochas há em baús iguais. Cada chamada diz o número de baús e quantas tochas tem cada um.

```text
Função calcularTochas(numeroBaus, tochasPorBau)
    devolver numeroBaus * tochasPorBau

resultadoA = calcularTochas(2, 3)
resultadoB = calcularTochas(5, 2)
```

a) Identifica o nome da função, os parâmetros e os argumentos da primeira chamada.

b) Indica os dois resultados. Porque é que a mesma função dá resultados diferentes?

c) A função mostra alguma coisa no ecrã? Explica a diferença entre devolver um valor e mostrá-lo.

## Tarefa 5: encontrar o erro e decompor (10 minutos)

Este algoritmo devia somar todas as quantidades da lista:

```text
quantidades = [2, 4, 1]
Para cada quantidade em quantidades
    total = 0
    total = total + quantidade
Escreve: total
```

a) Prevê o resultado que o algoritmo mostra. Indica a instrução que impede a soma.

b) Propõe uma correção e um teste pequeno que mostre se ela funcionou. Diz o resultado que esperas desse teste.

c) Queremos um programa que trate os disparos do jogador e mostre as flechas que ficam depois deles. Divide este problema em três partes, cada uma com um trabalho diferente, e explica por palavras o que faz cada parte. Se te faltar uma regra, escolhe uma e escreve-a.

## Tarefa 6: ficheiros e organização (5 minutos)

Um projeto está organizado nesta árvore de pastas e ficheiros:

```text
inventario/
  instrucoes.txt
  programa.py
  dados/
    itens.txt
```

a) Usa dois exemplos da árvore para explicar a diferença entre um ficheiro e uma pasta.

b) Escreve o caminho de `itens.txt` para quem já está dentro da pasta `inventario`.

c) O programa altera uma quantidade só na memória e fecha sem gravar. O que esperas encontrar no ficheiro de dados quando o voltas a abrir? Porquê?

d) Onde punhas as instruções para executar o projeto? Para que serve separar as instruções, o programa e os dados?

## Como confirmas as tuas respostas

O diagnóstico não é recolhido nem corrigido. Nas tarefas com algoritmos, passa o algoritmo para um ficheiro `.py`, pela tabela de [O pseudocódigo](#o-pseudocódigo), executa-o e compara:

- Se o algoritmo não mostrar o valor que queres confirmar, acrescenta no fim um `print` com ele. Para veres cada passagem de um ciclo, põe o `print` dentro dele, no fim.
- Na tarefa 2, dá primeiro valores a `disparos` e a `flechas`, um caso de cada vez.
- Na tarefa 3, alínea b, escreve primeiro a linha nova em pseudocódigo, e só depois em Python: o número do `range` é o do `até` mais 1.
- Na tarefa 5, alínea b, corre o teu teste também na versão do enunciado, e compara.

Se o Python mostrar outra coisa ou der um erro, confirma primeiro, linha a linha, que passaste o algoritmo pela tabela.

## Depois do diagnóstico

Marca as tarefas em que ficaste preso ou em que a previsão falhou, e, na tarefa 5, as alíneas. A maior parte das respostas por palavras não se confirma no Python: se não tens a certeza de uma, marca também essa tarefa. A tabela do início da [ficha de recuperação](../01-programacao-orientada-objetos/exercicios/bridge-raciocinio.md) diz por que exercício começar. A ficha tem uma resolução. Se só falhaste a alínea b da tarefa 3, a dos limites do ciclo, pergunta ao professor numa aula, porque a ficha não os treina.

![Rodapé](../imagens/rodape.png)
