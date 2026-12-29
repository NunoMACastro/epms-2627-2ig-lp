![Cabeçalho](../../imagens/cabecalho.png)

# Laboratório: Síntese

## O que vais construir

Completas a retirada num inventário em que cada item conta também as unidades já gastas: as maçãs que se comeram e as poções que se beberam. Antes do código, descreves o modelo e escreves o plano. Depois, confirmas o resultado com ensaios, explicas a correção e conversas com o professor.

1. [Fase 1: Um programa que corre e não faz o que devia](#fase-1-um-programa-que-corre-e-não-faz-o-que-devia)
2. [Fase 2: O modelo antes de mexer no código](#fase-2-o-modelo-antes-de-mexer-no-código)
3. [Fase 3: O plano da retirada](#fase-3-o-plano-da-retirada)
4. [Fase 4: Os dois métodos, e a sequência do programa](#fase-4-os-dois-métodos-e-a-sequência-do-programa)
5. [Fase 5: Outros casos, cada um num ensaio](#fase-5-outros-casos-cada-um-num-ensaio)
6. [Fase 6: Explicar a correção](#fase-6-explicar-a-correção)

## O que precisas

- O Python 3.10 ou mais recente, e o editor das aulas. Nas versões mais antigas, algumas mensagens de erro mudam.

## Preparar o projeto

O programa inicial copia-se em três partes. As duas primeiras são classes, e ao executá-las não aparece nada.

1. Cria uma pasta `tema-06`, com um ficheiro `inventario.py`, e copia para lá a classe `Item`:

   ```python
   # inventario.py: o inventário do jogador, com as unidades gastas de cada item.

   class Item:
       """Um item do jogo: código, nome, uma quantidade sempre válida e as gastas.

       As gastas contam as unidades que já saíram em retiradas aceites. São uma
       propriedade só com getter: de fora leem-se, mas não se escrevem.
       """

       def __init__(self, codigo, nome, quantidade):
           """Cria o item, ainda sem gastas. A quantidade inicial passa pelo setter."""
           self.codigo = codigo
           self.nome = nome
           self.quantidade = quantidade
           self._gastas = 0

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

       @property
       def gastas(self):
           """Getter: devolve quantas unidades já se gastaram. Não há setter."""
           return self._gastas

       def adicionar(self, unidades):
           """Acrescenta unidades (inteiro, 1 ou mais); senão, lança ValueError.

           As gastas não mudam.
           """
           if not isinstance(unidades, int):
               raise ValueError("As unidades a adicionar têm de ser um número inteiro.")
           if unidades <= 0:
               raise ValueError("As unidades a adicionar têm de ser 1 ou mais.")
           self.quantidade = self.quantidade + unidades

       def retirar(self, unidades):
           """Retira unidades ao item e conta-as nas gastas.

           Recebe: unidades, um número inteiro, 1 ou mais.
           Devolve: nada (None).
           Falha: lança ValueError se unidades não for um número inteiro, se for
           menor do que 1, ou se não houver unidades que cheguem. Em qualquer
           falha, a quantidade e as gastas ficam como estavam.
           """
           # Por completar: o item decide se o pedido é possível e muda os seus dados.
           pass
   ```

   A propriedade `gastas` é nova. Tem getter e não tem setter: de fora lê-se, com `item.gastas`, mas não se escreve. Assim, só os métodos do item a mudam. E o `retirar` ainda só tem um comentário e o `pass`, no sítio do código que falta.

2. Deixa duas linhas em branco e copia a classe `Inventario`, com a linha `class` encostada à margem. O `retirar` dela também está por completar:

   ```python
   class Inventario:
       """O inventário do jogador: cria, guarda e controla os seus itens."""

       def __init__(self):
           """Cria um inventário vazio, ainda sem itens."""
           self._itens = []

       def _procurar(self, codigo):
           """Método interno: devolve o item com este código, ou lança ValueError."""
           for item in self._itens:
               if item.codigo == codigo:
                   return item
           raise ValueError("Não existe nenhum item com o código " + codigo + ".")

       def registar(self, codigo, nome, quantidade):
           """Cria um item novo e guarda-o; lança ValueError se o código já existir."""
           for item in self._itens:
               if item.codigo == codigo:
                   raise ValueError("Já existe um item com o código " + codigo + ".")
           novo = Item(codigo, nome, quantidade)
           self._itens.append(novo)

       def quantidade_de(self, codigo):
           """Devolve a quantidade do item com este código, ou lança ValueError."""
           item = self._procurar(codigo)
           return item.quantidade

       def gastas_de(self, codigo):
           """Devolve as gastas do item com este código, ou lança ValueError."""
           item = self._procurar(codigo)
           return item.gastas

       def retirar(self, codigo, unidades):
           """Passa um pedido de retirada ao item com este código.

           Recebe: o código do item e as unidades a retirar.
           Devolve: nada (None).
           Falha: lança ValueError se não houver nenhum item com este código,
           ou se o próprio item recusar o pedido. Em qualquer falha, nenhum
           item muda.
           """
           # Por completar: o inventário encontra o item e passa-lhe o pedido.
           pass
   ```

   Guarda e executa. Se aparecer alguma mensagem, a cópia ficou com um engano: vê [Se alguma coisa falhar](#se-alguma-coisa-falhar).

3. Deixa outra vez duas linhas em branco e copia o programa principal. Guarda, mas ainda não executes:

   ```python partial
   inventario = Inventario()
   inventario.registar("A10", "Maçã", 8)
   inventario.registar("A11", "Poção", 3)

   print("Início")
   for codigo in ["A10", "A11"]:
       print(codigo + ": quantidade", inventario.quantidade_de(codigo), "e gastas", inventario.gastas_de(codigo))

   try:
       inventario.retirar("A10", 5)
       print("Retirar 5 de A10: aceite")
   except ValueError as erro:
       print("Retirar 5 de A10: recusado:", erro)

   try:
       inventario.retirar("A10", 4)
       print("Retirar 4 de A10: aceite")
   except ValueError as erro:
       print("Retirar 4 de A10: recusado:", erro)

   print("Fim")
   for codigo in ["A10", "A11"]:
       print(codigo + ": quantidade", inventario.quantidade_de(codigo), "e gastas", inventario.gastas_de(codigo))
   ```

4. Lê o programa por zonas, a começar pelo fim. O programa principal regista dois itens, mostra-os, faz dois pedidos a A10 e volta a mostrá-los. Depois procura, no `Inventario`, os métodos que ele chama, e só no fim sobe ao `Item`. Rever: [Um programa lê-se por zonas](../06-sintese.md#um-programa-lê-se-por-zonas).

## Fase 1: Um programa que corre e não faz o que devia

Executas o programa inicial e encontras nele um erro de lógica. Rever: [Um programa que corre e não faz o que devia](../06-sintese.md#um-programa-que-corre-e-não-faz-o-que-devia).

1. Antes de executares, prevê: o que diz o programa sobre os dois pedidos, e com quantas maçãs acaba A10? Depois executa. O que deves ver:

   ```text
   Início
   A10: quantidade 8 e gastas 0
   A11: quantidade 3 e gastas 0
   Retirar 5 de A10: aceite
   Retirar 4 de A10: aceite
   Fim
   A10: quantidade 8 e gastas 0
   A11: quantidade 3 e gastas 0
   ```

   Os dois `retirar` só têm o `pass`, que não faz nada nem lança nenhuma exceção. Por isso cada `try` chega ao fim, e o programa escreve "aceite" aos dois pedidos. O "aceite" não prova nada: a prova é a linha de A10 no fim, que continua com 8 e 0.

### Paragem 1

O programa corre até ao fim e diz "aceite" duas vezes.

## Fase 2: O modelo antes de mexer no código

Descreves por palavras as duas classes, a relação entre elas e o estado dos dois itens, antes de mexeres no código. Rever: [O modelo antes de mexer no código](../06-sintese.md#o-modelo-antes-de-mexer-no-código) e [O inventário descrito por palavras](../04-composicao-modelacao.md#o-inventário-descrito-por-palavras).

1. Na pasta `tema-06`, cria um ficheiro `modelo.md` e copia para lá este texto. É o modelo do inventário do tema 04, ainda sem as gastas:

   ```text
   Item
   - Cada item guarda o código, o nome e a quantidade, que é sempre um número
     inteiro não negativo.
   - Um item cria-se com o código, o nome e a quantidade inicial.
   - A um item pode pedir-se que adicione unidades ou que as retire.

   Inventario
   - Cada inventário guarda os seus itens, e nunca dois com o mesmo código.
   - Um inventário cria-se vazio.
   - A um inventário pode pedir-se que registe um item novo, que diga a
     quantidade de um item ou que lhe retire unidades.

   A relação
   - Um inventário tem itens, numa composição: é ele que os cria, e cada item só
     faz sentido como ficha do seu registo.
   ```

2. Completa-o com o que este programa tem a mais, no item e no inventário. Vê também se a relação muda, e corrige-a se mudar.

3. Por baixo, com o título `O estado no início`, escreve o estado de A10 e o de A11, numa frase para cada um, com o valor de cada dado.

### Paragem 2

Mostra ao professor o `modelo.md`, antes de leres o resto desta paragem. Se houver alguma coisa a corrigir, ele aponta-te uma linha ou faz-te uma pergunta, e tu corriges e voltas a mostrar. Nas paragens 3, 4 e 5 é igual.

As linhas que mudaram, e as que entraram:

```text
Item
- Cada item guarda o código, o nome, a quantidade, que é sempre um número
  inteiro não negativo, e as gastas, o total de unidades que já saíram em
  retiradas aceites.
- Um item cria-se com o código, o nome e a quantidade inicial, e começa com 0
  gastas.

Inventario
- A um inventário pode pedir-se que registe um item novo, que diga a
  quantidade ou as gastas de um item, ou que lhe retire unidades.

O estado no início
- O item A10 chama-se Maçã, tem 8 unidades e 0 gastas.
- O item A11 chama-se Poção, tem 3 unidades e 0 gastas.
```

A relação fica como estava, porque as gastas não mudam quem cria os itens nem quem os guarda.

Se escreveste `_gastas` ou `_quantidade`, troca-os por gastas e quantidade: a descrição mostra o que quem usa a classe vê. Se puseste numa classe o valor de um só item, como o 8 das maçãs, passa-o para o estado. O 0 das gastas fica, porque é igual para todos os itens acabados de criar.

## Fase 3: O plano da retirada

Escreves o plano dos dois métodos `retirar`, antes do código. Rever: [O plano da retirada](../06-sintese.md#o-plano-da-retirada).

1. O `retirar(unidades)` do item cumpre este contrato:

   | Pedido | O que acontece | Quantidade | Gastas |
   | --- | --- | --- | --- |
   | Um número inteiro, 1 ou mais, que não passa da quantidade | É aceite, sem mensagem | Fica com menos essas unidades | Ficam com mais essas unidades |
   | Não é um número inteiro | `ValueError`: "As unidades a retirar têm de ser um número inteiro." | Fica igual | Ficam iguais |
   | Um número inteiro menor do que 1 | `ValueError`: "As unidades a retirar têm de ser 1 ou mais." | Fica igual | Ficam iguais |
   | Passa da quantidade | `ValueError` do setter: "A quantidade não pode ser negativa." | Fica igual | Ficam iguais |

   Enquanto ninguém adiciona unidades, a quantidade e as gastas somam sempre a quantidade inicial. Em A10, a soma é sempre 8. É a regra da soma, que te vai servir para confirmar os resultados.

2. No `modelo.md`, escreve o plano do `retirar` do item, um passo por linha: o passo, dois pontos e o que já mudou no item se o pedido for recusado ali. Os dois primeiros estão feitos. Faltam dois, e a ordem deles é a decisão mais importante do laboratório:

   ```text
   Plano do retirar do item
   1. Verificar se as unidades são um número inteiro: nada mudou.
   2. Verificar se as unidades são 1 ou mais: nada mudou.
   3. ?
   4. ?
   ```

3. Escreve da mesma maneira o plano do `retirar` do inventário, que tem só dois passos.

### Paragem 3

Mostra ao professor os dois planos, antes de leres o resto desta paragem.

```text
Plano do retirar do item
1. Verificar se as unidades são um número inteiro: nada mudou.
2. Verificar se as unidades são 1 ou mais: nada mudou.
3. Escrever a nova quantidade pela propriedade: nada mudou, porque o setter
   recusa um valor negativo antes de o guardar.
4. Aumentar as gastas: aqui já não há recusa, porque o setter aceitou.

Plano do retirar do inventário
1. Encontrar o item com este código: nada mudou, porque o _procurar recusa um
   código que não existe.
2. Passar o pedido ao item: nada mudou no inventário. Se houver recusa, é do
   item.
```

A quantidade vem antes das gastas porque escrevê-la ainda é uma verificação. Pela ordem contrária, um pedido de mais unidades do que há aumentava as gastas, e só depois o setter o recusava. O `raise` não desfaz o que se fez antes dele, e a soma deixava de dar 8.

## Fase 4: Os dois métodos, e a sequência do programa

Passas os dois planos para Python e prevês o que o programa mostra, pedido a pedido. Rever: [Os dois métodos, e a sequência do programa](../06-sintese.md#os-dois-métodos-e-a-sequência-do-programa).

1. No `retirar` da classe `Inventario`, troca o comentário e o `pass` pelo código do teu plano. O `gastas_de`, logo acima, já encontra um item pelo código e pede-lhe uma coisa. O `retirar` do item recebe só as unidades.

2. No `retirar` da classe `Item`, faz o mesmo, pela ordem do teu plano. As duas verificações escrevem-se como as do `adicionar`, com as mensagens do contrato. A quantidade escreve-se pela propriedade, `self.quantidade`. As gastas escrevem-se no atributo interno, `self._gastas`, porque a propriedade não tem setter.

3. Antes de executares, prevê de cabeça a resposta a cada pedido e o estado dos dois itens depois dele. Cada linha começa onde a de cima acabou:

   | Momento | Resposta | A10: quantidade e gastas | A11: quantidade e gastas |
   | --- | --- | --- | --- |
   | Início | Não há pedido | 8 e 0 | 3 e 0 |
   | Depois de pedir 5 a A10 | ? | ? | ? |
   | Depois de pedir 4 a A10 | ? | ? | ? |

4. Guarda e executa. Compara o ecrã com a tua previsão, linha a linha, e confirma que A10 ainda soma 8. Se o ecrã e a previsão forem diferentes, descobre primeiro qual dos dois está errado.

### Paragem 4

Mostra ao professor o que o programa mostra, antes de leres o resto desta paragem. O que deves ver:

```text
Início
A10: quantidade 8 e gastas 0
A11: quantidade 3 e gastas 0
Retirar 5 de A10: aceite
Retirar 4 de A10: recusado: A quantidade não pode ser negativa.
Fim
A10: quantidade 3 e gastas 5
A11: quantidade 3 e gastas 0
```

O pedido de 4 foi recusado porque já só havia 3 maçãs. A10 soma 8, e A11 não foi tocado.

O `inventario.py` completo:

```python
# inventario.py: o inventário do jogador, com as unidades gastas de cada item.

class Item:
    """Um item do jogo: código, nome, uma quantidade sempre válida e as gastas.

    As gastas contam as unidades que já saíram em retiradas aceites. São uma
    propriedade só com getter: de fora leem-se, mas não se escrevem.
    """

    def __init__(self, codigo, nome, quantidade):
        """Cria o item, ainda sem gastas. A quantidade inicial passa pelo setter."""
        self.codigo = codigo
        self.nome = nome
        self.quantidade = quantidade
        self._gastas = 0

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

    @property
    def gastas(self):
        """Getter: devolve quantas unidades já se gastaram. Não há setter."""
        return self._gastas

    def adicionar(self, unidades):
        """Acrescenta unidades (inteiro, 1 ou mais); senão, lança ValueError.

        As gastas não mudam.
        """
        if not isinstance(unidades, int):
            raise ValueError("As unidades a adicionar têm de ser um número inteiro.")
        if unidades <= 0:
            raise ValueError("As unidades a adicionar têm de ser 1 ou mais.")
        self.quantidade = self.quantidade + unidades

    def retirar(self, unidades):
        """Retira unidades ao item e conta-as nas gastas.

        Recebe: unidades, um número inteiro, 1 ou mais.
        Devolve: nada (None).
        Falha: lança ValueError se unidades não for um número inteiro, se for
        menor do que 1, ou se não houver unidades que cheguem. Em qualquer
        falha, a quantidade e as gastas ficam como estavam.
        """
        if not isinstance(unidades, int):
            raise ValueError("As unidades a retirar têm de ser um número inteiro.")
        if unidades <= 0:
            raise ValueError("As unidades a retirar têm de ser 1 ou mais.")
        # O setter ainda pode recusar, e por isso as gastas só mudam depois dele.
        self.quantidade = self.quantidade - unidades
        self._gastas = self._gastas + unidades


class Inventario:
    """O inventário do jogador: cria, guarda e controla os seus itens."""

    def __init__(self):
        """Cria um inventário vazio, ainda sem itens."""
        self._itens = []

    def _procurar(self, codigo):
        """Método interno: devolve o item com este código, ou lança ValueError."""
        for item in self._itens:
            if item.codigo == codigo:
                return item
        raise ValueError("Não existe nenhum item com o código " + codigo + ".")

    def registar(self, codigo, nome, quantidade):
        """Cria um item novo e guarda-o; lança ValueError se o código já existir."""
        for item in self._itens:
            if item.codigo == codigo:
                raise ValueError("Já existe um item com o código " + codigo + ".")
        novo = Item(codigo, nome, quantidade)
        self._itens.append(novo)

    def quantidade_de(self, codigo):
        """Devolve a quantidade do item com este código, ou lança ValueError."""
        item = self._procurar(codigo)
        return item.quantidade

    def gastas_de(self, codigo):
        """Devolve as gastas do item com este código, ou lança ValueError."""
        item = self._procurar(codigo)
        return item.gastas

    def retirar(self, codigo, unidades):
        """Passa um pedido de retirada ao item com este código.

        Recebe: o código do item e as unidades a retirar.
        Devolve: nada (None).
        Falha: lança ValueError se não houver nenhum item com este código,
        ou se o próprio item recusar o pedido. Em qualquer falha, nenhum
        item muda.
        """
        item = self._procurar(codigo)
        item.retirar(unidades)


inventario = Inventario()
inventario.registar("A10", "Maçã", 8)
inventario.registar("A11", "Poção", 3)

print("Início")
for codigo in ["A10", "A11"]:
    print(codigo + ": quantidade", inventario.quantidade_de(codigo), "e gastas", inventario.gastas_de(codigo))

try:
    inventario.retirar("A10", 5)
    print("Retirar 5 de A10: aceite")
except ValueError as erro:
    print("Retirar 5 de A10: recusado:", erro)

try:
    inventario.retirar("A10", 4)
    print("Retirar 4 de A10: aceite")
except ValueError as erro:
    print("Retirar 4 de A10: recusado:", erro)

print("Fim")
for codigo in ["A10", "A11"]:
    print(codigo + ": quantidade", inventario.quantidade_de(codigo), "e gastas", inventario.gastas_de(codigo))
```

O `retirar` do inventário não tem nenhum `try`, de propósito. Quem fez o pedido é que decide o que fazer com a recusa. Se o inventário a apanhasse, ela não chegava ao programa principal, e ele escrevia "aceite" a um pedido recusado.

## Fase 5: Outros casos, cada um num ensaio

Experimentas os casos que o programa principal não experimenta, cada um numa execução à parte. Rever: [Outros casos, cada um num ensaio](../06-sintese.md#outros-casos-cada-um-num-ensaio).

1. Copia o `inventario.py` para um ficheiro `ensaios.py`. Deixa as duas classes e as três linhas que criam o inventário e registam os itens. Troca tudo o que vem depois por este bloco:

   ```python partial
   print("Antes")
   for codigo in ["A10", "A11"]:
       print(codigo + ": quantidade", inventario.quantidade_de(codigo), "e gastas", inventario.gastas_de(codigo))

   try:
       inventario.retirar("A11", 3)
       print("Pedido aceite")
   except ValueError as erro:
       print("Pedido recusado:", erro)

   print("Depois")
   for codigo in ["A10", "A11"]:
       print(codigo + ": quantidade", inventario.quantidade_de(codigo), "e gastas", inventario.gastas_de(codigo))
   ```

2. Faz os quatro ensaios, um de cada vez. Em cada um, troca só a linha do pedido e executa o ficheiro inteiro:

   - `inventario.retirar("A11", 3)`
   - `inventario.retirar("A11", 0)`
   - `inventario.retirar("A11", 1.5)`
   - `inventario.retirar("A12", 1)`

   Antes de cada um, prevê se o pedido é aceite, quem o recusa e como ficam os dois itens. Lê também as linhas de A10: um pedido a A11 não pode mudá-lo, e só elas o confirmam.

3. Faz agora três pedidos seguidos no mesmo ensaio. Copia o bloco do `try` e do `except` e cola a cópia duas vezes, logo a seguir a ele. Pede a A11, por esta ordem, 2 unidades, 1 e outra vez 1. Executa, e confirma a regra da soma em A11.

### Paragem 5

Mostra ao professor o ensaio dos três pedidos seguidos e um dos quatro primeiros, à escolha dele, que voltas a executar. Só depois lê o resto desta paragem.

| Pedido | Aceite ou recusado, e quem recusa | Mensagem | A10 depois | A11 depois |
| --- | --- | --- | --- | --- |
| `retirar("A11", 3)` | Aceite | Pedido aceite | 8 e 0 | 0 e 3 |
| `retirar("A11", 0)` | Recusado pelo `retirar` do item | As unidades a retirar têm de ser 1 ou mais. | 8 e 0 | 3 e 0 |
| `retirar("A11", 1.5)` | Recusado pelo `retirar` do item | As unidades a retirar têm de ser um número inteiro. | 8 e 0 | 3 e 0 |
| `retirar("A12", 1)` | Recusado pelo inventário, no `_procurar` | Não existe nenhum item com o código A12. | 8 e 0 | 3 e 0 |

O 1.5 é mais do que 1, mas o método verifica o tipo antes do valor, e recusa-o logo aí.

Os três pedidos seguidos mostram:

```text
Antes
A10: quantidade 8 e gastas 0
A11: quantidade 3 e gastas 0
Pedido aceite
Pedido aceite
Pedido recusado: A quantidade não pode ser negativa.
Depois
A10: quantidade 8 e gastas 0
A11: quantidade 0 e gastas 3
```

Um item com 0 unidades é válido, mas já não tem nada para retirar. As gastas acabam em 3, porque somam as duas retiradas aceites e não contam a recusada.

## Fase 6: Explicar a correção

Explicas, em três linhas com valores, a correção que fizeste nos dois métodos `retirar`. Rever: [Explicar a correção](../06-sintese.md#explicar-a-correção).

1. Volta ao que o programa inicial mostrou na fase 1. O pedido de 4 a A10 é um dos que ele tratava mal. Conta com o pedido de 5, que já devia ter deixado A10 com 3 maçãs. No fim do `inventario.py`, escreve estas três linhas para o pedido de 4:

   ```python partial
   # Caso: o que devia acontecer a A10 e o que aconteceu.
   # Causa: a instrução que explica a diferença, e porquê.
   # Mudei: o que mudaste, e o que o programa mostra agora.
   ```

2. Relê-as como se não conhecesses o programa. Cada linha tem de ter um valor ou uma instrução do código, para quem a lê poder repetir o caso. "O método não funcionava e agora funciona" ainda não explica nada.

### Paragem 6

No fim, o professor conversa contigo durante uns minutos, com o teu programa aberto. A conversa não dá nota. Serve para os dois perceberem o que já está firme e o que precisa de mais prática. O professor escolhe uma ou duas destas tarefas:

- mostrar, no teu código, onde o pedido é passado e onde é decidido;
- mostrar, no teu código, o que garante que uma recusa não muda as gastas;
- dizer que outra forma havia de recusar a falta de unidades, e qual escolherias;
- mostrar como confirmaste que A10 não mudou nos ensaios feitos com A11;
- prever o resultado de um pedido com outros valores, antes de o executares;
- encontrar e corrigir um erro que o professor ponha numa cópia do teu programa.

## Se alguma coisa falhar

1. Guardaste o ficheiro antes de executar? Se o ecrã não mudou depois de uma alteração, quase sempre é isto.
2. Estás a executar o ficheiro certo, o `inventario.py`, o `ensaios.py` ou o `desafios.py`, todos na pasta `tema-06`?
3. Perdeste-te? Até à fase 4, copia outra vez as três partes de [Preparar o projeto](#preparar-o-projeto). Depois, parte do ficheiro da [paragem 4](#paragem-4).
4. Apareceu uma mensagem de erro? Lê primeiro a última linha, que diz o tipo de erro e a razão, e procura-a aqui em baixo.

### Aparece `IndentationError`, `TabError` ou `SyntaxError`

É um erro de escrita, e o Python recusa o ficheiro antes de correr qualquer linha. Compara a linha que a mensagem mostra, e a de cima, com as do laboratório. Dentro de um método, as linhas levam oito espaços, e as que estão dentro de um `if` levam doze.

Se a mensagem for `IndentationError: expected an indented block after class definition on line 60`, a linha `class Inventario:` ficou com espaços à frente. Encosta-a à margem.

### Aparece `NameError: name '_procurar' is not defined`

No `retirar` do inventário, falta o `self.` antes do `_procurar`. Escreve `self._procurar(codigo)`, como no `gastas_de`.

### Aparece `TypeError: Item.retirar() takes 2 positional arguments but 3 were given`

O inventário passou ao item o código e as unidades, e o `retirar` do item só recebe as unidades. O Python conta também o `self`, e por isso diz 2 e 3.

### Aparece `TypeError: Inventario.retirar() missing 1 required positional argument: 'unidades'`

Quem se queixa é o `retirar` do inventário, que precisa de dois valores e só recebeu um. A linha `File` de baixo mostra onde. Lê-a ao lado do plano da fase 3: a quem é que esse passo passa o pedido? Se escreveste o `self.` porque o Python o sugeriu num `NameError`, a sugestão não serve aqui.

### Aparece `AttributeError: property 'gastas' of 'Item' object has no setter`

O teu `retirar` do item escreve nas gastas pela propriedade, com `self.gastas = ...`, e ela não tem setter. Dentro do item, escreve no atributo interno: `self._gastas = self._gastas + unidades`. Antes do Python 3.11, a mensagem começa por `can't set attribute`.

### Aparece `TypeError: '<=' not supported between instances of 'str' and 'int'`

O pedido levou um texto, como `"2"`, e o teu método comparou-o com um número antes de verificar se é um número inteiro. Põe primeiro a verificação do tipo, com o `isinstance`.

### O programa diz "aceite", mas a quantidade e as gastas não mudaram

Um dos dois `retirar` ainda não faz nada: ficou com o `pass`, ou encontra o item e não lhe passa o pedido. Segue o pedido, desde o programa principal até ao item, e confirma que cada passo chama o seguinte.

### Num ensaio, o programa para com `ValueError`

A linha do pedido ficou fora do `try`. Põe-na lá dentro, com quatro espaços à frente.

## Desafios

Copia o `ensaios.py` para um ficheiro `desafios.py`, deixa um só pedido e faz lá os três desafios, por ordem. As respostas ficam num comentário no fim.

1. Os casos que faltam. Ensaia `inventario.retirar("A11", -1)` e `inventario.retirar("A11", "2")`, um de cada vez. Antes de cada um, prevê quem o recusa e com que mensagem. Depois escreve que linha do teu método recusou cada um.

2. Um terceiro item. Regista também A12, `Osso`, com 4 unidades, e junta-o às duas listas do bloco, para aparecer no "Antes" e no "Depois". No lugar do pedido, faz três seguidos a A12, cada um no seu `try`: retirar 1, depois 2, depois 2. Prevê a resposta a cada um e a soma no fim.

3. A outra forma de recusar. Muda o `retirar` do item para ser ele, e não o setter, a recusar um pedido que passa da quantidade, com a mensagem `Não há unidades suficientes.`. Repete os pedidos dos desafios 1 e 2, e retira também as 3 unidades de A11. Escreve que respostas mudam, porque é que as outras ficam iguais, e qual das duas formas preferes.

## Antes de terminares

- [ ] O `inventario.py` mostra o mesmo que a paragem 4 e acaba com as três linhas da correção.
- [ ] O `modelo.md` tem as duas classes, a relação, o estado dos dois itens e os dois planos.
- [ ] Sabes dizer, para cada ensaio, quem recusou o pedido e porquê.
- [ ] Sabes explicar porque é que uma recusa não muda a quantidade nem as gastas.
- [ ] Entregaste a pasta `tema-06`, pelo meio que o professor indicar.

![Rodapé](../../imagens/rodape.png)
