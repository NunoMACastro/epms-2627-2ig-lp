![Cabeçalho](../../imagens/cabecalho.png)

# Ficha de exercícios: Encapsulamento e contratos

Praticas o `raise`, o `try` e o `except`, primeiro com funções e depois numa classe, a leitura de uma mensagem de erro, a propriedade e os métodos com contrato. Os exercícios 1 a 14 são obrigatórios. Trabalha na pasta `tema-03` do laboratório, com um ficheiro por assunto. As respostas que não têm programa ficam no `respostas-03.md`. Para rever: o [guia do tema](../03-encapsulamento-contratos.md) e o [laboratório](../laboratorios/03-encapsulamento-contratos-laboratorio.md).

## Funções que recusam

Os exercícios 1 a 3 fazem-se no `palavras_passe.py`. Uma aplicação só aceita uma palavra-passe com 8 caracteres ou mais.

### Exercício 1: A palavra-passe curta

Escreve uma função `verificar_palavra_passe(palavra)`, com docstring. Se a palavra tiver menos de 8 caracteres, lança `ValueError`, com a mensagem `A palavra-passe tem de ter 8 caracteres ou mais.`. Se servir, a função não faz nada.

Testa-a com duas chamadas, primeiro com `"dragao99"` e depois com `"dragao9"`. A primeira passa em silêncio, e a segunda para o programa: a última linha do ecrã tem a tua mensagem.

Rever: [Recusar a sério, com `raise`](../03-encapsulamento-contratos.md#recusar-a-sério-com-raise).

### Exercício 2: O programa continua

Apaga as duas chamadas. No lugar delas, escreve um pedido só, com `"dragao9"`, dentro de um `try`. Quando a palavra é aceite, aparece `Aceite: ` e a palavra; quando é recusada, aparece `Recusada: ` e a mensagem da exceção. Nos dois casos, a última linha do ecrã é `Fim do programa.`.

Experimenta depois com `"dragao99"`, sem mudares mais nada.

Rever: [Tratar a recusa com `try` e `except`](../03-encapsulamento-contratos.md#tratar-a-recusa-com-try-e-except).

### Exercício 3: Só algarismos também não

A regra mudou: uma palavra-passe só com algarismos também é recusada, com a mensagem `A palavra-passe não pode ter só algarismos.`. O método `isdigit()` de um texto responde `True` se ele só tiver algarismos: `"12345678".isdigit()` dá `True`.

Muda a função. Depois, no lugar do pedido do exercício 2, percorre com um `for` a lista `["dragao9", "dragao99", "12345678", "1234"]`, com o `try` dentro do ciclo. O programa mostra uma linha por palavra e não para em nenhuma:

```text
Recusada: A palavra-passe tem de ter 8 caracteres ou mais.
Aceite: dragao99
Recusada: A palavra-passe não pode ter só algarismos.
Recusada: A palavra-passe tem de ter 8 caracteres ou mais.
Fim do programa.
```

Rever: [Recusar a sério, com `raise`](../03-encapsulamento-contratos.md#recusar-a-sério-com-raise) e [Tratar a recusa com `try` e `except`](../03-encapsulamento-contratos.md#tratar-a-recusa-com-try-e-except).

## Ler antes de escrever

As respostas dos exercícios 4 a 6 vão para o `respostas-03.md`, cada uma por baixo do número do exercício.

### Exercício 4: Estado válido e pedido válido

No inventário, a quantidade guardada num item é um número inteiro, 0 ou mais. Um pedido de retirada é um número inteiro positivo, e não pode deixar o item num estado inválido.

1. Para cada valor, diz se é uma quantidade válida para um item, e que regra o decide: `0`, `7`, `-1`, `3.5` e `"4"`.
2. Um item tem 5 unidades. Para cada pedido, diz se é aceite ou recusado, e que regra o decide: retirar `5`, retirar `0` e retirar `6`.

Rever: [As regras que devem continuar verdadeiras](../03-encapsulamento-contratos.md#as-regras-que-devem-continuar-verdadeiras).

### Exercício 5: Três versões de um set

Três colegas escreveram o método `set_quantidade`, para a classe com get e set do guia, a que guarda a quantidade em `_quantidade`. As três só verificam se o valor é negativo.

Versão A:

```python partial
    def set_quantidade(self, valor):
        if valor < 0:
            raise ValueError("A quantidade não pode ser negativa.")
        self._quantidade = valor
```

Versão B:

```python partial
    def set_quantidade(self, valor):
        self._quantidade = valor
        if valor < 0:
            raise ValueError("A quantidade não pode ser negativa.")
```

Versão C:

```python partial
    def set_quantidade(self, valor):
        if valor < 0:
            print("A quantidade não pode ser negativa.")
        self._quantidade = valor
```

O programa principal é o mesmo nas três:

```python partial
flecha = Item("A01", "Flecha", 6)
try:
    flecha.set_quantidade(-3)
except ValueError as erro:
    print("Recusado:", erro)
print("Quantidade:", flecha.get_quantidade())
```

1. Sem executares, diz para cada versão que linhas aparecem no ecrã.
2. Só uma das três cumpre a regra do guia: verificar primeiro, alterar só se estiver tudo bem, e deixar os dados como estavam quando recusa. Qual é, e o que está mal em cada uma das outras duas?

Rever: [Recusar a sério, com `raise`](../03-encapsulamento-contratos.md#recusar-a-sério-com-raise) e [Tratar a recusa com `try` e `except`](../03-encapsulamento-contratos.md#tratar-a-recusa-com-try-e-except).

<details>
<summary>Pista</summary>

Em cada versão, segue o pedido de -3 linha a linha. Depois de cada linha, vê o valor de `_quantidade` e se o método já parou.

</details>

### Exercício 6: Ler uma mensagem de erro

Uma colega copiou a classe final do laboratório para um ficheiro `item.py` e escreveu por baixo este programa:

```python partial
pao = Item("A03", "Pão", 4)
pao.adicionar(2)
pao.retirar(9)
print("Quantidade:", pao.quantidade)
```

O Python mostrou isto:

```text
Traceback (most recent call last):
  File ".../item.py", line 61, in <module>
    pao.retirar(9)
    ~~~~~~~~~~~^^^
  File ".../item.py", line 56, in retirar
    self.quantidade = self.quantidade - unidades
    ^^^^^^^^^^^^^^^
  File ".../item.py", line 23, in quantidade
    raise ValueError("A quantidade não pode ser negativa.")
ValueError: A quantidade não pode ser negativa.
```

1. Que linha do programa principal fez o pedido que falhou? Diz o número e o código.
2. Que método lançou a exceção? A mensagem chama-lhe `quantidade`: porquê?
3. Que valor recebeu o setter nesse pedido, e que quantidade ficou guardada no pão?

Rever: [Nada impede uma quantidade impossível](../03-encapsulamento-contratos.md#nada-impede-uma-quantidade-impossível) e [Passo 4: alterar através da propriedade](../03-encapsulamento-contratos.md#passo-4-alterar-através-da-propriedade).

## A carteira do jogo

Num jogo, cada jogador tem uma carteira com moedas. Os exercícios 7 a 11 fazem-se no `carteira.py`, que começa por esta classe sem regras:

```python
# carteira.py: a carteira de um jogador, com moedas.

class Carteira:
    """A carteira de um jogador, com o dono e as moedas."""

    def __init__(self, dono, moedas):
        """Cria uma carteira com o dono e as moedas que recebe."""
        self.dono = dono
        self.moedas = moedas
```

### Exercício 7: As moedas passam a propriedade

Transforma `moedas` numa propriedade, com getter e setter. Por agora, o setter só recusa um número negativo, com `ValueError` e uma mensagem escrita por ti.

Por baixo da classe, cria a carteira da Nia, com 50 moedas, e faz estes pedidos, por esta ordem, cada um no seu `try`. Depois de cada um, mostra as moedas.

| Pedido | Resposta | `nia.moedas` depois |
| --- | --- | ---: |
| `nia.moedas = 20` | Aceite | 20 |
| `nia.moedas = -5` | Recusado, com a tua mensagem | 20 |
| `nia.moedas = 0` | Aceite | 0 |

Rever: [A propriedade `quantidade`](../03-encapsulamento-contratos.md#a-propriedade-quantidade).

### Exercício 8: Só números inteiros

O setter passa a recusar também um valor que não seja um número inteiro, com outra mensagem. Repõe a carteira da Nia com 50 moedas e acrescenta estes pedidos:

| Pedido | Resposta | `nia.moedas` depois |
| --- | --- | ---: |
| `nia.moedas = 2.5` | Recusado: não é inteiro | 50 |
| `nia.moedas = "muitas"` | Recusado: não é inteiro | 50 |
| `zed = Carteira("Zed", -10)` | Recusado: a carteira não chega a existir | |

Rever: [Recusar a sério, com `raise`](../03-encapsulamento-contratos.md#recusar-a-sério-com-raise) e [O construtor também passa pelo setter](../03-encapsulamento-contratos.md#o-construtor-também-passa-pelo-setter).

<details>
<summary>Pista</summary>

Se o pedido com `"muitas"` parar o programa com um `TypeError`, vê a ordem das duas verificações do setter.

</details>

### Exercício 9: Gastar

Acrescenta à classe um método `gastar(quantas)`, que tira moedas à carteira. O pedido tem de ser um número inteiro de 1 ou mais, e não se gasta mais do que se tem. O método não devolve nada, e a docstring é o contrato, com as quatro partes.

Com uma carteira de 20 moedas, por esta ordem:

| Pedido | Resposta | `nia.moedas` depois |
| --- | --- | ---: |
| `nia.gastar(5)` | Aceite | 15 |
| `nia.gastar(-5)` | Recusado | 15 |
| `nia.gastar(0)` | Recusado | 15 |
| `nia.gastar("5")` | Recusado | 15 |
| `nia.gastar(16)` | Recusado | 15 |
| `nia.gastar(15)` | Aceite | 0 |

Rever: [Operações com contrato](../03-encapsulamento-contratos.md#operações-com-contrato) e [Exemplo guiado: construir o método retirar](../03-encapsulamento-contratos.md#exemplo-guiado-construir-o-método-retirar).

### Exercício 10: Ganhar

Acrescenta à classe um método `ganhar(quantas)`, que junta moedas à carteira e devolve o total com que ela fica. O pedido tem de ser um número inteiro de 1 ou mais. Escreve primeiro o contrato, e só depois o código.

Com uma carteira de 20 moedas, `print(nia.ganhar(5))` mostra `25`. Os pedidos de `-3`, de `0` e de `"5"` são recusados, e a carteira continua com 25.

Rever: [Operações com contrato](../03-encapsulamento-contratos.md#operações-com-contrato).

### Exercício 11: As compras

Apaga os pedidos dos exercícios anteriores, e deixa no `carteira.py` só a classe. A Nia entra na loja do jogo com 40 moedas e tenta comprar cinco coisas, com estes preços: `[10, 35, 0, "grátis", 30]`. Por baixo da classe, escreve um programa que tenta gastar cada preço, com um `for`, e que não para em nenhuma recusa. No fim, mostra as moedas que sobram.

Cada compra aceite mostra `Comprado por ` e o preço. Cada recusa mostra `Recusado: ` e a mensagem da exceção. O programa mostra seis linhas: a primeira é `Comprado por 10`, a quinta `Comprado por 30` e a última `Moedas: 0`.

Rever: [Tratar a recusa com `try` e `except`](../03-encapsulamento-contratos.md#tratar-a-recusa-com-try-e-except).

## Tudo junto

### Exercício 12: O setter do colega

Um colega escreveu assim o setter das moedas:

```python partial
    @moedas.setter
    def moedas(self, valor):
        """Setter: guarda o valor se for válido; senão, lança ValueError."""
        if not isinstance(valor, int):
            raise ValueError("As moedas têm de ser um número inteiro.")
        if valor <= 0:
            raise ValueError("As moedas não podem ser negativas.")
        self._moedas = valor
```

Experimentou `-3` e `2.5`, viu as duas recusas e ficou convencido de que o setter está certo. Copia a tua classe para um ficheiro `setter_do_colega.py`, com este setter no lugar do teu.

1. Escreve um teste que mostre que ele está enganado: um pedido que as regras aceitam, e que este setter recusa.
2. Corrige o setter, mudando uma só linha.

Rever: [As regras que devem continuar verdadeiras](../03-encapsulamento-contratos.md#as-regras-que-devem-continuar-verdadeiras).

### Exercício 13: Três erros na vida da personagem

A vida de uma personagem é um número inteiro, de 0 a 100. Uma colega escreveu a classe, com três erros. Copia-a para um ficheiro `personagem.py`:

```python partial
# personagem.py: a classe da colega, que tem três erros.

class Personagem:
    """Uma personagem do jogo, com nome e pontos de vida, de 0 a 100."""

    def __init__(self, nome, vida):
        """Cria a personagem. A vida inicial passa pelo setter."""
        self.nome = nome
        self.vida = vida

    @property
    def vida(self):
        """Getter: devolve os pontos de vida."""
        return self._vida

    @vida.set
    def vida(self, valor):
        """Setter: guarda a vida se for um inteiro de 0 a 100; senão, lança ValueError."""
        if not isinstance(valor, int):
            raise ValueError "A vida tem de ser um número inteiro."
        if valor < 0 and valor > 100:
            raise ValueError("A vida tem de estar entre 0 e 100.")
        self._vida = valor


aria = Personagem("Aria", 40)
aria.vida = 65
print("Vida:", aria.vida)

for valor in [150, -5]:
    try:
        aria.vida = valor
        print("Vida:", aria.vida)
    except ValueError as erro:
        print("Recusado:", erro)
```

Corrige a classe, para ela fazer o que as docstrings dizem. No fim, o programa mostra `Vida: 65` e, duas vezes, `Recusado: A vida tem de estar entre 0 e 100.`.

Um dos três erros não dá mensagem nenhuma. Sobre esse, escreve três linhas num comentário, no fim do ficheiro:

```python
# Caso: o que devia acontecer e o que aconteceu.
# Causa: porque é que acontece.
# Mudei: a linha, antes e depois.
```

Rever: [A propriedade `quantidade`](../03-encapsulamento-contratos.md#a-propriedade-quantidade) e [Recusar a sério, com `raise`](../03-encapsulamento-contratos.md#recusar-a-sério-com-raise).

<details>
<summary>Pista</summary>

Cada correção pode fazer aparecer o erro seguinte. Se o Python sugerir outro nome no fim de uma mensagem, desconfia: compara antes a linha com a da propriedade do guia. No último erro, lê a condição como uma frase em português, com o 150 no lugar do `valor`.

</details>

### Exercício 14: O servidor

O servidor de Minecraft da turma leva até 20 jogadores ao mesmo tempo. Queremos uma classe `Servidor`, que sabe o seu nome e quantos jogadores tem ligados, sempre um número inteiro de 0 a 20.

Os jogadores entram e saem em grupos, com os métodos `entrar(quantos)` e `sair(quantos)`. O tamanho de um grupo é um número inteiro, de 1 ou mais. Se um grupo não couber, ninguém entra. Se saírem mais do que os que lá estão, há um engano, e ninguém sai. Cada pedido impossível é recusado com `ValueError` e uma mensagem escrita por ti, e o número de jogadores fica como estava.

Escreve o `servidor.py`, de raiz, com o contrato na docstring de cada método. Testa com um servidor que começa com 17 jogadores, por esta ordem:

| Pedido | Resposta | Jogadores depois |
| --- | --- | ---: |
| `entrar(2)` | Aceite | 19 |
| `entrar(2)` | Recusado: não cabem | 19 |
| `entrar(1)` | Aceite | 20 |
| `sair(25)` | Recusado: não há tantos | 20 |
| `sair(0)` | Recusado: um grupo tem 1 ou mais | 20 |
| `entrar(-3)` | Recusado: um grupo tem 1 ou mais | 20 |
| `sair("2")` | Recusado: não é um número inteiro | 20 |
| `sair(20)` | Aceite | 0 |

Um servidor com 21 jogadores não chega a ser criado.

Rever: [Exemplo guiado: construir o método retirar](../03-encapsulamento-contratos.md#exemplo-guiado-construir-o-método-retirar) e [O construtor também passa pelo setter](../03-encapsulamento-contratos.md#o-construtor-também-passa-pelo-setter).

<details>
<summary>Pista</summary>

Separa as regras do estado das regras do pedido, como no passo 2 do exemplo guiado. Quais ficam no setter, e quais ficam nos métodos?

</details>

## Desafios

Os três partem da classe `Item` da [paragem 7 do laboratório](../laboratorios/03-encapsulamento-contratos-laboratorio.md#paragem-7), cada um num ficheiro novo.

### Desafio 1: Uma recusa que fica pelo caminho

Um colega escreveu esta versão do `retirar`, com um `try` dentro do próprio método:

```python partial
    def retirar(self, unidades):
        """Retira unidades ao item (versão com erro)."""
        if not isinstance(unidades, int):
            raise ValueError("As unidades a retirar têm de ser um número inteiro.")
        if unidades <= 0:
            raise ValueError("As unidades a retirar têm de ser 1 ou mais.")
        try:
            self.quantidade = self.quantidade - unidades
        except ValueError:
            print("Não há unidades suficientes.")
```

E testou-a com este programa:

```python partial
flecha = Item("A01", "Flecha", 6)

try:
    flecha.retirar(9)
    print("Aceite:", flecha.quantidade)
except ValueError as erro:
    print("Recusado:", erro)
```

Viu a mensagem "Não há unidades suficientes." e ficou convencido de que o método funciona. No `recusa_perdida.py`, monta o programa dele e vê o que mostra. Num comentário no fim, explica porque é que apareceu a linha do `Aceite:`, se faltavam unidades. Depois, corrige o método.

Rever: [Tratar a recusa com `try` e `except`](../03-encapsulamento-contratos.md#tratar-a-recusa-com-try-e-except).

<details>
<summary>Pista</summary>

Em cada `try`, vê se houve uma exceção e quem a apanhou.

</details>

### Desafio 2: Uma quantidade verdadeira

No `verdadeiro.py`, por baixo da classe, escreve estas linhas:

```python partial
flecha = Item("A01", "Flecha", 6)
flecha.quantidade = True
print(flecha.quantidade)
flecha.adicionar(True)
print(flecha.quantidade)
```

A primeira linha que aparece não é uma quantidade, e a segunda é um número que ninguém pediu. Num comentário no fim, explica o que viste, a partir do que dão `isinstance(True, int)` e `True + 1`. Depois, muda a classe para recusar `True` e `False`, como quantidade e como pedido, e confirma que continua a aceitar 0 e 1. Os valores `True` e `False` são do tipo `bool`.

Rever: [Um set que verifica, mas não obriga](../03-encapsulamento-contratos.md#um-set-que-verifica-mas-não-obriga).

### Desafio 3: O nome também tem regras

`Item("A08", "", 3)` cria um item sem nome. No `nome.py`, faz do nome uma propriedade, como a quantidade: um nome vazio é recusado com `ValueError`, também ao criar o item. Um nome só com espaços, como `"   "`, conta como vazio? Decide, escreve a tua decisão no contrato do setter e testa-a.

Rever: [O construtor também passa pelo setter](../03-encapsulamento-contratos.md#o-construtor-também-passa-pelo-setter) e [Operações com contrato](../03-encapsulamento-contratos.md#operações-com-contrato).

<details>
<summary>Pista</summary>

O método `strip` dos textos devolve o texto sem os espaços do início e do fim: `"   Pão ".strip()` dá `"Pão"`.

</details>

## Critérios de conclusão

- O `palavras_passe.py` mostra as cinco linhas do exercício 3, sem parar em nenhuma recusa.
- O `respostas-03.md` tem as respostas dos exercícios 4, 5 e 6.
- O `carteira.py` tem a propriedade e os dois métodos, cada um com o seu contrato, e mostra as seis linhas das compras.
- No `setter_do_colega.py`, o teste faz um pedido que o setter do colega recusava, e agora é aceite, com uma só linha mudada.
- O `personagem.py` mostra as duas linhas certas e acaba com as três linhas sobre o erro que não dá mensagem.
- O `servidor.py` dá as oito respostas da tabela e recusa um servidor com 21 jogadores.
- Em cada recusa que experimentaste, viste também o valor que ficou, e não só a mensagem.
- Entregas a pasta `tema-03`, pelo meio que o professor indicar.

![Rodapé](../../imagens/rodape.png)
