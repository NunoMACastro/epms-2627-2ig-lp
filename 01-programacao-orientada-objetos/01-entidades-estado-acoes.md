![Cabeçalho](../imagens/cabecalho.png)

# Entidades, estado e ações

Neste guia decides que informação um programa guarda sobre os itens de um inventário, que operações se lhes podem pedir e que regras têm de cumprir. Depois vês, em Python, porque é que guardar cada item em variáveis separadas torna o programa frágil, e que outra maneira há de o organizar.

Usa o Python do 10.º ano: a atribuição, as funções com `return` e as condições com `and`. Para o rever, tens o [diagnóstico](../avaliacoes/diagnostico-inicial.md) e a [ficha de recuperação](exercicios/bridge-raciocinio.md), sem entrega. Para praticar: [laboratório](laboratorios/01-entidades-estado-acoes-laboratorio.md) e [ficha de exercícios](exercicios/01-entidades-estado-acoes-exercicios.md).

## Neste guia

1. [Parte 1: A informação e as operações de um item](#parte-1-a-informação-e-as-operações-de-um-item)
2. [Parte 2: Duas maneiras de organizar um programa](#parte-2-duas-maneiras-de-organizar-um-programa)
3. [Exemplo guiado: seguir os valores passo a passo](#exemplo-guiado-seguir-os-valores-passo-a-passo)

## Parte 1: A informação e as operações de um item

O exemplo das aulas é o inventário de um jogador no Minecraft: o que ele leva consigo, como flechas, tochas e pão. Cada vez que dispara o arco, sai uma flecha. Quando fabrica tochas, entram mais. Para o jogo mostrar quantas restam, um programa tem de manter um registo certo do que há.

Antes de escrever esse programa, há duas escolhas a fazer: que informação se guarda sobre cada coisa, e que operações fazem sentido sobre essa informação.

### A informação que interessa guardar

Cada tipo de coisa do inventário, como a flecha ou a tocha, é um **item**. Cada item tem uma ficha, com o que se guarda sobre ele, e o registo é o conjunto das fichas. A da flecha pode ser esta:

| Informação | O que guardámos |
| --- | --- |
| Código | A01 |
| Nome | Flecha |
| Quantidade | 6 |

O código identifica o item e nunca se repete, mesmo que haja nomes parecidos. Na escola é igual: pode haver dois alunos com o mesmo nome, mas não com o mesmo número. O nome serve as pessoas, a quem o A01 não diz nada. A quantidade diz quantas unidades há agora, e é a informação que mais muda.

Há seis flechas, mas uma só ficha, com o número 6 lá dentro. Se o jogador fabricar mais quatro, não se criam fichas novas: muda-se o 6 para 10.

Escolher o que um programa guarda sobre um problema, e o que deixa de fora, é escolher uma **representação**. As flechas são todas iguais, e basta saber quantas restam. Com as espadas não bastava: cada uma gasta-se com o uso, e o jogo tem de saber quanto falta a cada uma para se partir. Aí, era precisa uma ficha por espada.

### Entidade: aquilo que escolhemos representar

Uma **entidade** é uma coisa sobre a qual o programa precisa de guardar informação. No inventário, o item é uma entidade. As árvores e os monstros também existem no jogo, mas nenhuma pergunta do inventário precisa deles. Existir não chega para entrar no programa. (Nos comandos do Minecraft, "entidade" quer dizer outra coisa. Aqui, a palavra tem o sentido da programação.)

O que decide é a pergunta a que o programa tem de responder. Por isso, a mesma coisa pode ser entidade num programa e não ser noutro. No que desenha o mapa do jogo, as árvores já são entidades, porque é preciso saber onde está cada uma.

Uma entidade também pode ser uma coisa em que não se toca. Uma mensagem de um grupo de amigos é um exemplo: tem quem a enviou, a hora e o texto.

Um programa de inventário tem dois tipos de entidades. Uns são os itens, como a flecha e a tocha. O outro é o próprio inventário, que guarda os itens todos e não deixa haver dois com o mesmo código.

### Estado: como está a informação neste momento

O **estado** de uma entidade é o conjunto dos valores que ela tem num certo momento. Quando o jogador dispara 2 flechas, o estado da ficha A01 muda:

| Informação | Antes de retirar | Depois de retirar 2 |
| --- | --- | --- |
| Código | A01 | A01 |
| Nome | Flecha | Flecha |
| Quantidade | 6 | 4 |

O estado mudou, mas o item é o mesmo, o A01. A **identidade** é o que faz dele o mesmo item, mesmo quando o estado muda, e no inventário é o código que a mostra. No futebol é igual: o marcador está 1-0 ao intervalo e 2-1 no fim, e o jogo é o mesmo.

### Comportamento: o que podemos pedir que aconteça

Uma **operação** é uma ação que se pode pedir a uma entidade. A um item faz sentido pedir três: consultar a quantidade, adicionar unidades e retirar unidades. O conjunto das operações de uma entidade é o seu **comportamento**.

"Quantidade 6" é estado, porque diz como as coisas estão. "Retirar 2" é um pedido, porque manda fazer uma operação. Para adicionar ou retirar, o pedido leva também o número de unidades.

```mermaid
flowchart LR
    adicionar["adicionar unidades"] -- "muda a quantidade" --> ficha["ficha A01<br>código A01<br>nome Flecha<br>quantidade 6"]
    retirar["retirar unidades"] -- "muda a quantidade" --> ficha
    ficha -. "mostra a quantidade" .-> consultar["consultar a quantidade"]
```

Adicionar e retirar mudam o estado. Consultar só o lê, e a ficha fica igual, tal como ver as horas não muda as horas. Confundir as operações que leem com as que mudam é a causa de muitos erros.

As operações dependem da informação que se guarda. "Pintar a flecha de azul" não é uma operação deste inventário, porque a ficha não guarda cores. E, se uma operação precisa de uma informação que não está na ficha, falta alguma coisa na ficha.

### Uma operação tem de respeitar regras

Com 6 flechas, podes retirar 2, mas não 9: a ficha ficava com -3 flechas, o que não existe. O programa recusa o pedido, e recusar é não mexer. A quantidade continua em 6.

Para saber quando aceitar e quando recusar, escrevem-se as regras que cada ficha tem de cumprir. O inventário tem três:

1. Cada código identifica um único item.
2. O nome do item está preenchido.
3. A quantidade é um número inteiro não negativo, isto é, 0 ou mais.

Um pedido só é aceite se, depois dele, a ficha continuar a cumprir estas regras. O pedido tem ainda uma regra própria: o número de unidades a adicionar ou a retirar é um inteiro positivo, isto é, 1 ou mais. Retirar 0 não corresponde a nenhuma ação do jogador, e quase sempre é um engano no programa que o pediu. Adicionar nunca deixa a quantidade negativa, e por isso não tem máximo.

"Este estado é válido?" e "este pedido é válido?" são duas perguntas diferentes, e o zero tem uma resposta em cada uma. Com 6 unidades:

| Pedido | O que decide | O que acontece |
| --- | --- | --- |
| Retirar 6 | 6 é positivo e não passa de 6 | Aceite: fica 0, que é um estado válido |
| Retirar 0 | 0 não é positivo | Recusado: fica 6 |
| Retirar 9 | 9 passa de 6, e a quantidade ficava negativa | Recusado: fica 6 |

O zero da primeira linha é o do estado, e é válido. O da segunda é o do pedido, e não é. No Minecraft, um item que chega a 0 desaparece do inventário. No nosso programa a ficha continua lá, com a quantidade 0.

## Parte 2: Duas maneiras de organizar um programa

Uma maneira de pensar e de organizar um programa é um **paradigma de programação**. Não é uma linguagem: em Python podes usar mais do que um. Nesta parte, a ficha A01 passa para um programa no paradigma que já conheces, e no fim vês o que muda noutro.

### A maneira habitual nos primeiros programas: programação estruturada

Na **programação estruturada**, os dados ficam em variáveis, e as operações são funções que recebem dados e devolvem resultados. O programa é uma sequência de passos, com condições e ciclos. É assim que tens programado até agora.

Este programa guarda a ficha A01 e faz dois pedidos: retirar 2 e, a seguir, retirar 5. Para o experimentares, usa o Python 3.10 ou mais recente.

```python
# inventario.py: o item A01 e uma função que retira unidades de uma quantidade.


def retirar(quantidade, unidades):
    """Devolve a quantidade que fica depois de um pedido de retirada.

    Se o pedido for possível, devolve a quantidade menos as unidades pedidas.
    Se não for possível, devolve a quantidade que recebeu, sem mudanças.
    """
    if unidades > 0 and unidades <= quantidade:
        return quantidade - unidades
    return quantidade


# O item A01 fica guardado em três variáveis separadas.
codigo_flecha = "A01"
nome_flecha = "Flecha"
quantidade_flecha = 6

quantidade_flecha = retirar(quantidade_flecha, 2)
print(nome_flecha, quantidade_flecha)

quantidade_flecha = retirar(quantidade_flecha, 5)
print(nome_flecha, quantidade_flecha)
```

O programa mostra:

```text
Flecha 4
Flecha 4
```

O texto entre três aspas é uma **docstring** (do inglês, texto de documentação). Diz a quem lê o que a função faz e o que devolve, e neste módulo todas as funções levam uma.

O `if` junta duas condições. A primeira, `unidades > 0`, é a regra do pedido. Sem ela, retirar -3 era aceite e juntava 3 flechas, porque 6 - (-3) dá 9. A segunda, `unidades <= quantidade`, garante que a quantidade não fica negativa. Nos dois pedidos, a função faz isto:

| Pedido | `quantidade` | `unidades` | `unidades > 0` | `unidades <= quantidade` | Devolve |
| --- | ---: | ---: | --- | --- | ---: |
| O primeiro | 6 | 2 | `True` | `True` | 4 |
| O segundo | 4 | 5 | `True` | `False` | 4 |

O segundo pedido chega quando já só há 4 flechas. É recusado, e a função devolve a quantidade que recebeu. Por isso aparece `Flecha 4` duas vezes.

<details>
<summary>Para ires mais longe: o que a função retirar ainda não faz</summary>

A função tem duas limitações. Quem a chama não fica a saber se o pedido foi recusado, porque recebe só um número. E não verifica se o pedido é inteiro: aceitava retirar 1.5 flechas. As duas limitações resolvem-se no guia [Encapsulamento e contratos](03-encapsulamento-contratos.md).

</details>

### A função devolve um valor, e a atribuição guarda-o

A linha `quantidade_flecha = retirar(quantidade_flecha, 2)` faz duas coisas, e lê-se da direita para a esquerda. Primeiro, a função recebe 6 e 2 e devolve 4. Só depois a atribuição guarda esse 4 em `quantidade_flecha`.

A função, sozinha, não muda a variável: recebe dois números e devolve um. Se a linha fosse só `retirar(quantidade_flecha, 2)`, o 4 perdia-se, e a variável continuava com 6. Não aparecia nenhum erro, porque chamar uma função sem guardar o que ela devolve é uma instrução válida.

### O problema das variáveis soltas

Agora o programa ganha o item A02, a tocha, com 2 unidades, e tem um engano pequeno num pedido. A função é a mesma. Estas linhas ficam no lugar das que estavam por baixo dela:

```python partial
codigo_flecha = "A01"
nome_flecha = "Flecha"
quantidade_flecha = 6

codigo_tocha = "A02"
nome_tocha = "Tocha"
quantidade_tocha = 2

# Queríamos retirar 1 tocha, mas escrevemos a variável da flecha no pedido.
quantidade_tocha = retirar(quantidade_flecha, 1)

print(nome_flecha, quantidade_flecha)
print(nome_tocha, quantidade_tocha)
```

O programa mostra:

```text
Flecha 6
Tocha 5
```

Havia 2 tochas, o pedido era para retirar 1, e ficaram 5. Não apareceu nenhuma mensagem de erro. O diagrama segue o engano:

```mermaid
flowchart LR
    cf["codigo_flecha<br>A01"]
    nf["nome_flecha<br>Flecha"]
    qf["quantidade_flecha<br>6"]
    ct["codigo_tocha<br>A02"]
    nt["nome_tocha<br>Tocha"]
    qt["quantidade_tocha<br>era 2, fica 5"]
    qf -- "entrega o 6" --> f["retirar(6, 1)"]
    f -- "devolve 5" --> qt
```

A quantidade da flecha entrou na função, e o resultado foi parar à variável da tocha. O Python fez o que estava escrito.

Para ele, as seis variáveis não têm nada a ver umas com as outras. A ligação entre `codigo_tocha`, `nome_tocha` e `quantidade_tocha` só existe nos nomes que lhes demos. Chama-se **variáveis soltas** a estas variáveis, que guardam cada uma um pedaço de um item, sem nada no programa que as ligue. A função também não sabe nada de itens, porque só recebe números.

Com dois itens já são seis variáveis. O inventário do Minecraft tem 36 espaços, e com um item em cada um eram 108. Cada pedido tinha de levar a variável certa, escrita à mão, e nada no programa ajudava a dar por uma troca. Uma lista por item, como `["A02", "Tocha", 2]`, juntava os dados. Mas nada dizia o que é cada posição, e as operações continuavam fora dela.

### A outra maneira: programação orientada a objetos

Na **programação orientada a objetos** (POO), os dados de um item e as operações sobre ele ficam juntos, num **objeto**. O objeto da flecha guarda o código, o nome e a quantidade, e sabe consultar, adicionar e retirar. Em vez de "chama a função `retirar` com a quantidade da flecha", diz-se "pede à flecha que retire 2".

```mermaid
flowchart LR
    pedido["pede à tocha que retire 1"] --> tocha
    subgraph flecha["objeto flecha"]
        direction TB
        df["guarda: código A01, nome Flecha, quantidade 6"] ~~~ of["sabe: consultar, adicionar, retirar"]
    end
    subgraph tocha["objeto tocha"]
        direction TB
        dt["guarda: código A02, nome Tocha, quantidade 2, fica 1"] ~~~ ot["sabe: consultar, adicionar, retirar"]
    end
```

Um pedido só mexe na quantidade do objeto a quem é feito: a tocha fica com 1, e a flecha continua com 6. Ainda se pode pedir ao item errado, mas lê-se logo: "pede à flecha", quando se queria a tocha.

As ideias da Parte 1 têm um nome próprio em programação orientada a objetos:

| Ideia deste guia | Nome em programação orientada a objetos | Onde volta |
| --- | --- | --- |
| Entidade, como o item | Objeto | [Guia 02](02-objetos-classes-instancias.md) |
| Informação da ficha: código, nome e quantidade | Atributos do objeto; os valores deles são o estado | [Guia 02](02-objetos-classes-instancias.md) |
| Comportamento: consultar, adicionar, retirar | Métodos do objeto, as operações que ele sabe fazer | Guias [02](02-objetos-classes-instancias.md) e [03](03-encapsulamento-contratos.md) |
| Regras: quantidade inteira não negativa | Proteção do estado do objeto | [Guia 03](03-encapsulamento-contratos.md) |

A POO não deita fora o que já sabes. As variáveis, as condições, os ciclos e as funções continuam, e muitas das funções passam a estar junto dos dados a que dizem respeito. A programação estruturada também não está errada: para um cálculo pequeno, uma função solta é muitas vezes o mais simples. A POO ajuda quando há muitas entidades, cada uma com o seu estado e as suas regras, como num inventário.

## Exemplo guiado: seguir os valores passo a passo

O problema: o item A01 tem 6 unidades e recebe quatro pedidos, por esta ordem: consultar a quantidade, retirar 2, retirar 5 e adicionar 3. O que acontece a cada pedido, e com quantas unidades fica a ficha?

O raciocínio faz-se num **traço**, uma tabela que regista o que acontece em cada passo, com o estado depois de cada um. Em cada linha, verificam-se as regras antes de mexer na ficha.

| Passo | Pedido | O que acontece | Quantidade depois |
| --- | --- | --- | ---: |
| Início | Nenhum | A ficha indica 6 unidades | 6 |
| 1 | Consultar | Respondemos que existem 6; a ficha não muda | 6 |
| 2 | Retirar 2 | 2 é um inteiro positivo e não passa de 6; fazemos 6 - 2 | 4 |
| 3 | Retirar 5 | 5 é um inteiro positivo, mas só existem 4; o pedido é recusado | 4 |
| 4 | Adicionar 3 | 3 é um inteiro positivo; fazemos 4 + 3 | 7 |

A linha de início diz de onde parte o passo 1. No passo 1 houve uma operação, mas o estado ficou igual, porque consultar só lê.

O passo 3 já não parte de 6, parte de 4: cada linha começa na quantidade deixada pela anterior. Como 5 passa de 4, o pedido é recusado, e a ficha fica com 4. Recusar não é pôr a ficha a zero nem apagá-la.

O resultado: a ficha acaba com 7 unidades, e só o pedido de 5 foi recusado. Os passos 2 e 3 são os dois pedidos do primeiro programa da Parte 2, que mostrou `Flecha 4` duas vezes.

Um traço serve para perceber o que um programa faz e, sobretudo, para encontrar erros. Obriga a olhar para o estado antes e depois de cada instrução, e não só para o resultado final.

## Erros frequentes

### Guardar na ficha o que nenhuma pergunta usa

A ficha tem informação de que o programa nunca precisa, como a cor da flecha. Acontece porque, ao princípio, se quer representar tudo o que existe. A ficha fica maior, e o programa mais difícil de escrever, sem responder a nenhuma pergunta nova. Para cada informação, procura a pergunta ou a operação que a usa. Se não houver nenhuma, tira-a.

### Criar uma ficha nova quando a quantidade muda

Depois de um pedido, aparece no registo "A01, Flecha, 4" por baixo de "A01, Flecha, 6". Acontece quando se confunde uma mudança de estado com uma coisa nova. Ao fim de uma tarde de jogo haveria dezenas de linhas para a mesma flecha, e ninguém saberia qual estava certa. Muda o valor na ficha que já existe.

### Começar cada linha do traço na quantidade inicial

Num traço com este erro, o pedido de 5 do exemplo guiado aparecia aceite, com a conta 6 - 5 e a quantidade 1. Acontece quando se volta à quantidade do início em cada linha, como se cada pedido fosse o primeiro. Começa cada linha no número com que a anterior acabou.

### `NameError: name 'retirar' is not defined`

O programa para na primeira linha que usa a `retirar`. Acontece quando se copia só uma parte do programa, sem a função, ou quando ela fica escrita depois das linhas que a usam. O Python executa o ficheiro de cima para baixo, e por isso a função tem de estar antes de todas as chamadas.

## Palavras novas deste guia

- Item: cada tipo de coisa do inventário, com o código, o nome e a quantidade.
- Representação: a escolha do que um programa guarda sobre um problema, e do que deixa de fora.
- Entidade: uma coisa sobre a qual o programa precisa de guardar informação, como um item ou uma mensagem.
- Estado: o conjunto dos valores de uma entidade num certo momento.
- Identidade: o que faz de um item o mesmo item, mesmo quando o estado muda; no inventário, é o código que a mostra.
- Operação: uma ação que se pode pedir a uma entidade, como consultar, adicionar ou retirar.
- Pedido: manda fazer uma operação num certo momento, como "retirar 2".
- Comportamento: o conjunto das operações que se podem pedir a uma entidade.
- Paradigma de programação: uma maneira de pensar e de organizar um programa; não é uma linguagem.
- Programação estruturada: a maneira de organizar em que os dados ficam em variáveis e as operações são funções.
- Docstring (do inglês, texto de documentação): o texto entre três aspas, logo a seguir ao `def`, que diz o que a função faz e o que devolve.
- Variáveis soltas: variáveis que guardam cada uma um pedaço de um item, sem nada no programa que as ligue às outras.
- Programação orientada a objetos (POO): a maneira de organizar em que os dados de cada entidade e as operações sobre eles ficam juntos, num objeto.
- Objeto: junta os dados de uma entidade e as operações sobre ela.
- Traço: a tabela que regista o que acontece em cada passo, com o estado depois de cada um.

## O que vem a seguir

No tema seguinte, [Objetos, classes e instâncias](02-objetos-classes-instancias.md), o Python passa a juntar os dados e as operações de cada item num objeto.

![Rodapé](../imagens/rodape.png)
