![Cabeçalho](../../imagens/cabecalho.png)

# Ficha de exercícios: Herança e polimorfismo

Escreves classes derivadas, com e sem o `super()`, fazes o mesmo pedido a objetos de classes diferentes e verificas se cada variante cumpre o contrato. Os exercícios 1 a 12 são obrigatórios. Trabalha na pasta `tema-05` do laboratório, com um ficheiro por assunto. As respostas por palavras ficam no `respostas-05.md`. Cada classe e cada método que escreveres leva uma docstring. Para rever: o [guia do tema](../05-heranca-polimorfismo.md) e o [laboratório](../laboratorios/05-heranca-polimorfismo-laboratorio.md).

## As publicações

Os exercícios 1 a 5 fazem-se no `publicacoes.py`, sobre as publicações de uma rede social. Começa por copiar para lá esta classe:

```python
# publicacoes.py: as publicações de uma rede social.

class Publicacao:
    """Uma publicação numa rede social, com o autor e o texto."""

    def __init__(self, autor, texto):
        """Guarda o autor e o texto da publicação."""
        self.autor = autor
        self.texto = texto

    def descrever(self):
        """Devolve o texto da publicação, com o autor antes."""
        return self.autor + ": " + self.texto
```

As classes ficam em cima, e as linhas de teste por baixo de todas elas. O teste de um exercício fica lá para os seguintes.

### Exercício 1: Só para amigos

Uma publicação privada é uma publicação que só os amigos veem. Escreve a classe `PublicacaoPrivada`, derivada de `Publicacao`, que se descreve com `[Amigos] ` antes. Cria a `privada`, da `Nia`, com o texto `Festa no sábado`, e mostra a descrição dela: `[Amigos] Nia: Festa no sábado`.

Rever: [Uma variante que redefine um método](../05-heranca-polimorfismo.md#uma-variante-que-redefine-um-método).

### Exercício 2: A história

Uma história é uma publicação que desaparece ao fim de algumas horas. Escreve a classe `Historia`, derivada de `Publicacao`, que se cria com o autor, o texto e as horas. Cria a `historia`, do `Leo`, com o texto `Que golo!` e 24 horas, e mostra a descrição dela: `Leo: Que golo! (desaparece em 24 h)`.

Rever: [Uma variante com um dado novo e o `super()`](../05-heranca-polimorfismo.md#uma-variante-com-um-dado-novo-e-o-super).

<details>
<summary>Pista</summary>

O `+` só junta texto a texto. `str(24)` dá o texto `"24"`.

</details>

### Exercício 3: Todas no mesmo ciclo

Junta numa lista três publicações: uma normal, da `Rita`, com o texto `Bom dia`, a `privada` e a `historia`. Com um só ciclo `for`, mostra a descrição das três, sem perguntares de que classe é cada uma.

Rever: [O mesmo pedido a todas as variantes](../05-heranca-polimorfismo.md#o-mesmo-pedido-a-todas-as-variantes).

### Exercício 4: Uma regra para todas

A rede social deixa de aceitar publicações sem texto. Muda só a classe `Publicacao`: com um texto vazio, `""`, o construtor lança `ValueError`, com a mensagem `Uma publicação não pode ficar sem texto.`.

No fim do ficheiro, tenta criar, cada uma no seu `try`, uma `PublicacaoPrivada` e uma `Historia` sem texto. As duas têm de ser recusadas:

```text
Recusada: Uma publicação não pode ficar sem texto.
Recusada: Uma publicação não pode ficar sem texto.
```

Rever: [Uma variante com um dado novo e o `super()`](../05-heranca-polimorfismo.md#uma-variante-com-um-dado-novo-e-o-super).

<details>
<summary>Pista</summary>

Se a história for aceite, vê quem guarda o texto dela.

</details>

### Exercício 5: A sondagem

Uma sondagem é uma publicação em que o texto é uma pergunta, e que guarda também uma lista de opções. Escreve a classe `Sondagem`, que se cria com o autor, a pergunta e a lista. A da `Nia`, com a pergunta `Pizza ou sushi?` e a lista `["Pizza", "Sushi", "Os dois"]`, descreve-se como `Nia: Pizza ou sushi? (3 opções)`.

Junta-a à lista do exercício 3, sem mudares o ciclo. Experimenta-a também com duas opções, e confirma que o número muda.

No fim do ficheiro, tenta criar uma sondagem com a pergunta vazia. Tem de ser recusada, como as outras duas do exercício 4.

Rever: [Uma variante nova, sem mudar o ciclo](../05-heranca-polimorfismo.md#uma-variante-nova-sem-mudar-o-ciclo).

<details>
<summary>Pista</summary>

O `len` conta os elementos de uma lista e dá um número. Junta-se a um texto como as horas do exercício 2.

</details>

## Ler e descrever

As respostas dos exercícios 6 a 9 vão para o `respostas-05.md`, cada uma por baixo do número do exercício.

### Exercício 6: As publicações por palavras

Descreve por palavras três classes do teu `publicacoes.py`, como o exemplo guiado faz com as notificações:

1. a `Publicacao`, nas três partes;
2. a `PublicacaoPrivada` e a `Historia`, cada uma só pelo que tem de diferente da base.

Rever: [Passo 2: o programa descrito por palavras](../05-heranca-polimorfismo.md#passo-2-o-programa-descrito-por-palavras).

### Exercício 7: Ler uma hierarquia

Esta árvore de especialização é das criaturas de um jogo:

```text
Criatura
├── Vaca
└── Monstro
    ├── Creeper
    └── Esqueleto
```

1. Qual é a classe base de `Vaca`? E a de `Creeper`? E a de `Monstro`?
2. Escreve a linha `class` do `Esqueleto`.
3. Escreve duas frases verdadeiras com "é um" ou "é uma". Uma delas tem de saltar um nível da árvore.
4. "Uma vaca é um monstro" é verdadeira? O que diz a árvore sobre a relação entre `Vaca` e `Monstro`?

Rever: [Especialização: do geral para o particular](../05-heranca-polimorfismo.md#especialização-do-geral-para-o-particular).

### Exercício 8: Prever o que o ciclo mostra

No jogo, as placas mostram um texto a quem passa:

```python
# placas.py: as placas do jogo, cada uma com a sua maneira de mostrar o texto.

class Placa:
    """Uma placa do jogo, com um texto."""

    def __init__(self, texto):
        """Guarda o texto da placa."""
        self.texto = texto

    def conteudo(self):
        """Devolve o texto que a placa mostra."""
        return self.texto

    def largura(self):
        """Devolve o número de caracteres que a placa mostra."""
        return len(self.conteudo())


class PlacaMaiuscula(Placa):
    """Placa com o texto todo em maiúsculas."""

    def conteudo(self):
        """Devolve o texto em maiúsculas."""
        return self.texto.upper()


class PlacaComMoldura(Placa):
    """Placa com o texto entre parênteses retos."""

    def conteudo(self):
        """Devolve o texto entre parênteses retos."""
        return "[" + self.texto + "]"


class PlacaColorida(Placa):
    """Placa com uma cor de fundo."""

    def __init__(self, texto, cor):
        """Guarda o texto, através do construtor da classe base, e a cor."""
        super().__init__(texto)
        self.cor = cor


placas = [
    PlacaComMoldura("Mina"),
    Placa("Vila"),
    PlacaMaiuscula("Aldeia"),
    PlacaColorida("Farol", "azul"),
]

for placa in placas:
    print(placa.conteudo())
```

Sem executar, escreve as quatro linhas que aparecem. Para cada volta, diz também de que classe é o objeto e em que classe o Python encontra o `conteudo`. Depois confirma, com o programa num ficheiro `placas.py`.

Rever: [Uma variante que redefine um método](../05-heranca-polimorfismo.md#uma-variante-que-redefine-um-método).

### Exercício 9: Herança ou composição

Para cada par, escreve a frase verdadeira, "A é um B" ou "A tem B", e diz se a relação se escreve com herança ou com composição. Como no guia, composição é aqui qualquer relação "tem". Se a frase verdadeira não pedir nenhuma das duas, diz porquê.

1. `Comboio` e `Carruagem`.
2. `ChefeFinal` e `Inimigo`, num jogo em que o chefe final muda de ataque a meio do combate.
3. `Hotel` e `Quarto`.
4. `RelogioInteligente` e `Relogio`.
5. `EspadaDeOuro` e `Espada`, num jogo em que todas as espadas fazem o mesmo e só mudam no nome e no dano.

Rever: [Duas maneiras de reaproveitar](../05-heranca-polimorfismo.md#duas-maneiras-de-reaproveitar) e [Heranças sem sentido](../05-heranca-polimorfismo.md#heranças-sem-sentido).

<details>
<summary>Pista</summary>

Uma frase "é um" verdadeira ainda não chega para haver herança.

</details>

## O contrato

### Exercício 10: Quem cumpre o contrato

O contrato do `conteudo` diz que o método não recebe nada além do `self`, devolve o texto a mostrar e não altera a placa. Três colegas escreveram três variantes da `Placa`:

```python partial
class PlacaComAsteriscos(Placa):
    """Placa com um asterisco de cada lado."""

    def conteudo(self):
        """Devolve o texto entre asteriscos."""
        return "*" + self.texto + "*"


class PlacaGritante(Placa):
    """Placa em maiúsculas, versão de outro colega."""

    def conteudo(self):
        """Devolve o texto em maiúsculas."""
        return self.texto.upper


class PlacaComSinal(Placa):
    """Placa com um sinal antes do texto."""

    def conteudo(self, sinal):
        """Devolve o texto com o sinal antes."""
        return sinal + " " + self.texto
```

Copia o `placas.py` para um ficheiro `contrato.py`. Acrescenta-lhe as três variantes, depois das outras classes, e troca a lista e o ciclo por estas linhas:

```python partial
placas = [
    PlacaComAsteriscos("Porto"),
    PlacaGritante("Lava"),
    PlacaComSinal("Loja"),
]

for placa in placas:
    print(placa.conteudo())

for placa in placas:
    print("Guardado:", placa.texto)
```

O programa devia mostrar isto:

```text
*Porto*
LAVA
> Loja
Guardado: Porto
Guardado: Lava
Guardado: Loja
```

Duas das variantes não cumprem o contrato. Corrige-as, para o programa mostrar as seis linhas, sem mudares a lista, os ciclos nem a classe `Placa`. O sinal é sempre `>`. No fim do ficheiro, escreve três linhas sobre o erro que não dá nenhuma mensagem:

```python partial
# Caso: o que devia aparecer e o que apareceu.
# Causa: porque é que acontece, e que parte do contrato falhou.
# Mudei: a linha, antes e depois.
```

Rever: [O contrato comum](../05-heranca-polimorfismo.md#o-contrato-comum).

<details>
<summary>Pista</summary>

Verifica as três partes do contrato em cada variante, uma de cada vez. Quando aparecer uma linha que não esperavas, lê-a palavra a palavra: em inglês, *built-in method* quer dizer "método embutido", um método que já vem com o Python.

</details>

### Exercício 11: O contrato de uma classe abstrata

Um programa de geometria tem uma classe `Forma`, para figuras planas como retângulos e quadrados. A qualquer forma se pode pedir a sua área. Responde no `respostas-05.md`.

1. Explica, numa frase, porque é que a `Forma` deve ser uma classe abstrata. Noutra, explica porque é que o `area` deve ser um método abstrato.
2. Escreve o contrato da classe abstrata `Forma`, com o que todas as formas sabem fazer e o que cada uma tem de completar. O do `area` tem de estar por inteiro: o que recebe, o que devolve e o que não faz.

Rever: [O contrato de uma classe abstrata](../05-heranca-polimorfismo.md#o-contrato-de-uma-classe-abstrata).

### Exercício 12: Duas formas concretas

No `formas.py`, começa por esta classe base, que ainda não faz nada:

```python
# formas.py: as formas geométricas.

class Forma:
    """Uma figura geométrica plana.

    No modelo, é uma classe abstrata. Cada forma concreta deriva desta
    classe e escreve area().
    """
```

1. Completa a docstring da classe com o contrato do `area` que escreveste no exercício 11, sem escreveres nenhum método na `Forma`.
2. Escreve as classes `Retangulo` e `Quadrado`, derivadas da `Forma`. Um retângulo cria-se com a largura e a altura, como em `Retangulo(4, 3)`, e a sua área é a largura vezes a altura. Um quadrado cria-se só com o lado, como em `Quadrado(5)`.
3. Põe numa lista `Retangulo(4, 3)`, `Quadrado(5)` e `Retangulo(2, 7)`, e mostra com um ciclo a área de cada uma: `12`, `25` e `14`.
4. No fim, acrescenta `geral = Forma()` e `print(geral.area())`, e executa. Deixa as duas linhas no ficheiro. Num comentário por baixo delas, explica por palavras tuas a última linha da mensagem de erro.

Rever: [O contrato na docstring da classe base](../05-heranca-polimorfismo.md#o-contrato-na-docstring-da-classe-base) e [Uma variante com um dado novo e o `super()`](../05-heranca-polimorfismo.md#uma-variante-com-um-dado-novo-e-o-super).

<details>
<summary>Pista</summary>

Antes de escreveres cada construtor, vê se a `Forma` tem um a quem passar valores. E não dês a um atributo o nome de um método: um `self.area` tapava o método `area`.

</details>

## Desafios

### Desafio 1: Um quadrado derivado do retângulo

Um colega diz que, no exercício 12, o `Quadrado` devia herdar do `Retangulo`, porque "em Matemática, um quadrado é um retângulo". Responde no `respostas-05.md`.

1. Na versão do colega, `Quadrado(5)` é um retângulo com largura 5 e altura 5. Enquanto o `Retangulo` só souber calcular a área, pode usar-se um quadrado onde se espera um retângulo, sem surpresas?
2. Agora o `Retangulo` passa a ter um método `mudar_largura(nova)`, que muda só a largura e deixa a altura como estava. Um quadrado que herdasse este método continuaria a cumprir o que o retângulo promete, e a ser um quadrado? Explica o problema em duas ou três frases.

Rever: [O contrato comum](../05-heranca-polimorfismo.md#o-contrato-comum).

<details>
<summary>Pista</summary>

Em cada alínea, imagina um programa que recebe um retângulo e confia no que um retângulo promete.

</details>

### Desafio 2: Um método herdado que chama um método redefinido

A classe `Placa` do exercício 8 tem um método `largura`, que nenhuma classe derivada redefine. Usa o `len`, que conta os caracteres de um texto, também os espaços e os sinais.

No `placas.py`, muda a última linha para `print(placa.conteudo(), placa.largura())`. Descobre de cabeça as quatro linhas que o programa mostra agora, e executa para confirmares. Num comentário no fim, explica o número da primeira linha com a regra de procura.

Rever: [Uma variante que redefine um método](../05-heranca-polimorfismo.md#uma-variante-que-redefine-um-método).

<details>
<summary>Pista</summary>

Em que classe encontra o Python o `largura`? Lá dentro, para que objeto aponta o `self`?

</details>

## Critérios de conclusão

- O `publicacoes.py` mostra as descrições dos exercícios 1 a 5 e recusa as três publicações sem texto, com a regra escrita uma só vez.
- O `respostas-05.md` tem as respostas dos exercícios 6 a 9 e do 11, com a razão de cada uma.
- O `contrato.py` mostra as seis linhas certas e acaba com as três linhas sobre o erro que não dá mensagem.
- O `formas.py` tem o contrato na docstring da `Forma`, mostra as três áreas e explica a mensagem da forma geral.
- Entregas a pasta `tema-05`, pelo meio que o professor indicar.

![Rodapé](../../imagens/rodape.png)
