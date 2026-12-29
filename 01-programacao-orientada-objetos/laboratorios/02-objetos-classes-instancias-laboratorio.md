![Cabeçalho](../../imagens/cabecalho.png)

# Laboratório: Objetos, classes e instâncias

## O que vais construir

Escreves a classe `Item`, crias com ela a flecha e a tocha e pedes-lhes que retirem unidades. Pelo caminho, vês quando é que o construtor trabalha, o que acontece a um objeto quando falta o `self.` e o que quer dizer dar dois nomes ao mesmo objeto.

No fim, o programa `itens.py` mostra:

```text
Flecha: 5
Tocha: 2
True
False
```

1. [Fase 1: Uma classe e dois objetos](#fase-1-uma-classe-e-dois-objetos)
2. [Fase 2: Quando é que o construtor trabalha](#fase-2-quando-é-que-o-construtor-trabalha)
3. [Fase 3: O que mostra um objeto inteiro](#fase-3-o-que-mostra-um-objeto-inteiro)
4. [Fase 4: O `self.` decide o que fica no objeto](#fase-4-o-self-decide-o-que-fica-no-objeto)
5. [Fase 5: O método retirar em Python](#fase-5-o-método-retirar-em-python)
6. [Fase 6: Cada instância é um objeto diferente](#fase-6-cada-instância-é-um-objeto-diferente)

## O que precisas

- O Python 3.10 ou mais recente, e o editor das aulas. Nas versões mais antigas, algumas mensagens de erro mudam.

## Preparar o projeto

1. Cria uma pasta `tema-02`, com um ficheiro `itens.py`. Serve para as seis fases, e o conteúdo vai mudando de uma para a outra.

## Fase 1: Uma classe e dois objetos

Escreves a classe e crias com ela os dois itens. Rever: [Uma classe e dois objetos](../02-objetos-classes-instancias.md#uma-classe-e-dois-objetos).

1. Escreve no `itens.py` a classe, só com o construtor. Escreve-a à mão, sem copiares: os dois pontos, os dois sublinhados de cada lado do `init` e a indentação são os enganos mais comuns.

   ```python
   # itens.py: a classe Item e os itens do inventário, do laboratório do tema 02.

   class Item:
       """Um item do inventário do jogo, com código, nome e quantidade."""

       def __init__(self, codigo, nome, quantidade):
           """Prepara um item acabado de criar, guardando os três dados recebidos."""
           self.codigo = codigo
           self.nome = nome
           self.quantidade = quantidade
   ```

   Guarda e executa. O que deves ver: nada, nem uma mensagem de erro. O Python leu a descrição da classe, mas ainda não criou nenhum item. Se aparecer outra coisa, vê [Se alguma coisa falhar](#se-alguma-coisa-falhar).

2. No fim do ficheiro, deixa duas linhas em branco e acrescenta os dois itens:

   ```python partial
   flecha = Item("A01", "Flecha", 6)
   tocha = Item("A02", "Tocha", 2)

   print(flecha.codigo, flecha.nome, flecha.quantidade)
   print(tocha.codigo, tocha.nome, tocha.quantidade)
   ```

   Cada `Item(...)` leva três valores, e o construtor tem quatro parâmetros. O primeiro, o `self`, é o Python que o preenche, com o objeto novo.

   Guarda e executa. O que deves ver:

   ```text
   A01 Flecha 6
   A02 Tocha 2
   ```

   Há dois objetos, cada um com os seus três atributos.

### Paragem 1

O programa mostra os dados dos dois itens. Confere o teu `itens.py` com este, completo:

```python
# itens.py: a classe Item e os itens do inventário, do laboratório do tema 02.

class Item:
    """Um item do inventário do jogo, com código, nome e quantidade."""

    def __init__(self, codigo, nome, quantidade):
        """Prepara um item acabado de criar, guardando os três dados recebidos."""
        self.codigo = codigo
        self.nome = nome
        self.quantidade = quantidade


flecha = Item("A01", "Flecha", 6)
tocha = Item("A02", "Tocha", 2)

print(flecha.codigo, flecha.nome, flecha.quantidade)
print(tocha.codigo, tocha.nome, tocha.quantidade)
```

Em cima está a classe, que o Python lê sem criar nada. Por baixo, as duas linhas com `Item(...)` criam os objetos, e os dois `print` mostram os atributos de cada um.

## Fase 2: Quando é que o construtor trabalha

Pões no construtor uma linha provisória, que escreve uma frase de cada vez que ele trabalha. Rever: [Quando é que o construtor trabalha](../02-objetos-classes-instancias.md#quando-é-que-o-construtor-trabalha).

1. Dentro do construtor, a seguir à docstring, acrescenta esta linha, com os mesmos oito espaços das outras:

   ```python partial
           print("A preparar o item", codigo)
   ```

   Antes de executares, prevê: quantas vezes aparece a frase, e aparece antes ou depois de `A01 Flecha 6`? Depois guarda e executa. O que deves ver:

   ```text
   A preparar o item A01
   A preparar o item A02
   A01 Flecha 6
   A02 Tocha 2
   ```

   O construtor está escrito uma vez, na classe, e trabalhou duas, uma por cada `Item(...)`. Um programa que crie dez itens faz o construtor trabalhar dez vezes.

2. Troca a ordem das linhas do fim, para o `print` da flecha ficar logo a seguir à linha que a cria:

   ```python partial
   flecha = Item("A01", "Flecha", 6)
   print(flecha.codigo, flecha.nome, flecha.quantidade)
   tocha = Item("A02", "Tocha", 2)

   print(tocha.codigo, tocha.nome, tocha.quantidade)
   ```

   Guarda e executa. O que deves ver:

   ```text
   A preparar o item A01
   A01 Flecha 6
   A preparar o item A02
   A02 Tocha 2
   ```

   O construtor trabalha no momento em que a linha `Item(...)` corre, e não quando o Python lê a classe.

3. Desfaz as duas mudanças: apaga a linha provisória e repõe as linhas do fim pela ordem da paragem 1. Guarda e executa.

### Paragem 2

O ficheiro voltou a ser o da paragem 1, e o programa mostra só os dados dos dois itens.

## Fase 3: O que mostra um objeto inteiro

Pedes ao `print` o objeto inteiro, sem dizer que atributo queres. Rever: [O que mostra um objeto inteiro](../02-objetos-classes-instancias.md#o-que-mostra-um-objeto-inteiro).

1. No fim do ficheiro, acrescenta duas linhas:

   ```python partial
   print(flecha)
   print(tocha)
   ```

   Antes de executares, prevê o que vão mostrar. Depois guarda e executa. O que deves ver, a seguir às duas linhas de sempre, são outras duas parecidas com estas:

   ```text
   <__main__.Item object at 0x105535fd0>
   <__main__.Item object at 0x105536120>
   ```

   O Python não mostra os atributos: diz que é um objeto da classe `Item` e em que sítio da memória está. Os dois números são diferentes, porque são dois objetos.

2. Executa outra vez e compara os números com os de há pouco. Em geral mudam, pelo menos em parte, porque cada execução volta a criar os objetos.

3. Apaga as duas linhas que acrescentaste, guarda e executa. Para ver um dado de um objeto, pede-se o atributo pelo nome, como em `flecha.nome`.

### Paragem 3

O ficheiro está outra vez igual ao da paragem 1.

## Fase 4: O `self.` decide o que fica no objeto

Tiras o `self.` de uma linha do construtor, de propósito, e vês o que acontece ao objeto. Rever: [O `self.` decide o que fica no objeto](../02-objetos-classes-instancias.md#o-self-decide-o-que-fica-no-objeto).

1. No construtor, na linha `self.nome = nome`, apaga `self.`. A linha fica `nome = nome`.

   Antes de executares, prevê: o Python vai queixar-se desta linha? Depois guarda e executa. O que deves ver:

   ```text
   Traceback (most recent call last):
     File ".../itens.py", line 16, in <module>
       print(flecha.codigo, flecha.nome, flecha.quantidade)
                            ^^^^^^^^^^^
   AttributeError: 'Item' object has no attribute 'nome'
   ```

   O Python aceitou a linha `nome = nome` e só parou na linha 16, quando o programa pediu `flecha.nome`. A última linha da mensagem diz porquê: o objeto não tem o atributo `nome`. A linha com `^` só aparece a partir do Python 3.11. A causa está na linha 9, onde o valor foi parar a uma variável do construtor, que já desapareceu.

   A linha que a mensagem aponta é onde o erro se viu, e nem sempre onde nasceu. Parte dela e sobe até à instrução que devia ter guardado o atributo.

2. Confirma que só falta o nome. Muda, por agora, os dois `print` do fim:

   ```python partial
   print(flecha.codigo, flecha.quantidade)
   print(tocha.codigo, tocha.quantidade)
   ```

   Guarda e executa. O que deves ver:

   ```text
   A01 6
   A02 2
   ```

   Os dois objetos foram criados, e só lhes falta o atributo em que tiraste o `self.`.

3. Repõe `self.nome = nome` no construtor e os dois `print` como estavam. Guarda e executa.

### Paragem 4

O ficheiro está outra vez igual ao da paragem 1, sem nenhuma mensagem de erro.

## Fase 5: O método retirar em Python

Acrescentas à classe o método `retirar` e pedes à flecha que retire duas unidades. Rever: [O método retirar em Python](../02-objetos-classes-instancias.md#o-método-retirar-em-python).

1. Acrescenta o método à classe, a seguir ao construtor, com uma linha em branco entre os dois. O `def` leva quatro espaços, como o do construtor:

   ```python partial
       def retirar(self, unidades):
           """Retira unidades a este item e devolve a quantidade que fica.

           Ainda não verifica se o pedido é possível.
           """
           self.quantidade = self.quantidade - unidades
           return self.quantidade
   ```

2. Troca as linhas que estão por baixo da classe por estas:

   ```python partial
   flecha = Item("A01", "Flecha", 6)
   tocha = Item("A02", "Tocha", 2)

   print("Antes:", flecha.quantidade, tocha.quantidade)
   restante = flecha.retirar(2)
   print("Depois:", flecha.quantidade, tocha.quantidade)
   print("Devolvido:", restante)
   ```

   Guarda e executa. O que deves ver:

   ```text
   Antes: 6 2
   Depois: 4 2
   Devolvido: 4
   ```

   O pedido chegou só à flecha, e o método devolveu as 4 que ficaram. Se aparecer outra coisa, vê [Se alguma coisa falhar](#se-alguma-coisa-falhar).

3. Apaga `restante =` e deixa só `flecha.retirar(2)`. Guarda e executa. Continua a aparecer `Depois: 4 2`, porque a quantidade muda dentro do método. Só depois o programa para, com `NameError: name 'restante' is not defined`: foi o valor devolvido que ninguém guardou. Repõe o `restante =`.

4. Para veres quem é o `self`, experimenta a forma longa da chamada. Na linha do pedido, troca `flecha.retirar(2)` por `Item.retirar(flecha, 2)`: "executa o `retirar` da classe `Item`, com o `self` igual a `flecha`". Guarda e executa. As três linhas são as mesmas.

5. Troca agora por `Item.retirar(tocha, 2)`. Antes de executares, prevê de que item saem as duas unidades. Depois guarda e executa. O que deves ver:

   ```text
   Antes: 6 2
   Depois: 6 0
   Devolvido: 0
   ```

   Saem da tocha, porque na forma longa o `self` é o primeiro valor entre parênteses. Na forma curta, é o objeto que está antes do ponto.

6. Volta a pôr `restante = flecha.retirar(2)`, guarda e executa. Nos programas escreve-se sempre a forma curta.

### Paragem 5

O programa mostra `Antes: 6 2`, `Depois: 4 2` e `Devolvido: 4`. O teu `itens.py` deve estar assim:

```python
# itens.py: a classe Item e os itens do inventário, do laboratório do tema 02.

class Item:
    """Um item do inventário do jogo, com código, nome e quantidade."""

    def __init__(self, codigo, nome, quantidade):
        """Prepara um item acabado de criar, guardando os três dados recebidos."""
        self.codigo = codigo
        self.nome = nome
        self.quantidade = quantidade

    def retirar(self, unidades):
        """Retira unidades a este item e devolve a quantidade que fica.

        Ainda não verifica se o pedido é possível.
        """
        self.quantidade = self.quantidade - unidades
        return self.quantidade


flecha = Item("A01", "Flecha", 6)
tocha = Item("A02", "Tocha", 2)

print("Antes:", flecha.quantidade, tocha.quantidade)
restante = flecha.retirar(2)
print("Depois:", flecha.quantidade, tocha.quantidade)
print("Devolvido:", restante)
```

O método ficou dentro da classe, a seguir ao construtor e com a mesma indentação. Por baixo da classe estão os dois itens, o pedido à flecha e os três `print`.

## Fase 6: Cada instância é um objeto diferente

Dás à flecha um segundo nome e depois comparas a flecha com um item novo, criado com os mesmos valores. Rever: [Cada instância é um objeto diferente](../02-objetos-classes-instancias.md#cada-instância-é-um-objeto-diferente).

1. Troca as linhas que estão por baixo da classe por estas:

   ```python partial
   flecha = Item("A01", "Flecha", 6)
   tocha = Item("A02", "Tocha", 2)
   mesma_flecha = flecha

   mesma_flecha.retirar(1)

   print("Flecha:", flecha.quantidade)
   print("Tocha:", tocha.quantidade)
   print(flecha is mesma_flecha)
   print(flecha is tocha)
   ```

   Antes de executares, prevê com quantas unidades fica a flecha. Depois guarda e executa. O que deves ver:

   ```text
   Flecha: 5
   Tocha: 2
   True
   False
   ```

   O pedido foi feito através de `mesma_flecha`, e quem perdeu a unidade foi a flecha. Os dois nomes apontam para o mesmo objeto, como duas etiquetas na mesma caixa. Um pedido a seguir, com `flecha.retirar(1)`, tirava outra unidade à mesma caixa, e ficavam 4.

2. Troca a linha `mesma_flecha = flecha` por esta, que cria um item novo com os valores com que a flecha começou:

   ```python partial
   mesma_flecha = Item("A01", "Flecha", 6)
   ```

   E acrescenta esta no fim do ficheiro:

   ```python partial
   print("Mesma flecha:", mesma_flecha.quantidade)
   ```

   Guarda e executa. O que deves ver:

   ```text
   Flecha: 6
   Tocha: 2
   False
   False
   Mesma flecha: 5
   ```

   Há agora três objetos, um por cada `Item(...)`, e a unidade saiu do novo. O `is` dá `False`, apesar de os dois terem começado com os mesmos valores: pergunta se é o mesmo objeto.

   O Python também aceitou dois itens com o código A01, contra a primeira regra do inventário. Ele não conhece as regras: quem as cumpre é quem escreve o programa.

3. Volta a pôr `mesma_flecha = flecha` e apaga a última linha. Guarda e executa.

### Paragem 6

O programa mostra `Flecha: 5`, `Tocha: 2`, `True` e `False`. O `itens.py` completo, no fim do laboratório:

```python
# itens.py: a classe Item e os itens do inventário, do laboratório do tema 02.

class Item:
    """Um item do inventário do jogo, com código, nome e quantidade."""

    def __init__(self, codigo, nome, quantidade):
        """Prepara um item acabado de criar, guardando os três dados recebidos."""
        self.codigo = codigo
        self.nome = nome
        self.quantidade = quantidade

    def retirar(self, unidades):
        """Retira unidades a este item e devolve a quantidade que fica.

        Ainda não verifica se o pedido é possível.
        """
        self.quantidade = self.quantidade - unidades
        return self.quantidade


flecha = Item("A01", "Flecha", 6)
tocha = Item("A02", "Tocha", 2)
mesma_flecha = flecha

mesma_flecha.retirar(1)

print("Flecha:", flecha.quantidade)
print("Tocha:", tocha.quantidade)
print(flecha is mesma_flecha)
print(flecha is tocha)
```

A classe é a da paragem 5. Por baixo estão os dois itens, o segundo nome da flecha, o pedido feito através dele e os quatro `print`.

## Se alguma coisa falhar

1. Guardaste o ficheiro antes de executar? Se o programa mostra o mesmo de antes, apesar de teres mudado o código, quase sempre é isto.
2. Estás a executar o `itens.py` da pasta `tema-02`, e o ficheiro inteiro?
3. Desfizeste a experiência anterior? As fases 2, 3 e 4 acabam com o ficheiro da paragem 1. Se te perderes, copia o último ficheiro completo a que chegaste e refaz os passos que faltam.
4. Apareceu uma mensagem de erro? Lê primeiro a última linha, que diz o tipo de erro e a razão, e procura-a aqui em baixo.

### Aparece `SyntaxError: expected ':'`

Faltam os dois pontos no fim de uma linha `class` ou `def`. No Python 3.9, a mesma falta dá só `invalid syntax`.

### Aparece `IndentationError: expected an indented block`

As linhas de dentro de um `class` ou de um `def`, com a docstring, ficaram na mesma margem que ele. Dentro da classe, o `def` leva quatro espaços, e as linhas de dentro de um método levam oito.

### Aparece `IndentationError: unexpected indent`

Uma linha tem mais espaços do que a de cima. Acontece, por exemplo, quando a linha provisória da fase 2 fica com quatro espaços em vez de oito: o Python queixa-se da linha a seguir. Compara os espaços com os do último ficheiro completo.

### Aparece `NameError: name 'codigo' is not defined`

As linhas que começam por `self.` ficaram com quatro espaços, fora do construtor, onde o parâmetro `codigo` não existe. Dá-lhes oito, como à docstring.

### Aparece `NameError: name 'item' is not defined`

A classe tem o nome com maiúscula, e a chamada está com minúscula. Escreve sempre `Item`.

### Aparece `TypeError: Item() takes no arguments`

O nome do construtor está mal escrito, como `_init_` ou `__innit__`. Escreve dois sublinhados, a palavra `init` e outros dois sublinhados.

### Aparece `TypeError: Item.__init__() takes 3 positional arguments but 4 were given`

Compara a tua linha `def __init__` com a da [paragem 1](#paragem-1).

### Aparece `TypeError: Item.retirar() takes 1 positional argument but 2 were given`

Compara a tua linha `def retirar` com a da [paragem 5](#paragem-5).

### Aparece `AttributeError: 'Item' object has no attribute 'quantidade'`

O construtor guardou a quantidade com outro nome, por um engano como `self.quantiade`, ou sem o `self.` à frente. O nome depois de `self.` tem de ser exatamente o que usas no resto do programa.

### Aparece `AttributeError: 'Item' object has no attribute 'retirar'`

A linha `def retirar` ficou encostada à margem, e o método saiu da classe. Dá-lhe quatro espaços, e oito às linhas de dentro.

### Aparece `Depois: 6 2`, sem nenhuma mensagem de erro

Na conta do `retirar` falta o `self.` à esquerda do `=`. O resultado fica numa variável do método, que desaparece quando ele acaba, como o `nome = nome` da fase 4. A linha tem de começar por `self.quantidade =`.

### Aparece outra mensagem de erro de escrita

Compara, letra a letra, a linha que a mensagem mostra, e a de cima, com as do bloco que escreveste. Os enganos mais comuns são uma das três aspas da docstring em falta, um parêntese por fechar e uma tabulação no lugar dos espaços.

## Desafios

1. Escrever a classe de cor. Fecha o guia e o `itens.py`.

   - Na pasta `tema-02`, cria um ficheiro `memoria.py` e escreve a classe `Item`, com o construtor e o `retirar`, sem olhares para nada.
   - Por baixo, cria um item à tua escolha, retira-lhe unidades e mostra o atributo `quantidade`. Se aparecer um erro, corrige-o a partir da última linha da mensagem.
   - Só depois abre o `itens.py` e compara. Num comentário no fim, escreve as diferenças e separa as que faziam o programa falhar das que não mudavam nada.

2. Uma classe para as espadas. No Minecraft, cada golpe gasta a espada, e ela parte-se quando a durabilidade chega a 0. O jogo precisa de saber, de cada espada, o código, o material e a durabilidade que lhe resta.

   - Num ficheiro `espada.py`, escreve a classe `Espada`, com esses três atributos e um método `atacar(golpes)`. O método tira 1 à durabilidade por cada golpe e devolve a que fica. Ainda não verifica se o pedido é possível.
   - Cria duas espadas: a E01, de ferro, com durabilidade 250, e a E02, de madeira, com 59.
   - Dá 30 golpes com a de ferro, 9 com a de madeira e mais 20 com a de ferro. Guarda numa variável o valor devolvido pelo último pedido.
   - No fim, mostra numa só linha a durabilidade das duas e o valor que guardaste. Antes de executares, prevê a linha.
   - Num comentário no fim, explica porque é que aqui faz sentido uma classe nova, e não a classe `Item`.

## Antes de terminares

- [ ] O `itens.py` está igual ao da paragem 6 e mostra `Flecha: 5`, `Tocha: 2`, `True` e `False`.
- [ ] Sabes dizer quando é que o construtor trabalha e quem é o `self` em `flecha.retirar(2)`.
- [ ] Sabes dizer porque é que `mesma_flecha = flecha` não cria um item novo.
- [ ] Entregaste a pasta `tema-02`, pelo meio que o professor indicar.

![Rodapé](../../imagens/rodape.png)
