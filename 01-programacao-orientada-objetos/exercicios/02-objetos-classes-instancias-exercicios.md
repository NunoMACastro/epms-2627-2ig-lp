![Cabeçalho](../../imagens/cabecalho.png)

# Ficha de exercícios: Objetos, classes e instâncias

Escreves classes com um construtor e métodos, crias objetos com elas, e lês e corriges programas de outras pessoas. Os exercícios 1 a 13 são obrigatórios. Trabalha na pasta `tema-02` do laboratório, com um ficheiro por assunto, e as respostas sem programa no `respostas-02.md`. Um programa que usa a classe `Item` precisa dela por cima: copia-a do laboratório. Cada classe e cada método que escreveres leva uma docstring. Para rever: o [guia do tema](../02-objetos-classes-instancias.md) e o [laboratório](../laboratorios/02-objetos-classes-instancias-laboratorio.md).

## Os canais

Os exercícios 1 a 5 fazem-se no `canal.py`. Uma aplicação de vídeos guarda, de cada canal, o nome e o número de subscritores. O que cada exercício acrescenta no fim do ficheiro fica lá para os seguintes.

### Exercício 1: A classe Canal

Escreve uma classe `Canal`, com um construtor que guarda o nome e o número de subscritores nos atributos `nome` e `subscritores`. Por baixo, cria o canal `skate`, com o nome `Quedas de Skate` e 3 subscritores, e mostra os dois atributos numa linha: `Quedas de Skate 3`.

Rever: [Uma classe e dois objetos](../02-objetos-classes-instancias.md#uma-classe-e-dois-objetos).

### Exercício 2: Mais dois canais

Cria outros dois canais, sem mudares a classe: `gatos`, com o nome `Gatos a Cair` e 120 subscritores, e `jogos`, com o nome `Jogos da Nia` e 45. Mostra o nome e os subscritores de cada um. Na última linha, mostra o total de subscritores dos três canais, calculado a partir dos atributos: `168`.

Rever: [Quando é que o construtor trabalha](../02-objetos-classes-instancias.md#quando-é-que-o-construtor-trabalha).

### Exercício 3: Subscrever

Acrescenta à classe um método `subscrever()`, que soma 1 aos subscritores deste canal e devolve o número que fica. No fim do ficheiro, `print(skate.subscrever())` mostra `4`, e `print(gatos.subscritores)` continua a mostrar `120`.

Rever: [O método retirar em Python](../02-objetos-classes-instancias.md#o-método-retirar-em-python).

### Exercício 4: Muitos de uma vez

Um vídeo que se torna viral traz muitos subscritores de uma vez. Acrescenta à classe um método `ganhar(quantos)`, que os soma e devolve o número que fica. Os pedidos são sempre de números inteiros positivos.

| Por esta ordem | O que mostra |
| --- | ---: |
| `print(gatos.ganhar(80))` | `200` |
| `print(jogos.ganhar(5))` | `50` |
| `print(skate.subscritores)` | `4` |

Rever: [O método retirar em Python](../02-objetos-classes-instancias.md#o-método-retirar-em-python).

### Exercício 5: A placa

A aplicação oferece uma placa aos canais com 100 000 subscritores ou mais. Acrescenta à classe um método `tem_placa()`, que devolve `True` ou `False` e não muda nada.

| Por esta ordem | O que mostra |
| --- | ---: |
| `print(gatos.ganhar(99799))` | `99999` |
| `print(gatos.tem_placa())` | `False` |
| `print(gatos.subscrever())` | `100000` |
| `print(gatos.tem_placa())` | `True` |
| `print(jogos.tem_placa())` | `False` |

Rever: [Método: uma operação que pertence ao objeto](../02-objetos-classes-instancias.md#método-uma-operação-que-pertence-ao-objeto).

<details>
<summary>Pista</summary>

Em Python, os números escrevem-se sem espaços: `100000`. Uma comparação, como `6 > 2`, já dá `True` ou `False`.

</details>

## Ler antes de executar

Os exercícios 6 a 8 respondem-se no ficheiro de respostas, cada um por baixo do seu número.

### Exercício 6: Classe, variável ou valor de atributo

Cada uma destas três linhas vem de um programa diferente. O construtor de cada classe guarda em atributos os valores que recebe.

```python partial
trigo = Item("A06", "Trigo", 10)
filme = Filme("A Noite dos Zombies", 95)
cacifo_b = Cacifo(14, "Piso 1")
```

1. Classifica cada um destes nove elementos como classe, variável que aponta para uma instância ou valor de atributo: `Filme`, `"Trigo"`, `cacifo_b`, `14`, `Item`, `filme`, `"A Noite dos Zombies"`, `trigo` e `Cacifo`.
2. Escolhe uma das três linhas e descreve o que ela faz numa frase com as palavras classe, instância e valor de atributo.

Rever: [Classe e instância](../02-objetos-classes-instancias.md#classe-e-instância) e [Um objeto reúne dados e operações](../02-objetos-classes-instancias.md#um-objeto-reúne-dados-e-operações).

### Exercício 7: Quantos objetos, quantos nomes

Este programa usa a classe `Item` do laboratório, com o método `retirar`:

```python partial
a = Item("A13", "Bola de neve", 10)
b = Item("A14", "Ovo", 8)
c = a
d = c
d.retirar(3)
b.retirar(1)

print(a.quantidade, b.quantidade, c.quantidade, d.quantidade)
print(a is d, b is c)
```

1. Sem executar, quantos objetos da classe `Item` existem no fim do programa, e quantos nomes apontam para eles?
2. Desenha numa folha como ficam no fim: uma caixa por objeto, com a quantidade lá dentro, e uma etiqueta por nome, colada na caixa para onde o nome aponta.
3. Que duas linhas mostra o programa? Descobre-as a partir do desenho. Depois confirma, com o programa num ficheiro `etiquetas.py`.

Rever: [Cada instância é um objeto diferente](../02-objetos-classes-instancias.md#cada-instância-é-um-objeto-diferente).

<details>
<summary>Pista</summary>

Desenha primeiro as caixas, uma por cada `Item(...)`. Depois segue as linhas pela ordem e cola cada etiqueta na caixa para onde o nome aponta nesse momento.

</details>

### Exercício 8: O valor devolvido e o estado

Este programa usa a mesma classe `Item`:

```python partial
carvao = Item("A07", "Carvão", 12)
restam = carvao.retirar(4)
carvao.retirar(2)
print(restam, carvao.quantidade)
print(carvao.retirar(1))
print(carvao.quantidade)
```

1. Sem executar, diz que três linhas mostra o programa.
2. Explica os dois números da primeira linha, com as palavras "devolve" e "atributo".
3. O que acontece na linha `print(carvao.retirar(1))`, por ordem, até o número aparecer no ecrã?

Rever: [O método retirar em Python](../02-objetos-classes-instancias.md#o-método-retirar-em-python).

<details>
<summary>Pista</summary>

Segue o programa linha a linha com duas colunas: o atributo `quantidade` do carvão e a variável `restam`. Em cada linha, vê qual das duas muda.

</details>

## Programas de outras pessoas

### Exercício 9: Atributo ou parâmetro

A escola regista os cacifos dos alunos. Um colega escreveu a classe `Cacifo` com nomes curtos nos parâmetros do construtor:

```python
# cacifo.py: a classe Cacifo do colega, com nomes curtos.

class Cacifo:
    """Um cacifo da escola, com o número e o piso onde está."""

    def __init__(self, n, p):
        """Prepara um cacifo acabado de criar, guardando os dois dados recebidos."""
        self.numero = n
        self.piso = p


cacifo = Cacifo(14, "Piso 1")
print(cacifo.numero)
print(cacifo.n)
```

Prevê o que acontece em cada uma das duas linhas do fim, e confirma no `cacifo.py`. Num comentário no fim do ficheiro, explica porque é que uma funciona e a outra não.

Rever: [O `self.` decide o que fica no objeto](../02-objetos-classes-instancias.md#o-self-decide-o-que-fica-no-objeto).

### Exercício 10: Um construtor que não aceita os valores

Outro colega escreveu este programa, e o Python parou na linha que cria a flecha:

```python
# colega.py: um construtor com um engano.

class Item:
    """Um item do inventário do jogo, com código, nome e quantidade."""

    def __init__(codigo, nome, quantidade):
        """Prepara um item acabado de criar, guardando os três dados recebidos."""
        self.codigo = codigo
        self.nome = nome
        self.quantidade = quantidade


flecha = Item("A01", "Flecha", 6)
print(flecha.nome, flecha.quantidade)
```

A última linha da mensagem de erro foi esta:

```text
TypeError: Item.__init__() takes 3 positional arguments but 4 were given
```

Em português: o construtor da classe `Item` aceita 3 argumentos, mas recebeu 4.

O colega só escreveu três valores. Descobre de onde vem o quarto, e corrige o `colega.py`, mudando uma única linha, para mostrar `Flecha 6`.

Rever: [Quando é que o construtor trabalha](../02-objetos-classes-instancias.md#quando-é-que-o-construtor-trabalha).

<details>
<summary>Pista</summary>

Conta os lugares que a linha do `def __init__` do colega tem. Depois conta os valores que o Python entrega ao construtor, com o que ele entrega sozinho.

</details>

### Exercício 11: Da saída para o código

A este programa faltam as duas linhas que criam os itens `primeiro` e `segundo`. A classe é a `Item` do laboratório.

```python partial
print(primeiro.nome, primeiro.quantidade)
print(segundo.codigo, segundo.nome)
```

Com elas, num ficheiro `saida.py`, tem de aparecer exatamente isto:

```text
Escudo 1
A08 Osso
```

1. Escreve as duas linhas. A saída não mostra todos os valores de que o construtor precisa. Os que faltam escolhes tu, dentro das regras do inventário.
2. Um colega escreveu, noutro programa, `primeiro = Item("Pão", "A03", 5)`. Num comentário no fim do ficheiro, diz o que mostrava `print(primeiro.nome, primeiro.quantidade)`, e porque é que o Python não se queixou.

Rever: [Quando é que o construtor trabalha](../02-objetos-classes-instancias.md#quando-é-que-o-construtor-trabalha).

<details>
<summary>Pista</summary>

Para cada valor do ecrã, vê no `print` de que atributo ele vem. Depois procura em que lugar da linha `def __init__` está o parâmetro que lhe dá o valor.

</details>

### Exercício 12: Três erros na bateria

Este programa segue a bateria de dois telemóveis, em percentagem. A Rita tinha 80%, e o Leo 30%. Cada um viu um vídeo, que gastou 15%. O programa tem três erros:

```python
# telemovel.py: a bateria de dois telemóveis. O programa tem três erros.

class Telemovel:
    """Um telemóvel, com a pessoa que o usa e a bateria, em percentagem."""

    def __init__(self, dono, bateria):
        """Prepara um telemóvel acabado de criar, guardando os dois dados recebidos."""
        self.dono = dono
        self.bateria = bateria

    def gastar(self, percentagem):
        """Gasta bateria a este telemóvel e devolve a que fica."""
        self.bateria = percentagem
        return self.bateria

    def esta_fraco(self):
        """Devolve True se a bateria for menor do que 20, e não muda nada."""
        return self.bateria < 20


rita = Telemovel("Rita")
leo = Telemovel("Leo", 30)

rita.gastar(15)
leo.gastar(15)

print(rita.dono, rita.bateria, rita.esta_fraco)
print(leo.dono, leo.bateria, leo.esta_fraco())
```

O programa certo mostra isto:

```text
Rita 65 False
Leo 15 True
```

Corrige o `telemovel.py`, um erro de cada vez, e executa depois de cada correção. No fim do ficheiro, escreve três linhas sobre o erro que faz a bateria da Rita ficar com o número errado:

```python partial
# Caso: o que devia aparecer e o que apareceu.
# Causa: porque é que acontece.
# Mudei: a linha, antes e depois.
```

Rever: [O método retirar em Python](../02-objetos-classes-instancias.md#o-método-retirar-em-python) e [Erros frequentes](../02-objetos-classes-instancias.md#erros-frequentes).

<details>
<summary>Pista</summary>

A linha do Leo parece certa, mas não prova nada. Segue os valores da Rita dentro do `gastar`.

</details>

## De raiz

### Exercício 13: As mascotes

Num jogo, cada mascote tem um nome e um nível de fome, que é um número inteiro, 0 ou mais. Quanto maior o número, mais fome tem. No `mascote.py`, escreve a classe `Mascote`, com três métodos:

- `brincar()` soma 2 à fome e devolve a que fica;
- `comer(quanto)` tira à fome o que recebe e devolve a que fica. Se receber mais do que a fome que há, a fome fica em 0;
- `tem_fome()` devolve `True` quando a fome é 5 ou mais, e não muda nada.

Cria duas mascotes: `bolota`, com o nome `Bolota` e fome 3, e `trovao`, com o nome `Trovão` e fome 6. Depois, mostra o resultado destes pedidos:

| Por esta ordem | O que mostra |
| --- | ---: |
| `bolota.tem_fome()` | `False` |
| `bolota.brincar()` | `5` |
| `bolota.tem_fome()` | `True` |
| `trovao.comer(4)` | `2` |
| `trovao.tem_fome()` | `False` |
| `bolota.comer(9)` | `0` |
| `bolota.fome` | `0` |
| `trovao.fome` | `2` |

Rever: [Uma classe e dois objetos](../02-objetos-classes-instancias.md#uma-classe-e-dois-objetos) e [O método retirar em Python](../02-objetos-classes-instancias.md#o-método-retirar-em-python).

<details>
<summary>Pista</summary>

Escreve primeiro a classe só com o construtor e cria as duas mascotes. Junta os métodos um a um, e testa cada um antes de escreveres o seguinte.

</details>

## Desafios

### Desafio 1: Um nome que muda de objeto

Este programa usa a classe `Item` do laboratório, com dois itens e um nome a mais, `escolhido`:

```python partial
maca = Item("A04", "Maçã", 8)
osso = Item("A08", "Osso", 3)
escolhido = osso
maca.retirar(2)
escolhido.retirar(1)
escolhido = maca
escolhido.retirar(3)
print(maca.quantidade, osso.quantidade)
```

Descobre a linha que o programa mostra, e confirma-a num ficheiro `escolhido.py`. Num comentário no fim, explica o que mudou na linha `escolhido = maca`, e o que não mudou.

Rever: [Cada instância é um objeto diferente](../02-objetos-classes-instancias.md#cada-instância-é-um-objeto-diferente).

<details>
<summary>Pista</summary>

Desenha as duas caixas e segue a etiqueta `escolhido`, linha a linha. Um pedido feito através dela chega à caixa onde está colada nesse momento.

</details>

### Desafio 2: Devolver ou não devolver

Copia a classe `Item` do laboratório para um ficheiro `adicionar.py` e acrescenta-lhe um método `adicionar(unidades)`, que junta unidades à quantidade. Como o `retirar`, ainda não verifica o pedido.

Decide se o `adicionar` devolve a quantidade que fica ou não devolve nada. Di-lo na docstring, e justifica a escolha num comentário no fim do ficheiro.

Para o testares, cria a flecha, com 6, e a tocha, com 2. Adiciona 4 tochas, retira 1 tocha e retira 2 flechas. No fim, mostra as duas quantidades: 4 para a flecha e 5 para a tocha.

Rever: [O método retirar em Python](../02-objetos-classes-instancias.md#o-método-retirar-em-python).

<details>
<summary>Pista</summary>

Pensa em quem vai usar o método. Precisa do valor logo a seguir à chamada, ou pode consultar o atributo quando quiser?

</details>

### Desafio 3: O método retirar do colega

Um colega escreveu o método `retirar` de outra maneira e testou-o com este programa:

```python
# desafio.py: o método retirar do colega.

class Item:
    """Um item do inventário do jogo, com código, nome e quantidade."""

    def __init__(self, codigo, nome, quantidade):
        """Prepara um item acabado de criar, guardando os três dados recebidos."""
        self.codigo = codigo
        self.nome = nome
        self.quantidade = quantidade

    def retirar(self, unidades):
        """Retira unidades a este item e devolve a quantidade que fica."""
        flecha.quantidade = flecha.quantidade - unidades
        return flecha.quantidade


flecha = Item("A01", "Flecha", 6)
tocha = Item("A02", "Tocha", 2)

flecha.retirar(2)
print("Teste 1:", flecha.quantidade, tocha.quantidade)

tocha.retirar(1)
print("Teste 2:", flecha.quantidade, tocha.quantidade)
```

1. Sem executar, que duas linhas mostra o programa? Em qual dos dois testes é que o método faz o que devia?
2. Num programa com outros itens, e sem nenhuma variável `flecha`, o que acontecia na primeira chamada ao `retirar` do colega? Experimenta: sem mexeres na classe, põe uma maçã no lugar da flecha nas linhas de baixo. Depois repõe a flecha.
3. Corrige o método no `desafio.py`, para os dois testes darem certo. Depois põe outra vez a maçã no lugar da flecha: o método tem de funcionar também num programa sem nenhuma variável `flecha`.

Rever: [O método retirar em Python](../02-objetos-classes-instancias.md#o-método-retirar-em-python).

<details>
<summary>Pista</summary>

Em cada teste, vê que objeto é o `self` e que objeto o método altera.

</details>

## Critérios de conclusão

- O `canal.py` tem a classe com o construtor e três métodos, e mostra os resultados dos exercícios 1 a 5.
- O `respostas-02.md` tem as respostas dos exercícios 6 a 8, e a folha tem o desenho do exercício 7.
- O `etiquetas.py` confirma as duas linhas do exercício 7.
- O `cacifo.py` e o `saida.py` têm a explicação num comentário no fim, e o `colega.py` mostra `Flecha 6`.
- O `telemovel.py` mostra as duas linhas certas e acaba com as três linhas sobre o erro da bateria da Rita.
- O `mascote.py` dá os oito resultados da tabela, e um pedido a uma mascote não muda a outra.
- Entregas a pasta `tema-02` e a folha do desenho, pelo meio que o professor indicar.

![Rodapé](../../imagens/rodape.png)
