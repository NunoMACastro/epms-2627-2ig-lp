![Cabeçalho](../imagens/cabecalho.png)

# Síntese

Neste guia, as ideias dos guias 01 a 04 juntam-se num só programa: o inventário, com uma operação por completar. A herança volta na ficha. Lês o programa por zonas, descreves o seu modelo e completas a operação, do plano à explicação da correção.

Usa o inventário que passa os pedidos aos itens, o modelo descrito por palavras e a recusa com `raise`, apanhada com `try` e `except`. Rever: [O inventário passa os pedidos aos itens](04-composicao-modelacao.md#o-inventário-passa-os-pedidos-aos-itens), [O inventário descrito por palavras](04-composicao-modelacao.md#o-inventário-descrito-por-palavras), [Recusar a sério, com `raise`](03-encapsulamento-contratos.md#recusar-a-sério-com-raise) e [Tratar a recusa com `try` e `except`](03-encapsulamento-contratos.md#tratar-a-recusa-com-try-e-except). Para praticar: [laboratório](laboratorios/06-sintese-laboratorio.md) e [ficha de exercícios](exercicios/06-sintese-exercicios.md).

## Neste guia

1. [Parte 1: Ler e descrever o programa](#parte-1-ler-e-descrever-o-programa)
2. [Parte 2: Uma operação, do plano à correção](#parte-2-uma-operação-do-plano-à-correção)
3. [Exemplo guiado: completar o método `acertar`](#exemplo-guiado-completar-o-método-acertar)

## Parte 1: Ler e descrever o programa

Nesta parte lês o programa do guia, descobres o que ele faz mal e descreves por palavras como estão organizados os seus dados. O programa corre sozinho, com o Python 3.10 ou mais recente.

### Um programa lê-se por zonas

Este programa tem mais de cem linhas. Quem o lê de cima para baixo, linha a linha, perde-se antes de saber o que ele faz. Um programa assim lê-se por zonas, a começar pelo fim:

1. O programa principal, as linhas depois das classes, a partir de `inventario = Inventario()`. Diz o que o programa faz: regista dois itens, acerta a quantidade de A02 para 5 e mostra as duas quantidades.
2. Os métodos que o programa principal chama: `registar`, `acertar` e `quantidade_de`, todos do inventário.
3. A classe `Item`, para ver o que acontece quando o inventário passa um pedido a um item.

```python
# inventario.py: o programa de partida do guia 06, com o método acertar por escrever.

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

    def acertar(self, codigo, nova_quantidade):
        """Acerta a quantidade do item com este código, depois de uma contagem.

        Ainda por escrever: o exemplo guiado deste guia completa este método.
        """
        pass


inventario = Inventario()
inventario.registar("A01", "Flecha", 6)
inventario.registar("A02", "Tocha", 2)

inventario.acertar("A02", 5)
print("A01:", inventario.quantidade_de("A01"))
print("A02:", inventario.quantidade_de("A02"))
```

O `acertar` é o único método novo. Serve para corrigir a quantidade de um item, depois de o jogador contar o que tem, e ainda está por escrever. O resto vem do guia 04.

No guia 01, os itens eram variáveis soltas, e nada impedia fazer a conta da tocha com a quantidade da flecha. Aqui, cada item faz as contas com os seus dados, e recusa o que não pode ser. Rever: [O problema das variáveis soltas](01-entidades-estado-acoes.md#o-problema-das-variáveis-soltas).

Em cada parte do programa há uma ideia do módulo. Se uma linha te parecer estranha, a tabela diz onde a podes rever:

| No programa | A ideia | Rever |
| --- | --- | --- |
| `class Item:` e os itens criados no `registar` | A classe descreve, e cada instância tem o seu estado | [Classe e instância](02-objetos-classes-instancias.md#classe-e-instância) |
| `self`, em cada método | O objeto que recebeu o pedido, o que está antes do ponto | [O método retirar em Python](02-objetos-classes-instancias.md#o-método-retirar-em-python) |
| O `@property` e os dois `def quantidade` | O encapsulamento: cada escrita na quantidade passa pelo setter | [Quem deve proteger a quantidade](03-encapsulamento-contratos.md#quem-deve-proteger-a-quantidade) e [A propriedade `quantidade`](03-encapsulamento-contratos.md#a-propriedade-quantidade) |
| `self.quantidade = quantidade`, no construtor | A quantidade inicial também é verificada | [O construtor também passa pelo setter](03-encapsulamento-contratos.md#o-construtor-também-passa-pelo-setter) |
| O sublinhado em `_quantidade`, `_itens` e `_procurar` | Um nome interno, que o código de fora não usa | [O sublinhado: um atributo privado por convenção](03-encapsulamento-contratos.md#o-sublinhado-um-atributo-privado-por-convenção) |
| As linhas com `raise ValueError(...)` | A recusa, que deixa os dados como estavam | [Recusar a sério, com `raise`](03-encapsulamento-contratos.md#recusar-a-sério-com-raise) |
| `novo = Item(codigo, nome, quantidade)` e o `_procurar` | A composição: o inventário cria os itens e encontra-os pelo código | [O inventário cria os itens e encontra-os pelo código](04-composicao-modelacao.md#o-inventário-cria-os-itens-e-encontra-os-pelo-código) |
| O `retirar` do inventário | O pedido passa ao item, sem o inventário verificar as unidades | [O inventário passa os pedidos aos itens](04-composicao-modelacao.md#o-inventário-passa-os-pedidos-aos-itens) |

### Um programa que corre e não faz o que devia

O programa principal acerta as tochas para 5, e devia acabar com `A02: 5`. Ao executá-lo, aparece:

```text
A01: 6
A02: 2
```

O pedido não teve efeito, e não há nenhuma mensagem de erro. Por baixo da docstring, o `acertar` só tem a instrução **`pass`** (em inglês, "passa"), que não faz nada. Está ali para marcar o sítio onde o código do método vai entrar.

É um erro de lógica, um dos três tipos de erro do guia 03, em [Nada impede uma quantidade impossível](03-encapsulamento-contratos.md#nada-impede-uma-quantidade-impossível). O programa corre até ao fim e faz uma coisa diferente da que o problema pede. Só dá pelo erro quem souber antes o que devia aparecer, e comparar.

Um `try` também não o apanhava. Com um `print("Acerto aceite")` a seguir ao pedido, o programa escrevia essa frase, e as tochas continuavam a ser 2. Um método que não faz nada também não lança nenhuma exceção. A prova de que um pedido foi cumprido é o estado depois dele.

<details>
<summary>Para ires mais longe: o `pass` e a docstring</summary>

Neste método, o `pass` podia sair, e o programa mostrava o mesmo, porque a docstring já conta como a instrução que um `def` precisa de ter por baixo. O `pass` faz falta num `def` sem docstring nem código. Sem nada por baixo, o Python recusa o ficheiro com o [`IndentationError` do guia 02](02-objetos-classes-instancias.md#indentationerror-expected-an-indented-block-after-function-definition-on-line-6).

</details>

### O modelo antes de mexer no código

Antes de mexer num programa, convém saber que classes há, o que guarda cada objeto e quem faz o quê. É o modelo do programa. No guia 04 escreveu-se antes do código, e aqui faz-se o caminho ao contrário, do código para a descrição.

As classes são as que o guia 04 descreveu, em [O inventário descrito por palavras](04-composicao-modelacao.md#o-inventário-descrito-por-palavras). O inventário ganha um pedido:

- A um inventário pode pedir-se também que acerte a quantidade de um item, com `acertar(codigo, nova_quantidade)`.

Este pedido entra na descrição, apesar de o método só ter o `pass`, porque a docstring já o promete. No item não muda nada. Acertar é escrever na sua quantidade, com a regra que ela já tem.

A relação também fica igual. O inventário tem itens, numa composição, por duas razões: um item só faz sentido como ficha do registo, e é o inventário que o cria, no `registar`. Ter uma lista não chega para o dizer. O grupo do guia 04 também tem uma, e é uma agregação. E nenhuma das classes é um caso particular da outra, por isso não há [herança](05-heranca-polimorfismo.md#heranças-sem-sentido).

O estado diz-se à parte, numa frase para cada item, com os valores. Depois dos dois registos, é este:

- O item de código A01 chama-se Flecha e tem 6 unidades.
- O item de código A02 chama-se Tocha e tem 2 unidades.

O programa tem três objetos: o inventário e os dois itens. As 6 flechas são um só objeto, que guarda o número 6.

Cada item identifica-se pelo código, porque o programa principal não tem nenhuma variável para ele. Dentro dos métodos, a variável `item` aponta para o item que o pedido procura, e no pedido seguinte pode apontar para outro.

## Parte 2: Uma operação, do plano à correção

Nesta parte, a retirada que o programa já tem serve de exemplo às quatro etapas de completar uma operação: o plano, os métodos, os ensaios e a explicação da correção.

### O plano da retirada

Uma operação que passa por duas classes tem passos em sítios diferentes. Antes de a escrever, decide-se quem faz cada passo e por que ordem.

O **plano** de um método é a lista dos seus passos, pela ordem em que acontecem, com o que já mudou se o pedido for recusado em cada um. Segue duas regras que já conheces:

- cada passo fica com quem tem a informação de que precisa, como em [Quem sabe o quê: responsabilidades](04-composicao-modelacao.md#quem-sabe-o-quê-responsabilidades);
- os passos que podem recusar vêm antes de qualquer alteração.

A retirada tem um plano em cada classe. Este é o do `retirar` do inventário:

| Passo do `retirar` do inventário | O que já mudou, se o pedido for recusado aqui |
| --- | --- |
| Encontrar o item com este código | Nada: o `_procurar` recusa um código que não existe, e nenhum item chega a receber o pedido |
| Passar o pedido ao item, com as mesmas unidades | Nada no inventário: se houver recusa, é do item |

E este é o do `retirar` do item:

| Passo do `retirar` do item | O que já mudou, se o pedido for recusado aqui |
| --- | --- |
| Verificar se as unidades são um número inteiro | Nada |
| Verificar se as unidades são 1 ou mais | Nada |
| Escrever a nova quantidade pela propriedade; o setter recusa-a se ficar negativa | Nada: o setter recusa antes de guardar |

A coluna da direita diz "nada" em todas as linhas. É o que o contrato da retirada promete: numa recusa, nenhuma quantidade muda. Se numa linha aparecesse uma alteração, a ordem dos passos estava errada.

### Os dois métodos, e a sequência do programa

Com o plano feito, cada passo dá uma ou duas linhas de código:

| Passo do plano | No código |
| --- | --- |
| Encontrar o item com este código | `item = self._procurar(codigo)`, no `retirar` do inventário |
| Passar o pedido ao item | `item.retirar(unidades)`, logo a seguir |
| Verificar se as unidades são um número inteiro | O primeiro `if` do `retirar` do item, com o seu `raise` |
| Verificar se as unidades são 1 ou mais | O segundo `if`, com o seu `raise` |
| Escrever a nova quantidade pela propriedade | `self.quantidade = self.quantidade - unidades` |

Há dois métodos `retirar`, e o objeto antes do ponto diz qual corre. O do inventário não tem nenhum `try`. Se o item recusar, a recusa sobe até quem fez o pedido, como em [O caminho de uma recusa](04-composicao-modelacao.md#o-caminho-de-uma-recusa).

Um programa principal faz os pedidos um a seguir ao outro, e cada um encontra o estado que o anterior deixou. Por isso prevê-se com um traço, uma linha por pedido:

| Pedido | Quem responde | Resposta | A01 depois | A02 depois |
| --- | --- | --- | ---: | ---: |
| `retirar("A01", 4)` | O setter aceita: 6 - 4 = 2 | Aceite | 2 | 2 |
| `retirar("A01", 3)` | O setter recusa: 2 - 3 = -1 | `ValueError` | 2 | 2 |

Com 6 flechas, o pedido de 3 era aceite. Depois do pedido de 4, encontra só 2. A coluna de A02 mostra que o outro item não foi tocado.

### Outros casos, cada um num ensaio

Os pedidos de um programa principal experimentam só alguns casos. Um engano num caso que ninguém experimenta fica escondido, e o programa parece certo.

Um **ensaio** é uma execução do programa feita para experimentar um caso, a partir dos valores iniciais. Dois pedidos no mesmo ensaio encadeiam-se. Em dois ensaios, cada um parte do início:

```mermaid
flowchart LR
    subgraph seq["num só ensaio, o segundo pedido parte do primeiro"]
        direction LR
        s0["A01 com 6"] -- "retirar 4" --> s1["A01 com 2"]
        s1 -- "retirar 3: recusado" --> s2["A01 com 2"]
    end
    subgraph ens["em dois ensaios, cada pedido parte do início"]
        direction LR
        e0["A01 com 6"] -- "retirar 4" --> e1["A01 com 2"]
        f0["A01 com 6"] -- "retirar 3" --> f1["A01 com 3"]
    end
    seq ~~~ ens
```

Os casos tiram-se do contrato da operação: um pedido aceite, um para cada razão de recusa e o que fica no limite. A retirada tem seis: um pedido aceite, um código que não existe, unidades que não são inteiras, unidades menores do que 1, unidades a mais e todas as unidades. O último é o do limite: é aceite e deixa o item com 0.

Este excerto é um ensaio, no caso das unidades a mais. Fica no lugar das linhas que vêm depois das duas classes:

```python partial
inventario = Inventario()
inventario.registar("A01", "Flecha", 6)
inventario.registar("A02", "Tocha", 2)

print("Antes: A01 com", inventario.quantidade_de("A01"), "e A02 com", inventario.quantidade_de("A02"))
try:
    inventario.retirar("A02", 3)
    print("Pedido aceite")
except ValueError as erro:
    print("Pedido recusado:", erro)
print("Depois: A01 com", inventario.quantidade_de("A01"), "e A02 com", inventario.quantidade_de("A02"))
```

O ensaio mostra:

```text
Antes: A01 com 6 e A02 com 2
Pedido recusado: A quantidade não pode ser negativa.
Depois: A01 com 6 e A02 com 2
```

O setter recusou, porque 2 - 3 dá -1, e as duas linhas do estado são iguais. Mostram-se sempre os dois itens: um pedido às tochas não pode mudar as flechas, e só o confirma quem olha para elas. Para os outros casos, troca-se a linha do pedido e executa-se outra vez o programa inteiro.

### Explicar a correção

Depois de corrigir um erro, "agora já funciona" não diz o que estava mal nem deixa confirmar nada. Uma correção explica-se em três linhas, as mesmas das fichas, com valores: o caso, a causa e o que mudou.

No [guia 03](03-encapsulamento-contratos.md#passo-3-verificar-o-pedido-no-próprio-método), um `retirar` só com a subtração aceitava retirar -3. A correção foram as duas verificações, e explica-se assim:

```python partial
# Caso: com 6 flechas, retirar -3 devia ser recusado. Foi aceite, e ficaram 9.
# Causa: a subtração não verifica o pedido. 6 - (-3) dá 9, que o setter aceita.
# Mudei: pus os dois if antes da subtração. Agora é recusado, e ficam 6.
```

Quem ler estas linhas pode repetir o caso e confirmar.

## Exemplo guiado: completar o método `acertar`

O problema: o `acertar` do programa de partida só tem o `pass`. Falta escrevê-lo e confirmar que cumpre o que promete.

### Passo 1: perceber o que o método promete

Abres o inventário do jogo, contas as tochas e são 5. O programa diz que são 2, porque apanhaste três e te esqueceste de as registar. Acertar é escrever no item o valor contado.

Podia usar-se o `adicionar`, com 3 unidades. Mas quem conta sabe o total, e não a diferença. E a contagem também pode dar menos do que o registado, e aí seria preciso retirar.

O contrato diz isto: o `acertar` recebe o código de um item e a quantidade contada, e não devolve nada. Lança `ValueError` se não houver nenhum item com esse código, ou se a quantidade for inválida. Numa recusa, nenhuma quantidade muda.

### Passo 2: o plano do método

| Passo do `acertar` | Quem o faz | O que já mudou, se o pedido for recusado aqui |
| --- | --- | --- |
| Encontrar o item com este código | O `_procurar` do inventário | Nada: nenhum item recebeu o pedido |
| Escrever o valor contado na propriedade `quantidade` do item | O setter do item, que verifica o valor e só depois o guarda | Nada: o setter recusa antes de guardar |

O plano mostra também o que o `acertar` não faz: verificar se o valor é um inteiro, ou se é negativo. Essa regra já está no setter. Escrita também no inventário, ficava em dois sítios, e um dia podia mudar num e ficar esquecida no outro.

### Passo 3: escrever o método

Este método fica no lugar do `acertar` que só tinha o `pass`:

```python partial
    def acertar(self, codigo, nova_quantidade):
        """Acerta a quantidade do item com este código, depois de uma contagem.

        Recebe: o código do item e a quantidade contada.
        Devolve: nada (None).
        Falha: lança ValueError se não houver nenhum item com este código,
        ou se a quantidade contada for inválida (quem a recusa é o setter
        do item). Em qualquer falha, nenhuma quantidade muda.
        """
        item = self._procurar(codigo)
        item.quantidade = nova_quantidade
```

A primeira linha encontra o item, ou recusa o código, e o método acaba aí. A segunda escreve na propriedade, e por isso chama o setter.

A segunda linha não escreve em `item._quantidade`. O inventário é código de fora da classe `Item`, e usa a sua interface pública. Escrever no atributo interno passava ao lado do setter, e um acerto para -1 era aceite em silêncio.

<details>
<summary>Para ires mais longe: corrigir sem exceções</summary>

Nas [resoluções dos temas de treino](../projeto/temas-de-treino-resolucoes.md#cartas-colecionáveis), o pedido parecido com o `acertar` é o `corrigir_raridade` das cartas colecionáveis. A coleção também não repete a regra: encontra a carta pelo código e devolve o que ela responder. Muda a forma da recusa, que lá volta num texto devolvido com `return`, e aqui numa exceção. As duas formas estão certas.

</details>

### Passo 4: prever com um traço

Os pedidos saem do contrato: um acerto aceite, um com um valor inválido e um com um código que não existe. No fim, uma retirada mostra o efeito do acerto. Partem de A01 com 6 e A02 com 2:

| Pedido | Quem responde | Resposta | A01 depois | A02 depois |
| --- | --- | --- | ---: | ---: |
| `acertar("A02", 5)` | O setter recebe 5, que é válido | Aceite | 6 | 5 |
| `acertar("A01", -1)` | O setter recebe -1, que é negativo | `ValueError` | 6 | 5 |
| `acertar("A09", 3)` | O `_procurar` não encontra A09 | `ValueError` | 6 | 5 |
| `retirar("A02", 4)` | O setter aceita: 5 - 4 = 1 | Aceite | 6 | 1 |

### Passo 5: executar e comparar com o traço

O programa principal faz os quatro pedidos, pela mesma ordem. Os dois que o traço recusa ficam cada um no seu `try`:

```python partial
inventario = Inventario()
inventario.registar("A01", "Flecha", 6)
inventario.registar("A02", "Tocha", 2)

inventario.acertar("A02", 5)
print("A02 depois de acertar para 5:", inventario.quantidade_de("A02"))

try:
    inventario.acertar("A01", -1)
except ValueError as erro:
    print("Acerto de A01 recusado:", erro)

try:
    inventario.acertar("A09", 3)
except ValueError as erro:
    print("Acerto de A09 recusado:", erro)

inventario.retirar("A02", 4)
print("A02 depois de retirar 4:", inventario.quantidade_de("A02"))

print("A01 no fim:", inventario.quantidade_de("A01"))
print("A02 no fim:", inventario.quantidade_de("A02"))
```

O programa mostra:

```text
A02 depois de acertar para 5: 5
Acerto de A01 recusado: A quantidade não pode ser negativa.
Acerto de A09 recusado: Não existe nenhum item com o código A09.
A02 depois de retirar 4: 1
A01 no fim: 6
A02 no fim: 1
```

Cada linha confirma o traço, e cada mensagem diz quem recusou. A primeira vem do setter do item, e a segunda do inventário. A retirada de 4 tochas só foi aceite porque o programa passou a saber que havia 5.

No acerto para -1, a exceção nasce no setter e sobe para o `acertar`, que é abandonado na segunda linha. O `_procurar` já tinha acabado, e por isso ela não passa por ele. Do `acertar` chega ao programa principal, onde o `except` a apanha.

O contrato tem ainda dois casos que o traço não experimenta: um valor que não é inteiro, como 2.5, e o 0, que fica no limite. Cada um faz-se no seu ensaio. O primeiro é recusado, e o segundo é aceite e deixa as tochas com 0.

### Passo 6: explicar a correção

```python partial
# Caso: depois de acertar A02 para 5, devia aparecer A02: 5. Apareceu A02: 2.
# Causa: o acertar só tinha o pass, que não faz nada e não dá nenhuma mensagem.
# Mudei: o pass pelas duas linhas do método. Agora ficam 5, e o -1 é recusado.
```

## Erros frequentes

Estes erros aparecem a quem escreve um método novo num programa que já existe. O `self.` esquecido antes do `_procurar` dá o `NameError` dos [erros frequentes do guia 04](04-composicao-modelacao.md#nameerror-name-_procurar-is-not-defined).

### O acerto continua sem efeito depois de escreveres o método

O programa do passo 5 mostra `A02 depois de acertar para 5: 2`, e para com um `ValueError` ao retirar 4 tochas, porque só há 2. O método novo ficou antes do antigo, que não foi apagado. Quando uma classe tem dois `def` com o mesmo nome, o Python fica só com o último, e aqui é o que tem o `pass`. Apaga o antigo, e confirma que no ficheiro só há uma linha a começar por `def acertar`.

### `AttributeError: 'Inventario' object has no attribute 'acertar'`

O método ficou colado depois da classe, com o `def` encostado à margem. É uma função solta, e o inventário ficou sem ele. É o erro do `retirar` encostado à margem, nos [erros frequentes do guia 02](02-objetos-classes-instancias.md#attributeerror-item-object-has-no-attribute-retirar). Põe o `def` com quatro espaços, como os outros métodos, e as linhas de dentro com oito.

## Palavras novas deste guia

- `pass` (do inglês, "passa"): uma instrução que não faz nada e que marca o sítio onde o código de um método vai entrar.
- Plano de um método: a lista dos passos do método, pela ordem em que acontecem, com o que já mudou se o pedido for recusado em cada um.
- Ensaio: uma execução do programa feita para experimentar um caso, a partir dos valores iniciais.

## O que vem a seguir

No módulo seguinte, o M11, começas o JavaScript, com [a página, em HTML e CSS](../02-javascript-orientado-a-objetos/01-primeira-pagina-com-javascript-html-e-css.md) onde ele vai trabalhar.

![Rodapé](../imagens/rodape.png)
