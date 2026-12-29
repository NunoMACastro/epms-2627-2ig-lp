![Cabeçalho](../../imagens/cabecalho.png)

# Ficha de exercícios: Composição e modelação

Escreves uma classe que cria, guarda e procura outros objetos, descreves modelos por palavras e decides relações entre classes. Os exercícios 1 a 12 são obrigatórios. Trabalha na pasta `tema-04` do laboratório, com um ficheiro por assunto, e as respostas por palavras no `respostas-04.md`. Cada classe e cada método que escreveres leva uma docstring. Para rever: o [guia do tema](../04-composicao-modelacao.md) e o [laboratório](../laboratorios/04-composicao-modelacao-laboratorio.md).

## O despertador

Os exercícios 1 a 6 fazem-se no `despertador.py`. O despertador de um telemóvel guarda alarmes, e cada alarme tem uma hora, que é um texto como `"07:30"`, e um nome. Copia para lá a classe `Alarme`, que já está feita e não muda:

```python
# despertador.py: o despertador de um telemóvel e os seus alarmes.

class Alarme:
    """Um alarme do despertador: a hora, o nome e se está ligado."""

    def __init__(self, hora, nome):
        """Cria um alarme, já ligado, com a hora e o nome recebidos."""
        self.hora = hora
        self.nome = nome
        self.ligado = True

    def desligar(self):
        """Desliga o alarme; lança ValueError se já estiver desligado."""
        if not self.ligado:
            raise ValueError("O alarme já está desligado.")
        self.ligado = False
```

O que cada exercício acrescenta no fim do ficheiro fica lá para os seguintes.

### Exercício 1: Um despertador com alarmes

Escreve uma classe `Despertador`, que se cria vazia e guarda os alarmes numa lista interna, `_alarmes`. Tem dois métodos:

- `marcar(hora, nome)` cria um alarme novo e guarda-o;
- `quantos()` devolve quantos alarmes estão marcados.

Por baixo, cria um despertador, `telemovel`, e marca três alarmes: às `"07:30"`, `Escola`; às `"17:00"`, `Treino`; e às `"22:30"`, `Dormir`. Depois, `print(telemovel.quantos())` mostra `3`.

Rever: [Uma lista para guardar os itens](../04-composicao-modelacao.md#uma-lista-para-guardar-os-itens) e [O inventário cria os itens e encontra-os pelo código](../04-composicao-modelacao.md#o-inventário-cria-os-itens-e-encontra-os-pelo-código).

### Exercício 2: As horas marcadas

Acrescenta ao `Despertador` um método `horas()`, que devolve uma lista com as horas dos alarmes. `print(telemovel.horas())` mostra `['07:30', '17:00', '22:30']`.

Rever: [O acumulador do método `nomes`](../04-composicao-modelacao.md#o-acumulador-do-método-nomes).

### Exercício 3: Uma hora só uma vez

Neste despertador, não pode haver dois alarmes à mesma hora. Muda o `marcar`, para recusar uma hora repetida com `ValueError`. Quando recusa, a lista fica como estava.

No fim do ficheiro, tenta marcar o alarme `Lanche` às `"17:00"`, dentro de um `try`, e mostra outra vez quantos há:

```text
Recusado: Já existe um alarme às 17:00.
3
```

Rever: [O inventário cria os itens e encontra-os pelo código](../04-composicao-modelacao.md#o-inventário-cria-os-itens-e-encontra-os-pelo-código).

### Exercício 4: Que alarme é

Acrescenta dois métodos ao `Despertador`. O `_procurar(hora)`, interno, devolve o alarme dessa hora, ou lança `ValueError` se não houver nenhum. O `nome_de(hora)` devolve o nome do alarme que o `_procurar` encontrar.

`print(telemovel.nome_de("17:00"))` mostra `Treino`. O pedido com `"06:00"`, dentro de um `try`, mostra `Recusado: Não existe nenhum alarme às 06:00.`.

Rever: [O inventário cria os itens e encontra-os pelo código](../04-composicao-modelacao.md#o-inventário-cria-os-itens-e-encontra-os-pelo-código) e [O inventário passa os pedidos aos itens](../04-composicao-modelacao.md#o-inventário-passa-os-pedidos-aos-itens).

### Exercício 5: Desligar pela hora

Acrescenta ao `Despertador` um método `desligar(hora)`, que encontra o alarme dessa hora e lhe passa o pedido.

Faz estes três pedidos, cada um no seu `try`:

| Pedido, por esta ordem | O que acontece |
| --- | --- |
| `telemovel.desligar("17:00")` | Aceite, sem mostrar nada |
| `telemovel.desligar("17:00")` | `Recusado: O alarme já está desligado.` |
| `telemovel.desligar("08:00")` | `Recusado: Não existe nenhum alarme às 08:00.` |

Rever: [O inventário passa os pedidos aos itens](../04-composicao-modelacao.md#o-inventário-passa-os-pedidos-aos-itens).

<details>
<summary>Pista</summary>

A segunda recusa já está escrita na classe `Alarme`. O despertador não a repete.

</details>

### Exercício 6: Quantos vão tocar

Acrescenta ao `Despertador` um método `ligados()`, que devolve quantos alarmes estão ligados. Com o alarme das 17:00 desligado, `print(telemovel.ligados())` mostra `2`. No fim, cria um segundo despertador, sem alarmes, e mostra o `ligados()` dele: `0`.

Rever: [O acumulador do método `nomes`](../04-composicao-modelacao.md#o-acumulador-do-método-nomes).

<details>
<summary>Pista</summary>

O acumulador é aqui um número. Decide com que valor começa e em que voltas aumenta.

</details>

## Modelos por palavras

Os exercícios 7 a 10 respondem-se no ficheiro de respostas, cada um por baixo do seu número.

### Exercício 7: O modelo do despertador

Descreve por palavras o programa que acabaste de escrever, como o guia faz com o inventário:

1. a classe `Alarme` e a classe `Despertador`, cada uma nas três partes;
2. a relação entre as duas: a frase "tem", se é uma composição ou uma agregação, e as respostas às duas perguntas que decidem.

Rever: [O inventário descrito por palavras](../04-composicao-modelacao.md#o-inventário-descrito-por-palavras).

### Exercício 8: "Tem" ou "é um"

Para cada par, escreve a frase verdadeira: "A tem B" ou "A é um B". Se nenhuma das duas for verdadeira, escreve uma frase tua que diga como se relacionam.

1. Telemóvel e bateria.
2. Gato e animal.
3. Portátil e computador.
4. Item e inventário, por esta ordem.

Um colega propõe que, num programa da escola, "a Turma é um Aluno, porque também tem um nome e um número". A classe `Aluno` desse programa descreve-se assim:

- Cada aluno guarda um nome, um número, a data de nascimento e as suas notas.
- Um aluno cria-se com os três primeiros valores, ainda sem notas.
- A um aluno pode pedir-se que diga a sua idade, com `idade()`, e que receba uma nota numa disciplina, com `receber_nota(disciplina, nota)`.

Responde-lhe em duas ou três frases, com o teste que o guia faz quando a frase "é um" parece quase certa.

Rever: [Duas perguntas sobre duas classes: "tem" e "é um"](../04-composicao-modelacao.md#duas-perguntas-sobre-duas-classes-tem-e-é-um).

<details>
<summary>Pista</summary>

Experimenta cada par nos dois sentidos, com as duas frases. Na resposta ao colega, pega em cada frase da descrição do `Aluno` e pergunta se faz sentido para uma turma.

</details>

### Exercício 9: Descobrir a relação a partir do código

Este programa junta o horário de uma turma e os clubes da escola:

```python
# escola.py: o horário de uma turma e os clubes da escola.

class Aula:
    """Uma aula do horário: dia da semana, hora de início e disciplina."""

    def __init__(self, dia, hora, disciplina):
        """Guarda o dia, a hora e a disciplina da aula."""
        self.dia = dia
        self.hora = hora
        self.disciplina = disciplina


class Horario:
    """O horário semanal de uma turma."""

    def __init__(self, turma):
        """Cria o horário de uma turma, ainda sem aulas."""
        self.turma = turma
        self._aulas = []

    def marcar(self, dia, hora, disciplina):
        """Marca uma aula nova no horário."""
        nova = Aula(dia, hora, disciplina)
        self._aulas.append(nova)


class Aluno:
    """Um aluno da escola, identificado pelo número de processo."""

    def __init__(self, numero):
        """Guarda o número de processo do aluno."""
        self.numero = numero


class Clube:
    """Um clube da escola, como o clube de xadrez ou o de teatro."""

    def __init__(self, nome):
        """Cria um clube com um nome, ainda sem sócios."""
        self.nome = nome
        self._socios = []

    def inscrever(self, aluno):
        """Inscreve um aluno no clube."""
        self._socios.append(aluno)


horario = Horario("11.º IG")
horario.marcar("quarta", 10, "LP")
horario.marcar("quinta", 8, "Matemática")

aluno = Aluno(1520)
xadrez = Clube("Xadrez")
teatro = Clube("Teatro")
xadrez.inscrever(aluno)
teatro.inscrever(aluno)
```

Para cada par, diz se a relação é uma composição ou uma agregação. Justifica com as duas perguntas que decidem, e copia a linha do programa que mostra quem cria a parte.

1. `Horario` com `Aula`.
2. `Clube` com `Aluno`.

Rever: [Da descrição ao código, e do código à descrição](../04-composicao-modelacao.md#da-descrição-ao-código-e-do-código-à-descrição).

<details>
<summary>Pista</summary>

As duas classes guardam as partes numa lista, e por isso a lista não decide.

</details>

### Exercício 10: O evento e os convites

Uma aplicação de calendário tem eventos, como uma festa de anos. Cada evento tem um título e uma data, e é formado por convites. Cada convite diz o nome da pessoa convidada e a resposta dela. Quem organiza deve poder convidar uma pessoa pelo nome: é o evento que cria esse convite. Deve poder também cancelar o evento.

1. Descreve por palavras as classes `Evento` e `Convite`, nas três partes. Usa só o que o enunciado justifica.
2. Descreve a relação entre as duas, com as respostas às duas perguntas que decidem.
3. O enunciado não diz o que acontece a um evento cancelado. Pode desaparecer, com os seus convites, ou ficar guardado, marcado como cancelado. Escolhe uma das duas, com a razão, e diz o que muda na tua descrição do `Evento`.

Rever: [O inventário descrito por palavras](../04-composicao-modelacao.md#o-inventário-descrito-por-palavras) e [Dois graus de "tem": composição e agregação](../04-composicao-modelacao.md#dois-graus-de-tem-composição-e-agregação).

<details>
<summary>Pista</summary>

A resposta à segunda pergunta está no enunciado. Para a primeira, imagina um convite sozinho, sem evento nenhum. Na alínea 3, pensa no que o evento tem de guardar em cada escolha.

</details>

## Tudo junto

### Exercício 11: Um erro no encaminhamento

Um colega escreveu esta versão do método `retirar` do `Inventario`:

```python partial
    def retirar(self, codigo, unidades):
        """Retira unidades ao item com este código (versão com erro)."""
        for item in self._itens:
            if item.codigo == codigo:
                item.retirar(unidades)
```

Testou-a com este programa principal:

```python partial
inventario = Inventario()
inventario.registar("A02", "Tocha", 2)
inventario.registar("A01", "Flecha", 6)

inventario.retirar("A01", 2)
print("Depois de retirar 2:", inventario.quantidade_de("A01"))

try:
    inventario.retirar("A01", 9)
except ValueError as erro:
    print("Retirar 9 recusado:", erro)
print("Depois de tentar retirar 9:", inventario.quantidade_de("A01"))
```

Retirar 2 deixou 4, e retirar 9 foi recusado. Para o colega, o método está certo.

Copia o `inventario.py` do laboratório para um ficheiro `encaminhamento.py`, com o `retirar` do colega no lugar do teu e o programa dele por baixo das classes. Descobre um pedido de retirada que mostre o erro. Junta-o ao programa, num `try`, com um `print` que diga se foi aceite, e corrige o método. No fim do ficheiro, escreve três linhas:

```python partial
# Caso: o que devia aparecer e o que apareceu.
# Causa: porque é que acontece.
# Mudei: o que mudaste no método.
```

Rever: [O inventário passa os pedidos aos itens](../04-composicao-modelacao.md#o-inventário-passa-os-pedidos-aos-itens).

<details>
<summary>Pista</summary>

Relê a docstring do `retirar` no teu `inventario.py`. Que pedidos promete recusar? O colega experimentou todos?

</details>

### Exercício 12: O placar

Num jogo de arcada, o placar guarda os pontos de cada jogador. No `placar.py`, escreve duas classes, de raiz.

A `Pontuacao` é uma linha do placar, com o nome de um jogador e os seus pontos, que começam em 0. O método `somar(pontos)` acrescenta pontos, que têm de ser um número inteiro, 1 ou mais.

O `Placar` cria e guarda as pontuações:

- `inscrever(jogador)` cria a pontuação de um jogador novo, e recusa um nome repetido;
- `somar(jogador, pontos)` passa o pedido à pontuação desse jogador;
- `pontos_de(jogador)` devolve os pontos dele;
- `total()` devolve a soma dos pontos de todos.

Todas as recusas são `ValueError` e deixam tudo como estava. As mensagens escolhes tu, mas têm de dizer o que está errado.

| Pedido, por esta ordem | O que acontece |
| --- | --- |
| `placar.inscrever("Nia")` e `placar.inscrever("Leo")` | Aceites |
| `placar.inscrever("Nia")` | Recusado: já existe |
| `placar.somar("Nia", 50)` | Aceite: a Nia fica com 50 |
| `placar.somar("Leo", 0)` e `placar.somar("Leo", -5)` | Recusados: tem de ser 1 ou mais |
| `placar.somar("Leo", "5")` | Recusado: tem de ser um número inteiro |
| `placar.somar("Rui", 10)` | Recusado: não existe |
| `placar.somar("Leo", 30)` | Aceite: o Leo fica com 30 |
| `placar.somar("Nia", 20)` | Aceite: a Nia fica com 70 |
| `placar.total()` | `100` |

Por baixo das classes, faz os pedidos da tabela. Os que devem ser recusados ficam cada um no seu `try`, com um `print("Aceite")` logo a seguir ao pedido: se essa palavra aparecer, a recusa falhou. Depois de cada `somar` aceite, mostra os pontos com `pontos_de`.

Rever: [Quem sabe o quê: responsabilidades](../04-composicao-modelacao.md#quem-sabe-o-quê-responsabilidades) e [Exemplo guiado: oito pedidos ao inventário](../04-composicao-modelacao.md#exemplo-guiado-oito-pedidos-ao-inventário).

<details>
<summary>Pista</summary>

Antes de escreveres, decide que classe verifica cada coisa: o nome repetido, o nome que não existe e os pontos. Escreve primeiro a `Pontuacao` e testa-a sozinha.

</details>

## Desafios

### Desafio 1: Composição ou agregação

Em cada par, o primeiro é o todo e o segundo é a parte. No `respostas-04.md`, escreve uma linha por par, com a resposta às duas perguntas que decidem e a decisão.

1. Uma conversa de uma aplicação de mensagens e uma mensagem.
2. A equipa de futsal da escola e um aluno que joga nela.
3. Um álbum do telemóvel e uma fotografia.

Rever: [Dois graus de "tem": composição e agregação](../04-composicao-modelacao.md#dois-graus-de-tem-composição-e-agregação).

<details>
<summary>Pista</summary>

Para a pergunta "quem cria a parte?", pensa no momento em que a parte aparece pela primeira vez.

</details>

### Desafio 2: Seguir pedidos pelo inventário

Num ficheiro `pedidos.py`, copia as duas classes do `inventario.py` e escreve por baixo estas linhas:

```python partial
inventario = Inventario()
inventario.registar("A07", "Carvão", 5)

try:
    inventario.retirar("A07", 0)
except ValueError as erro:
    print("Pedido 1:", erro)

try:
    inventario.retirar("A06", 0)
except ValueError as erro:
    print("Pedido 2:", erro)

print("A07:", inventario.quantidade_de("A07"))
```

Descobre de cabeça o que o programa mostra, e executa para confirmares. Num comentário no fim, diz quem recusa cada pedido: o `_procurar` do inventário, o `retirar` do item ou o setter. O pedido 2 tem dois problemas: explica porque é que é esse método a recusá-lo, e não outro.

Rever: [O caminho de uma recusa](../04-composicao-modelacao.md#o-caminho-de-uma-recusa).

<details>
<summary>Pista</summary>

Segue cada pedido pelos métodos por onde passa, pela ordem em que correm.

</details>

### Desafio 3: Itens em conjuntos

O jogador quer juntar itens do inventário em conjuntos, como "Para a mina" e "Para a noite". A tocha pode estar nos dois, e apagar um conjunto não apaga nenhum item. Responde no `respostas-04.md`.

1. A relação entre `Conjunto` e `Item` é uma composição ou uma agregação? Justifica com as quatro perguntas do guia.
2. O item já pertence ao inventário, numa composição. Pode estar também num conjunto? Explica, a pensar em quem cria o item e em quem o guarda.

Rever: [Dois graus de "tem": composição e agregação](../04-composicao-modelacao.md#dois-graus-de-tem-composição-e-agregação) e [O nosso inventário: composição](../04-composicao-modelacao.md#o-nosso-inventário-composição).

<details>
<summary>Pista</summary>

Para a pergunta "quem cria a parte?", lembra-te de onde está, no programa do guia, a linha que cria cada item.

</details>

## Critérios de conclusão

- O `despertador.py` tem a classe `Despertador` com os seus métodos e mostra os resultados dos exercícios 1 a 6, com cada recusa escrita uma só vez.
- O `respostas-04.md` tem as respostas dos exercícios 7 a 10, com a razão de cada decisão.
- No `encaminhamento.py`, o teu pedido é recusado depois da correção, os dois do colega continuam a dar o mesmo, e o ficheiro acaba com as três linhas.
- O `placar.py` responde como a tabela diz, e a regra dos pontos está escrita uma só vez.
- Entregas a pasta `tema-04`, pelo meio que o professor indicar.

![Rodapé](../../imagens/rodape.png)
