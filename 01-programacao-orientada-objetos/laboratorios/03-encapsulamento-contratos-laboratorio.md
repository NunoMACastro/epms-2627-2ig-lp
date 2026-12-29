![Cabeçalho](../../imagens/cabecalho.png)

# Laboratório: Encapsulamento e contratos

## O que vais construir

Começas por uma classe `Item`, do inventário de Minecraft, que aceita -3 flechas sem se queixar, e acabas com uma classe que recusa cada pedido impossível sem mexer na quantidade. Pelo caminho, provocas de propósito os erros que mais vais encontrar e lês a mensagem de cada um.

No fim, o programa `item.py` mostra:

```text
Depois de retirar 2: 4
Retirar 9 recusado: A quantidade não pode ser negativa.
Retirar 0 recusado: As unidades a retirar têm de ser 1 ou mais.
Retirar -3 recusado: As unidades a retirar têm de ser 1 ou mais.
Flechas no fim: 4
Tochas no fim: 2
Flechas depois de retirar 4: 0
```

1. [Fase 1: Nada impede uma quantidade impossível](#fase-1-nada-impede-uma-quantidade-impossível)
2. [Fase 2: Um set que verifica, mas não obriga](#fase-2-um-set-que-verifica-mas-não-obriga)
3. [Fase 3: Recusar a sério, com `raise`](#fase-3-recusar-a-sério-com-raise)
4. [Fase 4: Tratar a recusa com `try` e `except`](#fase-4-tratar-a-recusa-com-try-e-except)
5. [Fase 5: A propriedade `quantidade`](#fase-5-a-propriedade-quantidade)
6. [Fase 6: O construtor também passa pelo setter](#fase-6-o-construtor-também-passa-pelo-setter)
7. [Fase 7: Operações com contrato](#fase-7-operações-com-contrato)

## O que precisas

- O Python 3.10 ou mais recente, e o editor das aulas. Nas versões mais antigas, algumas mensagens de erro mudam.

## Preparar o projeto

1. Cria uma pasta `tema-03`, com um ficheiro `item.py`. Serve para as sete fases, e o conteúdo vai mudando de uma para a outra.

## Fase 1: Nada impede uma quantidade impossível

Escreves uma classe sem regras e fazes-lhe três alterações que não deviam ser possíveis. Rever: [Nada impede uma quantidade impossível](../03-encapsulamento-contratos.md#nada-impede-uma-quantidade-impossível) e [As regras que devem continuar verdadeiras](../03-encapsulamento-contratos.md#as-regras-que-devem-continuar-verdadeiras).

1. Escreve no `item.py` uma classe como a do tema anterior, uma flecha e as três alterações. Aqui, o `retirar` não devolve nada:

   ```python
   # item.py: um item do inventário do jogo e a sua quantidade.

   class Item:
       """Um item do inventário do jogo, com código, nome e quantidade."""

       def __init__(self, codigo, nome, quantidade):
           """Prepara um item acabado de criar, guardando os três dados recebidos."""
           self.codigo = codigo
           self.nome = nome
           self.quantidade = quantidade

       def retirar(self, unidades):
           """Retira unidades a este item, sem verificar o pedido."""
           self.quantidade = self.quantidade - unidades


   flecha = Item("A01", "Flecha", 6)

   flecha.retirar(9)
   print("Depois de retirar 9:", flecha.quantidade)

   flecha.quantidade = 2.5
   print("Depois de escrever 2.5:", flecha.quantidade)

   flecha.quantidade = "muitas"
   print("Depois de escrever muitas:", flecha.quantidade)
   ```

   Antes de executares, prevê: o Python vai aceitar as três? Depois guarda e executa. O que deves ver:

   ```text
   Depois de retirar 9: -3
   Depois de escrever 2.5: 2.5
   Depois de escrever muitas: muitas
   ```

   Aceitou-as, sem uma única queixa. O item ficou num estado inválido por dois caminhos: um método que não verifica e a escrita direta no atributo.

2. Vê agora o que este estado provoca. No fim do ficheiro, deixa uma linha em branco e acrescenta mais um pedido:

   ```python partial
   flecha.retirar(1)
   ```

   Guarda e executa. As três linhas aparecem, e depois o programa para com esta mensagem:

   ```text
   Traceback (most recent call last):
     File ".../tema-03/item.py", line 28, in <module>
       flecha.retirar(1)
       ~~~~~~~~~~~~~~^^^
     File ".../tema-03/item.py", line 14, in retirar
       self.quantidade = self.quantidade - unidades
                         ~~~~~~~~~~~~~~~~^~~~~~~~~~
   TypeError: unsupported operand type(s) for -: 'str' and 'int'
   ```

   No lugar dos três pontos está a pasta do teu computador. As linhas com `~` e `^` só aparecem a partir do Python 3.11.

3. Lê a mensagem de baixo para cima. A última linha diz o que aconteceu: a conta `-` não se faz entre um texto (`str`) e um inteiro (`int`). Por cima, a linha 14 é onde a conta falhou, dentro do `retirar`, e a 28 é a do pedido, no programa principal. Nenhuma das duas está errada. A causa é a linha 25, que guardou "muitas".

### Paragem 1

O programa mostra as três linhas e para com o `TypeError`. São dois erros diferentes: o -3 é um erro de lógica, que não avisou ninguém, e o `TypeError` é um erro de execução, que parou o programa.

## Fase 2: Um set que verifica, mas não obriga

Passas a mudar a quantidade com um método set, que verifica o valor antes de o guardar, e vês os dois problemas que ele deixa. Rever: [Um set que verifica, mas não obriga](../03-encapsulamento-contratos.md#um-set-que-verifica-mas-não-obriga).

1. Na classe, troca o método `retirar` inteiro por estes dois:

   ```python partial
       def get_quantidade(self):
           """Devolve a quantidade atual, sem a alterar."""
           return self.quantidade

       def set_quantidade(self, valor):
           """Muda a quantidade, mas só se o valor for um inteiro não negativo."""
           if isinstance(valor, int) and valor >= 0:
               self.quantidade = valor
           else:
               print("Valor recusado:", valor)
   ```

   O `isinstance(valor, int)` pergunta se o valor é um número inteiro, e responde `True` ou `False`.

2. Troca todas as linhas depois da classe por estas, que tentam guardar -3 duas vezes, uma com o set e outra diretamente no atributo:

   ```python partial
   flecha = Item("A01", "Flecha", 6)

   flecha.set_quantidade(-3)
   print("Depois do set com -3:", flecha.get_quantidade())

   flecha.quantidade = -3
   print("Depois da escrita direta:", flecha.get_quantidade())
   ```

   Antes de executares, prevê: com que quantidade fica a flecha? Depois guarda e executa. O que deves ver:

   ```text
   Valor recusado: -3
   Depois do set com -3: 6
   Depois da escrita direta: -3
   ```

   O pedido ao set foi recusado e deixou o 6, mas a escrita direta guardou o -3. É o primeiro problema: nada obriga a passar pelo set. Num programa grande, basta um sítio esquecer-se dele.

3. Acrescenta no fim estas duas linhas, que guardam o que o set devolve a quem lhe faz o pedido:

   ```python partial
   resposta = flecha.set_quantidade(-1)
   print("O set respondeu:", resposta)
   ```

   Guarda e executa. Depois das três linhas de antes, aparecem estas:

   ```text
   Valor recusado: -1
   O set respondeu: None
   ```

   `None` quer dizer "nada" em Python, e é o que devolve um método sem `return`. O set devolve `None` quer aceite quer recuse. A frase "Valor recusado" é para quem olha para o ecrã, e não para o programa. É o segundo problema: a recusa não chega a quem fez o pedido.

### Paragem 2

O programa mostra as cinco linhas, de `Valor recusado: -3` a `O set respondeu: None`.

## Fase 3: Recusar a sério, com `raise`

A quantidade passa para `_quantidade`, com um sublinhado que avisa que é interna da classe, e o set recusa com `raise`. Rever: [O sublinhado: um atributo privado por convenção](../03-encapsulamento-contratos.md#o-sublinhado-um-atributo-privado-por-convenção) e [Recusar a sério, com `raise`](../03-encapsulamento-contratos.md#recusar-a-sério-com-raise).

1. No construtor, a última linha passa a ser `self._quantidade = quantidade`. No `get_quantidade`, a última passa a ser `return self._quantidade`. Troca o `set_quantidade` inteiro por este:

   ```python partial
       def set_quantidade(self, valor):
           """Muda a quantidade; se o valor for inválido, lança ValueError e não muda nada."""
           if not isinstance(valor, int):
               raise ValueError("A quantidade tem de ser um número inteiro.")
           if valor < 0:
               raise ValueError("A quantidade não pode ser negativa.")
           self._quantidade = valor
   ```

   O `not` inverte a resposta do `isinstance`: a primeira condição lê-se "se o valor não for inteiro".

2. Troca as linhas depois da classe por estas, com um pedido que o set aceita e outro que recusa:

   ```python partial
   flecha = Item("A01", "Flecha", 6)
   flecha.set_quantidade(4)
   print("Quantidade:", flecha.get_quantidade())
   flecha.set_quantidade(-3)
   print("Esta linha já não é executada.")
   ```

   Guarda e executa. O que deves ver:

   ```text
   Quantidade: 4
   Traceback (most recent call last):
     File ".../tema-03/item.py", line 28, in <module>
       flecha.set_quantidade(-3)
       ~~~~~~~~~~~~~~~~~~~~~^^^^
     File ".../tema-03/item.py", line 21, in set_quantidade
       raise ValueError("A quantidade não pode ser negativa.")
   ValueError: A quantidade não pode ser negativa.
   ```

   O pedido de -3 foi recusado a sério: o programa parou. Lê de baixo para cima. A última linha dá o tipo, `ValueError`, que quer dizer erro de valor, e a frase do teu `raise`. A linha 21 é a que lançou a exceção, e a 28 a que fez o pedido.

   Se aparecer outra mensagem, vê [Se alguma coisa falhar](#se-alguma-coisa-falhar).

3. Experimenta a ordem das verificações. No `set_quantidade`, troca a ordem dos dois `if`, cada um com o seu `raise`, para o `valor < 0` vir primeiro. No pedido da linha 28, troca o `-3` por `"muitas"`. Antes de executares, prevê: qual das duas mensagens do set aparece?

   Nenhuma. A última linha é esta:

   ```text
   TypeError: '<' not supported between instances of 'str' and 'int'
   ```

   O Python tentou fazer `"muitas" < 0` antes de saber se o valor era um número. Por isso o tipo verifica-se primeiro.

4. Repõe os dois `if` pela ordem do passo 1, e o `-3` no pedido. Guarda e executa: volta a aparecer a mensagem do passo 2.

5. Confirma que o sublinhado não tranca nada. Por baixo da linha `print("Quantidade:", ...)`, acrescenta:

   ```python partial
   flecha._quantidade = -8
   print("Depois da escrita em _quantidade:", flecha.get_quantidade())
   ```

   Guarda e executa. O que deves ver, antes da recusa: `Depois da escrita em _quantidade: -8`. O sublinhado é só um acordo entre programadores, que o Python não faz cumprir. Mas uma linha destas, fora da classe, salta à vista. Apaga as duas.

### Paragem 3

O ficheiro está outra vez como no fim do passo 2, e o programa mostra `Quantidade: 4` e para com o `ValueError`.

## Fase 4: Tratar a recusa com `try` e `except`

Pões o pedido dentro de um `try`, com um `except` que apanha o `ValueError`, para o programa continuar depois da recusa. Rever: [Tratar a recusa com `try` e `except`](../03-encapsulamento-contratos.md#tratar-a-recusa-com-try-e-except).

1. A classe fica igual. Troca só as linhas que vêm a seguir a ela por estas:

   ```python partial
   flecha = Item("A01", "Flecha", 6)

   try:
       flecha.set_quantidade(-3)
       print("Esta linha só é executada se o set aceitar o valor.")
   except ValueError as erro:
       print("Pedido recusado:", erro)

   print("Quantidade:", flecha.get_quantidade())
   ```

   Guarda e executa. O que deves ver:

   ```text
   Pedido recusado: A quantidade não pode ser negativa.
   Quantidade: 6
   ```

   A frase "Esta linha só é executada..." não apareceu, porque o Python saiu do `try` na linha do pedido. O `erro` ficou com a exceção, e o `print` mostrou a mensagem do teu `raise`. E a quantidade continua 6: para saberes se uma recusa funcionou, confirma o estado, e não só a mensagem.

2. Vê o caminho sem recusa. No pedido do `try`, troca o -3 por 4. Guarda e executa. O que deves ver:

   ```text
   Esta linha só é executada se o set aceitar o valor.
   Quantidade: 4
   ```

   Sem exceção, o Python corre o `try` até ao fim e salta o `except`. Volta a pôr o -3.

3. Na linha do `except`, troca `ValueError` por `TypeError`. Antes de executares, prevê: o programa continua depois da recusa? Depois guarda e executa.

   Não continua. Para com uma mensagem que acaba em `ValueError: A quantidade não pode ser negativa.`, como se não houvesse `try`. Um `except` só apanha o tipo de exceção que diz. Volta a pôr `ValueError`, guarda e executa.

### Paragem 4

O programa mostra as duas linhas do passo 1. A classe decide se o valor serve, e quem a usa decide o que fazer com a recusa.

O ficheiro completo, como deve estar agora:

```python
# item.py: um item do inventário do jogo e a sua quantidade.

class Item:
    """Um item do inventário do jogo, com código, nome e quantidade."""

    def __init__(self, codigo, nome, quantidade):
        """Prepara um item acabado de criar, guardando os três dados recebidos."""
        self.codigo = codigo
        self.nome = nome
        self._quantidade = quantidade

    def get_quantidade(self):
        """Devolve a quantidade atual, sem a alterar."""
        return self._quantidade

    def set_quantidade(self, valor):
        """Muda a quantidade; se o valor for inválido, lança ValueError e não muda nada."""
        if not isinstance(valor, int):
            raise ValueError("A quantidade tem de ser um número inteiro.")
        if valor < 0:
            raise ValueError("A quantidade não pode ser negativa.")
        self._quantidade = valor


flecha = Item("A01", "Flecha", 6)

try:
    flecha.set_quantidade(-3)
    print("Esta linha só é executada se o set aceitar o valor.")
except ValueError as erro:
    print("Pedido recusado:", erro)

print("Quantidade:", flecha.get_quantidade())
```

## Fase 5: A propriedade `quantidade`

Trocas o get e o set por uma propriedade, que se lê e escreve como um atributo, mas passa sempre por um método. Rever: [A propriedade `quantidade`](../03-encapsulamento-contratos.md#a-propriedade-quantidade).

1. No construtor, a última linha volta a ser `self.quantidade = quantidade`, sem sublinhado. Troca o `get_quantidade` e o `set_quantidade` por estes dois métodos, que têm o mesmo nome:

   ```python partial
       @property
       def quantidade(self):
           """Getter: devolve a quantidade atual, sem a alterar."""
           return self._quantidade

       @quantidade.setter
       def quantidade(self, valor):
           """Setter: guarda o valor se for um inteiro não negativo; senão, lança ValueError."""
           if not isinstance(valor, int):
               raise ValueError("A quantidade tem de ser um número inteiro.")
           if valor < 0:
               raise ValueError("A quantidade não pode ser negativa.")
           self._quantidade = valor
   ```

   O corpo do setter é o do set. O `@property` e o `@quantidade.setter` dizem ao Python que o primeiro é o getter e o segundo é o setter da mesma propriedade.

2. Troca as linhas depois da classe por estas, que leem e escrevem a quantidade como num atributo normal:

   ```python partial
   flecha = Item("A01", "Flecha", 6)
   print("Início:", flecha.quantidade)

   flecha.quantidade = 10
   print("Depois de acertar para 10:", flecha.quantidade)

   try:
       flecha.quantidade = 2.5
   except ValueError as erro:
       print("Recusado:", erro)
   print("Depois da tentativa com 2.5:", flecha.quantidade)

   try:
       pao = Item("A03", "Pão", -5)
   except ValueError as erro:
       print("Item não criado:", erro)
   ```

   Antes de executares, prevê: das duas tentativas que estão dentro de um `try`, quais são recusadas? Depois guarda e executa. O que deves ver:

   ```text
   Início: 6
   Depois de acertar para 10: 10
   Recusado: A quantidade tem de ser um número inteiro.
   Depois da tentativa com 2.5: 10
   Item não criado: A quantidade não pode ser negativa.
   ```

   As duas. Se aparecer outra coisa, vê [Se alguma coisa falhar](#se-alguma-coisa-falhar). A escrita `flecha.quantidade = 2.5`, a mesma escrita direta que na fase 2 passava ao lado do set, passa agora pelo setter. O `print` da primeira linha lê a quantidade, e corre o getter.

3. Provoca um erro de propósito. Na última linha do setter, troca `self._quantidade = valor` por `self.quantidade = valor`, sem o sublinhado. Guarda e executa. O programa para logo ao criar a flecha, com uma mensagem comprida, que acaba assim:

   ```text
     [Previous line repeated 995 more times]
   RecursionError: maximum recursion depth exceeded
   ```

   Escrever em `self.quantidade` é correr o setter: cada execução chega à última linha e corre outra vez o setter, até o Python desistir. Noutras versões, o número é outro, e a última linha pode ter mais umas palavras. Volta a pôr o sublinhado, guarda e executa: aparecem de novo as cinco linhas.

### Paragem 5

O programa mostra as cinco linhas, de `Início: 6` a `Item não criado: A quantidade não pode ser negativa.`.

## Fase 6: O construtor também passa pelo setter

Na fase 5, o pão com -5 não chegou a ser criado. Agora vês o que acontece quando o construtor salta o setter. Rever: [O construtor também passa pelo setter](../03-encapsulamento-contratos.md#o-construtor-também-passa-pelo-setter).

1. No construtor, troca `self.quantidade = quantidade` por `self._quantidade = quantidade`, com sublinhado. No fim do ficheiro, fora de qualquer `try`, acrescenta esta linha:

   ```python partial
   print("O pão tem:", pao.quantidade)
   ```

   Guarda e executa. O que deves ver:

   ```text
   Início: 6
   Depois de acertar para 10: 10
   Recusado: A quantidade tem de ser um número inteiro.
   Depois da tentativa com 2.5: 10
   O pão tem: -5
   ```

   A linha "Item não criado: ..." desapareceu, e o pão foi criado com -5. O `Recusado: ...` continua lá, porque as escritas feitas depois passam pelo setter. Por isso, um teste que só experimente escritas não apanha este erro: é preciso experimentar também criar um item com um valor inválido.

2. Repõe o construtor como estava, com `self.quantidade = quantidade`, mas deixa ficar a linha do passo 1. Antes de executares, prevê: o que mostra agora essa linha? Guarda e executa.

   As cinco linhas da fase 5 aparecem, e depois o programa para com uma mensagem que acaba assim:

   ```text
   NameError: name 'pao' is not defined
   ```

   O setter lançou `ValueError` dentro do construtor, e a exceção interrompeu também a atribuição ao nome `pao`, que nunca chegou a acontecer. Assim, o resto do programa não pode usar um item inválido. Apaga a linha do passo 1.

### Paragem 6

O ficheiro voltou a ser o da paragem 5, e o programa mostra as mesmas cinco linhas. No construtor nunca aparece `_quantidade`: quem o cria é o setter, na primeira vez que corre com um valor válido.

## Fase 7: Operações com contrato

Acrescentas à classe os métodos `adicionar` e `retirar`, cada um com o contrato na docstring. Rever: [Operações com contrato](../03-encapsulamento-contratos.md#operações-com-contrato) e [Exemplo guiado: construir o método retirar](../03-encapsulamento-contratos.md#exemplo-guiado-construir-o-método-retirar).

1. Acrescenta à classe o método `adicionar`, a seguir ao setter, com uma linha em branco antes:

   ```python partial
       def adicionar(self, unidades):
           """Acrescenta unidades ao item.

           Recebe: unidades, um número inteiro positivo (1 ou mais).
           Devolve: nada (None).
           Falha: lança ValueError se unidades não for um número inteiro ou
           não for positivo. Nesse caso, a quantidade fica como estava.
           """
           if not isinstance(unidades, int):
               raise ValueError("As unidades a adicionar têm de ser um número inteiro.")
           if unidades <= 0:
               raise ValueError("As unidades a adicionar têm de ser 1 ou mais.")
           self.quantidade = self.quantidade + unidades
   ```

   Lê primeiro a docstring, que é o contrato. As duas verificações recusam o pedido antes de qualquer mudança, e a última linha escreve na propriedade.

2. Troca as linhas depois da classe por estas:

   ```python partial
   flecha = Item("A01", "Flecha", 6)

   flecha.adicionar(3)
   print("Depois de adicionar 3:", flecha.quantidade)

   try:
       flecha.adicionar(-2)
   except ValueError as erro:
       print("Recusado:", erro)
   print("Depois da tentativa com -2:", flecha.quantidade)
   ```

   Guarda e executa. O que deves ver:

   ```text
   Depois de adicionar 3: 9
   Recusado: As unidades a adicionar têm de ser 1 ou mais.
   Depois da tentativa com -2: 9
   ```

   Quem recusou o -2 foi o próprio método. O setter teria aceitado 9 + (-2) = 7, uma quantidade válida, e um pedido para adicionar tirava duas flechas. O setter protege o estado, mas só o método sabe o que o pedido quer dizer.

3. Acrescenta à classe o método `retirar`, a seguir ao `adicionar`, também com uma linha em branco antes:

   ```python partial
       def retirar(self, unidades):
           """Retira unidades ao item.

           Recebe: unidades, um número inteiro positivo (1 ou mais).
           Devolve: nada (None).
           Falha: lança ValueError se unidades não for um número inteiro, se
           não for positivo, ou se não houver unidades suficientes. Esta última
           regra é verificada pelo setter da quantidade, que recusa qualquer
           valor negativo. Em todos os casos de falha, a quantidade fica como
           estava.
           """
           if not isinstance(unidades, int):
               raise ValueError("As unidades a retirar têm de ser um número inteiro.")
           if unidades <= 0:
               raise ValueError("As unidades a retirar têm de ser 1 ou mais.")
           # A falta de unidades é recusada pelo setter: o resultado seria negativo.
           self.quantidade = self.quantidade - unidades
   ```

4. Troca as linhas depois da classe por estas, com dois itens e quatro pedidos à flecha:

   ```python partial
   flecha = Item("A01", "Flecha", 6)
   tocha = Item("A02", "Tocha", 2)

   flecha.retirar(2)
   print("Depois de retirar 2:", flecha.quantidade)

   try:
       flecha.retirar(9)
   except ValueError as erro:
       print("Retirar 9 recusado:", erro)

   try:
       flecha.retirar(0)
   except ValueError as erro:
       print("Retirar 0 recusado:", erro)

   try:
       flecha.retirar(-3)
   except ValueError as erro:
       print("Retirar -3 recusado:", erro)

   print("Flechas no fim:", flecha.quantidade)
   print("Tochas no fim:", tocha.quantidade)
   ```

   Antes de executares, prevê de cabeça as duas últimas colunas deste traço. A flecha começa com 6 unidades, e cada linha parte do que a anterior deixou:

   | Pedido | Verificações do método | O setter recebe | Quem recusa? | Quantidade depois |
   | --- | --- | --- | --- | ---: |
   | `retirar(2)` | inteiro e positivo: passa | 6 - 2 = 4 | | |
   | `retirar(9)` | inteiro e positivo: passa | 4 - 9 = -5 | | |
   | `retirar(0)` | não é positivo | Não chega a ser chamado | | |
   | `retirar(-3)` | não é positivo | Não chega a ser chamado | | |

   Guarda e executa. O que deves ver:

   ```text
   Depois de retirar 2: 4
   Retirar 9 recusado: A quantidade não pode ser negativa.
   Retirar 0 recusado: As unidades a retirar têm de ser 1 ou mais.
   Retirar -3 recusado: As unidades a retirar têm de ser 1 ou mais.
   Flechas no fim: 4
   Tochas no fim: 2
   ```

   O pedido de 2 é aceite. O de 9 é recusado pelo setter, e os de 0 e de -3 pelo próprio método. A quantidade fica em 4 depois de cada recusa.

5. Acrescenta no fim do ficheiro, depois de uma linha em branco, um pedido para retirar as 4 unidades que restam:

   ```python partial
   flecha.retirar(4)
   print("Flechas depois de retirar 4:", flecha.quantidade)
   ```

   Guarda e executa. A última linha é `Flechas depois de retirar 4: 0`. Retirar tudo o que existe é aceite, porque ficar com zero é um estado válido.

### Paragem 7

O programa mostra as sete linhas do início do laboratório. O ficheiro completo, para conferires o teu:

```python
# item.py: um item do inventário do jogo e a sua quantidade.

class Item:
    """Um item do inventário do jogo, com código, nome e quantidade."""

    def __init__(self, codigo, nome, quantidade):
        """Prepara um item acabado de criar, guardando os três dados recebidos."""
        self.codigo = codigo
        self.nome = nome
        self.quantidade = quantidade

    @property
    def quantidade(self):
        """Getter: devolve a quantidade atual, sem a alterar."""
        return self._quantidade

    @quantidade.setter
    def quantidade(self, valor):
        """Setter: guarda o valor se for um inteiro não negativo; senão, lança ValueError."""
        if not isinstance(valor, int):
            raise ValueError("A quantidade tem de ser um número inteiro.")
        if valor < 0:
            raise ValueError("A quantidade não pode ser negativa.")
        self._quantidade = valor

    def adicionar(self, unidades):
        """Acrescenta unidades ao item.

        Recebe: unidades, um número inteiro positivo (1 ou mais).
        Devolve: nada (None).
        Falha: lança ValueError se unidades não for um número inteiro ou
        não for positivo. Nesse caso, a quantidade fica como estava.
        """
        if not isinstance(unidades, int):
            raise ValueError("As unidades a adicionar têm de ser um número inteiro.")
        if unidades <= 0:
            raise ValueError("As unidades a adicionar têm de ser 1 ou mais.")
        self.quantidade = self.quantidade + unidades

    def retirar(self, unidades):
        """Retira unidades ao item.

        Recebe: unidades, um número inteiro positivo (1 ou mais).
        Devolve: nada (None).
        Falha: lança ValueError se unidades não for um número inteiro, se
        não for positivo, ou se não houver unidades suficientes. Esta última
        regra é verificada pelo setter da quantidade, que recusa qualquer
        valor negativo. Em todos os casos de falha, a quantidade fica como
        estava.
        """
        if not isinstance(unidades, int):
            raise ValueError("As unidades a retirar têm de ser um número inteiro.")
        if unidades <= 0:
            raise ValueError("As unidades a retirar têm de ser 1 ou mais.")
        # A falta de unidades é recusada pelo setter: o resultado seria negativo.
        self.quantidade = self.quantidade - unidades


flecha = Item("A01", "Flecha", 6)
tocha = Item("A02", "Tocha", 2)

flecha.retirar(2)
print("Depois de retirar 2:", flecha.quantidade)

try:
    flecha.retirar(9)
except ValueError as erro:
    print("Retirar 9 recusado:", erro)

try:
    flecha.retirar(0)
except ValueError as erro:
    print("Retirar 0 recusado:", erro)

try:
    flecha.retirar(-3)
except ValueError as erro:
    print("Retirar -3 recusado:", erro)

print("Flechas no fim:", flecha.quantidade)
print("Tochas no fim:", tocha.quantidade)

flecha.retirar(4)
print("Flechas depois de retirar 4:", flecha.quantidade)
```

Em cima está a classe final: o construtor, a propriedade e os métodos `adicionar` e `retirar`, cada um com o seu contrato. Por baixo estão os dois itens e os pedidos.

## Se alguma coisa falhar

As verificações de sempre: guardaste antes de executar, estás a executar o `item.py` da pasta `tema-03`, e a última experiência está desfeita. Se te perderes, copia o ficheiro da paragem 4 e recomeça na fase 5, ou compara o teu com o da paragem 7. Os erros da propriedade estão também nos [erros frequentes do guia](../03-encapsulamento-contratos.md#erros-frequentes).

### Aparece `IndentationError`, `TabError` ou `SyntaxError`

É um erro de escrita: o programa nem começa. Dentro da classe, os `def` e os decoradores levam quatro espaços, as linhas de dentro de um método oito, e as de dentro de um `if` doze. Fora da classe, as de dentro de um `try` ou de um `except` levam quatro. Se a mensagem for `expected ':'`, faltam os dois pontos no fim de uma linha `def`, `if`, `try` ou `except`. Se for `TabError`, uma linha tem uma tabulação no lugar dos espaços.

### Aparece `AttributeError: 'Item' object has no attribute 'adicionar'` ou `'retirar'`

O `def` ficou encostado à margem, fora da classe, e o Python aceitou-o como uma função solta. Dá ao `def` quatro espaços e às linhas de dentro oito, como no setter.

### Aparece `AttributeError: 'Item' object has no attribute '_quantidade'`

Na fase 3, falta uma das três mudanças do passo 1: o construtor, o get e o set usam os três o `_quantidade`. A partir da fase 5, a última linha do setter não guarda em `self._quantidade`, ou há um engano no nome, como `self._quantiade`. O Python 3.14 pode sugerir `Did you mean: 'quantidade'?`. Não sigas a sugestão: tirar o sublinhado leva a outro erro.

### Aparece `AttributeError: property 'quantidade' of 'Item' object has no setter`

A propriedade não tem setter, porque o segundo método tem outro nome, como `def guardar_quantidade(self, valor):`. Os dois métodos da propriedade chamam-se `quantidade`. Nas versões mais antigas, a mensagem é `can't set attribute`.

### No passo 3 da fase 4, o programa não para

O `except` ainda diz `ValueError`, ou o ficheiro ficou por guardar.

## Desafios

Faz os dois num ficheiro novo, `desafios.py`, que começa por uma cópia do `item.py` da paragem 7.

1. O tamanho de uma pilha. No jogo, um espaço do inventário leva, no máximo, 64 flechas, e aqui cada item ocupa um só espaço. A regra nova: a quantidade de um item não pode passar de 64. Pode ser 64, mas não 65. Só podes mudar a classe num sítio. Confirma com quatro casos, cada um no seu `try`:

   - criar um item com 70 unidades;
   - a uma flecha com 6, adicionar 59;
   - à mesma flecha, adicionar 58;
   - acertar a quantidade dela para 65.

   Pista: segue, no `adicionar`, o caminho do valor novo até ao sítio onde é guardado.

2. Perguntar se acabou. Acrescenta à classe um método `acabou()`, que devolve `True` se a quantidade for zero e `False` se não for. Escreve primeiro o contrato na docstring, com as quatro partes. Depois testa-o com um item, antes e depois de lhe retirares todas as unidades. Pista: pensa se este método precisa de verificar algum valor, ou se só consulta.

## Antes de terminares

- [ ] O `item.py` da pasta `tema-03` está igual ao da paragem 7 e mostra as sete linhas do início do laboratório.
- [ ] Sabes ler uma mensagem de erro de baixo para cima e dizer onde o erro aparece e onde está a causa.
- [ ] Sabes dizer porque é que o setter guarda em `_quantidade` e o construtor escreve em `quantidade`.
- [ ] Consegues explicar porque é que o item verifica cada pedido antes de mexer na quantidade, e o que fica igual quando recusa.
- [ ] Entregaste a pasta `tema-03`, pelo meio que o professor indicar.

![Rodapé](../../imagens/rodape.png)
