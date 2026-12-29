![Cabeçalho](../imagens/cabecalho.png)

# Encapsulamento e contratos

Neste guia, o próprio item passa a recusar um pedido impossível, como retirar 9 flechas quando só há 6. Quando recusa, deixa a quantidade como estava. Vês as ferramentas do Python para isso, do `raise` à propriedade, e vês como se escreve o contrato das operações de adicionar e de retirar.

Usa a classe `Item` do guia anterior, as regras do inventário e a leitura de uma mensagem de erro. Rever: [O método retirar em Python](02-objetos-classes-instancias.md#o-método-retirar-em-python), [Quando é que o construtor trabalha](02-objetos-classes-instancias.md#quando-é-que-o-construtor-trabalha), [Uma operação tem de respeitar regras](01-entidades-estado-acoes.md#uma-operação-tem-de-respeitar-regras) e [Erros frequentes](02-objetos-classes-instancias.md#erros-frequentes). Para praticar: [laboratório](laboratorios/03-encapsulamento-contratos-laboratorio.md) e [ficha de exercícios](exercicios/03-encapsulamento-contratos-exercicios.md).

## Neste guia

1. [Parte 1: O item protege a sua quantidade](#parte-1-o-item-protege-a-sua-quantidade)
2. [Parte 2: Recusar um valor inválido](#parte-2-recusar-um-valor-inválido)
3. [Parte 3: A propriedade e os contratos](#parte-3-a-propriedade-e-os-contratos)
4. [Exemplo guiado: construir o método retirar](#exemplo-guiado-construir-o-método-retirar)

## Parte 1: O item protege a sua quantidade

Nesta parte vês o que corre mal quando nada protege a quantidade, e as ideias que o resolvem. Cada programa experimenta-se num ficheiro com o nome que está na primeira linha dele, com o Python 3.10 ou mais recente. Quando o guia só mostra as linhas do programa principal, substituem as que estavam por baixo da classe.

### Nada impede uma quantidade impossível

Um programa a sério recebe pedidos errados: números a mais, números negativos, números com casas decimais e até texto. Este programa faz três coisas que não deviam ser possíveis:

```python
# item.py: um item sem regras, e três coisas que não deviam ser possíveis.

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

O Python aceita as três, sem se queixar:

```text
Depois de retirar 9: -3
Depois de escrever 2.5: 2.5
Depois de escrever muitas: muitas
```

Ninguém tem -3 flechas. O erro só se nota mais tarde, quando outra linha usa o valor estragado. Com mais um pedido no fim do programa, `flecha.retirar(1)`, depois de uma linha em branco, aparece isto:

```text
Traceback (most recent call last):
  File ".../item.py", line 28, in <module>
    flecha.retirar(1)
    ~~~~~~~~~~~~~~^^^
  File ".../item.py", line 14, in retirar
    self.quantidade = self.quantidade - unidades
                      ~~~~~~~~~~~~~~~~^~~~~~~~~~
TypeError: unsupported operand type(s) for -: 'str' and 'int'
```

No lugar dos três pontos aparece a pasta do teu ficheiro. As linhas com `~` e `^` apontam a parte da instrução que falhou, e só aparecem a partir do Python 3.11. A mensagem lê-se de baixo para cima:

| O que se lê | O que diz |
| --- | --- |
| `TypeError: unsupported operand…` | O erro: a conta `-` não se faz entre um `str`, um texto, e um `int`, um número inteiro |
| `line 14, in retirar` | Onde o erro aconteceu: dentro do método |
| `line 28, in <module>` | Que linha chamou esse método, no programa principal: as linhas depois da classe, a que o Python chama `<module>` |

A causa não está em nenhuma das duas linhas. Está na 25, que guardou "muitas". Um estado errado raramente rebenta no sítio onde foi criado.

O -3 é um **erro de lógica**: o programa continua a correr e dá um resultado errado, sem avisar ninguém. O `TypeError` é um **erro de execução**: para o programa a meio, com uma mensagem. O terceiro tipo é o erro de escrita, como o `IndentationError` do guia anterior, que o Python encontra antes de o programa começar.

Mostrar uma mensagem depois de guardar -3 também não resolvia nada, porque nessa altura a informação já está errada. A regra que este guia segue tem três partes: verificar primeiro, alterar só se estiver tudo bem e, quando o pedido é recusado, deixar os dados como estavam.

### As regras que devem continuar verdadeiras

No inventário, a quantidade é um número inteiro não negativo. Diz-se que um item está num **estado válido** quando todos os seus valores cumprem as regras do problema. Com 4 flechas, o item está num estado válido; com -3, não está.

A regra da quantidade tem de ser verdadeira antes e depois de cada operação, durante toda a vida do item. A uma regra assim, que tem de continuar verdadeira enquanto o programa funciona, chama-se **invariante**. Os valores variam, mas a regra não: "a quantidade de um item é sempre um inteiro maior ou igual a zero".

Os pedidos têm uma regra própria: adicionar e retirar pedem um número inteiro positivo. E, depois de cada pedido, o item tem de continuar num estado válido. Por isso não se retira mais do que o que existe.

"O estado é válido?" e "o pedido é válido?" são perguntas diferentes, como viste com os [dois zeros](01-entidades-estado-acoes.md#uma-operação-tem-de-respeitar-regras). Ficar com 0 flechas é um estado válido, e pedir para retirar 0 não é um pedido válido. No jogo, um item que chega a 0 desaparece do inventário; no nosso programa fica lá, com quantidade 0.

### Quem deve proteger a quantidade

Num jogo, a quantidade de flechas muda em vários sítios do programa: quando disparas o arco, quando fabricas flechas e quando as tiras de um baú. Se cada sítio escrever diretamente na quantidade, cada um tem de se lembrar das mesmas verificações. Basta um esquecer-se para o item ficar num estado inválido.

A outra maneira é cada sítio fazer o pedido ao item, e o item decidir se o pode cumprir. As verificações ficam escritas uma só vez, dentro da classe.

```mermaid
flowchart LR
    subgraph sem["cada sítio escreve na quantidade"]
        direction TB
        e1["disparar"] -- "escreve" --> q1["quantidade"]
        r1["fabricar"] -- "escreve" --> q1
        c1["tirar de um baú"] -- "escreve" --> q1
    end
    subgraph com["cada sítio pede ao item"]
        direction TB
        e2["disparar"] -- "pede" --> a["item<br>verifica o pedido"]
        r2["fabricar"] -- "pede" --> a
        c2["tirar de um baú"] -- "pede" --> a
        a -- "só se for válido" --> q2["quantidade"]
    end
    sem ~~~ com
```

No primeiro quadro, os três sítios escrevem na quantidade, e cada um tem de saber as regras. No segundo, só o item escreve nela, depois de verificar o pedido.

Esta organização é o **encapsulamento**: o objeto junta o estado e as operações e fica responsável por manter o estado válido. Juntar dados e métodos na mesma classe não chega. A classe do primeiro programa já os juntava, e mesmo assim deixou guardar -3. Só há encapsulamento quando os métodos controlam as alterações.

A maneira como a quantidade fica guardada dentro do objeto é assunto da classe. O código de fora usa as operações e confia que elas respeitam as regras. É como num servidor do jogo: o teu computador não muda o teu inventário, pede, e o servidor decide se podes. E, se um dia a regra mudar, só a classe muda. O resto do programa continua a fazer os mesmos pedidos.

### Interface pública: aquilo que o objeto deixa usar

Chama-se **interface pública** de um objeto ao que ele deixa usar a quem está de fora: as operações e os dados. Aqui, "interface" não quer dizer um ecrã com botões. É a fronteira entre o objeto e o resto do programa. No fim deste guia, a interface pública de um item tem estas operações:

| Operação | O que recebe | O que devolve | Muda a quantidade? |
| --- | --- | --- | --- |
| Consultar a quantidade | Nada | A quantidade atual | Não |
| Acertar a quantidade | O novo valor | Nada, ou uma recusa | Só se o valor for válido |
| Adicionar unidades | Quantas adicionar | Nada, ou uma recusa | Só se o pedido for válido |
| Retirar unidades | Quantas retirar | Nada, ou uma recusa | Só se o pedido for válido |

Quem usa estas operações precisa de saber o que cada uma faz e quando é recusada. Não precisa de saber com que nome a quantidade está guardada dentro do objeto.

## Parte 2: Recusar um valor inválido

Nesta parte, a classe aprende a recusar, uma ferramenta de cada vez, e cada programa resolve um problema que o anterior deixou.

### Um set que verifica, mas não obriga

Um método get devolve o valor de um atributo, e um método set muda-o. Em inglês, *get* quer dizer obter, e *set* quer dizer definir. Mudar a quantidade através de um set tem uma vantagem: o método pode verificar o valor antes de o guardar. Começam aqui por ser dois métodos normais.

Para saber se o valor é um número inteiro, usa-se a função **`isinstance`**, do inglês *is instance*, "é instância de". `isinstance(valor, int)` pergunta "o valor é um `int`?" e devolve `True` ou `False`. Dá `True` com 4, e dá `False` com 2.5 e também com o texto `"4"`.

```python
# item.py: os métodos get e set, com um set que recusa com print.

class Item:
    """Um item do inventário do jogo, com métodos get e set para a quantidade."""

    def __init__(self, codigo, nome, quantidade):
        """Guarda os dados iniciais do item."""
        self.codigo = codigo
        self.nome = nome
        self.quantidade = quantidade

    def get_quantidade(self):
        """Devolve a quantidade atual, sem a alterar."""
        return self.quantidade

    def set_quantidade(self, valor):
        """Muda a quantidade, mas só se o valor for um inteiro não negativo."""
        if isinstance(valor, int) and valor >= 0:
            self.quantidade = valor
        else:
            print("Valor recusado:", valor)


flecha = Item("A01", "Flecha", 6)

flecha.set_quantidade(-3)
print("Depois do set com -3:", flecha.get_quantidade())

flecha.quantidade = -3
print("Depois da escrita direta:", flecha.get_quantidade())
```

O programa tenta guardar -3 duas vezes, primeiro com um pedido ao set e depois com uma escrita direta no atributo:

```text
Valor recusado: -3
Depois do set com -3: 6
Depois da escrita direta: -3
```

O set recusou, mas a escrita direta passou ao lado da verificação. É o primeiro problema: nada obriga a usar o set, e o atributo continua aberto a quem quiser escrever nele.

O segundo problema está na maneira de recusar. Uma pessoa a olhar para o ecrã vê a mensagem, mas o código que chamou o set não fica a saber da recusa. Um método sem `return` devolve **`None`**, o valor do Python que quer dizer "nada". O set devolve `None` quando guarda e também quando recusa.

### O sublinhado: um atributo privado por convenção

Para o primeiro problema, o atributo onde a quantidade fica guardada passa a chamar-se `_quantidade`, com um sublinhado no início. Em Python, um nome que começa por sublinhado avisa que é interno da classe e que o código de fora não o deve usar. A um atributo destes chama-se **atributo privado por convenção**. Os métodos da classe usam-no à vontade, e quem está de fora usa os métodos.

"Convenção" quer dizer que é um acordo entre programadores, e não uma regra que o Python faça cumprir. Nada impede alguém de escrever `flecha._quantidade = -3` fora da classe, e o Python guarda o -3: depois dessa linha, `print(flecha.get_quantidade())` mostra `-3`. O sublinhado funciona como a placa "Reservado a funcionários" numa porta destrancada. Mesmo assim ajuda, porque uma linha dessas, fora da classe, salta à vista de quem lê o código.

<details>
<summary>Para ires mais longe: outras formas de esconder um atributo</summary>

Em Python, um nome com dois sublinhados no início, como `__quantidade`, torna o acesso de fora mais difícil, mas também não o impede. Outras linguagens fazem de outra maneira: o JavaScript tem campos privados que a própria linguagem não deixa usar fora da classe. O Python escolheu confiar nos programadores.

</details>

### Recusar a sério, com `raise`

Para o segundo problema, a recusa tem de chegar ao código que fez o pedido, de uma forma que ele não possa ignorar. Em Python, isso faz-se com uma exceção.

Já viste várias: o `TypeError` do primeiro programa é uma, e o `NameError` do guia anterior é outra. Com `int("abc")` aparece mais uma, `ValueError: invalid literal for int() with base 10: 'abc'`, porque "abc" não é um número. Uma **exceção** é um sinal de que alguma coisa correu mal, que interrompe o funcionamento normal do programa. `ValueError`, erro de valor, é o tipo de exceção para um valor que não serve. Depois dos dois pontos vem a mensagem.

O teu código também pode lançar exceções, com a instrução **`raise`** (em inglês, levantar). Escreve-se o tipo da exceção e, entre parênteses, a mensagem. Esta função, ainda sem nenhuma classe, faz as contas às tochas que colocas na parede:

```python
# tochas.py: uma função que recusa um pedido impossível.

def colocar_tochas(tochas, quantas):
    """Devolve as tochas que ficam; lança ValueError se quiseres colocar mais do que as que tens."""
    if quantas > tochas:
        raise ValueError("Não tens tochas suficientes.")
    return tochas - quantas


print(colocar_tochas(8, 3))
print(colocar_tochas(8, 9))
print("Fim do programa.")
```

O programa mostra um número e para na segunda chamada:

```text
5
Traceback (most recent call last):
  File ".../tochas.py", line 11, in <module>
    print(colocar_tochas(8, 9))
          ~~~~~~~~~~~~~~^^^^^^
  File ".../tochas.py", line 6, in colocar_tochas
    raise ValueError("Não tens tochas suficientes.")
ValueError: Não tens tochas suficientes.
```

Linha a linha, as duas chamadas fazem isto:

| Linha da função | `colocar_tochas(8, 3)` | `colocar_tochas(8, 9)` |
| --- | --- | --- |
| `if quantas > tochas:` | `3 > 8` é `False`: salta o bloco | `9 > 8` é `True`: entra no bloco |
| `raise ValueError(...)` | Não corre | Lança a exceção, e a função acaba aqui |
| `return tochas - quantas` | Devolve 5 | Não corre |
| O `print` que a chamou | Mostra 5 | Não mostra nada: não recebeu nenhum valor |

O `raise` acaba a função nessa linha, como o `return`, mas não entrega um valor. A exceção volta para o código que fez o pedido. Aqui ninguém a apanhou, e por isso o programa parou, e o `Fim do programa.` não apareceu.

Sem o `raise`, a segunda chamada devolvia -1, e o programa continuava com um número de tochas que não existe. O erro típico é usar um `print` no lugar do `raise`: a mensagem aparece, mas a função segue para o `return` e devolve o -1 na mesma.

Numa classe, o `raise` faz o mesmo trabalho. Com as verificações antes da linha que guarda, um valor recusado nunca chega a essa linha. A classe `Item` muda em três sítios, o construtor, o get e o set:

```python
# item.py: o atributo _quantidade e um set que recusa com raise.

class Item:
    """Um item do inventário do jogo; a quantidade fica num atributo interno, _quantidade."""

    def __init__(self, codigo, nome, quantidade):
        """Guarda os dados iniciais do item."""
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
flecha.set_quantidade(4)
print("Quantidade:", flecha.get_quantidade())
flecha.set_quantidade(-3)
print("Esta linha já não é executada.")
```

A condição `if not isinstance(valor, int):` lê-se "se o valor não for inteiro". O programa mostra `Quantidade: 4` e para no segundo pedido, com `ValueError: A quantidade não pode ser negativa.`. O valor passa pelas duas verificações, por esta ordem:

```mermaid
flowchart TD
    pedido["flecha.set_quantidade(valor)"] --> tipo["o valor é um inteiro?"]
    tipo -- "não" --> r1["raise ValueError<br>tem de ser um número inteiro"]
    tipo -- "sim" --> sinal["o valor é negativo?"]
    sinal -- "sim" --> r2["raise ValueError<br>não pode ser negativa"]
    sinal -- "não" --> guarda["self._quantidade = valor"]
    r1 --> volta["a exceção volta a quem fez o pedido<br>_quantidade fica como estava"]
    r2 --> volta
```

Cada verificação tem a sua mensagem, e quem recebe a exceção sabe qual das regras falhou. A ordem também conta: primeiro o tipo, depois o valor. Com a ordem trocada e o valor `"muitas"`, a comparação `"muitas" < 0` fazia o Python parar com `TypeError: '<' not supported between instances of 'str' and 'int'`. É uma mensagem que não diz nada a quem usa a classe.

<details>
<summary>Para ires mais longe: o tipo de exceção de um valor que não é um número</summary>

Nos guias deste módulo, todos os valores inválidos são recusados com `ValueError`, também os que nem são números, para haver um só tipo de exceção a tratar. O Python tem outros tipos, como o `TypeError` do primeiro programa. Há programadores que recusam com `TypeError` um valor do tipo errado, como 2.5 ou `"muitas"`, e com `ValueError` só um valor do tipo certo que não serve, como -3.

</details>

### Tratar a recusa com `try` e `except`

Parar o programa a cada engano num número também não serve. Para o programa continuar depois de uma recusa, usam-se o **`try`** (em inglês, tenta) e o **`except`** (exceto). No `try` ficam o pedido que pode ser recusado e as linhas que só fazem sentido se ele for aceite. No `except` fica o que se faz quando há uma recusa. Apanhar uma exceção é ter um `except` para ela. Com a função das tochas, no lugar dos três `print`:

```python partial
try:
    ficam = colocar_tochas(8, 9)
    print("Ficam:", ficam)
except ValueError as erro:
    print("Recusado:", erro)

print("Fim do programa.")
```

O programa mostra `Recusado: Não tens tochas suficientes.` e `Fim do programa.`, e não para. Compara o que corre num pedido aceite e num recusado:

| Linha | Com `colocar_tochas(8, 3)` | Com `colocar_tochas(8, 9)` |
| --- | --- | --- |
| `ficam = colocar_tochas(...)` | Guarda 5 | Lança a exceção, e o Python sai do `try` nesta linha |
| `print("Ficam:", ficam)` | Mostra `Ficam: 5` | Não corre |
| `except ValueError as erro:` | Salta este bloco | Entra no bloco, e o `erro` fica com a exceção |
| `print("Recusado:", erro)` | Não corre | Mostra a mensagem do `raise` |
| `print("Fim do programa.")` | Corre | Corre |

```mermaid
flowchart TD
    t1["try<br>o pedido"] -- "sem exceção" --> t2["a linha seguinte,<br>ainda dentro do try"]
    t1 -- "lança ValueError" --> e["except ValueError<br>mostra a mensagem"]
    t2 --> fim["a linha a seguir aos dois blocos"]
    e --> fim
```

Depois do `except`, o Python segue para baixo: não volta ao `try`. O `as` quer dizer "como": o nome `erro` fica com a exceção apanhada, e o `print` mostra a mensagem dela.

Com a classe `Item` de [Recusar a sério, com `raise`](#recusar-a-sério-com-raise), é igual. Estas linhas ficam no lugar das que estavam por baixo da classe:

```python partial
flecha = Item("A01", "Flecha", 6)

try:
    flecha.set_quantidade(-3)
    print("Esta linha só é executada se o set aceitar o valor.")
except ValueError as erro:
    print("Pedido recusado:", erro)

print("Quantidade:", flecha.get_quantidade())
```

```text
Pedido recusado: A quantidade não pode ser negativa.
Quantidade: 6
```

A última linha mostra que a recusa funcionou. Para confirmar uma recusa, a mensagem não chega: é preciso ver também que o estado ficou igual.

O erro típico é um `except` do tipo errado. Com `except TypeError`, o `ValueError` do set passava ao lado, e o programa parava como se não houvesse `try`.

Repara na divisão de tarefas. A classe decide se o valor é válido e, se não for, lança a exceção. Quem usa a classe decide o que fazer com a recusa: mostrar uma mensagem, pedir outro valor ou outra coisa. A classe não mostra nada no ecrã, porque não sabe onde vai ser usada: numa página web, um `print` nem seria visto.

<details>
<summary>Para ires mais longe: recusar devolvendo a mensagem</summary>

Há outra forma de recusar, sem exceções, que é a das [resoluções dos temas de treino](../projeto/temas-de-treino-resolucoes.md). O método devolve um texto vazio, `""`, quando aceita, e a mensagem da recusa quando recusa. Assim, o código que o chamou fica a saber da recusa, se olhar para o que o método devolveu. Se se esquecer de olhar, a recusa passa sem ninguém dar por ela. Nos guias deste módulo, a recusa faz-se com uma exceção, que o código que chamou não pode deixar passar sem dar por isso. As duas formas estão certas.

</details>

## Parte 3: A propriedade e os contratos

Nesta parte, a quantidade volta a escrever-se como no guia anterior, agora com a verificação por baixo, e o item ganha as operações de adicionar e de retirar.

### A propriedade `quantidade`

O get e o set obrigam a escrever `flecha.get_quantidade()` e `flecha.set_quantidade(4)`, em vez de `flecha.quantidade` e `flecha.quantidade = 4`. Todo o código que já usava o atributo tinha de mudar. O Python tem uma forma de juntar as duas coisas, que já usaste nas aulas.

Uma **propriedade** lê-se e escreve-se como um atributo, mas cada leitura e cada escrita passam por um método. Ao método da leitura chama-se getter, e ao da escrita, setter: são o get e o set da propriedade.

```python
# item.py: a propriedade quantidade, com getter e setter.

class Item:
    """Um item do inventário do jogo: código, nome e uma quantidade sempre válida.

    A quantidade é uma propriedade. Lê-se e escreve-se como um atributo
    normal (item.quantidade), mas cada escrita passa pelo setter, que
    recusa valores inválidos com ValueError.
    """

    def __init__(self, codigo, nome, quantidade):
        """Cria o item. A quantidade inicial passa pelo setter, como qualquer outra."""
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

O programa mostra:

```text
Início: 6
Depois de acertar para 10: 10
Recusado: A quantidade tem de ser um número inteiro.
Depois da tentativa com 2.5: 10
Item não criado: A quantidade não pode ser negativa.
```

Uma linha que começa por `@`, logo antes de um `def`, é um **decorador**: muda a maneira como se usa o método que vem a seguir. Neste guia, basta saber o efeito destes dois:

| O que o programa escreve | O método que corre | O que esse método faz |
| --- | --- | --- |
| `print(flecha.quantidade)` | O do `@property`, o getter | Devolve o que está em `_quantidade` |
| `flecha.quantidade = 10` | O do `@quantidade.setter` | Recebe o 10 no `valor`, verifica-o e guarda-o em `_quantidade` |
| `flecha.quantidade = 2.5` | O do `@quantidade.setter` | Lança `ValueError`, e `_quantidade` fica com 10 |
| `self.quantidade = quantidade`, no construtor | O do `@quantidade.setter` | Verifica o valor inicial e guarda-o, ou lança `ValueError` |

```mermaid
flowchart LR
    ler["ler: flecha.quantidade"] --> getter["getter<br>devolve _quantidade"]
    escrever["escrever: flecha.quantidade = 10<br>ou, no construtor, self.quantidade = ..."] --> setter["setter<br>verifica o valor"]
    setter -- "só se for válido" --> guardado["_quantidade"]
    guardado -- "o valor guardado" --> getter
```

Os dois métodos têm de ter o mesmo nome, `quantidade`, porque é esse nome que os liga à mesma propriedade. O `@property` vem primeiro, porque é ele que cria a propriedade, e o `@quantidade.setter` acrescenta-lhe o setter.

A propriedade e o atributo onde o valor fica têm de ter nomes diferentes, `quantidade` e `_quantidade`. Uma escrita em `self.quantidade` dentro do setter voltava a chamar o setter, sem fim. Em [Erros frequentes](#recursionerror-maximum-recursion-depth-exceeded) está a mensagem que isso dá.

### O construtor também passa pelo setter

Na última linha que o programa anterior mostrou, o pão com -5 unidades nem chegou a ser criado. O construtor escreve `self.quantidade = quantidade`, sem sublinhado. É uma escrita na propriedade, e por isso o valor inicial passa pelo setter. O setter lançou `ValueError`, e o construtor parou. A exceção interrompeu também a atribuição ao nome `pao`: o item inválido não ficou disponível para o resto do programa.

O erro típico é escrever `self._quantidade = quantidade` no construtor, com sublinhado. Salta o setter, sem nenhum aviso. O pão era criado com -5 unidades, e a regra só começava a valer na primeira alteração. A invariante diz que a quantidade é sempre válida, e "sempre" inclui o momento em que o item é criado.

No construtor, o nome `_quantidade` nunca aparece. Quem cria esse atributo é o setter, na primeira vez que corre com um valor válido.

### Operações com contrato

A propriedade protege o estado. Faltam as operações que dão sentido ao inventário: adicionar e retirar unidades. Antes de escrever uma operação, escreve-se o que ela promete.

O **contrato** de uma operação diz quatro coisas: o que recebe, o que devolve, quando falha e o que acontece ao estado em cada caso. Serve a quem escreve o método, porque diz o que tem de programar, e a quem o usa, porque diz o que pode esperar sem ler o código. Neste módulo, o contrato escreve-se na docstring do método.

O método `adicionar` entra na classe da propriedade, a seguir ao setter:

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

A docstring diz as quatro partes. A quarta, o que acontece ao estado, está na primeira frase, para o pedido aceite, e na última, para o recusado. O programa principal faz três pedidos:

```python partial
flecha = Item("A01", "Flecha", 6)

flecha.adicionar(3)
print("Depois de adicionar 3:", flecha.quantidade)

try:
    flecha.adicionar(0)
except ValueError as erro:
    print("Recusado:", erro)

print("O adicionar devolveu:", flecha.adicionar(1))
print("No fim:", flecha.quantidade)
```

```text
Depois de adicionar 3: 9
Recusado: As unidades a adicionar têm de ser 1 ou mais.
O adicionar devolveu: None
No fim: 10
```

| Pedido | As verificações do método | O setter recebe | `flecha.quantidade` depois |
| --- | --- | --- | ---: |
| `flecha.adicionar(3)` | Passa as duas | 9, e guarda-o | 9 |
| `flecha.adicionar(0)` | Não é positivo: `ValueError` | Não chega a ser chamado | 9 |
| `flecha.adicionar(1)` | Passa as duas | 10, e guarda-o | 10 |

A última linha do método lê a quantidade pelo getter e escreve o resultado pelo setter. Escreve na propriedade, e não em `_quantidade`, para a regra da quantidade ficar num só sítio.

A verificação `unidades <= 0` pode parecer a mais, porque o setter já protege a quantidade. Sem ela, `flecha.adicionar(-3)`, com 6 unidades, fazia 6 + (-3) = 3. O setter aceitava 3, que é uma quantidade válida, e um pedido para adicionar retirava três flechas sem ninguém dar por isso. O setter protege o estado, mas não sabe o que o pedido quer dizer. Quem o sabe é o método.

O `adicionar` não tem `return`, e por isso devolve `None`. No guia anterior, o `retirar` devolvia a quantidade que ficava. O nome de um método não diz o que ele devolve: di-lo o contrato, e é por isso que fica escrito.

## Exemplo guiado: construir o método retirar

O problema: escrever o método `retirar`, a começar pelo contrato e com o que a classe já tem, e confirmar com um traço que ele cumpre o contrato.

### Passo 1: escrever o contrato

O contrato de retirar é este:

- recebe as unidades a retirar, um número inteiro positivo;
- não devolve nada;
- falha, com `ValueError`, em três casos: se as unidades não forem um inteiro, se não forem positivas ou se não houver unidades suficientes;
- em qualquer dos casos de falha, a quantidade fica como estava; quando não falha, a quantidade diminui as unidades pedidas.

### Passo 2: separar as regras do pedido da regra do estado

Das três razões para falhar, duas são sobre o pedido: as unidades têm de ser um inteiro e têm de ser positivas, seja qual for a quantidade que existe. A terceira é sobre o estado que o pedido deixaria. Com 4 unidades, retirar 9 deixava 4 - 9 = -5. Faltarem unidades é o mesmo que a quantidade nova ser negativa, e a classe já tem quem recuse uma quantidade negativa: o setter.

### Passo 3: verificar o pedido no próprio método

Deixar tudo ao setter não chega. Com 6 unidades, se o método fosse só a linha da subtração, estes três pedidos corriam mal:

| Pedido | A conta | O que acontecia |
| --- | --- | --- |
| `retirar(-3)` | 6 - (-3) = 9 | O setter aceitava, e um pedido para retirar acrescentava três unidades |
| `retirar(0)` | 6 - 0 = 6 | Um pedido que a regra recusa era aceite em silêncio |
| `retirar("2")` | não se faz | O Python parava com um `TypeError`, e não com a nossa mensagem |

Nos três casos, o problema está no pedido, e só o método sabe o que um pedido de retirada quer dizer. Por isso, começa pelas duas verificações, pela ordem do setter e do `adicionar`: o tipo, depois o valor.

### Passo 4: alterar através da propriedade

Depois das duas verificações, a alteração escreve na propriedade. O método completo, com o contrato na docstring, entra na classe a seguir ao `adicionar`:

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

Se houver unidades suficientes, o resultado é zero ou mais, e o setter guarda-o. Se não houver, o resultado é negativo, e o setter lança `ValueError` antes da sua última linha, a que guarda. Como `_quantidade` não foi tocado, a quantidade fica como estava, como o contrato promete.

A decisão é não repetir no `retirar` a regra que já vive no setter. Com a mesma regra em dois sítios, era preciso lembrar-se de mudar os dois sempre que ela mudasse. Quando faltam unidades, a mensagem que se lê é a do setter, "A quantidade não pode ser negativa.". O caminho da exceção é este:

```mermaid
flowchart LR
    prog["programa principal<br>try: flecha.retirar(9)<br>except ValueError"] -- "pede" --> ret["retirar<br>as duas verificações passam"]
    ret -- "escreve 4 - 9 = -5" --> set["setter<br>-5 é negativo: raise ValueError"]
    set -. "a exceção volta" .-> ret
    ret -. "não a trata: ela volta" .-> prog
```

A exceção volta pelo caminho do pedido: atravessa o `retirar`, que não a trata, e é apanhada pelo `except` do programa principal.

### Passo 5: o traço

Antes de executar, faz-se o traço de quatro pedidos seguidos a uma flecha com 6 unidades. Cada pedido parte da quantidade que o anterior deixou.

| Pedido | Verificações do método | O setter recebe | Resposta | Quantidade depois |
| --- | --- | --- | --- | ---: |
| `retirar(2)` | inteiro e positivo: passa | 6 - 2 = 4, que é válido | Aceite, sem erro | 4 |
| `retirar(9)` | inteiro e positivo: passa | 4 - 9 = -5, que é negativo | `ValueError` lançado pelo setter | 4 |
| `retirar(0)` | não é positivo: `ValueError` | Não chega a ser chamado | `ValueError` lançado pelo método | 4 |
| `retirar(-3)` | não é positivo: `ValueError` | Não chega a ser chamado | `ValueError` lançado pelo método | 4 |

### Passo 6: executar e comparar com o traço

Por baixo da classe, o programa faz os quatro pedidos do traço. Há ainda uma tocha, a que não se faz nenhum pedido.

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

O programa mostra:

```text
Depois de retirar 2: 4
Retirar 9 recusado: A quantidade não pode ser negativa.
Retirar 0 recusado: As unidades a retirar têm de ser 1 ou mais.
Retirar -3 recusado: As unidades a retirar têm de ser 1 ou mais.
Flechas no fim: 4
Tochas no fim: 2
```

Cada linha confirma o traço. O ficheiro inteiro está na [paragem 7 do laboratório](laboratorios/03-encapsulamento-contratos-laboratorio.md#paragem-7).

Em todas as operações, a ordem foi a mesma: verificar, alterar só se o pedido for válido, e acabar. Um pedido cumprido acaba sem erro, e um recusado acaba com um `ValueError`. O `codigo` e o `nome` ainda são atributos simples, sem proteção.

## Erros frequentes

O programa de partida é o de [A propriedade `quantidade`](#a-propriedade-quantidade), e cada erro diz o que mudou nele.

### `TypeError: 'int' object is not callable`

Quer dizer que um objeto do tipo `int` não se pode chamar. Escreveste `flecha.quantidade()`, com parênteses. Ao ler `flecha.quantidade`, o getter já correu e devolveu o número 6, e os parênteses pedem ao Python que chame esse número como se fosse um método. Acontece porque o getter se escreve com `def`, e apetece chamá-lo. Uma propriedade lê-se sem parênteses.

### `AttributeError: 'function' object has no attribute 'setter'`

O programa para antes de criar qualquer item, na linha `@quantidade.setter`. Falta o `@property` por cima do primeiro `def quantidade`. Sem ele, o primeiro `quantidade` é um método normal, uma função, e uma função não tem setter.

### Valores inválidos aceites sem nenhuma recusa

Falta a linha `@quantidade.setter`. O programa não mostra nenhuma mensagem de erro, mas aceita o 2.5 e cria o pão com -5. Sem essa linha, o segundo `def quantidade` ocupa o lugar da propriedade, e a escrita `self.quantidade = ...` passa a guardar o valor num atributo normal, sem nenhuma verificação.

### `NameError: name 'ValueErrror' is not defined`

O nome da exceção está mal escrito no `raise`, aqui com três erres seguidos. A mensagem acaba em `Did you mean: 'ValueError'?`, que quer dizer "querias dizer `ValueError`?". O `except ValueError` não apanha este erro, porque é um `NameError`. Só aparece quando a linha do `raise` corre, isto é, quando um valor é recusado. Enquanto só experimentares valores válidos, o programa parece certo: experimenta sempre também um valor que deve ser recusado.

### `RecursionError: maximum recursion depth exceeded`

Com `self.quantidade = valor` na última linha do setter, sem o sublinhado, o programa para logo ao criar a flecha. A mensagem é comprida e acaba assim:

```text
  File ".../item.py", line 29, in quantidade
    self.quantidade = valor
    ^^^^^^^^^^^^^^^
  [Previous line repeated 995 more times]
RecursionError: maximum recursion depth exceeded
```

`RecursionError` quer dizer erro de recursão, e recursão é uma função chamar-se a si própria. A última linha do setter escreve na propriedade, e escrever na propriedade é executar o setter. Cada execução chama outra vez o setter, até o Python desistir; o número de repetições muda com a versão. Guarda o valor em `self._quantidade`, com o sublinhado.

## Palavras novas deste guia

- Erro de lógica: um erro em que o programa continua a correr, mas dá um resultado errado, sem avisar ninguém.
- Erro de execução: um erro que para o programa a meio, com uma mensagem.
- Estado válido: um objeto está num estado válido quando todos os seus valores cumprem as regras do problema.
- Invariante: uma regra que tem de continuar verdadeira enquanto o programa funciona, antes e depois de cada operação.
- Encapsulamento: o objeto junta o estado e as operações e fica responsável por manter o estado válido.
- Interface pública: o que um objeto deixa usar a quem está de fora, as operações e os dados.
- `isinstance`: a função que pergunta se um valor é de um certo tipo, como em `isinstance(valor, int)`, e responde `True` ou `False`.
- Atributo privado por convenção: um atributo cujo nome começa por sublinhado, como `_quantidade`, que o código de fora não deve usar, embora o Python não o impeça.
- Exceção: um sinal de que alguma coisa correu mal, que interrompe o funcionamento normal do programa.
- `raise`: a instrução que lança uma exceção, como em `raise ValueError("...")`, e que acaba a função ou o método nessa linha.
- `try` e `except`: os dois blocos que tentam um pedido e dizem o que fazer se ele lançar uma exceção de um certo tipo.
- Propriedade: lê-se e escreve-se como um atributo, mas cada leitura passa por um método, o getter, e cada escrita por outro, o setter.
- Decorador: uma linha que começa por `@`, logo antes de um `def`, e muda a maneira como se usa o método, como `@property`.
- Contrato: diz o que uma operação recebe e devolve, quando falha e o que acontece ao estado em cada caso.
- `None`: o valor do Python que quer dizer "nada", e que devolve um método sem `return`.

## O que vem a seguir

No tema seguinte, [Composição e modelação](04-composicao-modelacao.md), um inventário junta vários itens e passa-lhes os pedidos, e vês o que cabe a cada um fazer.

![Rodapé](../imagens/rodape.png)
