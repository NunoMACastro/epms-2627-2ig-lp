![Cabeçalho](../imagens/cabecalho.png)

# Objetos, classes e instâncias

Neste guia, cada item do inventário passa a ser um objeto do Python, que guarda os seus dados e sabe fazer as suas operações. Vês como uma classe descreve todos os itens de uma só vez, como se criam objetos a partir dela e como se lhes fazem pedidos.

Usa o que viste no guia anterior sobre o objeto, o estado de um item e o valor que uma função devolve. Rever: [A outra maneira: programação orientada a objetos](01-entidades-estado-acoes.md#a-outra-maneira-programação-orientada-a-objetos), [Estado: como está a informação neste momento](01-entidades-estado-acoes.md#estado-como-está-a-informação-neste-momento) e [A função devolve um valor, e a atribuição guarda-o](01-entidades-estado-acoes.md#a-função-devolve-um-valor-e-a-atribuição-guarda-o). Para praticar: [laboratório](laboratorios/02-objetos-classes-instancias-laboratorio.md) e [ficha de exercícios](exercicios/02-objetos-classes-instancias-exercicios.md).

## Neste guia

1. [Parte 1: Dois objetos e a classe que os descreve](#parte-1-dois-objetos-e-a-classe-que-os-descreve)
2. [Parte 2: A classe Item em Python](#parte-2-a-classe-item-em-python)
3. [Exemplo guiado: três pedidos a dois itens](#exemplo-guiado-três-pedidos-a-dois-itens)

## Parte 1: Dois objetos e a classe que os descreve

No guia anterior, a flecha e a tocha ficaram guardadas em seis variáveis soltas, e um engano fez a conta da tocha com a quantidade da flecha. Agora cada item passa a ser um objeto. Nesta parte, ainda sem código, vês o que cada objeto guarda, o que se lhe pode pedir e a descrição comum aos dois.

### Um objeto reúne dados e operações

O objeto da flecha junta o código, o nome e a quantidade da flecha com as operações que se lhe podem pedir. O objeto da tocha faz o mesmo com os dados da tocha.

Cada dado guardado num objeto é um **atributo**, com um nome e um valor. Os dois objetos têm os mesmos atributos, com valores diferentes:

| Atributo | Na flecha | Na tocha |
| --- | --- | --- |
| `codigo` | `"A01"` | `"A02"` |
| `nome` | `"Flecha"` | `"Tocha"` |
| `quantidade` | `6` | `2` |

O atributo é o sítio onde se guarda uma informação, e o valor é o que lá está agora. Depois de o jogador disparar duas flechas, o atributo continua a chamar-se `quantidade`, e o valor passa a ser 4. O estado de um objeto é o conjunto dos valores dos seus atributos, num certo momento.

<details>
<summary>Para ires mais longe: atributo ou propriedade</summary>

Noutras linguagens de programação, aos atributos também se chama propriedades. Em Python, propriedade é outra coisa: um atributo em que cada leitura e cada escrita passam por um método. As propriedades aparecem no guia [Encapsulamento e contratos](03-encapsulamento-contratos.md).

</details>

### Método: uma operação que pertence ao objeto

Dizer só "retirar" não chega. Um pedido diz quem o recebe, que operação se pede e, quando é preciso, com que valor, como em "à flecha, retira duas unidades". A flecha passa de 6 para 4, e a tocha, que não recebeu o pedido, continua com 2.

A uma operação que pertence a um objeto chama-se **método**. Como uma função, um método tem um nome, pode receber valores e pode devolver um resultado. A diferença é que trabalha sobre os dados do objeto a que pertence. Pode mudá-los, como o de retirar, ou só lê-los, como um que consulte a quantidade.

Também como numa função, definir um método e chamá-lo são momentos diferentes. Define-se uma só vez, quando se escrevem as instruções. Chama-se quando se quer que elas corram sobre um objeto, uma vez, muitas ou nenhuma. Guardar o número de um amigo no telemóvel também não é ligar-lhe.

### Classe: a descrição comum

Os dois itens têm valores diferentes, mas a mesma organização. Têm ambos um código, um nome e uma quantidade, e a qualquer um se pode pedir que retire unidades, da mesma maneira.

Em vez de descrever isto outra vez para cada item, escreve-se uma descrição comum, uma só vez. Essa descrição é uma **classe**: diz que dados e que operações têm todos os objetos de um certo tipo. A classe `Item` diz três coisas:

- cada item tem um código, um nome e uma quantidade;
- cada item é criado com esses três valores;
- a cada item pode pedir-se que retire unidades.

Por agora, retirar é a única operação da classe. A de adicionar escreve-se no guia seguinte.

A classe descreve como são os itens, mas não é nenhum deles. Acontece o mesmo nos jogos em que escolhes uma classe, como guerreiro ou mago. "Guerreiro" diz que dados tem cada guerreiro, como a vida e a força, e o que ele sabe fazer. Não é nenhum jogador. Cada guerreiro tem a sua própria vida, e, quando um perde vida, os outros não perdem nada.

Um engano habitual é querer uma classe `Flecha` e outra `Tocha`. Uma classe nova só se justifica quando os objetos precisam de dados ou de operações diferentes. As flechas e as tochas guardam a mesma informação e aceitam os mesmos pedidos: "Flecha" e "Tocha" são só valores do atributo `nome`.

### Classe e instância

A cada objeto feito a partir de uma classe chama-se **instância** dessa classe. A flecha e a tocha são duas instâncias de `Item`. "Objeto" é a palavra geral, e "instância de `Item`" diz o mesmo, a lembrar de que classe o objeto veio. Criar um objeto a partir de uma classe é **instanciar**.

```mermaid
flowchart TB
    classe["classe Item<br>atributos: codigo, nome, quantidade<br>método: retirar"]
    classe -- "instanciar" --> flecha["instância de Item<br>codigo A01<br>nome Flecha<br>quantidade 6"]
    classe -- "instanciar" --> tocha["instância de Item<br>codigo A02<br>nome Tocha<br>quantidade 2"]
```

A classe, em cima, não tem valores. Cada instância, em baixo, tem os seus. As setas mostram de onde vem cada objeto, e não pedidos nem unidades a passar de um lado para o outro.

## Parte 2: A classe Item em Python

Os programas desta parte experimentam-se num ficheiro `itens.py`, com o Python 3.10 ou mais recente. Quando o guia só mostra as linhas que vêm depois da classe, ficam no lugar das que lá estavam.

### Uma classe e dois objetos

Este programa escreve a classe `Item`, cria com ela a flecha e a tocha e mostra os atributos de cada uma.

```python
# itens.py: a classe Item e dois itens do inventário.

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

O programa mostra:

```text
A01 Flecha 6
A02 Tocha 2
```

Leitura guiada: começa pela linha `flecha = Item("A01", "Flecha", 6)`. Cria uma instância da classe com os três valores entre parênteses, e a variável `flecha` fica a apontar para ela. A linha de baixo faz o mesmo com a tocha. No fim, os dois `print` consultam os atributos: `flecha.nome` lê-se "o atributo `nome` do objeto `flecha`", e o ponto liga o objeto ao atributo.

Não confundas `flecha`, a variável, com `"Flecha"`, o valor do atributo `nome`. A variável serve quem escreve o programa, e o atributo serve quem joga.

A classe começa em `class Item:`, e tudo o que está indentado por baixo pertence-lhe. Lá dentro estão a docstring da classe e o método `__init__`, que as secções seguintes explicam, com as três linhas que começam por `self.`. Ler a classe não cria nenhum objeto: o programa só com ela não mostra nada.

Os nomes das classes escrevem-se com maiúscula inicial, e os das variáveis com minúsculas. O Python não obriga, mas toda a gente segue esta convenção, porque ajuda a ler: `Item` é a descrição, e `flecha` é um item concreto.

### Quando é que o construtor trabalha

O programa nunca chama o `__init__` pelo nome. Escreve `Item(...)`, e é o Python que chama esse método, sozinho.

O método `__init__`, com dois sublinhados de cada lado, é o **construtor** da classe: o Python executa-o sempre que se cria um objeto dela. O nome vem do inglês *initialize*, inicializar. O trabalho dele é dar os valores iniciais aos atributos, para nenhum item começar a existir sem código, sem nome ou sem quantidade.

Na linha `flecha = Item("A01", "Flecha", 6)`, o Python faz quatro coisas, por esta ordem:

1. Cria um objeto novo da classe `Item`, ainda sem atributos.
2. Chama o construtor, com o objeto novo no primeiro parâmetro, `self`, e os três valores em `codigo`, `nome` e `quantidade`.
3. O construtor guarda os três valores em três atributos do objeto novo.
4. O objeto, já preparado, fica com o nome `flecha`.

O construtor tem quatro parâmetros, e a chamada só leva três valores. O primeiro, o **`self`** (em inglês, "o próprio"), é o Python que o preenche, e não se escreve na chamada. Dentro de um método, `self` é o objeto sobre o qual o método está a trabalhar. Quem escreve a classe não sabe se vai ser a flecha, a tocha ou um item que ainda não existe. Por isso escreve `self`, que quer dizer "este item, seja ele qual for".

O construtor está escrito uma vez e trabalha duas, uma por cada `Item(...)`, no momento em que essa linha corre:

| Linha que o chama | `self` | `codigo` | `nome` | `quantidade` |
| --- | --- | --- | --- | ---: |
| `flecha = Item("A01", "Flecha", 6)` | O objeto que vai ficar com o nome `flecha` | `"A01"` | `"Flecha"` | `6` |
| `tocha = Item("A02", "Tocha", 2)` | O objeto que vai ficar com o nome `tocha` | `"A02"` | `"Tocha"` | `2` |

### O que mostra um objeto inteiro

Até aqui, cada atributo foi pedido pelo nome, com o ponto. Com `print(flecha)`, sem dizer que atributo queres, aparece uma linha parecida com esta:

```text
<__main__.Item object at 0x104a01fd0>
```

É um objeto (em inglês, *object*) da classe `Item`. O `__main__` é o nome que o Python dá ao programa que está a correr. O número depois de `at` é o sítio da memória onde o objeto ficou guardado, e em geral muda de uma execução para a outra. Com `print(tocha)` aparece outro número, porque são dois objetos. O Python não adivinha que atributos queres ver, e por isso cada um se pede pelo nome.

### O `self.` decide o que fica no objeto

Na linha `self.codigo = codigo`, a palavra `codigo` aparece dos dois lados, e cada lado é uma coisa diferente:

| Lado | O que é | Quanto tempo dura |
| --- | --- | --- |
| À direita, `codigo` | O parâmetro, com o valor que chegou na chamada, como `"A01"` | Só enquanto o construtor corre |
| À esquerda, `self.codigo` | O atributo do objeto que está a ser criado | Fica no objeto, e lê-se mais tarde com `flecha.codigo` |

A linha lê-se "guarda no atributo `codigo` deste objeto o valor que chegou no parâmetro `codigo`". Os dois nomes são iguais porque é prático, mas podiam ser diferentes. O que faz de `self.codigo` um atributo é o `self.` à frente.

Se faltar o `self.` numa destas linhas, como em `nome = nome`, o Python não se queixa dela, porque é uma atribuição válida. Mas o valor fica numa variável do construtor, que desaparece quando ele acaba, e o objeto fica sem o atributo `nome`. O erro só aparece mais tarde, quando o programa pede `flecha.nome`.

<details>
<summary>Para ires mais longe: o nome `self`</summary>

O Python põe o objeto no primeiro parâmetro do método, seja qual for o nome desse parâmetro. O nome `self` não é uma palavra da linguagem, como `def` e `class`, mas é o que toda a gente usa e espera ler. Por isso, escreve-se sempre `self`.

</details>

### O método retirar em Python

Agora a classe ganha o método `retirar`, e o programa faz o pedido da Parte 1: à flecha, retira duas unidades.

```python
# itens.py: a classe Item, com o método retirar.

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

O programa mostra:

```text
Antes: 6 2
Depois: 4 2
Devolvido: 4
```

O método escreve-se dentro da classe, com a mesma indentação do construtor, e também tem o `self` como primeiro parâmetro. Na chamada `flecha.retirar(2)` está o pedido todo: quem o recebe, a operação e o valor. Ao valor concreto que ocupa um parâmetro numa chamada chama-se **argumento**. O diagrama mostra para onde vai cada parte:

```mermaid
flowchart LR
    subgraph chamada["a chamada: flecha.retirar(2)"]
        c["flecha"]
        d["2"]
    end
    subgraph metodo["o método: def retirar(self, unidades)"]
        s["self"]
        u["unidades"]
    end
    c -- "o objeto antes do ponto" --> s
    d -- "o argumento" --> u
```

O objeto que está antes do ponto vai para o `self`, e por isso não se escreve entre os parênteses. Dentro do método, as duas linhas correm assim:

| Linha do método | O que acontece, com o `self` a ser a flecha | `flecha.quantidade` | `tocha.quantidade` |
| --- | --- | ---: | ---: |
| `self.quantidade = self.quantidade - unidades` | Calcula 6 - 2, à direita, e guarda o 4 no atributo da flecha | 4 | 2 |
| `return self.quantidade` | Devolve o 4 a quem chamou, e a linha do pedido guarda-o em `restante` | 4 | 2 |

Neste pedido, o método não lê nem escreve a quantidade da tocha, porque o `self` é a flecha. E devolver não é mostrar: o `return` entrega o valor ao programa, e só o `print` o mostra no ecrã.

Um método que não precisa de nenhum valor tem só o `self` entre os parênteses, como este:

```python partial
    def consultar(self):
        """Devolve a quantidade deste item, sem a mudar."""
        return self.quantidade
```

Chama-se com os parênteses vazios. Com a flecha a 4, `print(flecha.consultar())` mostra `4`.

Com a função [do guia anterior](01-entidades-estado-acoes.md#a-função-devolve-um-valor-e-a-atribuição-guarda-o), um pedido sem a atribuição deixava a variável com 6. Com o método é diferente. Se a linha fosse só `flecha.retirar(2)`, a flecha ficava com 4 na mesma, porque a mudança acontece dentro do objeto. Perdia-se só o valor devolvido.

Esta versão ainda não tem o `if` da função do guia anterior. Como diz a docstring, não verifica nada: pedir 9 a uma flecha com 6 deixava-a com -3. O guia seguinte resolve-o.

<details>
<summary>Para ires mais longe: a forma longa da chamada</summary>

A chamada `flecha.retirar(2)` dá o mesmo que `Item.retirar(flecha, 2)`: "executa o método `retirar` da classe `Item`, com o `self` igual a `flecha` e `unidades` igual a 2". Assim vê-se bem quem é o `self`, mas nos programas usa-se sempre a forma curta.

</details>

### Cada instância é um objeto diferente

Cada `Item(...)` cria um objeto novo, com os seus próprios atributos. Mas há linhas que parecem criar um item e não criam. Este programa tem uma. As duas últimas linhas usam o **`is`** (em inglês, "é"), que pergunta se dois nomes apontam para o mesmo objeto e dá `True` ou `False`. A classe é a mesma:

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

O pedido é feito através do nome `mesma_flecha`, e quem perde a unidade é a flecha:

```text
Flecha: 5
Tocha: 2
True
False
```

A linha `mesma_flecha = flecha` não tem `Item(...)`, e por isso não cria nenhum item: dá um segundo nome ao objeto que já existia. O objeto é como uma caixa, e uma variável é uma etiqueta colada nela. A caixa da flecha tem agora duas etiquetas, e um pedido feito por qualquer uma chega à mesma caixa.

```mermaid
flowchart LR
    n1>"flecha"] --> o1["objeto: A01, Flecha, quantidade 5"]
    n2>"mesma_flecha"] --> o1
    n3>"tocha"] --> o2["objeto: A02, Tocha, quantidade 2"]
```

Há três nomes e só dois objetos, porque o programa só tem duas chamadas a `Item(...)`. Por isso `flecha is mesma_flecha` dá `True`, e `flecha is tocha` dá `False`.

O `is` pergunta pelo mesmo objeto, e não pelos mesmos valores. Se a terceira linha fosse `mesma_flecha = Item("A01", "Flecha", 6)`, havia uma terceira caixa, com os valores com que a flecha começou. E `flecha is mesma_flecha` dava `False`. O inventário ficava com dois itens A01, contra a regra do código único, e o Python deixava fazê-lo sem aviso.

## Exemplo guiado: três pedidos a dois itens

O problema: a flecha tem 6 unidades e a tocha tem 2. O programa faz três pedidos: retirar 2 à flecha, retirar 1 à tocha e retirar 1 à flecha. O que devolve cada pedido, e com que quantidade fica cada item?

Primeiro, faz-se o traço, com uma linha por pedido. Em cada linha, começa-se por ver quem é o `self`, porque é só esse objeto que muda. A conta parte da quantidade que ele tem nesse momento.

| Pedido | `self` | `unidades` | A conta | Flecha | Tocha | Devolve |
| --- | --- | ---: | --- | ---: | ---: | ---: |
| Início | | | | 6 | 2 | |
| `flecha.retirar(2)` | flecha | 2 | 6 - 2 | 4 | 2 | 4 |
| `tocha.retirar(1)` | tocha | 1 | 2 - 1 | 4 | 1 | 1 |
| `flecha.retirar(1)` | flecha | 1 | 4 - 1 | 3 | 1 | 3 |

O método está escrito uma vez e correu três. No segundo pedido, o `self` é a tocha, e a flecha fica com as 4 que tinha. No terceiro, volta a ser a flecha, que parte de 4, e não de 6: o objeto guardou o que o primeiro pedido lhe fez.

Depois, confirma-se em Python, com a classe de [O método retirar em Python](#o-método-retirar-em-python):

```python partial
flecha = Item("A01", "Flecha", 6)
tocha = Item("A02", "Tocha", 2)

print("Pedido 1:", flecha.retirar(2))
print("Pedido 2:", tocha.retirar(1))
print("Pedido 3:", flecha.retirar(1))
print(flecha.codigo, flecha.nome, flecha.quantidade)
print(tocha.codigo, tocha.nome, tocha.quantidade)
```

O programa mostra:

```text
Pedido 1: 4
Pedido 2: 1
Pedido 3: 3
A01 Flecha 3
A02 Tocha 1
```

As três primeiras linhas são a última coluna do traço. As outras duas mostram o estado de cada item no fim: o código e o nome são os do início, e só a quantidade mudou.

## Erros frequentes

Numa mensagem de erro, lê primeiro a última linha, que diz o tipo de erro e o que aconteceu. As linhas de cima mostram em que linha do programa o Python parou.

### `TypeError: Item() takes no arguments`

Com o construtor escrito `_init_`, o primeiro programa mostra isto:

```text
Traceback (most recent call last):
  File ".../itens.py", line 13, in <module>
    flecha = Item("A01", "Flecha", 6)
TypeError: Item() takes no arguments
```

No lugar dos três pontos aparece a pasta do teu ficheiro. O programa parou na linha 13, a que cria o primeiro item, e a última linha diz que `Item()` não aceita argumentos. A causa está mais acima, na linha 6. O Python só reconhece como construtor um método chamado exatamente `__init__`, com dois sublinhados de cada lado. Com outro nome, a classe fica sem construtor que receba valores.

### `AttributeError: 'Item' object has no attribute 'retirar'`

O `AttributeError` aparece quando se pede a um objeto um atributo que ele não tem, e o Python chama atributos também aos métodos. Acontece quando a linha `def retirar` fica encostada à margem: o Python aceita-a como uma função solta, e os objetos `Item` ficam sem o método. Põe o `def` com quatro espaços, como o do construtor, e as linhas de dentro com oito.

### `NameError: name 'item' is not defined`

A classe foi escrita com maiúscula e a chamada com minúscula, como em `flecha = item("A01", "Flecha", 6)`. Para o Python, são dois nomes diferentes. A partir do Python 3.10, a mensagem acaba com `Did you mean: 'Item'?`, que quer dizer "querias dizer `Item`?".

### `IndentationError: expected an indented block after function definition on line 6`

As linhas de dentro do construtor, com a docstring, ficaram com quatro espaços, a mesma indentação do `def`. O Python esperava um bloco indentado depois da linha 6, a do `def __init__`, e nem começa a executar o programa. Põe o `def` com quatro espaços e todas as linhas de dentro com oito, incluindo a docstring.

Se só as três linhas que começam por `self.` ficarem com quatro espaços, a mensagem é outra, e engana: `NameError: name 'codigo' is not defined`. Essas linhas ficaram fora do construtor, onde o parâmetro `codigo` não existe. A correção é a mesma.

## Palavras novas deste guia

- Atributo: um dado guardado num objeto, com um nome e um valor; na flecha, o atributo `quantidade` tem o valor 6.
- Método: uma operação que pertence a um objeto e trabalha sobre os dados dele, como `retirar`.
- Classe: a descrição comum, escrita uma só vez, dos dados e das operações de todos os objetos de um certo tipo, como `Item`.
- Instância: um objeto feito a partir de uma classe; a flecha e a tocha são duas instâncias de `Item`.
- Instanciar: criar um objeto a partir de uma classe.
- Construtor: o método `__init__`, que o Python executa sempre que se cria um objeto, para dar valores iniciais aos atributos.
- `self`: dentro de um método, o objeto sobre o qual o método está a trabalhar; no construtor, o objeto que está a ser criado.
- Argumento: o valor concreto que ocupa um parâmetro numa chamada, como o `2` em `flecha.retirar(2)`.
- `is`: a palavra que pergunta se dois nomes apontam para o mesmo objeto, e dá `True` ou `False`.

## O que vem a seguir

No tema seguinte, [Encapsulamento e contratos](03-encapsulamento-contratos.md), o próprio item passa a recusar um pedido impossível, como retirar 9 unidades a uma flecha com 6.

![Rodapé](../imagens/rodape.png)
