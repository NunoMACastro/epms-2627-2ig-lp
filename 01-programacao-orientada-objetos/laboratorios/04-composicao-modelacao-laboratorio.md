![Cabeçalho](../../imagens/cabecalho.png)

# Laboratório: Composição e modelação

## O que vais construir

Partes da classe `Item` do tema 03 e escreves a classe `Inventario`, que cria os itens, os guarda e lhes passa os pedidos, sem deixar repetir um código. No fim, provocas uma recusa que atravessa vários métodos e lês o caminho que ela fez.

Acabado, o programa `inventario.py` mostra:

```text
Registo de A01 recusado: Já existe um item com o código A01.
Registo de A03 recusado: A quantidade não pode ser negativa.
Consulta de A03 recusada: Não existe nenhum item com o código A03.
A01 depois de retirar 2: 4
Retirar 9 de A01 recusado: A quantidade não pode ser negativa.
Retirar de A07 recusado: Não existe nenhum item com o código A07.
A01 no fim: 4
A02 no fim: 2
```

1. [Fase 1: Uma lista para guardar os itens](#fase-1-uma-lista-para-guardar-os-itens)
2. [Fase 2: O inventário cria os itens e encontra-os pelo código](#fase-2-o-inventário-cria-os-itens-e-encontra-os-pelo-código)
3. [Fase 3: O inventário passa os pedidos aos itens](#fase-3-o-inventário-passa-os-pedidos-aos-itens)
4. [Fase 4: O caminho de uma recusa](#fase-4-o-caminho-de-uma-recusa)

## O que precisas

- O Python 3.10 ou mais recente, e o editor das aulas. Nas versões mais antigas, algumas mensagens de erro mudam.

## Preparar o projeto

1. Cria uma pasta `tema-04`, com um ficheiro `inventario.py`. Copia para lá a classe `Item` do fim do tema 03, nesta versão, com as docstrings mais curtas. Assim, os números das linhas nas mensagens de erro são os do laboratório:

   ```python
   # inventario.py: as classes Item e Inventario, do laboratório do tema 04.

   class Item:
       """Um item do inventário do jogo: código, nome e uma quantidade sempre válida.

       É a classe final do guia 03, com as docstrings encurtadas.
       """

       def __init__(self, codigo, nome, quantidade):
           """Cria o item. A quantidade inicial passa pelo setter."""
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
           """Acrescenta unidades (inteiro, 1 ou mais); senão, lança ValueError."""
           if not isinstance(unidades, int):
               raise ValueError("As unidades a adicionar têm de ser um número inteiro.")
           if unidades <= 0:
               raise ValueError("As unidades a adicionar têm de ser 1 ou mais.")
           self.quantidade = self.quantidade + unidades

       def retirar(self, unidades):
           """Retira unidades (inteiro, 1 ou mais, até ao que existe); senão, lança ValueError."""
           if not isinstance(unidades, int):
               raise ValueError("As unidades a retirar têm de ser um número inteiro.")
           if unidades <= 0:
               raise ValueError("As unidades a retirar têm de ser 1 ou mais.")
           # A falta de unidades é recusada pelo setter: o resultado seria negativo.
           self.quantidade = self.quantidade - unidades
   ```

   Todas as escritas na quantidade passam pelo setter, o segundo `def quantidade`, e é ele que recusa um valor negativo. Rever: [A propriedade `quantidade`](../03-encapsulamento-contratos.md#a-propriedade-quantidade).

   Guarda e executa. O que deves ver: nada, porque nenhuma linha cria um item.

## Fase 1: Uma lista para guardar os itens

Escreves a classe `Inventario` só com o construtor, que dá a cada inventário uma lista vazia. Rever: [Uma lista para guardar os itens](../04-composicao-modelacao.md#uma-lista-para-guardar-os-itens).

1. Depois da classe `Item`, deixa duas linhas em branco e escreve a classe `Inventario`, à mão, sem copiares:

   ```python partial
   class Inventario:
       """O inventário do jogador: cria, guarda e controla os seus itens."""

       def __init__(self):
           """Cria um inventário vazio, ainda sem itens."""
           self._itens = []
   ```

2. Deixa duas linhas em branco e escreve, encostadas à margem, estas duas linhas:

   ```python partial
   inventario = Inventario()
   print(inventario._itens)
   ```

   Guarda e executa. O que deves ver:

   ```text
   []
   ```

   É a lista vazia que o construtor criou. Cada `Inventario()` cria a sua: dois inventários não partilham a lista. Aqui espreitas uma lista interna só para testar o construtor. Se aparecer outra coisa, vê [Se alguma coisa falhar](#se-alguma-coisa-falhar).

3. Apaga a linha do `print` e deixa ficar `inventario = Inventario()`.

### Paragem 1

O ficheiro tem as duas classes e, no fim, a linha que cria o inventário. Quando o executas, não aparece nada.

## Fase 2: O inventário cria os itens e encontra-os pelo código

Acrescentas o `_procurar`, que encontra um item pelo código, e o `registar`, que cria um item novo sem repetir um código. Rever: [O inventário cria os itens e encontra-os pelo código](../04-composicao-modelacao.md#o-inventário-cria-os-itens-e-encontra-os-pelo-código).

1. Dentro da classe `Inventario`, a seguir ao construtor, deixa uma linha em branco e escreve o método `_procurar`:

   ```python partial
       def _procurar(self, codigo):
           """Método interno: devolve o item com este código.

           Falha: lança ValueError se não houver nenhum item com este código.
           """
           for item in self._itens:
               if item.codigo == codigo:
                   return item
           raise ValueError("Não existe nenhum item com o código " + codigo + ".")
   ```

   O `raise` fica alinhado com o `for`, e não com o `if`. Assim, só se chega a ele depois de o ciclo ver todos os itens.

2. A seguir ao `_procurar`, deixa outra linha em branco e escreve o método `registar`:

   ```python partial
       def registar(self, codigo, nome, quantidade):
           """Cria um item novo e guarda-o no inventário.

           Recebe: o código, o nome e a quantidade inicial do item.
           Devolve: nada (None).
           Falha: lança ValueError se já existir um item com este código, ou
           se a quantidade inicial for inválida (quem a recusa é o setter do
           item). Em qualquer falha, o inventário fica como estava.
           """
           for item in self._itens:
               if item.codigo == codigo:
                   raise ValueError("Já existe um item com o código " + codigo + ".")
           novo = Item(codigo, nome, quantidade)
           self._itens.append(novo)
   ```

   A ordem conta: o método verifica o código, depois cria o item e só no fim o junta à lista. Assim, quando recusa, a lista fica como estava.

3. No fim do ficheiro, acrescenta estas linhas, que registam dois itens e espreitam o resultado:

   ```python partial
   inventario.registar("A01", "Flecha", 6)
   inventario.registar("A02", "Tocha", 2)
   print(len(inventario._itens))
   print(inventario._procurar("A02").nome)
   ```

   Antes de executares, prevê as duas linhas que vão aparecer. Depois guarda e executa. O que deves ver:

   ```text
   2
   Tocha
   ```

   Há dois itens na lista, criados pelo inventário. A segunda linha lê-se da esquerda para a direita: `_procurar("A02")` devolve o item A02, e `.nome` dá o nome dele.

4. Provoca agora a recusa de um código repetido. No fim do ficheiro, fora de qualquer `try`, acrescenta:

   ```python partial
   inventario.registar("A01", "Osso", 3)
   ```

   Guarda e executa. Depois das duas linhas de antes, o programa para com esta mensagem:

   ```text
   Traceback (most recent call last):
     File ".../inventario.py", line 85, in <module>
       inventario.registar("A01", "Osso", 3)
       ~~~~~~~~~~~~~~~~~~~^^^^^^^^^^^^^^^^^^
     File ".../inventario.py", line 75, in registar
       raise ValueError("Já existe um item com o código " + codigo + ".")
   ValueError: Já existe um item com o código A01.
   ```

   A linha `File` de cima acaba em `in <module>`, que é o programa principal. A de baixo acaba em `in registar` e mostra o `raise`. Quem recusou foi o inventário, o único que conhece todos os códigos. Se tiveres uma linha em branco a mais ou a menos, os números mudam.

5. Troca a linha do osso por esta, com uma quantidade impossível:

   ```python partial
   inventario.registar("A03", "Pão", -5)
   ```

   Guarda e executa. A última linha da mensagem é agora `ValueError: A quantidade não pode ser negativa.`. O código estava livre, e quem recusou foi o setter do item, quando o `registar` o tentava criar. O `append` já não correu, e a lista continua com dois itens.

6. Apaga as três linhas de teste: os dois `print` e o registo do pão. Ficam a criação do inventário e os dois primeiros registos.

### Paragem 2

O programa regista a flecha e a tocha e não mostra nada.

## Fase 3: O inventário passa os pedidos aos itens

Acrescentas o `quantidade_de` e o `retirar`, que encontram o item com o `_procurar` e lhe passam o pedido. Rever: [O inventário passa os pedidos aos itens](../04-composicao-modelacao.md#o-inventário-passa-os-pedidos-aos-itens) e [Exemplo guiado: oito pedidos ao inventário](../04-composicao-modelacao.md#exemplo-guiado-oito-pedidos-ao-inventário).

1. Dentro da classe `Inventario`, a seguir ao `registar`, escreve os dois métodos, com uma linha em branco antes de cada `def`:

   ```python partial
       def quantidade_de(self, codigo):
           """Devolve a quantidade do item com este código, sem a alterar.

           Falha: lança ValueError se não houver nenhum item com este código.
           """
           item = self._procurar(codigo)
           return item.quantidade

       def retirar(self, codigo, unidades):
           """Passa um pedido de retirada ao item com este código.

           Recebe: o código do item e as unidades a retirar.
           Devolve: nada (None).
           Falha: lança ValueError se não houver nenhum item com este código,
           ou se o próprio item recusar o pedido. Em qualquer falha, nenhuma
           quantidade muda.
           """
           item = self._procurar(codigo)
           item.retirar(unidades)
   ```

   Na última linha, o `retirar` é o do item, e não o do inventário, porque antes do ponto está um item. O inventário não verifica se as unidades são 1 ou mais: essa regra está no item, e só se escreve uma vez.

2. O programa principal vai fazer oito pedidos ao inventário. Segue-os de cabeça, com os métodos que tens. As quatro primeiras linhas do traço estão feitas:

   | Pedido | Quem responde | Resposta | Itens no inventário depois |
   | --- | --- | --- | --- |
   | `registar("A01", "Flecha", 6)` | O inventário e o setter | Aceite | A01 com 6 |
   | `registar("A02", "Tocha", 2)` | O inventário e o setter | Aceite | A01 com 6, A02 com 2 |
   | `registar("A01", "Osso", 3)` | O inventário: o A01 já existe | Recusado | A01 com 6, A02 com 2 |
   | `registar("A03", "Pão", -5)` | O setter: -5 é negativo | Recusado | A01 com 6, A02 com 2 |
   | `quantidade_de("A03")` | ? | ? | ? |
   | `retirar("A01", 2)` | ? | ? | ? |
   | `retirar("A01", 9)` | ? | ? | ? |
   | `retirar("A07", 1)` | ? | ? | ? |

3. Escreve o programa principal, no lugar de todas as linhas que estão por baixo das duas classes. Cada pedido que vai ser recusado fica no seu `try`:

   ```python partial
   inventario = Inventario()
   inventario.registar("A01", "Flecha", 6)
   inventario.registar("A02", "Tocha", 2)

   try:
       inventario.registar("A01", "Osso", 3)
   except ValueError as erro:
       print("Registo de A01 recusado:", erro)

   try:
       inventario.registar("A03", "Pão", -5)
   except ValueError as erro:
       print("Registo de A03 recusado:", erro)

   try:
       print(inventario.quantidade_de("A03"))
   except ValueError as erro:
       print("Consulta de A03 recusada:", erro)

   inventario.retirar("A01", 2)
   print("A01 depois de retirar 2:", inventario.quantidade_de("A01"))

   try:
       inventario.retirar("A01", 9)
   except ValueError as erro:
       print("Retirar 9 de A01 recusado:", erro)

   try:
       inventario.retirar("A07", 1)
   except ValueError as erro:
       print("Retirar de A07 recusado:", erro)

   print("A01 no fim:", inventario.quantidade_de("A01"))
   print("A02 no fim:", inventario.quantidade_de("A02"))
   ```

   Guarda e executa. O que deves ver:

   ```text
   Registo de A01 recusado: Já existe um item com o código A01.
   Registo de A03 recusado: A quantidade não pode ser negativa.
   Consulta de A03 recusada: Não existe nenhum item com o código A03.
   A01 depois de retirar 2: 4
   Retirar 9 de A01 recusado: A quantidade não pode ser negativa.
   Retirar de A07 recusado: Não existe nenhum item com o código A07.
   A01 no fim: 4
   A02 no fim: 2
   ```

   Confere com o que previste. A consulta do A03 falha, porque o pão recusado nunca chegou à lista. O pedido de 9 é recusado pelo setter do item, porque 4 - 9 dá -5, e o do A07 pelo inventário. Pela mensagem, descobres sempre quem recusou. Se aparecer outra coisa, vê [Se alguma coisa falhar](#se-alguma-coisa-falhar).

### Paragem 3

O programa mostra as oito linhas do passo 3. O `inventario.py` completo, para conferires o teu:

```python
# inventario.py: as classes Item e Inventario, do laboratório do tema 04.

class Item:
    """Um item do inventário do jogo: código, nome e uma quantidade sempre válida.

    É a classe final do guia 03, com as docstrings encurtadas.
    """

    def __init__(self, codigo, nome, quantidade):
        """Cria o item. A quantidade inicial passa pelo setter."""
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
        """Acrescenta unidades (inteiro, 1 ou mais); senão, lança ValueError."""
        if not isinstance(unidades, int):
            raise ValueError("As unidades a adicionar têm de ser um número inteiro.")
        if unidades <= 0:
            raise ValueError("As unidades a adicionar têm de ser 1 ou mais.")
        self.quantidade = self.quantidade + unidades

    def retirar(self, unidades):
        """Retira unidades (inteiro, 1 ou mais, até ao que existe); senão, lança ValueError."""
        if not isinstance(unidades, int):
            raise ValueError("As unidades a retirar têm de ser um número inteiro.")
        if unidades <= 0:
            raise ValueError("As unidades a retirar têm de ser 1 ou mais.")
        # A falta de unidades é recusada pelo setter: o resultado seria negativo.
        self.quantidade = self.quantidade - unidades


class Inventario:
    """O inventário do jogador: cria, guarda e controla os seus itens."""

    def __init__(self):
        """Cria um inventário vazio, ainda sem itens."""
        self._itens = []

    def _procurar(self, codigo):
        """Método interno: devolve o item com este código.

        Falha: lança ValueError se não houver nenhum item com este código.
        """
        for item in self._itens:
            if item.codigo == codigo:
                return item
        raise ValueError("Não existe nenhum item com o código " + codigo + ".")

    def registar(self, codigo, nome, quantidade):
        """Cria um item novo e guarda-o no inventário.

        Recebe: o código, o nome e a quantidade inicial do item.
        Devolve: nada (None).
        Falha: lança ValueError se já existir um item com este código, ou
        se a quantidade inicial for inválida (quem a recusa é o setter do
        item). Em qualquer falha, o inventário fica como estava.
        """
        for item in self._itens:
            if item.codigo == codigo:
                raise ValueError("Já existe um item com o código " + codigo + ".")
        novo = Item(codigo, nome, quantidade)
        self._itens.append(novo)

    def quantidade_de(self, codigo):
        """Devolve a quantidade do item com este código, sem a alterar.

        Falha: lança ValueError se não houver nenhum item com este código.
        """
        item = self._procurar(codigo)
        return item.quantidade

    def retirar(self, codigo, unidades):
        """Passa um pedido de retirada ao item com este código.

        Recebe: o código do item e as unidades a retirar.
        Devolve: nada (None).
        Falha: lança ValueError se não houver nenhum item com este código,
        ou se o próprio item recusar o pedido. Em qualquer falha, nenhuma
        quantidade muda.
        """
        item = self._procurar(codigo)
        item.retirar(unidades)


inventario = Inventario()
inventario.registar("A01", "Flecha", 6)
inventario.registar("A02", "Tocha", 2)

try:
    inventario.registar("A01", "Osso", 3)
except ValueError as erro:
    print("Registo de A01 recusado:", erro)

try:
    inventario.registar("A03", "Pão", -5)
except ValueError as erro:
    print("Registo de A03 recusado:", erro)

try:
    print(inventario.quantidade_de("A03"))
except ValueError as erro:
    print("Consulta de A03 recusada:", erro)

inventario.retirar("A01", 2)
print("A01 depois de retirar 2:", inventario.quantidade_de("A01"))

try:
    inventario.retirar("A01", 9)
except ValueError as erro:
    print("Retirar 9 de A01 recusado:", erro)

try:
    inventario.retirar("A07", 1)
except ValueError as erro:
    print("Retirar de A07 recusado:", erro)

print("A01 no fim:", inventario.quantidade_de("A01"))
print("A02 no fim:", inventario.quantidade_de("A02"))
```

Em cima estão as duas classes: o `Item` protege a quantidade de cada item, e o `Inventario` guarda os itens e encontra-os pelo código. Em baixo, o programa principal fala sempre com o inventário, pelos códigos, e nunca escreve `Item(...)`.

## Fase 4: O caminho de uma recusa

Fazes outra vez o pedido de retirar 9 flechas, agora fora de um `try`, e lês no traceback a cadeia de chamadas. Rever: [O caminho de uma recusa](../04-composicao-modelacao.md#o-caminho-de-uma-recusa).

1. Logo a seguir à última linha do ficheiro, fora de qualquer `try`, acrescenta:

   ```python partial
   inventario.retirar("A01", 9)
   ```

   Antes de executares, prevê: por que métodos passa este pedido até ao erro, do primeiro ao último? Depois guarda e executa. As oito linhas aparecem como antes, e o programa para com esta mensagem:

   ```text
   Traceback (most recent call last):
     File ".../inventario.py", line 134, in <module>
       inventario.retirar("A01", 9)
       ~~~~~~~~~~~~~~~~~~^^^^^^^^^^
     File ".../inventario.py", line 97, in retirar
       item.retirar(unidades)
       ~~~~~~~~~~~~^^^^^^^^^^
     File ".../inventario.py", line 44, in retirar
       self.quantidade = self.quantidade - unidades
       ^^^^^^^^^^^^^^^
     File ".../inventario.py", line 26, in quantidade
       raise ValueError("A quantidade não pode ser negativa.")
   ValueError: A quantidade não pode ser negativa.
   ```

   O pedido passou pelo `retirar` do inventário, pelo `_procurar`, pelo `retirar` do item, pelo getter, que leu o 4, e pelo setter. Mas o `_procurar` e o getter não estão na mensagem, porque já tinham acabado quando o setter recusou. No traceback só ficam o sítio onde a exceção nasceu e os que estavam parados à espera dele.

2. Lê a mensagem de baixo para cima e encontra os dois `retirar`. Têm o mesmo nome, e é o código por baixo de cada linha `File` que os distingue. O do item escreve em `self.quantidade`, e o do inventário tem `item.retirar(unidades)`.

3. Apaga a linha que acrescentaste nesta fase, guarda e executa.

### Paragem 4

O ficheiro voltou a ser o da paragem 3. O `retirar` do inventário não tem um `try` de propósito: o item decide se o pedido é válido, e o programa principal decide o que fazer com a recusa.

## Se alguma coisa falhar

1. Guardaste o ficheiro antes de executar? Se o programa mostra o mesmo de antes, apesar de teres mudado o código, quase sempre é isto.
2. Estás a executar o `inventario.py` da pasta `tema-04`, e o ficheiro inteiro?
3. Apagaste as linhas de teste da fase anterior? Se te perderes nas fases 1 ou 2, recomeça com a classe `Item` de [Preparar o projeto](#preparar-o-projeto). Nas fases 3 e 4, copia o ficheiro da [paragem 3](#paragem-3).
4. Apareceu uma mensagem de erro? Lê primeiro a última linha, que diz o tipo de erro e a razão, e procura-a aqui em baixo.

### Aparece `IndentationError`, `TabError` ou `SyntaxError`

É um erro de escrita, e o Python recusa o ficheiro antes de correr qualquer linha. Compara a linha que a mensagem mostra, e a de cima, com as do laboratório. Na classe `Inventario`, os `def` levam quatro espaços e as linhas de dentro de um método levam oito. Dentro do `for`, o `if` leva doze, e o que está dentro do `if` leva dezasseis.

### Aparece `NameError: name 'Inventario' is not defined`, ou não aparece nada

As linhas que vêm depois das classes ficaram com espaços à frente. Com quatro, ficam dentro da classe, que o Python ainda não acabou de ler. Com oito, ficam dentro do construtor e nunca correm. Encosta-as à margem.

### Aparece `TypeError: Inventario.__init__() takes 0 positional arguments but 1 was given`

Falta o `self` entre os parênteses do `def __init__`. O Python entrega sempre ao construtor o inventário novo.

### Aparece `NameError: name 'Item' is not defined`

A classe `Item` falta no ficheiro, ou ficou com outro nome. Copia-a de [Preparar o projeto](#preparar-o-projeto).

### Aparece `NameError: name '_procurar' is not defined`

Falta o `self.` à frente, num dos métodos da fase 3. Escreve `item = self._procurar(codigo)`.

### Aparece `AttributeError: 'Inventario' object has no attribute '_itens'`

O nome da lista está escrito de duas maneiras, como `_item` no construtor e `_itens` noutro sítio. Se estiver bem escrito, vê se o construtor é `def __init__(self):`, com dois sublinhados de cada lado, e se a linha de dentro tem o `self.`.

### Aparece `AttributeError: 'Inventario' object has no attribute 'registar'`, ou com `'retirar'`

O `def` desse método está encostado à margem, fora da classe. Dá-lhe quatro espaços, e oito às linhas de dentro.

### Aparece `TypeError: can only concatenate str (not "int") to str`

Num pedido, o código ficou escrito como número, como `quantidade_de(7)`. Põe-no entre aspas.

### Aparece `ValueError: Não existe nenhum item com o código A02.`, com a tocha registada

O `raise` de `_procurar` ficou dentro do ciclo. Alinha-o com o `for`. Se na fase 2 apareceu `0` em vez de `2`, o problema está no `registar`: as duas últimas linhas ficaram dentro do `for`, ou falta a do `append`.

### O programa não para, mas uma linha sai diferente

Fica-te pela primeira linha diferente, porque costuma arrastar as seguintes. Vê que método responde a esse pedido e compara-o, linha a linha, com o da [paragem 3](#paragem-3).

## Desafios

Copia o `inventario.py` da paragem 3 para um ficheiro `desafios.py` e faz lá os quatro desafios, um a seguir ao outro.

1. Adicionar unidades a um item. Escreve no `Inventario` o método `adicionar(codigo, unidades)`, com a sua docstring. Passa o pedido ao item, e não devolve nada.

   - Escreve três pedidos, cada um no seu `try`: um aceite, um recusado pelo inventário e um recusado pelo item.
   - No fim, mostra a quantidade dos itens que usaste.

2. O total de unidades. Escreve o método `total_unidades()`, que devolve a soma das quantidades de todos os itens.

   - Mostra o total do teu inventário e, antes de executares, calcula-o de cabeça.
   - Cria depois um inventário vazio e mostra o total dele.
   - Rever: [O acumulador do método `nomes`](../04-composicao-modelacao.md#o-acumulador-do-método-nomes).

3. Os itens esgotados. Escreve o método `esgotados()`, que devolve uma lista com os códigos dos itens que têm quantidade 0. Experimenta-o com o inventário como está, e outra vez depois de retirares todas as unidades de um dos itens.

4. A descrição com as operações novas. Num comentário no fim do ficheiro, escreve de novo a descrição da classe `Inventario`, com os métodos que acrescentaste. A descrição da relação entre as duas classes mudou? Porquê?

## Antes de terminares

- [ ] O `inventario.py` está igual ao da paragem 3 e mostra as oito linhas.
- [ ] Sabes dizer quem recusa cada um dos pedidos da fase 3.
- [ ] Sabes dizer porque é que é o inventário, e não o item, que garante que não há dois códigos iguais.
- [ ] Entregaste a pasta `tema-04`, pelo meio que o professor indicar.

![Rodapé](../../imagens/rodape.png)
