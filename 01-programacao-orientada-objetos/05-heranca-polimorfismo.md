![Cabeçalho](../imagens/cabecalho.png)

# Herança e polimorfismo

Neste guia, uma classe nova nasce de outra que já existe: o que é comum escreve-se uma vez, numa classe geral, e cada variante escreve só o que muda. Vês como isto se faz em Python e o que acontece quando se faz o mesmo pedido a objetos de classes diferentes. Vês também como se escreve, por palavras, o contrato de uma classe abstrata.

Usa a relação "é um", a árvore de especialização, o construtor e o contrato de uma operação. Rever: [Duas perguntas sobre duas classes: "tem" e "é um"](04-composicao-modelacao.md#duas-perguntas-sobre-duas-classes-tem-e-é-um), [Duas árvores que se parecem e dizem coisas diferentes](04-composicao-modelacao.md#duas-árvores-que-se-parecem-e-dizem-coisas-diferentes), [Quando é que o construtor trabalha](02-objetos-classes-instancias.md#quando-é-que-o-construtor-trabalha) e [Operações com contrato](03-encapsulamento-contratos.md#operações-com-contrato). Para praticar: [laboratório](laboratorios/05-heranca-polimorfismo-laboratorio.md) e [ficha de exercícios](exercicios/05-heranca-polimorfismo-exercicios.md).

## Neste guia

1. [Parte 1: Uma classe feita a partir de outra](#parte-1-uma-classe-feita-a-partir-de-outra)
2. [Parte 2: O mesmo pedido a objetos diferentes](#parte-2-o-mesmo-pedido-a-objetos-diferentes)
3. [Parte 3: A classe abstrata e o seu contrato](#parte-3-a-classe-abstrata-e-o-seu-contrato)
4. [Parte 4: Herança ou composição](#parte-4-herança-ou-composição)
5. [Exemplo guiado: uma caixa de avisos](#exemplo-guiado-uma-caixa-de-avisos)

## Parte 1: Uma classe feita a partir de outra

O inventário não precisa de herança, porque nenhuma das suas classes é um caso particular de outra. Por isso, este guia usa outro exemplo: as notificações de um servidor do jogo, onde várias pessoas jogam ao mesmo tempo. Uma notificação é uma mensagem pronta a apresentar a um jogador, como "Começou a chover".

Os programas experimentam-se num ficheiro `notificacoes.py`, com o Python 3.10 ou mais recente. Quando o guia só mostra uma classe ou as linhas do fim, diz onde entram.

### Duas classes quase iguais

Há notificações que se apresentam de maneiras diferentes. A breve mostra só o texto, e a detalhada mostra-o com "Aviso do servidor: " antes. Este programa escreve uma classe para cada uma, só com o que já sabes:

```python
# notificacoes.py: duas notificações escritas sem herança.

class NotificacaoBreve:
    """Notificação que apresenta só o texto."""

    def __init__(self, texto):
        """Guarda o texto da notificação."""
        self.texto = texto

    def apresentar(self):
        """Devolve o texto tal como está guardado."""
        return self.texto


class NotificacaoDetalhada:
    """Notificação que apresenta o texto com um aviso antes."""

    def __init__(self, texto):
        """Guarda o texto da notificação."""
        self.texto = texto

    def apresentar(self):
        """Devolve o texto com "Aviso do servidor: " antes."""
        return "Aviso do servidor: " + self.texto


breve = NotificacaoBreve("Começou a chover")
detalhada = NotificacaoDetalhada("Reinício às 20h")

print(breve.apresentar())
print(detalhada.apresentar())
```

O programa mostra:

```text
Começou a chover
Aviso do servidor: Reinício às 20h
```

Funciona, mas as duas classes repetem quase tudo. Só muda a linha do `return`. A repetição tem dois custos:

- Uma regra fica escrita em dois sítios. Se um dia o texto não puder ficar vazio, a verificação tem de entrar nos dois construtores, e no de cada variante nova.
- Só os nomes e as docstrings dizem que as duas classes descrevem notificações. Para o Python, são duas classes sem relação nenhuma, que por acaso têm um método com o mesmo nome.

### Especialização: do geral para o particular

O que as duas classes têm em comum é geral: todas as notificações têm um texto e sabem apresentar-se. O que as distingue é particular: a maneira de cada uma se apresentar. "Uma notificação breve é uma notificação" é uma frase verdadeira, e "uma notificação detalhada é uma notificação" também. É a relação "é um" do guia 04.

```mermaid
flowchart BT
    breve["NotificacaoBreve<br>classe derivada"] -- "é uma" --> base["Notificacao<br>classe base"]
    detalhada["NotificacaoDetalhada<br>classe derivada"] -- "é uma" --> base
```

A árvore lê-se de baixo para cima. A classe geral, em cima, chama-se **classe base**. As particulares, em baixo, chamam-se **classes derivadas**. Também se diz superclasse e subclasse, e a uma árvore de classes assim chama-se hierarquia. Neste guia, às classes derivadas da `Notificacao` chama-se também variantes.

### Uma classe derivada que herda tudo

A **herança** define uma classe a partir de outra. A classe derivada herda da base todos os métodos, também o construtor: tem-nos sem os escrever. O nome da base vai entre parênteses, a seguir ao da derivada. `class NotificacaoBreve(Notificacao):` lê-se "a classe `NotificacaoBreve`, que é uma `Notificacao`":

```python
# notificacoes.py: a classe base Notificacao e as suas variantes.

class Notificacao:
    """Uma mensagem do jogo, preparada para ser apresentada a um jogador."""

    def __init__(self, texto):
        """Guarda o texto da notificação."""
        self.texto = texto

    def apresentar(self):
        """Devolve o texto da notificação, pronto a mostrar."""
        return self.texto


class NotificacaoBreve(Notificacao):
    """Notificação que apresenta só o texto: faz tudo como a classe base."""


class NotificacaoDetalhada(Notificacao):
    """Notificação que apresenta o texto com um aviso antes."""

    def apresentar(self):
        """Devolve o texto com "Aviso do servidor: " antes."""
        return "Aviso do servidor: " + self.texto


breve = NotificacaoBreve("Começou a chover")
detalhada = NotificacaoDetalhada("Reinício às 20h")

print(breve.apresentar())
print(detalhada.apresentar())

print(isinstance(breve, NotificacaoBreve))
print(isinstance(breve, Notificacao))
print(isinstance(breve, NotificacaoDetalhada))
```

O programa mostra:

```text
Começou a chover
Aviso do servidor: Reinício às 20h
True
True
False
```

Leitura guiada: a `NotificacaoBreve` só tem a docstring, que chega para o corpo da classe não ficar vazio. Mesmo assim, `NotificacaoBreve("Começou a chover")` funciona. O Python procura o `__init__` na `NotificacaoBreve`, não o encontra e executa o da `Notificacao`. O `self` é o objeto novo, e é nele que fica o texto. Com o `breve.apresentar()`, acontece o mesmo. A `NotificacaoDetalhada` escreve só o `apresentar`, porque é só isso que muda.

O `isinstance`, que no guia 03 perguntava se um valor era um `int`, pergunta aqui se um objeto é de uma classe. A breve é uma `NotificacaoBreve` e é também uma `Notificacao`: é a relação "é um", escrita em código. Mas não é uma `NotificacaoDetalhada`. As duas derivadas são irmãs, e nenhuma é a outra.

O erro típico é pensar que herdar é partilhar valores. A herança liga classes, e não objetos: cada notificação tem o seu texto, como cada item tem a sua quantidade.

### Uma variante que redefine um método

A `NotificacaoDetalhada` recebeu da base um `apresentar`, mas escreveu o seu. Uma classe derivada **redefine** um método quando escreve um com o mesmo nome de um da base.

Para saber qual dos `apresentar` corre em cada chamada, segue-se a **regra de procura**. O Python procura o método primeiro na classe do objeto e, se não o encontrar lá, na classe base. Se também não estiver na base, procura na base da base, e assim por diante. Se nenhuma o tiver, o programa para com `AttributeError`. No programa anterior:

| Chamada | Classe do objeto | Essa classe escreve o método? | Corre o método de | Resultado |
| --- | --- | --- | --- | --- |
| `NotificacaoDetalhada("Reinício às 20h")`, o construtor | `NotificacaoDetalhada` | Não | `Notificacao` | O objeto fica com o texto |
| `breve.apresentar()` | `NotificacaoBreve` | Não | `Notificacao` | `Começou a chover` |
| `detalhada.apresentar()` | `NotificacaoDetalhada` | Sim | `NotificacaoDetalhada` | `Aviso do servidor: Reinício às 20h` |

Redefinir não apaga o método da base: a breve continua a usá-lo. E, quando a breve corre o método escrito na `Notificacao`, o `self` é a breve, porque é ela que está antes do ponto.

O erro típico não dá mensagem nenhuma. Com `def apresenta(self):`, sem o r, na `NotificacaoDetalhada`, a segunda linha passa a `Reinício às 20h`, sem o "Aviso do servidor: ". Para o Python, `apresenta` é um método novo, que ninguém chama. A regra de procura não encontra `apresentar` na detalhada e usa o da base. Confirma, letra a letra, o nome do método que redefines.

### Uma variante com um dado novo e o `super()`

Uma variante também pode precisar de guardar mais um dado. A notificação assinada diz, no fim, quem a enviou, como em "Vem jogar (enviada por: Rita)". Além do texto, guarda a origem, e por isso o seu construtor recebe dois valores. A classe vai por baixo das outras três, e as linhas de teste ficam no lugar das que lá estavam:

```python partial
class NotificacaoAssinada(Notificacao):
    """Notificação que diz, no fim, quem a enviou."""

    def __init__(self, texto, origem):
        """Guarda o texto, através do construtor da classe base, e a origem."""
        super().__init__(texto)
        self.origem = origem

    def apresentar(self):
        """Devolve o texto seguido da origem, entre parênteses."""
        return self.texto + " (enviada por: " + self.origem + ")"


assinada = NotificacaoAssinada("Vem jogar", "Rita")
print(assinada.origem)
print(assinada.apresentar())
```

O programa mostra:

```text
Rita
Vem jogar (enviada por: Rita)
```

Pela regra de procura, o construtor que corre é o da assinada, e o da base deixa de correr sozinho. Mas o da base já sabe guardar o texto. O **`super()`** dá acesso aos métodos da classe base, para o mesmo objeto, e a linha `super().__init__(texto)` lê-se "executa o construtor da classe base, com este texto, sobre este objeto". A criação da assinada passa assim pelos dois construtores:

| Linha | O que faz | `texto` do objeto | `origem` do objeto |
| --- | --- | --- | --- |
| `NotificacaoAssinada("Vem jogar", "Rita")` | Cria o objeto e chama o construtor da assinada | ainda não existe | ainda não existe |
| `super().__init__(texto)` | Corre o construtor da `Notificacao` | `"Vem jogar"` | ainda não existe |
| `self.origem = origem` | Volta ao construtor da assinada e guarda a origem | `"Vem jogar"` | `"Rita"` |

Uma classe derivada só escreve o seu `__init__` quando tem alguma coisa a mais para fazer na criação. A breve e a detalhada não têm, e herdam o da base.

Escrever `self.texto = texto` no construtor da assinada também funcionava, hoje. Mas, se o construtor da base passar a recusar um texto vazio, as assinadas saltam essa regra. Com o `super().__init__(texto)`, uma regra da base vale também para as derivadas.

O erro típico é esquecer a linha do `super()`. O programa não para na criação: o construtor da assinada guarda a origem e acaba, sem se queixar. Aparece `Rita`, e só depois o programa para, na primeira linha que lê o texto:

```text
AttributeError: 'NotificacaoAssinada' object has no attribute 'texto'
```

O erro vê-se longe da causa, que está no construtor. Por isso, quando uma classe derivada escreve o seu construtor, a primeira linha dele é, quase sempre, `super().__init__(...)`, com os valores de que o da base precisa. Se a base não tiver construtor, essa linha não faz falta.

<details>
<summary>Para ires mais longe: o `super()` noutros métodos</summary>

O `super()` dá acesso a qualquer método da classe base. O `apresentar` da assinada podia aproveitar o da base, que devolve o texto, e juntar-lhe só a origem:

```python partial
    def apresentar(self):
        """Devolve o texto seguido da origem, entre parênteses."""
        return super().apresentar() + " (enviada por: " + self.origem + ")"
```

O resultado é o mesmo. As variantes das [resoluções dos temas de treino](../projeto/temas-de-treino-resolucoes.md#coleção-de-jogos) fazem assim com o `super().descricao()`.

</details>

## Parte 2: O mesmo pedido a objetos diferentes

Nesta parte, as três variantes juntam-se numa lista e recebem todas o mesmo pedido.

### O mesmo pedido a todas as variantes

Por baixo das quatro classes, estas linhas ficam no lugar das de teste. O ciclo tem uma só linha de trabalho, igual nas três voltas:

```python partial
avisos = [
    NotificacaoBreve("Começou a chover"),
    NotificacaoDetalhada("Reinício às 20h"),
    NotificacaoAssinada("Vem jogar", "Rita"),
]

for aviso in avisos:
    print(aviso.apresentar())
```

O programa mostra:

```text
Começou a chover
Aviso do servidor: Reinício às 20h
Vem jogar (enviada por: Rita)
```

Os três objetos criam-se dentro dos parênteses retos, um por linha, separados por vírgulas. É o mesmo que criar a lista vazia e fazer três `append`. A vírgula a seguir ao último é opcional, e facilita acrescentar outro. Em cada volta, o `aviso` aponta para um objeto de outra classe, e a regra de procura decide que método corre:

| Volta | `aviso` é um objeto da classe | Corre o `apresentar` de | Resultado |
| --- | --- | --- | --- |
| 1 | `NotificacaoBreve` | `Notificacao` | `Começou a chover` |
| 2 | `NotificacaoDetalhada` | `NotificacaoDetalhada` | `Aviso do servidor: Reinício às 20h` |
| 3 | `NotificacaoAssinada` | `NotificacaoAssinada` | `Vem jogar (enviada por: Rita)` |

Chama-se **polimorfismo** a isto: o mesmo pedido, feito da mesma maneira, serve para objetos de classes diferentes, e cada objeto responde à sua maneira. O nome vem do grego e quer dizer "muitas formas". O ciclo não sabe de que variante é cada notificação, nem precisa.

O erro típico é fazer essa pergunta no ciclo:

```python partial
for aviso in avisos:
    if isinstance(aviso, NotificacaoDetalhada):
        print("Aviso do servidor: " + aviso.texto)
    elif isinstance(aviso, NotificacaoAssinada):
        print(aviso.texto + " (enviada por: " + aviso.origem + ")")
    else:
        print(aviso.texto)
```

Mostra o mesmo, mas a maneira de apresentar cada variante saiu da classe e foi parar ao ciclo. Cada variante nova obriga a mudá-lo. Se ninguém o mudar, ela cai no `else` e sai como breve, sem nenhum erro a avisar.

<details>
<summary>Para ires mais longe: o polimorfismo sem herança</summary>

O Python não pergunta se o objeto é uma `Notificacao`: procura um método com o nome `apresentar`. Por isso, o ciclo com o `aviso.apresentar()` também funcionava com as duas classes soltas de [Duas classes quase iguais](#duas-classes-quase-iguais). A herança acrescenta o código comum escrito uma vez, o tipo comum e um sítio para escrever o que todas as variantes prometem.

</details>

### O contrato comum

O polimorfismo só dá o resultado certo se todas as variantes cumprirem a mesma promessa. Ter um método com o nome certo não chega. Como em [Operações com contrato](03-encapsulamento-contratos.md#operações-com-contrato), escreve-se o contrato. O `apresentar`:

- não recebe nada, além do `self`;
- devolve um texto pronto a mostrar;
- não altera a notificação;
- não mostra nada no ecrã.

A última promessa divide as tarefas: a notificação prepara o texto, e quem o pediu decide onde o mostra. Falta aqui o "quando falha" do guia 03, porque o `apresentar` não recusa nenhum pedido.

Esta variante, que entra por baixo das outras classes, tem o nome certo no método, mas não cumpre o contrato:

```python partial
class NotificacaoMalFeita(Notificacao):
    """Variante que não cumpre o contrato: mostra o texto em vez de o devolver."""

    def apresentar(self):
        """Mostra o texto no ecrã, e por isso não devolve nada."""
        print("AVISO: " + self.texto)
```

Com `NotificacaoMalFeita("Reinício às 20h")` no lugar da detalhada, na lista, o programa mostra quatro linhas:

```text
Começou a chover
AVISO: Reinício às 20h
None
Vem jogar (enviada por: Rita)
```

A segunda foi escrita pelo próprio método. A terceira é o `print` do ciclo a mostrar o que o método devolveu: como não tem `return`, devolveu `None`. O ciclo fez a todas o mesmo pedido, e foi a variante que faltou à promessa.

A ideia por trás do contrato tem nome: **princípio da substituição**. Um objeto de uma classe derivada tem de poder ser usado onde se espera um objeto da base, sem surpresas para quem o usa. É o teste "é um" aplicado ao comportamento. O Python não o verifica: `isinstance` dá `True` com a mal feita, e cumprir o contrato é trabalho de quem escreve cada variante.

## Parte 3: A classe abstrata e o seu contrato

Nesta parte, a ideia de notificação passa a ser uma classe abstrata, com o contrato escrito por palavras e na docstring da classe base. No fim, uma variante nova escreve-se a partir desse contrato.

### Abstrair é escolher o essencial

No guia 01, decidiu-se [a informação que interessa guardar](01-entidades-estado-acoes.md#a-informação-que-interessa-guardar) sobre cada item: o código, o nome e a quantidade, e não uma ficha por flecha. Ao que se escolheu guardar chamou-se representação. Fazer essa escolha, ficando com o essencial e deixando de fora o resto, é **abstração**.

Abstrai-se nos dados e também no que os objetos sabem fazer. Na ideia de notificação, o essencial é que todas têm um texto e sabem apresentar-se. A maneira de se apresentarem é um pormenor de cada variante.

### O contrato de uma classe abstrata

Uma notificação geral, que não é de nenhuma variante, não tem uma maneira própria de se apresentar. A ideia de notificação está incompleta, e são as variantes que a completam.

Uma **classe abstrata** descreve o que é comum a um grupo de classes, mas não serve para criar objetos: os objetos criam-se das derivadas. Um **método abstrato** tem o nome e o contrato, mas não tem instruções. Diz que todas as variantes sabem fazer aquilo, sem dizer como.

Na ideia de notificação, a `Notificacao` é uma classe abstrata, e o `apresentar` é um método abstrato. É uma decisão do modelo, como as de [O inventário descrito por palavras](04-composicao-modelacao.md#o-inventário-descrito-por-palavras), e escreve-se antes do código. Pode ficar assim, organizado pela indentação:

```text
Classe abstrata Notificacao
    Todas têm: um texto, guardado quando a notificação é criada
    Todas sabem: apresentar()   (abstrato: cada variante escreve como)
        não recebe nada
        devolve um texto pronto a mostrar
        não altera a notificação e não mostra nada no ecrã
```

Não há uma forma única de o escrever. O que conta é que se perceba o que todas as variantes têm, o que cada uma tem de completar, e o contrato do método abstrato por inteiro.

Abstrata não quer dizer vazia. Guardar o texto na criação faz-se da mesma maneira em todas, e essas linhas escrevem-se uma só vez. E nem todas as classes base são abstratas: se fizer sentido criar objetos da própria base, ela é concreta também no modelo.

### O contrato na docstring da classe base

No modelo, a `Notificacao` é abstrata. Nos programas deste guia, continua a ser uma **classe concreta**, de onde se podem criar objetos. O seu `apresentar` devolve o texto da maneira breve, e só o redefinem as variantes que se apresentam de outra maneira.

O que passa do modelo para o código é o contrato. Fica nas docstrings da classe base, onde quem escreve uma variante nova o vai procurar. Esta versão fica no lugar da `Notificacao`, com as mesmas instruções:

```python partial
class Notificacao:
    """Uma mensagem do jogo, preparada para ser apresentada a um jogador.

    No modelo, é uma classe abstrata: os objetos criam-se das variantes.
    Todas as notificações guardam um texto e sabem apresentar-se. Uma
    variante que se apresente de outra maneira redefine apresentar().
    """

    def __init__(self, texto):
        """Guarda o texto da notificação."""
        self.texto = texto

    def apresentar(self):
        """Devolve o texto da notificação, pronto a mostrar.

        Contrato: não recebe nada além do self, devolve um texto pronto a
        mostrar e não altera a notificação. Não mostra nada no ecrã.
        """
        return self.texto
```

A docstring explica o contrato, mas não obriga ninguém a cumpri-lo:

| O que se faz | O que o Python faz | O que o modelo dizia |
| --- | --- | --- |
| `Notificacao("Olá")` | Cria o objeto, sem se queixar | Os objetos criam-se das variantes |
| Uma variante que se devia apresentar de outra maneira esquece-se de escrever o `apresentar` | Usa o da base, sem avisar | Cada variante diz como se apresenta |

Quem dá pelo esquecimento é quem prevê o resultado antes de executar.

### Uma variante nova, sem mudar o ciclo

O servidor precisa de avisos que chamem a atenção, com "URGENTE: " antes e o texto todo em maiúsculas. "Uma notificação urgente é uma notificação" é verdadeira, e por isso a classe nova herda da `Notificacao`. Não guarda dados novos, e por isso não escreve construtor. Apresenta-se de outra maneira, e por isso redefine o `apresentar`. Vai a seguir à assinada:

```python partial
class NotificacaoUrgente(Notificacao):
    """Notificação que pede atenção imediata: o texto aparece em maiúsculas."""

    def apresentar(self):
        """Devolve "URGENTE: " e o texto em maiúsculas, sem alterar o texto guardado."""
        return "URGENTE: " + self.texto.upper()
```

O **`upper`** é um método dos textos do Python. Devolve um texto novo, em maiúsculas, e deixa o original como estava. É isso que deixa cumprir a promessa de não alterar a notificação.

Na lista `avisos`, com a detalhada outra vez no lugar da mal feita, acrescenta-se a seguir à assinada `NotificacaoUrgente("Monstro à porta"),`. No fim do programa, uma linha mostra o texto guardado:

```python partial
print("Texto guardado na urgente:", avisos[3].texto)
```

O programa mostra:

```text
Começou a chover
Aviso do servidor: Reinício às 20h
Vem jogar (enviada por: Rita)
URGENTE: MONSTRO À PORTA
Texto guardado na urgente: Monstro à porta
```

O ciclo é, letra a letra, o de [O mesmo pedido a todas as variantes](#o-mesmo-pedido-a-todas-as-variantes). Para juntar uma maneira nova de apresentar notificações, escreveu-se uma classe e pôs-se um objeto dela na lista.

O erro típico é mudar o atributo dentro do método, com `self.texto = self.texto.upper()` e depois `return "URGENTE: " + self.texto`. As quatro primeiras linhas ficam iguais, e a última passa a `Texto guardado na urgente: MONSTRO À PORTA`. O contrato foi quebrado, e nenhuma mensagem de erro avisa.

## Parte 4: Herança ou composição

Nesta parte decides quando uma classe deve herdar de outra, e quando deve antes guardar outros objetos.

### Duas maneiras de reaproveitar

A herança diz "é um": a classe derivada é um caso particular da base e recebe tudo o que ela descreve. A outra maneira diz "tem": o objeto guarda outros objetos e usa-os no seu trabalho, como o inventário guarda os itens. Nesta parte, composição é qualquer relação "tem", o [sentido largo da palavra](04-composicao-modelacao.md#dois-graus-de-tem-composição-e-agregação).

A decisão começa pela frase. Só há herança se "A é um B" for verdadeira e se um A puder cumprir tudo o que um B promete, como pede o [princípio da substituição](#o-contrato-comum). Na dúvida, a composição é quase sempre a escolha mais segura: um objeto que guarda outro não fica obrigado a receber métodos que não fazem sentido para ele.

### Heranças sem sentido

Estes três exemplos parecem razoáveis à primeira vista, e estão todos errados:

| Herança | O que está mal |
| --- | --- |
| `class Inventario(Item):` | "Um inventário é um item" é falsa. O inventário recebia um `retirar(unidades)`: retirar 2 unidades de quê? |
| `class Inventario(Notificacao):`, para o inventário poder dar avisos | O inventário usava notificações, mas não é uma. A relação certa é "o inventário tem notificações" |
| `class Flecha(Item):` e `class Tocha(Item):` | "Uma flecha é um item" até é verdadeira, mas estas classes não fazem falta: só mudam os valores |

Uma classe derivada só se justifica quando acrescenta ou muda alguma coisa. A `NotificacaoBreve` também só tem a docstring, mas "breve" é uma maneira de se apresentar, e no modelo é uma variante como as outras. Só não escreve nada porque a base já se apresenta assim.

Um programa não fica melhor por usar herança, mas por cada relação ser a certa.

## Exemplo guiado: uma caixa de avisos

Um jogador que esteve fora quer ver, quando volta, as notificações que chegaram, de qualquer variante, já apresentadas e pela ordem de chegada. As notificações já estão escritas. Falta a classe da caixa.

### Passo 1: a relação entre a caixa e as notificações

"Uma caixa de avisos é uma notificação" é falsa: a caixa não tem um texto seu. "Uma caixa de avisos tem notificações" é verdadeira. Por isso, a classe `CaixaDeAvisos` não herda de nenhuma outra.

Falta o grau do "tem". Uma notificação faz sentido sem caixa nenhuma, e chega-lhe já criada. É uma [agregação](04-composicao-modelacao.md#dois-graus-de-tem-composição-e-agregação), como a do grupo e das pessoas, no guia 04.

### Passo 2: o programa descrito por palavras

Cada classe descreve-se em três partes, como no guia 04. A notificação:

- Cada notificação guarda o seu texto.
- Uma notificação cria-se com o texto, mas só através de uma variante, porque, no modelo, a `Notificacao` é uma classe abstrata.
- A uma notificação pode pedir-se que se apresente, com `apresentar()`.

Uma classe derivada descreve-se pelo que tem de diferente da base. A assinada:

- Cada notificação assinada é uma notificação, e guarda também a origem.
- Cria-se com o texto e a origem.
- Quando se apresenta, o texto que devolve acaba com a origem.

A breve, a detalhada e a urgente são notificações que não guardam mais nada. Só muda a maneira de se apresentarem. A caixa:

- Cada caixa guarda as notificações que recebe, pela ordem em que chegam.
- Uma caixa cria-se vazia.
- A uma caixa pode pedir-se que receba uma notificação, com `receber(notificacao)`, e que devolva a apresentação de cada uma, com `textos()`.

E a relação: uma caixa de avisos tem notificações, numa relação de agregação, porque as recebe já criadas.

### Passo 3: a classe da caixa

A classe vai por baixo das notificações, e as linhas do fim ficam no lugar das que lá estavam. O método `textos` usa um [acumulador](04-composicao-modelacao.md#o-acumulador-do-método-nomes):

```python partial
class CaixaDeAvisos:
    """Reúne notificações já criadas, de qualquer variante."""

    def __init__(self):
        """Cria uma caixa vazia."""
        self._avisos = []

    def receber(self, notificacao):
        """Junta à caixa uma notificação criada fora dela."""
        self._avisos.append(notificacao)

    def textos(self):
        """Devolve uma lista com a apresentação de cada notificação, pela ordem de chegada."""
        resultado = []
        for aviso in self._avisos:
            resultado.append(aviso.apresentar())
        return resultado


caixa = CaixaDeAvisos()
caixa.receber(NotificacaoUrgente("Monstro à porta"))
caixa.receber(NotificacaoBreve("Começou a chover"))
caixa.receber(NotificacaoAssinada("Vem jogar", "Rita"))

for linha in caixa.textos():
    print(linha)
```

O programa mostra:

```text
URGENTE: MONSTRO À PORTA
Começou a chover
Vem jogar (enviada por: Rita)
```

No `textos`, o ciclo dá três voltas:

| Volta | Classe do `aviso` | Corre o `apresentar` de | Junta-se ao `resultado` |
| --- | --- | --- | --- |
| 1 | `NotificacaoUrgente` | `NotificacaoUrgente` | `'URGENTE: MONSTRO À PORTA'` |
| 2 | `NotificacaoBreve` | `Notificacao` | `'Começou a chover'` |
| 3 | `NotificacaoAssinada` | `NotificacaoAssinada` | `'Vem jogar (enviada por: Rita)'` |

Em lado nenhum da classe da caixa aparece uma variante, como `NotificacaoBreve`. A caixa só conta com o contrato do `apresentar`, e a linha `resultado.append(aviso.apresentar())` é a mesma para todas. Uma variante que se escreva amanhã também cabe nela.

```mermaid
flowchart LR
    subgraph her["herança: é uma"]
        direction BT
        detalhada["NotificacaoDetalhada"] -- "é uma" --> base["Notificacao"]
        assinada["NotificacaoAssinada"] -- "é uma" --> base
        urgente["NotificacaoUrgente"] -- "é uma" --> base
        breve["NotificacaoBreve"] -- "é uma" --> base
    end
    subgraph agr["agregação: tem"]
        direction TB
        caixa["CaixaDeAvisos"] -- "tem, sem as criar" --> qualquer["notificações<br>de qualquer variante"]
    end
    her ~~~ agr
```

## Erros frequentes

### `NameError: name 'Notificacao' is not defined`

A classe base está escrita depois das que herdam dela, ou o nome entre parênteses não é, letra a letra, o seu. O Python lê o ficheiro de cima para baixo. Quando chega a `class NotificacaoBreve(Notificacao):`, já tem de conhecer a classe entre parênteses. Escreve a classe base antes de todas as outras.

### `IndentationError: expected an indented block after class definition`

Uma classe derivada que não acrescenta nada ficou sem nada por baixo. Leva, pelo menos, a docstring, com quatro espaços.

### `TypeError: NotificacaoAssinada.__init__() missing 1 required positional argument: 'origem'`

A assinada foi criada só com o texto. O construtor dela pede dois valores, mesmo que o da base só peça um. Passa-os todos, pela mesma ordem.

### `TypeError: Notificacao.__init__() missing 1 required positional argument: 'texto'`

A mensagem fala do construtor da `Notificacao`, e não do da assinada. Alguém escreveu `super().__init__()`, com os parênteses vazios. O construtor da base também precisa dos seus valores, e quem lhos dá é a classe derivada: `super().__init__(texto)`.

## Palavras novas deste guia

- Classe base: a classe geral, em cima na árvore de especialização; também se diz superclasse.
- Classe derivada: uma classe particular, que se define a partir da base; também se diz subclasse.
- Herança: o que define uma classe a partir de outra; a derivada herda da base todos os métodos, também o construtor.
- Redefinir um método: a classe derivada escreve um método com o mesmo nome de um da base.
- Variante: neste guia, uma classe derivada da `Notificacao`.
- Regra de procura: o Python procura um método primeiro na classe do objeto, depois na base, e assim por diante.
- `super()`: dá acesso aos métodos da classe base, para o mesmo objeto, como em `super().__init__(texto)`.
- Polimorfismo: o mesmo pedido, feito da mesma maneira, serve para objetos de classes diferentes, e cada objeto responde à sua maneira.
- Princípio da substituição: um objeto de uma classe derivada tem de poder ser usado onde se espera um da base, sem surpresas para quem o usa.
- Abstração: ficar com o que é essencial para o problema e deixar de fora o resto.
- Classe abstrata: descreve o que é comum a um grupo de classes, mas não serve para criar objetos.
- Método abstrato: um método de uma classe abstrata com o nome e o contrato, mas sem instruções.
- Classe concreta: uma classe de onde se podem criar objetos.
- `upper`: o método dos textos que devolve um texto novo, em maiúsculas, e deixa o original como estava.

## O que vem a seguir

No tema seguinte, [Síntese](06-sintese.md), voltas ao inventário, sem herança, e juntas o que aprendeste sobre objetos, contratos e composição.

![Rodapé](../imagens/rodape.png)
