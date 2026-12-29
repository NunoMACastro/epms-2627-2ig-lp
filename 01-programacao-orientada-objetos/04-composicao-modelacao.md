![Cabeçalho](../imagens/cabecalho.png)

# Composição e modelação

Neste guia, os itens passam a viver dentro de um inventário, que garante a regra que nenhum item garante sozinho: não há dois com o mesmo código. Vês como se decide a relação entre duas classes, como se descreve um programa por palavras antes do código e como o inventário passa os pedidos aos itens, em Python.

Usa os nomes que apontam para o mesmo objeto, a descrição de uma classe, o `raise` e o `try` com o `except`. Rever: [Cada instância é um objeto diferente](02-objetos-classes-instancias.md#cada-instância-é-um-objeto-diferente), [Classe: a descrição comum](02-objetos-classes-instancias.md#classe-a-descrição-comum), [Recusar a sério, com `raise`](03-encapsulamento-contratos.md#recusar-a-sério-com-raise) e [Tratar a recusa com `try` e `except`](03-encapsulamento-contratos.md#tratar-a-recusa-com-try-e-except). Para praticar: [laboratório](laboratorios/04-composicao-modelacao-laboratorio.md) e [ficha de exercícios](exercicios/04-composicao-modelacao-exercicios.md).

## Neste guia

1. [Parte 1: Um objeto para juntar os itens](#parte-1-um-objeto-para-juntar-os-itens)
2. [Parte 2: As relações entre classes](#parte-2-as-relações-entre-classes)
3. [Parte 3: Objetos guardados numa lista](#parte-3-objetos-guardados-numa-lista)
4. [Parte 4: O inventário em Python](#parte-4-o-inventário-em-python)
5. [Exemplo guiado: oito pedidos ao inventário](#exemplo-guiado-oito-pedidos-ao-inventário)

## Parte 1: Um objeto para juntar os itens

Nesta parte vês o que falta quando cada item vive sozinho, e que tarefas passam para um objeto novo, o inventário. Os programas experimentam-se num ficheiro `inventario.py`, com o Python 3.10 ou mais recente. Quando o guia só mostra as linhas que vêm depois das classes, ficam no lugar das que lá estavam.

### Itens soltos: o que nenhum item consegue garantir

Este programa cria três itens, cada um na sua variável. A classe `Item` é a do fim do guia 03, com as docstrings mais curtas. Interessam as três linhas que criam os itens:

```python
# inventario.py: três itens soltos, cada um na sua variável.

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


flecha = Item("A01", "Flecha", 6)
tocha = Item("A02", "Tocha", 2)
osso = Item("A01", "Osso", 3)

print(flecha.codigo, flecha.nome, flecha.quantidade)
print(tocha.codigo, tocha.nome, tocha.quantidade)
print(osso.codigo, osso.nome, osso.quantidade)
```

O programa mostra:

```text
A01 Flecha 6
A02 Tocha 2
A01 Osso 3
```

O Python aceitou os três. As quantidades são válidas, e o setter verificou cada uma. Mas a flecha e o osso ficaram os dois com o código A01, contra [a primeira regra do inventário](01-entidades-estado-acoes.md#uma-operação-tem-de-respeitar-regras), e nada no programa deu por isso.

Uma verificação no construtor do `Item` não resolvia. Quando o osso está a ser criado, o construtor só conhece os três valores que recebeu e o `self`, que é o próprio osso. A flecha é outro objeto, e o osso não sabe que ela existe. Cada item só conhece os seus dados.

Outras perguntas ficam também sem dono. Se alguém escrever o código A02, para saber quantas unidades há, o programa tem de o comparar com o de cada variável, uma a uma:

```python partial
codigo_pedido = "A02"
if codigo_pedido == flecha.codigo:
    print(flecha.quantidade)
elif codigo_pedido == tocha.codigo:
    print(tocha.quantidade)
elif codigo_pedido == osso.codigo:
    print(osso.quantidade)
```

Cada item novo pedia mais uma variável e mais uma condição, escritas à mão. É [o problema das variáveis soltas](01-entidades-estado-acoes.md#o-problema-das-variáveis-soltas), um degrau acima. Lá andavam soltos o código, o nome e a quantidade, e a classe `Item` juntou-os num objeto. Agora andam soltos os próprios itens. A solução é a mesma: um objeto que os guarda a todos e responde às perguntas sobre o conjunto, o inventário.

### Quem sabe o quê: responsabilidades

Antes de escrever a classe do inventário, decide-se o que fica com ela e o que continua com cada item. Chama-se **responsabilidades** de uma classe ao que os seus objetos sabem e fazem. Uma regra resolve quase todos os casos: uma tarefa fica com quem tem a informação de que ela precisa.

| Pergunta ou tarefa | Que informação é precisa | Fica com |
| --- | --- | --- |
| Quantas unidades tem este item? | A quantidade desse item | O `Item` |
| Posso retirar 2 unidades deste item? | A quantidade e as regras dos pedidos | O `Item` |
| Que itens existem? | A lista de todos os itens | O `Inventario` |
| Já existe um item com o código A01? | Os códigos de todos os itens | O `Inventario` |
| Qual é o item com o código A02? | Os códigos de todos os itens | O `Inventario` |

O inventário não verifica se há unidades que cheguem, porque essa regra já está no item. Uma regra escrita em dois sítios acaba, mais cedo ou mais tarde, diferente num deles.

Separar as tarefas não quer dizer que cada objeto trabalhe sozinho. Para retirar 2 unidades ao item A01, o inventário encontra esse item, porque conhece todos, e passa-lhe o pedido. O item decide se o pode cumprir.

## Parte 2: As relações entre classes

Nesta parte, sem código, vês como se decide a relação entre duas classes e como se escreve essa decisão por palavras.

### Duas perguntas sobre duas classes: "tem" e "é um"

Um inventário e um item estão relacionados, e um carro e um veículo também, mas de maneiras diferentes. A relação **"tem"** liga um todo às suas partes, ou um objeto aos objetos que ele guarda e usa: um inventário tem itens. A relação **"é um"** liga um tipo particular a um tipo mais geral: um carro é um veículo.

Para decidir, dizem-se as duas frases e fica-se com a verdadeira. "Um inventário tem itens" é verdadeira, e "um inventário é um item" é falsa. "Um carro é um veículo" é verdadeira, e "um carro tem um motor" também, sem que o motor seja um carro.

Quando a frase "é um" parece quase certa, faz-se um teste. Se A é um B, tudo o que um B tem e faz tem de fazer sentido para um A. Aplicado a "um inventário é um item", o teste falha logo na quantidade. O inventário tem 6 flechas e 2 tochas. Somar dá 8, mas não são 8 de coisa nenhuma, e esse número não se guarda nem se muda, como a quantidade de um item. E retirar 2 unidades a um inventário, sem dizer de que item, não quer dizer nada.

O erro típico é ver o inventário como "um item maior, com muitos itens lá dentro". Mistura as duas relações: guardar flechas não faz de uma mochila uma flecha.

Em Python, a relação "é um" escreve-se com a herança, que é o assunto do guia seguinte. A relação "tem" escreve-se com um objeto guardado dentro de outro, como neste guia.

### Duas árvores que se parecem e dizem coisas diferentes

Antes de escrever um programa, desenham-se muitas vezes árvores. Há duas que se parecem no desenho e dizem coisas diferentes:

```mermaid
flowchart TB
    subgraph esp["árvore de especialização: de baixo para cima, com é um"]
        direction BT
        carro["Carro"] -- "é um" --> vm["Veículo com motor"]
        mota["Mota"] -- "é um" --> vm
        vm -- "é um" --> v["Veículo"]
        bici["Bicicleta"] -- "é um" --> v
    end
    subgraph par["árvore de partes: de cima para baixo, com tem"]
        direction TB
        inv["Inventário do jogador"]
        a1["Item A01: Flecha, 6 unidades"]
        a2["Item A02: Tocha, 2 unidades"]
        inv -- "tem" --> a1
        inv -- "tem" --> a2
    end
    esp ~~~ par
```

| | Árvore de especialização | Árvore de partes |
| --- | --- | --- |
| O que liga cada ramo | Um tipo geral a um tipo mais particular | Um todo a uma parte sua |
| Como se lê | De baixo para cima, com "é um" | De cima para baixo, com "tem" |
| O que são as caixas | Tipos: "Carro" não é nenhum carro em especial | Objetos concretos, com valores |

Olhar para o desenho não chega: lê cada ligação com as duas frases. "Uma mota é um veículo com motor" é verdadeira. "O item A02 é um inventário" é falsa.

Uma árvore de especialização também não obriga a uma classe por cada caixa. No guia 02, [as flechas e as tochas ficaram na mesma classe](02-objetos-classes-instancias.md#classe-a-descrição-comum), porque guardam os mesmos dados e aceitam os mesmos pedidos.

### Dois graus de "tem": composição e agregação

A relação "tem" não é sempre igual. Numa rede social, uma publicação tem comentários. O comentário "Que golo!" não diz nada sozinho: de que golo se fala? Nasce na publicação, não passa para outra, e, se ela for apagada, vai com ela.

Um grupo de uma aplicação de mensagens também tem pessoas, mas é diferente. As pessoas já tinham conta antes de alguém criar o grupo. A mesma pessoa pode estar no grupo da turma e no do futsal, e apagar um dos grupos não apaga ninguém.

Há **composição** quando a parte só faz sentido dentro do todo, como o comentário. Há **agregação** quando o todo junta partes que existem por si, como as pessoas do grupo.

```mermaid
flowchart TB
    subgraph comp["composição: a publicação cria os seus comentários"]
        direction TB
        pub["publicação"] -- "cria e guarda" --> c1["comentário: Que golo!"]
        pub -- "cria e guarda" --> c2["comentário: Foi fora de jogo"]
    end
    subgraph agr["agregação: os grupos juntam pessoas que já existem"]
        direction TB
        gt["grupo Turma"] -- "junta" --> p1["pessoa Rita"]
        gf["grupo Futsal"] -- "junta" --> p1
        gf -- "junta" --> p2["pessoa Leo"]
    end
    comp ~~~ agr
```

Para decidir, fazem-se quatro perguntas. As duas primeiras decidem, e quase sempre dão a mesma resposta. Se não derem, vale a primeira. As outras duas confirmam.

| Pergunta | Composição | Agregação |
| --- | --- | --- |
| 1. A parte faz sentido sem o todo? | Não | Sim |
| 2. Quem cria a parte? | O próprio todo | Alguém fora do todo, e o todo recebe-a já criada |
| 3. A parte pode estar em dois todos ao mesmo tempo? | Não | Pode |
| 4. Se o todo desaparecer, o que acontece à parte? | Desaparece com ele | Continua a existir |

A pergunta 2 é sobre o programa. Quem escreve o comentário é uma pessoa, mas o pedido chega à publicação, e é ela que cria o objeto.

O engano mais comum é pensar que qualquer lista de objetos é uma composição. Uma lista diz que o todo guarda várias partes, mas não diz se elas têm vida própria.

<details>
<summary>Para ires mais longe: a palavra composição com dois sentidos</summary>

Em programação, também se chama composição de objetos, num sentido mais largo, a construir um objeto a partir de outros que ele guarda e usa. Nesse sentido, composição é qualquer relação "tem", e é assim que o nome deste tema usa a palavra. Neste guia, composição tem sempre o sentido estreito, o contrário da agregação.

</details>

### O nosso inventário: composição

As perguntas aplicam-se agora ao inventário e aos itens:

| Pergunta | No nosso programa |
| --- | --- |
| 1. Um item faz sentido sem o inventário? | Não. O objeto `Item` é uma ficha do registo. "Flecha, 6 unidades", sem se saber de que jogador, não diz nada |
| 2. Quem cria o item? | O inventário. É uma escolha nossa: só ele sabe se o código está livre |
| 3. Um item pode estar em dois inventários? | Não. As 6 flechas são deste jogador, e o inventário de outro tem a sua própria ficha |
| 4. Se o inventário for apagado, o que acontece aos itens? | As fichas vão com ele |

A relação entre `Inventario` e `Item` é uma composição. O inventário vai ter um método `registar`, que recebe o código, o nome e a quantidade de um item novo. Só cria o item depois de confirmar que o código está livre.

Podes objetar que, no jogo, as flechas largadas no chão continuam a existir fora do inventário. Continuam, mas o que o nosso programa guarda é a ficha, e não as flechas. Quando o jogador larga 2, a ficha A01 passa de 6 para 4.

<details>
<summary>Para ires mais longe: outra escolha possível</summary>

Se um `Item` descrevesse a flecha em geral, a mesma para todos os jogadores, já fazia sentido sem o inventário. Era criado fora e entregue já feito: era uma agregação. A decisão toma-se sempre a pensar no problema concreto, e tem de bater certo com o código.

</details>

### O inventário descrito por palavras

Decididas as classes, as tarefas e a relação, escrevem-se estas decisões antes do código. Uma frase discute-se com um colega sem ler um programa linha a linha, e mudar uma frase custa menos do que mudar um programa.

Uma classe descreve-se em três partes, como no guia 02: o que cada objeto guarda, com que valores se cria e o que se lhe pode pedir. A do fim do guia 03 fica assim:

- Cada item guarda o seu código, o seu nome e a sua quantidade, que é sempre um número inteiro não negativo.
- Um item cria-se com estes três valores.
- A um item pode pedir-se que adicione unidades, com `adicionar(unidades)`, ou que as retire, com `retirar(unidades)`.

A do inventário tem as mesmas três partes:

- Cada inventário guarda os seus itens, sem nunca ter dois com o mesmo código.
- Um inventário cria-se vazio, sem receber nenhum valor.
- A um inventário pode pedir-se que registe um item novo, com `registar(codigo, nome, quantidade)`. Pode pedir-se que diga a quantidade de um item, com `quantidade_de(codigo)`, ou que lhe retire unidades, com `retirar(codigo, unidades)`.

A descrição mostra o que quem usa a classe vê e pode pedir, [a interface pública](03-encapsulamento-contratos.md#interface-pública-aquilo-que-o-objeto-deixa-usar). Por isso, não fala do `_quantidade`, do `self`, nem da lista onde os itens vão ficar. E não leva valores: "cada item tem 6 unidades" estaria errado, porque o 6 é só da flecha.

Falta a relação, com a frase "tem", o grau e as razões:

- Um inventário tem itens, numa relação de composição.
- Cada item só faz sentido dentro do seu inventário, porque é uma ficha do seu registo.
- O inventário cria cada item, quando se lhe pede que o registe.

Juntas, as três descrições formam o **modelo** do inventário: a descrição por palavras das classes de um programa, do que cada uma guarda e faz, e das relações entre elas. Modelar é escrever o modelo antes do código.

## Parte 3: Objetos guardados numa lista

Nesta parte vês em Python objetos guardados dentro de uma lista: primeiro os itens, depois as pessoas de um grupo.

### Uma lista guarda os objetos, e não cópias

As listas são as do 10.º ano, com o `append`, que junta um elemento no fim, e o `for`. O que é novo é guardarem objetos. Este programa junta a flecha e a tocha numa lista e retira 2 unidades através dela. A classe `Item` é a mesma:

```python partial
flecha = Item("A01", "Flecha", 6)
tocha = Item("A02", "Tocha", 2)

itens = []
itens.append(flecha)
itens.append(tocha)

for item in itens:
    print(item.codigo, item.nome, item.quantidade)

itens[0].retirar(2)
print("Quantidade da flecha:", flecha.quantidade)
print(itens[0] is flecha)
```

O programa mostra:

```text
A01 Flecha 6
A02 Tocha 2
Quantidade da flecha: 4
True
```

A retirada feita através de `itens[0]` chegou à flecha. O `is` confirma que `itens[0]` e `flecha` são o mesmo objeto.

```mermaid
flowchart LR
    n1>"flecha"] --> a1["item A01, Flecha"]
    n2>"tocha"] --> a2["item A02, Tocha"]
    n3>"itens"] --> lista["lista"]
    lista -- "posição 0" --> a1
    lista -- "posição 1" --> a2
```

Há dois itens e dois caminhos para cada um: a variável e a posição na lista. A lista não tem cópias. Aponta para os mesmos objetos, como as etiquetas do guia 02, e o que muda por um caminho vê-se pelo outro. A variável do `for` também aponta, em cada volta, para um dos objetos da lista.

### Agregação em Python: o grupo e as pessoas

Numa agregação, o todo recebe partes que já existem. Este programa põe a Rita em dois grupos e depois muda-lhe o nome uma só vez:

```python
# grupos.py: os grupos de uma aplicação de mensagens, com pessoas que já existem.

class Pessoa:
    """Uma pessoa com conta na aplicação."""

    def __init__(self, nome):
        """Guarda o nome que a pessoa escolheu."""
        self.nome = nome


class Grupo:
    """Um grupo de mensagens, que junta pessoas que já têm conta."""

    def __init__(self, titulo):
        """Cria um grupo com um título, ainda sem ninguém."""
        self.titulo = titulo
        self._membros = []

    def juntar(self, pessoa):
        """Junta ao grupo uma pessoa que já existe, criada fora dele."""
        self._membros.append(pessoa)

    def nomes(self):
        """Devolve uma lista com os nomes dos membros, pela ordem de entrada."""
        resultado = []
        for pessoa in self._membros:
            resultado.append(pessoa.nome)
        return resultado


rita = Pessoa("Rita")
leo = Pessoa("Leo")

turma = Grupo("Turma")
futsal = Grupo("Futsal")

turma.juntar(rita)
futsal.juntar(leo)
futsal.juntar(rita)

print(turma.titulo, turma.nomes())
print(futsal.titulo, futsal.nomes())

rita.nome = "Rita M."

print(turma.titulo, turma.nomes())
print(futsal.titulo, futsal.nomes())
```

O programa mostra:

```text
Turma ['Rita']
Futsal ['Leo', 'Rita']
Turma ['Rita M.']
Futsal ['Leo', 'Rita M.']
```

Leitura guiada: começa pelo programa principal. As pessoas são criadas lá, com `Pessoa(...)`, antes de haver grupos. Depois sobe ao método `juntar`, que recebe uma pessoa já criada e a põe na lista. Em lado nenhum da classe `Grupo` aparece `Pessoa(...)`: é assim que se vê a agregação no código.

O nome novo aparece nos dois grupos, porque as duas listas apontam para a mesma Rita. E, se o programa deixar de usar um dos grupos, a Rita continua a existir, na variável `rita`.

### O acumulador do método `nomes`

O método `nomes` tem de devolver uma lista com um nome por pessoa, e o grupo pode ter qualquer número delas. Prepara uma lista vazia antes do ciclo, junta-lhe um nome em cada volta e só a devolve no fim. A uma variável assim, que junta em cada volta uma parte do resultado, chama-se **acumulador**. Na primeira chamada para o grupo Futsal, os valores mudam assim:

| Momento | `pessoa` aponta para | `resultado` |
| --- | --- | --- |
| Antes do ciclo | nenhuma | `[]` |
| Volta 1 | Leo | `['Leo']` |
| Volta 2 | Rita | `['Leo', 'Rita']` |
| Depois do ciclo | já não se usa | o `return` devolve a lista com os dois nomes |

Um acumulador só funciona com três cuidados:

- o valor com que começa é o resultado certo para um ciclo sem voltas: um grupo sem ninguém dá uma lista vazia;
- a linha que o prepara fica fora do ciclo; dentro, a lista voltava a ficar vazia em cada volta;
- o `return` fica depois do ciclo; dentro, o método acabava na primeira volta, com um nome só.

Um acumulador também pode ser um número. Para somar as unidades de uma lista de itens, começa em 0 e junta em cada volta a quantidade de um item.

## Parte 4: O inventário em Python

Nesta parte, o modelo da Parte 2 passa a código: a classe `Inventario`, um método de cada vez, por baixo da classe `Item`.

### Uma lista para guardar os itens

O inventário tem de guardar os itens todos, sejam dois ou cinquenta, sem uma variável para cada um. Guarda-os numa lista, que nasce vazia no construtor:

```python partial
class Inventario:
    """O inventário do jogador: cria, guarda e controla os seus itens."""

    def __init__(self):
        """Cria um inventário vazio, ainda sem itens."""
        self._itens = []
```

O construtor só tem o `self`, e por isso um inventário cria-se com `Inventario()`, sem argumentos. Cada inventário recebe a sua lista, porque o construtor corre uma vez por cada inventário criado.

O nome da lista começa por sublinhado, como [o `_quantidade` do guia 03](03-encapsulamento-contratos.md#o-sublinhado-um-atributo-privado-por-convenção): é interna. Se o código de fora fizesse `inventario._itens.append(...)`, punha lá um item sem passar pela verificação do código único.

### O inventário cria os itens e encontra-os pelo código

Quase todos os pedidos começam por encontrar um item pelo código. A procura fica num método próprio, `_procurar`, também interno:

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

O `return` está dentro do ciclo, e acaba o método mal encontra o item certo. No `nomes`, um `return` dentro do ciclo era um erro, porque o resultado só ficava pronto no fim. O `raise` está depois do ciclo, alinhado com o `for`, e só se chega a ele quando nenhuma volta encontrou o código. Numa lista com o A01 e o A02, duas procuras correm assim:

| Procura | Volta | `item` aponta para | `item.codigo == codigo` | O que acontece |
| --- | --- | --- | --- | --- |
| `_procurar("A02")` | 1 | A01 | `False` | Segue para a volta seguinte |
| `_procurar("A02")` | 2 | A02 | `True` | O `return` devolve o A02, e o método acaba |
| `_procurar("A07")` | 1 | A01 | `False` | Segue |
| `_procurar("A07")` | 2 | A02 | `False` | Segue, e a lista acabou |
| `_procurar("A07")` | depois do ciclo | | | O `raise` lança `ValueError` |

A outra tarefa que só o inventário pode fazer é registar um item novo, sem repetir um código:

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

O método faz três coisas, por esta ordem: percorre os itens e recusa um código repetido, cria o item e junta-o à lista. A composição vê-se na linha `novo = Item(codigo, nome, quantidade)`: é o todo que chama o construtor da parte, dentro de um método seu.

A ordem conta. Com um código repetido, o método para no primeiro `raise`, antes de criar o item. Com uma quantidade inválida, para na linha que cria o item, porque o setter a recusa, antes do `append`. Nos dois casos, a lista não muda. É a regra do guia 03: verificar primeiro, alterar depois.

<details>
<summary>Para ires mais longe: porque é que o `registar` não usa o `_procurar`</summary>

Se o usasse, o caso bom, um código ainda livre, chegava sob a forma de um `ValueError`, que o `registar` tinha de apanhar com `try` e `except`. Com a falha e o sucesso trocados, o método ficava mais difícil de ler.

</details>

### O inventário passa os pedidos aos itens

Falta consultar a quantidade e retirar unidades a partir do código. As regras das unidades já estão no item, e o inventário não as repete. Chama-se **encaminhamento** a esta forma de colaborar: o objeto que recebe o pedido encontra o objeto que o sabe cumprir e passa-lho.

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

Os dois começam por `self._procurar(codigo)`, e é a primeira vez que um método chama outro do mesmo objeto, com parênteses. De fora, pede-se ao inventário com `inventario.registar(...)`. De dentro, o inventário pede a si próprio, com `self._procurar(...)`.

Se o código não existir, o `_procurar` lança `ValueError`, e o método para nessa linha. Se existir, `item` aponta para o próprio item guardado na lista, e a segunda linha faz-lhe o pedido.

```mermaid
flowchart LR
    prog["programa principal<br>inventario.retirar('A01', 2)"] -- "pede" --> inv["retirar do inventário"]
    inv -- "primeiro, procura o A01" --> proc["_procurar"]
    proc -- "devolve o item" --> inv
    inv -- "depois, passa o pedido" --> art["retirar do item A01<br>verifica as unidades"]
    art -- "escreve 6 - 2 = 4" --> set["setter<br>guarda 4"]
```

Não há nenhum `unidades <= 0` na classe `Inventario`. Se a regra mudar, muda-se só no item.

Há agora dois métodos chamados `retirar`, de classes diferentes. `inventario.retirar("A01", 2)` recebe o código e as unidades, e `item.retirar(2)` só as unidades, porque o item já sabe quem é. Para saberes qual dos dois corre, olha para o objeto antes do ponto.

<details>
<summary>Para ires mais longe: passar um pedido sem exceções</summary>

Nas [resoluções dos temas de treino](../projeto/temas-de-treino-resolucoes.md#coleção-de-jogos), os pedidos passam-se da mesma maneira, mas a recusa não se faz com uma exceção. O método do jogo devolve um texto vazio, `""`, quando aceita, e a mensagem da recusa quando recusa. O método da coleção encontra o jogo e devolve o que ele respondeu, com um `return`. Com a exceção, a recusa volta sozinha, como na secção seguinte. As duas formas estão certas.

</details>

### O caminho de uma recusa

Com o A01 em 4 unidades, no pedido `inventario.retirar("A01", 9)` quem recusa é o setter, no fim do caminho, porque 4 - 9 dá -5. A recusa tem de voltar ao programa principal, que fez o pedido.

Quando um método chama outro, fica parado à espera dele. Se o segundo chamar um terceiro, ficam dois à espera. Chama-se **cadeia de chamadas** a esta fila: o programa principal, os métodos parados à espera e, no fim, o método que o Python está a executar.

Uma exceção sobe por esta cadeia, do método onde nasceu para o que o chamou, até encontrar um `try` com o `except` do seu tipo. Cada método que ela atravessa é abandonado na linha onde estava. Se não houver nenhum `try`, o programa para e mostra o **traceback**, a mensagem de erro com as linhas `File`.

Esta é a classe `Inventario` inteira, com um pedido de 9 fora de qualquer `try`. Por cima dela fica a classe `Item` da Parte 1:

```python partial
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

inventario.retirar("A01", 2)
print("A01 depois de retirar 2:", inventario.quantidade_de("A01"))

inventario.retirar("A01", 9)
print("A01 depois de retirar 9:", inventario.quantidade_de("A01"))
```

O programa mostra:

```text
A01 depois de retirar 2: 4
Traceback (most recent call last):
  File ".../inventario.py", line 107, in <module>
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

O pedido de 9 passou por seis sítios: o programa principal, o `retirar` do inventário, o `_procurar`, o `retirar` do item, o getter, que leu o 4, e o setter. No traceback aparecem quatro, e lê-se de baixo para cima:

| Linha `File`, de baixo para cima | Quem é |
| --- | --- |
| `in quantidade`, com o `raise` | O setter, que é o segundo `def quantidade` da classe. A exceção nasceu aqui |
| `in retirar`, com `self.quantidade = ...` | O `retirar` do item, que escreveu na propriedade |
| `in retirar`, com `item.retirar(unidades)` | O `retirar` do inventário, que passou o pedido |
| `in <module>` | O programa principal, que fez o pedido |

O `_procurar` e o getter não aparecem, porque já tinham acabado: um devolveu o A01, e o outro devolveu o 4. O traceback mostra só o sítio onde a exceção nasceu e os que estavam parados à espera dele.

```mermaid
flowchart TB
    prog["programa principal<br>inventario.retirar('A01', 9), fora de um try"] -- "pede" --> inv["retirar do inventário"]
    inv -- "passa o pedido" --> art["retirar do item"]
    art -- "escreve 4 - 9 = -5" --> set["setter<br>raise ValueError"]
    set -. "a exceção volta" .-> art
    art -. "sem try: volta" .-> inv
    inv -. "sem try: volta" .-> prog
    prog -. "sem try" .-> fim["o programa para e mostra o traceback"]
```

O inventário não tem um `try` de propósito. O item decide se o pedido é válido, e quem fez o pedido decide o que fazer com a recusa. O inventário não sabe se a mensagem vai aparecer num terminal ou numa página, e por isso deixa a exceção passar. Se a apanhasse e não fizesse nada, quem fez o pedido julgava-o cumprido.

### Da descrição ao código, e do código à descrição

Cada parte de um modelo tem um sítio no código. Da esquerda para a direita, a tabela ajuda a escrever o programa a partir do modelo. Da direita para a esquerda, ajuda a descobrir o modelo de um programa que já existe.

| Na descrição por palavras | No código Python |
| --- | --- |
| A classe `Inventario` | `class Inventario:` |
| O que cada objeto guarda | Os atributos que o construtor cria, ou as propriedades |
| Com que valores se cria um objeto | Os parâmetros do construtor, depois do `self` |
| O que se lhe pode pedir | Os métodos sem sublinhado |
| "Um inventário tem itens" | Uma lista interna, criada vazia no construtor |

O Python não tem uma palavra para a composição nem para a agregação. O `Inventario` e o `Grupo` usam os dois uma lista e um `append`, e à primeira vista parecem iguais. A diferença está nestas decisões:

| Pergunta | `Inventario` e `Item`: composição | `Grupo` e `Pessoa`: agregação |
| --- | --- | --- |
| Quem chama o construtor da parte? | O inventário, dentro do `registar` | O programa principal, fora do grupo |
| O que recebe o método que junta a parte? | Os dados: o código, o nome e a quantidade | Uma pessoa já criada |
| O programa principal tem uma variável para a parte? | Não: fala com o inventário, pelos códigos | Sim: `rita` e `leo` |

## Exemplo guiado: oito pedidos ao inventário

O problema: um inventário acabado de criar recebe oito pedidos, por esta ordem. Para cada um, queremos saber quem responde, se é aceite ou recusado e como fica o inventário.

O raciocínio faz-se num traço, em que cada linha parte do estado que a anterior deixou. A coluna "Quem responde" segue a regra das [responsabilidades](#quem-sabe-o-quê-responsabilidades): o código fica com o inventário, e as unidades com o item.

| Pedido | Quem responde | Resposta | Itens no inventário depois |
| --- | --- | --- | --- |
| `registar("A01", "Flecha", 6)` | O inventário: código livre; o setter: 6 é válido | Aceite | A01 com 6 |
| `registar("A02", "Tocha", 2)` | O inventário e o setter | Aceite | A01 com 6, A02 com 2 |
| `registar("A02", "Osso", 3)` | O inventário: o A02 já existe | Recusado, antes de criar o item | A01 com 6, A02 com 2 |
| `registar("A03", "Pão", 2.5)` | O inventário: código livre; o setter: 2.5 não é inteiro | Recusado, ao criar o item, antes do `append` | A01 com 6, A02 com 2 |
| `retirar("A03", 1)` | O `_procurar`: o A03 não existe | Recusado | A01 com 6, A02 com 2 |
| `retirar("A02", 2)` | O inventário encontra o A02, e o item aceita | Aceite | A01 com 6, A02 com 0 |
| `retirar("A02", 1)` | O inventário encontra o A02; o setter: 0 - 1 = -1 | Recusado | A01 com 6, A02 com 0 |
| `quantidade_de("A09")` | O `_procurar`: o A09 não existe | Recusado | A01 com 6, A02 com 0 |

O quinto pedido prova que o pão recusado não ficou na lista.

No programa principal, cada pedido que o traço deu como recusado fica no seu `try`, e o `except` mostra a mensagem. É o caminho da secção [O caminho de uma recusa](#o-caminho-de-uma-recusa), mas agora a exceção encontra um `try` no programa principal: o `except` corre, e o programa continua. Por cima ficam as duas classes:

```python partial
inventario = Inventario()
inventario.registar("A01", "Flecha", 6)
inventario.registar("A02", "Tocha", 2)

try:
    inventario.registar("A02", "Osso", 3)
except ValueError as erro:
    print("Registo de A02 recusado:", erro)

try:
    inventario.registar("A03", "Pão", 2.5)
except ValueError as erro:
    print("Registo de A03 recusado:", erro)

try:
    inventario.retirar("A03", 1)
except ValueError as erro:
    print("Retirar de A03 recusado:", erro)

inventario.retirar("A02", 2)
print("A02 depois de retirar 2:", inventario.quantidade_de("A02"))

try:
    inventario.retirar("A02", 1)
except ValueError as erro:
    print("Retirar 1 de A02 recusado:", erro)

try:
    print(inventario.quantidade_de("A09"))
except ValueError as erro:
    print("Consulta de A09 recusada:", erro)

print("A01 no fim:", inventario.quantidade_de("A01"))
print("A02 no fim:", inventario.quantidade_de("A02"))
```

O programa mostra:

```text
Registo de A02 recusado: Já existe um item com o código A02.
Registo de A03 recusado: A quantidade tem de ser um número inteiro.
Retirar de A03 recusado: Não existe nenhum item com o código A03.
A02 depois de retirar 2: 0
Retirar 1 de A02 recusado: A quantidade não pode ser negativa.
Consulta de A09 recusada: Não existe nenhum item com o código A09.
A01 no fim: 6
A02 no fim: 0
```

As recusas aparecem pela ordem do traço, e pela mensagem descobres quem recusou. As que começam por "Já existe" e "Não existe" vêm do inventário, e as que falam da quantidade vêm do setter do item. Os registos aceites não mostram nada.

No programa principal, em lado nenhum aparece `Item(...)` nem uma variável como `flecha`. Os itens nascem dentro do inventário, e o programa fala sempre com ele, pelos códigos: é a composição do modelo, escrita em Python.

## Erros frequentes

O programa de partida é o do exemplo guiado, menos no último erro.

### `ValueError: Não existe nenhum item com o código A02.`

A tocha A02 foi registada no início, mas o programa para no pedido de lhe retirar 2, a dizer que ela não existe. O `raise` de `_procurar` ficou quatro espaços mais à direita, dentro do `for`. Assim, a primeira volta que não encontra o código lança logo a exceção, e só o primeiro item da lista chega a ser encontrado. A recusa do A03 parecia certa, porque esse código não existe mesmo. Alinha o `raise` com o `for`.

### `NameError: name '_procurar' is not defined`

Falta o `self.`, em `item = _procurar(codigo)`. Sem ele, o Python procura uma função solta com esse nome, fora das classes, e não a encontra. Dentro de um método, os outros métodos do mesmo objeto alcançam-se através do `self`. As versões recentes do Python sugerem-no, com `Did you mean: 'self._procurar'?`.

### `AttributeError: 'Inventario' object has no attribute '_itens'`

O construtor criou a lista com um nome, como `self._item = []`, e os outros métodos procuram-na com outro. Para o Python, são dois atributos diferentes. Escreve o mesmo nome em todas as linhas.

### `TypeError: can only concatenate str (not "int") to str`

O código foi escrito como número, em `inventario.quantidade_de(7)`. Nenhum item tem esse código, e o `_procurar` chega ao `raise`. Mas juntar o 7 ao texto da mensagem, com o `+`, falha antes de o `ValueError` ser lançado. O `except ValueError` não apanha um `TypeError`, e o programa para apesar do `try`. Neste inventário, os códigos são textos, entre aspas.

### `TypeError: 'Item' object is not subscriptable`

No programa da lista, o ciclo ficou `for itens in itens:`, e o `print` de dentro também usa `itens`. Em cada volta, a variável do ciclo passa a apontar para um elemento da lista. Com o mesmo nome da lista, no fim do ciclo `itens` aponta para a tocha, e `itens[0]` já não faz sentido: um objeto `Item` não tem posições. Dá à variável do ciclo o singular da lista: `for item in itens:`.

## Palavras novas deste guia

- Responsabilidades de uma classe: o que os seus objetos sabem e fazem.
- Relação "tem": liga um todo às suas partes, ou um objeto aos objetos que ele guarda e usa.
- Relação "é um": liga um tipo particular a um tipo mais geral, como um carro a um veículo.
- Árvore de especialização: cada ramo liga um tipo geral a um tipo mais particular; lê-se de baixo para cima, com "é um".
- Árvore de partes: cada ramo liga um todo a uma parte sua; lê-se de cima para baixo, com "tem".
- Composição: a relação "tem" em que a parte só faz sentido dentro do todo, que a cria.
- Agregação: a relação "tem" em que o todo junta partes que existem por si.
- Modelo: a descrição por palavras das classes de um programa, do que cada uma guarda e faz, e das relações entre elas.
- Acumulador: uma variável preparada antes de um ciclo, que junta em cada volta uma parte do resultado.
- Encaminhamento: o objeto que recebe um pedido encontra o objeto que o sabe cumprir e passa-lho.
- Cadeia de chamadas: a fila com o programa principal, os métodos parados à espera e, no fim, o método que o Python está a executar.
- Traceback: a mensagem de erro com as linhas `File`, que mostra a cadeia de chamadas no momento em que a exceção nasceu.

## O que vem a seguir

No tema seguinte, [Herança e polimorfismo](05-heranca-polimorfismo.md), a relação "é um" passa a código, com a herança.

![Rodapé](../imagens/rodape.png)
