![Cabeçalho](../../imagens/cabecalho.png)

# Laboratório: Herança e polimorfismo

## O que vais construir

Escreves a classe `Notificacao`, das notificações de um servidor do jogo, e quatro variantes que herdam dela, e pedes a todas, num só ciclo, que se apresentem. Pelo caminho, provocas erros de propósito e passas para a classe base o contrato que todas cumprem.

Acabado, o programa `notificacoes.py` mostra:

```text
Começou a nevar
Aviso do servidor: Mapa novo no sábado
Entra no jogo (enviada por: Leo)
URGENTE: LAVA À FRENTE
Texto guardado na urgente: Lava à frente
```

1. [Fase 1: Uma classe derivada que herda tudo](#fase-1-uma-classe-derivada-que-herda-tudo)
2. [Fase 2: Uma variante que redefine um método](#fase-2-uma-variante-que-redefine-um-método)
3. [Fase 3: Uma variante com um dado novo e o `super()`](#fase-3-uma-variante-com-um-dado-novo-e-o-super)
4. [Fase 4: O mesmo pedido a todas as variantes](#fase-4-o-mesmo-pedido-a-todas-as-variantes)
5. [Fase 5: O contrato de uma classe abstrata](#fase-5-o-contrato-de-uma-classe-abstrata)
6. [Fase 6: Uma variante nova, sem mudar o ciclo](#fase-6-uma-variante-nova-sem-mudar-o-ciclo)

## O que precisas

- O Python 3.10 ou mais recente, e o editor das aulas. Nas versões mais antigas, algumas mensagens de erro mudam.

## Preparar o projeto

1. Cria uma pasta `tema-05`, com um ficheiro `notificacoes.py`. Serve para as seis fases.

## Fase 1: Uma classe derivada que herda tudo

Escreves a classe base e uma classe derivada que não acrescenta nada. Rever: [Uma classe derivada que herda tudo](../05-heranca-polimorfismo.md#uma-classe-derivada-que-herda-tudo).

1. Escreve no `notificacoes.py`, à mão, esta primeira versão:

   ```python
   # notificacoes.py: notificações com herança, do laboratório do tema 05.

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


   breve = NotificacaoBreve("Começou a nevar")
   print(breve.apresentar())
   print(isinstance(breve, NotificacaoBreve))
   print(isinstance(breve, Notificacao))
   ```

   Antes de executares, prevê: a `NotificacaoBreve` não escreve nenhum método. O programa corre? Depois guarda e executa. O que deves ver:

   ```text
   Começou a nevar
   True
   True
   ```

   O construtor e o `apresentar` vêm os dois da `Notificacao`. A breve é uma `NotificacaoBreve` e, ao mesmo tempo, uma `Notificacao`. Se aparecer outra coisa, vê [Se alguma coisa falhar](#se-alguma-coisa-falhar).

2. No fim do ficheiro, cria outra breve e mostra as duas:

   ```python partial
   outra = NotificacaoBreve("Parou de nevar")
   print(breve.apresentar(), "|", outra.apresentar())
   ```

   Guarda e executa. A última linha mostra `Começou a nevar | Parou de nevar`. A herança liga as classes, e não os objetos: cada notificação tem o seu texto.

### Paragem 1

O ficheiro tem as duas classes, e o programa mostra quatro linhas.

## Fase 2: Uma variante que redefine um método

Acrescentas uma variante que herda o construtor da base e escreve o seu próprio `apresentar`. Rever: [Uma variante que redefine um método](../05-heranca-polimorfismo.md#uma-variante-que-redefine-um-método).

1. Entre a classe `NotificacaoBreve` e as linhas de teste, com duas linhas em branco antes e depois, escreve a classe `NotificacaoDetalhada`:

   ```python partial
   class NotificacaoDetalhada(Notificacao):
       """Notificação que apresenta o texto com um aviso antes."""

       def apresentar(self):
           """Devolve o texto com "Aviso do servidor: " antes."""
           return "Aviso do servidor: " + self.texto
   ```

2. Troca todas as linhas de teste por estas:

   ```python partial
   breve = NotificacaoBreve("Começou a nevar")
   detalhada = NotificacaoDetalhada("Mapa novo no sábado")
   print(breve.apresentar())
   print(detalhada.apresentar())
   ```

   Guarda e executa. O que deves ver:

   ```text
   Começou a nevar
   Aviso do servidor: Mapa novo no sábado
   ```

   O Python encontrou o `apresentar` da detalhada logo na classe do objeto. O da base continua no ficheiro, e é ele que responde à breve. Mesmo assim, o `self` é a breve, porque é ela que está antes do ponto.

3. Provoca agora um esquecimento. Na `NotificacaoDetalhada`, apaga o método `apresentar` inteiro, e deixa só a docstring da classe. Antes de executares, prevê: o que mostra a segunda linha, e aparece algum erro? Depois guarda e executa. O que deves ver:

   ```text
   Começou a nevar
   Mapa novo no sábado
   ```

   A detalhada passou a apresentar-se como a base, sem nenhum erro. A regra de procura não encontrou o método na classe do objeto e usou o da base.

4. Volta a escrever o `apresentar` da detalhada, guarda e executa.

### Paragem 2

O programa mostra outra vez o aviso na segunda linha.

## Fase 3: Uma variante com um dado novo e o `super()`

Acrescentas uma variante que guarda também quem enviou a notificação, e por isso escreve o seu construtor. Rever: [Uma variante com um dado novo e o `super()`](../05-heranca-polimorfismo.md#uma-variante-com-um-dado-novo-e-o-super).

1. A seguir à classe `NotificacaoDetalhada`, com duas linhas em branco antes e depois, escreve a classe `NotificacaoAssinada`:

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
   ```

   A `NotificacaoBreve` e a `NotificacaoDetalhada` não têm a linha do `super()`, porque não escrevem construtor: corre o da base, que elas herdam. Aqui, o construtor novo tapa o da base, e é preciso chamar o da base, com o `super()`.

2. Troca as linhas de teste por estas:

   ```python partial
   assinada = NotificacaoAssinada("Entra no jogo", "Leo")
   print(assinada.origem)
   print(assinada.apresentar())
   ```

   Guarda e executa. O que deves ver:

   ```text
   Leo
   Entra no jogo (enviada por: Leo)
   ```

3. Provoca um erro de propósito: no construtor da assinada, apaga a linha `super().__init__(texto)`. Antes de executares, prevê: o programa para na linha que cria a assinada, ou mais à frente? Depois guarda e executa. O programa mostra `Leo` e para com esta mensagem:

   ```text
   Traceback (most recent call last):
     File ".../notificacoes.py", line 41, in <module>
       print(assinada.apresentar())
             ~~~~~~~~~~~~~~~~~~~^^
     File ".../notificacoes.py", line 36, in apresentar
       return self.texto + " (enviada por: " + self.origem + ")"
              ^^^^^^^^^^
   AttributeError: 'NotificacaoAssinada' object has no attribute 'texto'
   ```

   Parou mais à frente. O construtor da assinada guardou a origem e acabou sem se queixar. O da base, que guardava o texto, nunca correu, e só a linha 36, que lê o texto, deu por isso. O erro vê-se longe da causa, que está no construtor.

4. Volta a pôr a linha `super().__init__(texto)` como primeira linha do construtor, guarda e executa.

### Paragem 3

O programa mostra as duas linhas do passo 2. O `notificacoes.py` inteiro, para conferires o teu:

```python
# notificacoes.py: notificações com herança, do laboratório do tema 05.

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


class NotificacaoAssinada(Notificacao):
    """Notificação que diz, no fim, quem a enviou."""

    def __init__(self, texto, origem):
        """Guarda o texto, através do construtor da classe base, e a origem."""
        super().__init__(texto)
        self.origem = origem

    def apresentar(self):
        """Devolve o texto seguido da origem, entre parênteses."""
        return self.texto + " (enviada por: " + self.origem + ")"


assinada = NotificacaoAssinada("Entra no jogo", "Leo")
print(assinada.origem)
print(assinada.apresentar())
```

Em cima está a classe base, e por baixo as três variantes, cada uma só com o que muda.

## Fase 4: O mesmo pedido a todas as variantes

Juntas numa lista uma notificação de cada variante e fazes o mesmo pedido a todas. Rever: [O mesmo pedido a todas as variantes](../05-heranca-polimorfismo.md#o-mesmo-pedido-a-todas-as-variantes).

1. Troca as linhas de teste por estas:

   ```python partial
   avisos = [
       NotificacaoBreve("Começou a nevar"),
       NotificacaoDetalhada("Mapa novo no sábado"),
       NotificacaoAssinada("Entra no jogo", "Leo"),
   ]

   for aviso in avisos:
       print(aviso.apresentar())
   ```

   Antes de executares, segue o ciclo volta a volta: de que classe é o objeto, e em que classe encontra o Python o `apresentar`? Depois guarda e executa. O que deves ver:

   ```text
   Começou a nevar
   Aviso do servidor: Mapa novo no sábado
   Entra no jogo (enviada por: Leo)
   ```

   Na primeira volta, o método que corre é o da `Notificacao`. Nas outras duas, é o da própria classe. O ciclo não pergunta de que variante é cada notificação. Uma quarta variante entra na lista sem mudar nenhuma linha dele, e é o que fazes na fase 6.

### Paragem 4

O programa mostra as três linhas, uma por variante.

## Fase 5: O contrato de uma classe abstrata

Escreves o contrato da `Notificacao`, primeiro por palavras e depois nas docstrings da classe base, sem mudar nenhuma instrução. Rever: [O contrato de uma classe abstrata](../05-heranca-polimorfismo.md#o-contrato-de-uma-classe-abstrata) e [O contrato na docstring da classe base](../05-heranca-polimorfismo.md#o-contrato-na-docstring-da-classe-base).

1. Vê primeiro se o Python deixa criar uma notificação geral, que não é de nenhuma variante. No fim do ficheiro, encostadas à margem, acrescenta estas linhas:

   ```python partial
   geral = Notificacao("Olá")
   print(geral.apresentar())
   ```

   Guarda e executa. Aparece mais uma linha, `Olá`. Para o Python, a base é uma classe como as outras. No modelo, os objetos criam-se só das variantes: a `Notificacao` é uma classe abstrata. Apaga as duas linhas.

2. Escreve o contrato no papel, ou de cabeça, a partir desta forma. Faltam três coisas:

   ```text
   Classe abstrata Notificacao
       Todas têm: um texto, guardado quando a notificação é criada
       Todas sabem: apresentar()   (abstrato: cada variante escreve como)
           recebe: ?
           devolve: ?
           não faz: ?
   ```

3. Passa o contrato para o código, e confere-o com o teu. Troca a classe `Notificacao` por esta versão, em que só mudam duas docstrings:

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

   Guarda e executa. As três linhas são as mesmas: as docstrings explicam o programa a quem o lê, e não mudam o que ele faz. Também não obrigam ninguém a cumprir o contrato. O esquecimento da fase 2 continuava a passar sem nenhum aviso.

### Paragem 5

O programa mostra as três linhas da fase 4, e a classe base tem o contrato nas docstrings.

## Fase 6: Uma variante nova, sem mudar o ciclo

Acrescentas uma variante com o texto em maiúsculas, sem mexeres no ciclo. Rever: [Uma variante nova, sem mudar o ciclo](../05-heranca-polimorfismo.md#uma-variante-nova-sem-mudar-o-ciclo).

1. A seguir à classe `NotificacaoAssinada`, com duas linhas em branco antes e depois, escreve a classe `NotificacaoUrgente`:

   ```python partial
   class NotificacaoUrgente(Notificacao):
       """Notificação que pede atenção imediata: o texto aparece em maiúsculas."""

       def apresentar(self):
           """Devolve "URGENTE: " e o texto em maiúsculas, sem alterar o texto guardado."""
           return "URGENTE: " + self.texto.upper()
   ```

2. Na lista `avisos`, a seguir à linha da assinada, acrescenta `NotificacaoUrgente("Lava à frente"),`, com os mesmos quatro espaços. No fim do ficheiro, deixa uma linha em branco e acrescenta, encostada à margem, esta linha:

   ```python partial
   print("Texto guardado na urgente:", avisos[3].texto)
   ```

   Guarda e executa. O que deves ver:

   ```text
   Começou a nevar
   Aviso do servidor: Mapa novo no sábado
   Entra no jogo (enviada por: Leo)
   URGENTE: LAVA À FRENTE
   Texto guardado na urgente: Lava à frente
   ```

   O `upper` devolveu um texto novo, e o texto guardado ficou como estava. O ciclo é, letra a letra, o da fase 4.

3. Provoca agora uma quebra do contrato. No `apresentar` da urgente, troca a linha do `return` por estas duas:

   ```python partial
           self.texto = self.texto.upper()
           return "URGENTE: " + self.texto
   ```

   Antes de executares, prevê que linhas mudam. Depois guarda e executa. Só muda a última, que passa a `Texto guardado na urgente: LAVA À FRENTE`. O método mudou a notificação, contra o contrato, e nenhuma mensagem de erro o disse.

4. Volta a pôr o `return` do passo 1, guarda e executa.

### Paragem 6

O programa mostra as cinco linhas do passo 2. O `notificacoes.py` completo, no fim do laboratório:

```python
# notificacoes.py: notificações com herança, do laboratório do tema 05.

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


class NotificacaoBreve(Notificacao):
    """Notificação que apresenta só o texto: faz tudo como a classe base."""


class NotificacaoDetalhada(Notificacao):
    """Notificação que apresenta o texto com um aviso antes."""

    def apresentar(self):
        """Devolve o texto com "Aviso do servidor: " antes."""
        return "Aviso do servidor: " + self.texto


class NotificacaoAssinada(Notificacao):
    """Notificação que diz, no fim, quem a enviou."""

    def __init__(self, texto, origem):
        """Guarda o texto, através do construtor da classe base, e a origem."""
        super().__init__(texto)
        self.origem = origem

    def apresentar(self):
        """Devolve o texto seguido da origem, entre parênteses."""
        return self.texto + " (enviada por: " + self.origem + ")"


class NotificacaoUrgente(Notificacao):
    """Notificação que pede atenção imediata: o texto aparece em maiúsculas."""

    def apresentar(self):
        """Devolve "URGENTE: " e o texto em maiúsculas, sem alterar o texto guardado."""
        return "URGENTE: " + self.texto.upper()


avisos = [
    NotificacaoBreve("Começou a nevar"),
    NotificacaoDetalhada("Mapa novo no sábado"),
    NotificacaoAssinada("Entra no jogo", "Leo"),
    NotificacaoUrgente("Lava à frente"),
]

for aviso in avisos:
    print(aviso.apresentar())

print("Texto guardado na urgente:", avisos[3].texto)
```

Em cima está a base, com o contrato, e por baixo as quatro variantes. A árvore de especialização ficou assim, e lê-se de baixo para cima, com "é uma":

```text
Notificacao
├── NotificacaoBreve
├── NotificacaoDetalhada
├── NotificacaoAssinada
└── NotificacaoUrgente
```

## Se alguma coisa falhar

1. Guardaste o ficheiro antes de executar? Se o programa mostra o mesmo de antes, apesar de teres mudado o código, quase sempre é isto.
2. Estás a executar o `notificacoes.py` da pasta `tema-05`, e o ficheiro inteiro?
3. Desfizeste a experiência anterior? Se te perderes, copia o último ficheiro completo, o da [paragem 3](#paragem-3) ou o da [paragem 6](#paragem-6), e refaz os passos que faltam.
4. Apareceu uma mensagem de erro? Lê primeiro a última linha, que diz o tipo de erro e a razão, e procura-a aqui em baixo.

### Aparece `IndentationError: expected an indented block after class definition`

Uma classe ficou sem nada por baixo. Acontece na fase 2, se apagares o método e também a docstring da classe.

### Aparece outro `IndentationError`, um `TabError` ou um `SyntaxError`

É um erro de escrita, e nenhuma linha do programa corre. Compara a linha que a mensagem mostra, e a de cima, com as do laboratório. Numa classe, a docstring e cada `def` levam quatro espaços, e o que está dentro de um método leva oito.

### Aparece `NameError: name 'Notificacao' is not defined`, ou com um nome parecido

A classe base está mais abaixo do que a derivada, ou o nome entre parênteses não é, letra a letra, o dela. Põe a base antes de todas as outras.

### Aparece `NameError` com o nome da última classe do ficheiro, ou não aparece nada

As linhas que vêm depois das classes têm espaços à frente. Com quatro, ficam dentro da última classe. Com oito, ficam dentro do último método e nunca correm. Encosta-as à margem.

### Uma linha aparece repetida, a meio das do ciclo

A linha que acrescentaste depois do ciclo tem espaços à frente, e ficou dentro do `for`. Encosta-a à margem.

### Aparece `TypeError: NotificacaoAssinada.__init__() missing 1 required positional argument: 'origem'`

A assinada foi criada só com o texto. O construtor dela pede dois valores: o texto e a origem.

### Aparece `TypeError: Notificacao.__init__() missing 1 required positional argument: 'texto'`

No construtor da assinada, o `super().__init__()` ficou com os parênteses vazios. Escreve `super().__init__(texto)`.

### Aparece `TypeError` com `takes` e `positional argument`

Falta o `self`, ou outro parâmetro, na linha `def` do método que a mensagem diz. Compara-a com a do laboratório.

### Aparece `TypeError: can only concatenate str (not "builtin_function_or_method") to str`

Compara a linha do `return` da urgente, letra a letra, com a do passo 1 da fase 6.

### Aparece `AttributeError: 'NotificacaoAssinada' object has no attribute 'texto'`

Falta a linha do `super()` no construtor da assinada, como na fase 3. Se está lá, vê se o construtor da `Notificacao` tem `self.texto = texto`.

### Uma variante apresenta-se como a base, sem nenhum erro

O método dessa variante não se chama exatamente `apresentar`, ou o `def` está encostado à margem, fora da classe.

### Aparece `None` numa linha do ciclo

O `apresentar` de uma variante mostra o texto com `print`, em vez de o devolver com `return`.

## Desafios

Copia o `notificacoes.py` da paragem 6 para um ficheiro `desafios.py` e faz lá os três desafios.

1. Uma variante tua, sem dados novos. Inventa outra maneira de apresentar uma notificação só a partir do texto, como pô-lo entre parênteses retos.

   - Escreve a classe, com as docstrings, e junta um objeto dela à lista. Antes de executares, prevê a linha nova.
   - Depois do ciclo, mostra o atributo `texto` da tua notificação, para confirmares que não mudou.

2. Uma variante tua, com um dado novo. Inventa uma variante que guarde mais um dado, diferente da origem, como a hora a que a notificação chegou, escrita como texto: `"18:30"`.

   - O construtor recebe o texto e o dado novo, e o dado aparece na apresentação.
   - Junta um objeto dela à lista e prevê a linha antes de executares.

3. A árvore e a descrição. Desenha numa folha a árvore de especialização do teu `desafios.py`, com as tuas variantes. Por baixo, escreve para cada variante uma frase com "é uma `Notificacao`" e o que ela acrescenta ou redefine.

## Antes de terminares

- [ ] O `notificacoes.py` está igual ao da paragem 6 e mostra as cinco linhas.
- [ ] Sabes dizer onde o Python encontra o `apresentar` em cada volta do ciclo.
- [ ] Sabes dizer para que serve a linha do `super()` na assinada, e porque é que as outras variantes não a têm.
- [ ] Entregaste a pasta `tema-05`, pelo meio que o professor indicar.

![Rodapé](../../imagens/rodape.png)
