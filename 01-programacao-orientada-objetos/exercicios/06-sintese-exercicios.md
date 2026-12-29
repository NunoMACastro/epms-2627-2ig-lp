![Cabeçalho](../../imagens/cabecalho.png)

# Ficha de exercícios: Síntese

Escreves operações que passam pelo inventário e pelo item, encontras o erro de um colega e fazes, a partir de uma descrição, um programa com três classes. Os exercícios 1 a 10 são obrigatórios. Trabalha na pasta `tema-06` do laboratório, com um ficheiro por assunto, e as respostas por palavras no `respostas-06.md`. Cada classe e cada método que escreveres leva uma docstring. Para rever: o [guia do tema](../06-sintese.md) e o [laboratório](../laboratorios/06-sintese-laboratorio.md).

## O inventário do jogador

Os exercícios 1 a 4 fazem-se no `jogo.py`. Começa por copiar para lá as duas classes do guia, já com o método `acertar` escrito:

```python
# jogo.py: o inventário do jogador, da ficha do tema 06.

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

        Recebe: o código do item e a quantidade contada.
        Devolve: nada (None).
        Falha: lança ValueError se não houver nenhum item com este código,
        ou se a quantidade contada for inválida (quem a recusa é o setter
        do item). Em qualquer falha, nenhuma quantidade muda.
        """
        item = self._procurar(codigo)
        item.quantidade = nova_quantidade
```

Os métodos novos entram no fim da classe `Inventario`. As linhas de teste ficam por baixo das classes, e as de um exercício ficam lá para os seguintes.

### Exercício 1: Quem responde a cada pedido

Junta estas linhas ao fim do `jogo.py`:

```python partial
inventario = Inventario()
inventario.registar("A01", "Flecha", 6)
inventario.registar("A02", "Tocha", 2)

try:
    inventario.acertar("A01", 0)
    print("Pedido 1: aceite")
except ValueError as erro:
    print("Pedido 1:", erro)

try:
    inventario.retirar("A01", 1)
    print("Pedido 2: aceite")
except ValueError as erro:
    print("Pedido 2:", erro)

try:
    inventario.acertar("A07", 4)
    print("Pedido 3: aceite")
except ValueError as erro:
    print("Pedido 3:", erro)

try:
    inventario.retirar("A02", 0)
    print("Pedido 4: aceite")
except ValueError as erro:
    print("Pedido 4:", erro)

print("A01:", inventario.quantidade_de("A01"))
print("A02:", inventario.quantidade_de("A02"))
```

Descobre de cabeça as seis linhas que o programa mostra, e só depois executa. No `respostas-06.md`, diz que parte do programa aceita ou recusa cada pedido: o `_procurar` do inventário, o `retirar` do item ou o setter do item.

Rever: [Os dois métodos, e a sequência do programa](../06-sintese.md#os-dois-métodos-e-a-sequência-do-programa) e [Passo 4: prever com um traço](../06-sintese.md#passo-4-prever-com-um-traço).

<details>
<summary>Pista</summary>

Cada pedido encontra os itens como o anterior os deixou. Em cada um, lê as linhas do método pela ordem em que correm, e vê em qual delas ele é aceite ou recusado.

</details>

### Exercício 2: Um código livre

Antes de registar um item novo, o jogador quer saber se o código que escolheu está livre. Escreve no `Inventario` o método `codigo_livre(codigo)`. Devolve `True` se nenhum item tiver esse código, e `False` se algum o tiver. Nunca recusa nada e não muda nada.

Experimenta-o com estas linhas, no fim do ficheiro:

```python partial
print("A01 livre:", inventario.codigo_livre("A01"))
print("A02 livre:", inventario.codigo_livre("A02"))
print("A07 livre:", inventario.codigo_livre("A07"))
print("A07 livre outra vez:", inventario.codigo_livre("A07"))

vazio = Inventario()
print("A01 livre num inventário vazio:", vazio.codigo_livre("A01"))
```

Têm de mostrar:

```text
A01 livre: False
A02 livre: False
A07 livre: True
A07 livre outra vez: True
A01 livre num inventário vazio: True
```

Rever: [O inventário cria os itens e encontra-os pelo código](../04-composicao-modelacao.md#o-inventário-cria-os-itens-e-encontra-os-pelo-código).

<details>
<summary>Pista</summary>

Procura um item com esse código, como o `_procurar` faz. Em que momento podes responder `False`? E em que momento já tens a certeza de que a resposta é `True`?

</details>

### Exercício 3: Adicionar pelo inventário

O item sabe adicionar unidades, mas o inventário não tem esse pedido. Escreve no `Inventario` o método `adicionar(codigo, unidades)`, que o passa ao item com esse código.

Experimenta-o com três pedidos escolhidos por ti, cada um no seu `try`: um aceite, um recusado pelo inventário e um recusado pelo item. Depois de cada um, mostra as quantidades de A01 e de A02. O recusado pelo item leva 0 unidades, e a mensagem dele é `As unidades a adicionar têm de ser 1 ou mais.`

No `respostas-06.md`, escreve a frase que a descrição do inventário ganha com este método.

Rever: [O plano da retirada](../06-sintese.md#o-plano-da-retirada) e [O modelo antes de mexer no código](../06-sintese.md#o-modelo-antes-de-mexer-no-código).

### Exercício 4: Cortar troncos

No jogo, de cada tronco saem quatro tábuas. Escreve no `Inventario` o método `cortar(codigo_troncos, codigo_tabuas, troncos)`, que retira esses troncos a um item e junta as tábuas ao outro. Se o pedido for recusado, por qualquer razão, nenhuma quantidade muda.

Antes do código, escreve o plano do método no `respostas-06.md`, com o que já mudou se o pedido for recusado em cada passo.

Regista `A05`, `Tronco`, com 3 unidades, e `A06`, `Tábua`, com 0. Depois faz estes pedidos, por esta ordem, cada um no seu `try`, e mostra as duas quantidades a seguir a cada um:

| Pedido | Resposta | A05 depois | A06 depois |
| --- | --- | ---: | ---: |
| `cortar("A05", "A06", 2)` | Aceite | 1 | 8 |
| `cortar("A05", "A06", 3)` | `A quantidade não pode ser negativa.` | 1 | 8 |
| `cortar("A05", "A09", 1)` | `Não existe nenhum item com o código A09.` | 1 | 8 |
| `cortar("A05", "A06", 0)` | `As unidades a retirar têm de ser 1 ou mais.` | 1 | 8 |

Rever: [O plano da retirada](../06-sintese.md#o-plano-da-retirada).

<details>
<summary>Pista</summary>

No teu plano, procura um passo que possa recusar depois de outro já ter mudado uma quantidade. Se houver, troca a ordem.

</details>

### Exercício 5: O erro de um colega

Um colega escreveu esta versão do método `acertar`:

```python partial
    def acertar(self, codigo, nova_quantidade):
        """Acerta a quantidade do item com este código (versão do colega)."""
        item = self._procurar(codigo)
        self.quantidade = nova_quantidade
```

Num ficheiro `colega.py`, copia as duas classes do início da ficha e troca o `acertar` pelo do colega. Por baixo, escreve este programa principal:

```python partial
inventario = Inventario()
inventario.registar("A01", "Flecha", 6)
inventario.registar("A02", "Tocha", 2)

inventario.acertar("A02", 5)
print("A02 depois de acertar para 5:", inventario.quantidade_de("A02"))

try:
    inventario.acertar("A01", -1)
    print("Acerto de A01 para -1: aceite")
except ValueError as erro:
    print("Acerto de A01 para -1: recusado:", erro)
print("A01 no fim:", inventario.quantidade_de("A01"))
```

O programa devia mostrar:

```text
A02 depois de acertar para 5: 5
Acerto de A01 para -1: recusado: A quantidade não pode ser negativa.
A01 no fim: 6
```

Encontra o erro e corrige-o, mudando uma só linha. No fim do ficheiro, escreve três linhas sobre ele:

```python partial
# Caso: o que devia aparecer e o que apareceu.
# Causa: o que aconteceu ao 5 e ao -1, e porquê.
# Mudei: a linha, antes e depois.
```

Rever: [O inventário passa os pedidos aos itens](../04-composicao-modelacao.md#o-inventário-passa-os-pedidos-aos-itens) e [O `self.` decide o que fica no objeto](../02-objetos-classes-instancias.md#o-self-decide-o-que-fica-no-objeto).

<details>
<summary>Pista</summary>

Segue o pedido `acertar("A02", 5)` pelo método do colega, linha a linha. Depois de cada linha, vê que objeto mudou.

</details>

## As séries que andas a ver

Os exercícios 6 a 9 fazem-se no `series.py`, que começa vazio. O programa toma conta das séries que andas a ver. Uma série tem um título e um número de episódios, e o programa conta quantos já viste. Uma lista junta as tuas séries.

As classes ficam em cima, e as linhas de teste por baixo de todas elas. As recusas são sempre um `ValueError`, com a mensagem que o enunciado dá. Quando um pedido pode ser recusado, põe-no num `try` e mostra a mensagem.

### Exercício 6: Uma série

Escreve a classe `Serie`, que se cria com o título e o número de episódios, e começa com 0 vistos.

- Os episódios `vistos` são sempre um número inteiro, de 0 até ao número de episódios da série. Quem tentar pôr outro valor, de dentro ou de fora da classe, é recusado.
- `ver(quantos)` junta episódios aos vistos. O pedido tem de ser um número inteiro, 1 ou mais.
- `descrever()` devolve um texto, como `Planeta Norte: 3 de 10`.

O número de episódios vem sempre certo, e não precisas de o verificar.

Cria a série `Planeta Norte`, com 10 episódios, e faz isto, por esta ordem:

| O que fazes | O que aparece |
| --- | --- |
| Vês 3 e mostras a descrição | `Planeta Norte: 3 de 10` |
| Pedes para ver 0 | `Tens de ver 1 episódio ou mais.` |
| Pedes para ver -2 | `Tens de ver 1 episódio ou mais.` |
| Pedes para ver 8 | `Os episódios vistos têm de ficar entre 0 e 10.` |
| Escreves 11 diretamente em `vistos` | `Os episódios vistos têm de ficar entre 0 e 10.` |
| Escreves -1 diretamente em `vistos` | `Os episódios vistos têm de ficar entre 0 e 10.` |
| Escreves 2.5 diretamente em `vistos` | A mensagem que escolheres |
| Vês 7 e mostras a descrição | `Planeta Norte: 10 de 10` |

Rever: [A propriedade `quantidade`](../03-encapsulamento-contratos.md#a-propriedade-quantidade) e [O construtor também passa pelo setter](../03-encapsulamento-contratos.md#o-construtor-também-passa-pelo-setter).

<details>
<summary>Pista</summary>

A regra dos vistos precisa de saber quantos episódios a série tem. Vê se, no construtor, esse número já está guardado quando a regra corre pela primeira vez. Para juntar um número a um texto com o `+`, usa o `str`: `str(3)` dá o texto `"3"`.

</details>

### Exercício 7: A lista de séries

Escreve a classe `ListaDeSeries`, que se cria vazia. É ela que cria as suas séries, e a que fizeste no exercício 6, fora dela, não conta.

- `acrescentar(titulo, episodios)` cria uma série e guarda-a. Um título não se repete.
- `ver(titulo, quantos)` passa o pedido à série com esse título. Se não a tiveres, recusa com uma mensagem como `Não tens a série Sem Sinal.`.
- `faltam()` devolve quantos episódios faltam ver, ao todo, nas séries da lista.

Cria uma lista e faz isto, por esta ordem:

| O que fazes | O que aparece |
| --- | --- |
| Mostras o que falta, com a lista vazia | `0` |
| Acrescentas `Planeta Norte`, com 10 episódios, e `Turma 9B`, com 6 | Nada |
| Acrescentas outra vez `Planeta Norte`, com 8 | `Já tens a série Planeta Norte.` |
| Vês 2 de `Turma 9B` e mostras o que falta | `14` |

Faltam na tabela os pedidos que o `ver` da lista recusa. Há quatro razões para uma recusa, e pedir 0 ou pedir -2 é a mesma. Escolhe um pedido para cada uma e fá-los a seguir aos da tabela. Quando o enunciado não der a mensagem, escolhe-a tu. No fim, mostra outra vez o que falta: continua a ser `14`.

Rever: [O inventário cria os itens e encontra-os pelo código](../04-composicao-modelacao.md#o-inventário-cria-os-itens-e-encontra-os-pelo-código), [Quem sabe o quê: responsabilidades](../04-composicao-modelacao.md#quem-sabe-o-quê-responsabilidades) e [Outros casos, cada um num ensaio](../06-sintese.md#outros-casos-cada-um-num-ensaio).

<details>
<summary>Pista</summary>

A lista está para as séries como o inventário está para os itens. Antes de cada método, decide que parte é da lista e que parte é da série. As quatro razões também se dividem pelas duas classes.

</details>

### Exercício 8: Uma série em exibição

Uma série em exibição é uma série a que ainda se juntam episódios, sempre no mesmo dia da semana. Escreve a classe `SerieEmExibicao`, derivada de `Serie`, que se cria com o título, os episódios que já saíram e o dia.

- `sair_episodio()` junta 1 ao número de episódios da série.
- `descrever()` diz também o dia, como em `Sem Sinal: 3 de 3 (próximo: sexta)`.

Cria a `Sem Sinal`, com 3 episódios e o dia `sexta`, e faz isto, por esta ordem:

| O que fazes | O que aparece |
| --- | --- |
| Vês 3 e mostras a descrição | `Sem Sinal: 3 de 3 (próximo: sexta)` |
| Pedes para ver mais 1 | `Os episódios vistos têm de ficar entre 0 e 3.` |
| Sai um episódio, vês 1 e mostras a descrição | `Sem Sinal: 4 de 4 (próximo: sexta)` |

Rever: [Uma variante com um dado novo e o `super()`](../05-heranca-polimorfismo.md#uma-variante-com-um-dado-novo-e-o-super).

### Exercício 9: Séries normais e em exibição na mesma lista

Acrescenta dois métodos à `ListaDeSeries`:

- `acrescentar_em_exibicao(titulo, episodios, dia)` cria uma série em exibição e guarda-a. O título continua a não se repetir, também entre uma série normal e uma em exibição. Essa regra fica escrita uma só vez na classe.
- `descricoes()` devolve uma lista com a descrição de cada série, sem perguntar de que classe ela é.

Continua com a lista do exercício 7:

| O que fazes | O que aparece |
| --- | --- |
| Acrescentas `Sem Sinal` em exibição, com 3 episódios, à `sexta` | Nada |
| Acrescentas `Turma 9B` em exibição, com 6 episódios, à `terça` | `Já tens a série Turma 9B.` |
| Vês 1 de `Sem Sinal` e mostras as descrições | `['Planeta Norte: 0 de 10', 'Turma 9B: 2 de 6', 'Sem Sinal: 1 de 3 (próximo: sexta)']` |
| Mostras o que falta | `16` |

Rever: [O mesmo pedido a todas as variantes](../05-heranca-polimorfismo.md#o-mesmo-pedido-a-todas-as-variantes) e [O acumulador do método `nomes`](../04-composicao-modelacao.md#o-acumulador-do-método-nomes).

<details>
<summary>Pista</summary>

Que linhas do `acrescentar` ias copiar para o método novo? Pensa no que o `_procurar` faz pelos métodos do inventário.

</details>

### Exercício 10: As séries por palavras

No `respostas-06.md`, descreve por palavras o modelo do teu `series.py`, para quem não vai ler o código:

1. a `Serie` e a `ListaDeSeries`, nas três partes: o que guarda, com que valores se cria e o que se lhe pode pedir;
2. a `SerieEmExibicao`, só pelo que tem de diferente da `Serie`;
3. as duas relações do programa, cada uma com a sua frase e a razão.

Rever: [O inventário descrito por palavras](../04-composicao-modelacao.md#o-inventário-descrito-por-palavras) e [Passo 2: o programa descrito por palavras](../05-heranca-polimorfismo.md#passo-2-o-programa-descrito-por-palavras).

## Desafios

### Desafio 1: Um item criado fora do inventário

Um colega quer pôr num inventário itens que já existem, e propõe este método:

```python partial
    def juntar(self, item):
        """Junta ao inventário um item criado fora dele (proposta do colega)."""
        self._itens.append(item)
```

Num ficheiro `jogadores.py`, copia as duas classes do início da ficha, acrescenta o método ao `Inventario` e escreve por baixo:

```python partial
tocha = Item("A02", "Tocha", 6)

da_nia = Inventario()
do_leo = Inventario()
da_nia.juntar(tocha)
do_leo.juntar(tocha)

da_nia.retirar("A02", 2)
print("Nia, A02:", da_nia.quantidade_de("A02"))
print("Leo, A02:", do_leo.quantidade_de("A02"))
```

1. Descobre de cabeça as duas linhas que o programa mostra, e executa para confirmares. No `respostas-06.md`, explica a do Leo, a quem ninguém pediu nada.
2. Qual das duas formas serve melhor aos inventários de dois jogadores, a do `registar` ou a do `juntar`? Justifica.

Rever: [Uma lista guarda os objetos, e não cópias](../04-composicao-modelacao.md#uma-lista-guarda-os-objetos-e-não-cópias).

<details>
<summary>Pista</summary>

Conta quantas vezes o programa cria uma tocha, e quantas vezes a junta a um inventário.

</details>

### Desafio 2: Pedidos que enganam

Num ficheiro `enganos.py`, copia as duas classes do início da ficha e regista A01 e A02, com 6 e 2 unidades. Faz estes dois pedidos, cada um no seu `try`, e mostra no fim a quantidade de A01:

- `acertar("a01", 7)`;
- `acertar("A01", 7.0)`.

Antes de executares, descobre de cabeça se cada um é aceite, quem responde e que mensagem aparece. No `respostas-06.md`, explica cada resposta numa frase.

Rever: [O inventário cria os itens e encontra-os pelo código](../04-composicao-modelacao.md#o-inventário-cria-os-itens-e-encontra-os-pelo-código) e [Um set que verifica, mas não obriga](../03-encapsulamento-contratos.md#um-set-que-verifica-mas-não-obriga).

<details>
<summary>Pista</summary>

Em cada comparação e em cada `if` por onde o pedido passa, troca os nomes pelos valores que têm nesse momento.

</details>

## Critérios de conclusão

- O `jogo.py` tem os três métodos novos, mostra o que os exercícios 1 e 2 pedem, e os pedidos do exercício 4 dão o que está na tabela.
- O `colega.py` mostra as três linhas certas, com uma só linha mudada, e acaba com as três linhas sobre o erro.
- O `series.py` tem as três classes e mostra o que as tabelas dos exercícios 6 a 9 pedem, sem nenhuma regra repetida. As quatro recusas do exercício 7, cada uma por uma razão diferente, não mudam nada na lista.
- O `respostas-06.md` tem as respostas dos exercícios 1, 3, 4 e 10.
- Entregas a pasta `tema-06`, pelo meio que o professor indicar.

![Rodapé](../../imagens/rodape.png)
