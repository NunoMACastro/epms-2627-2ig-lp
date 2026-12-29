![Cabeçalho](../../imagens/cabecalho.png)

# Laboratório: Entidades, estado e ações

## O que vais construir

Escreves o programa de um pequeno inventário de Minecraft: a flecha e a tocha, guardadas em variáveis, e a função `retirar`, que aceita ou recusa cada pedido. Pelo caminho, encontras dois enganos que o Python deixa passar sem nenhuma mensagem de erro.

No fim, o programa `inventario.py` mostra:

```text
Flecha 6
Tocha 1
```

1. [Fase 1: A maneira habitual nos primeiros programas: programação estruturada](#fase-1-a-maneira-habitual-nos-primeiros-programas-programação-estruturada)
2. [Fase 2: Uma operação tem de respeitar regras](#fase-2-uma-operação-tem-de-respeitar-regras)
3. [Fase 3: A função devolve um valor, e a atribuição guarda-o](#fase-3-a-função-devolve-um-valor-e-a-atribuição-guarda-o)
4. [Fase 4: O problema das variáveis soltas](#fase-4-o-problema-das-variáveis-soltas)

## O que precisas

- O Python 3.10 ou mais recente. Confirma no terminal com `python3 --version` (no Windows, `py --version`). Numa versão mais antiga, o laboratório funciona, e só mudam algumas mensagens de erro.
- O editor das aulas.

## Preparar o projeto

1. Cria uma pasta `tema-01`, com um ficheiro `inventario.py`. Serve para as quatro fases.

## Fase 1: A maneira habitual nos primeiros programas: programação estruturada

Guardas a flecha em variáveis e escreves a função que decide cada pedido. Rever: [A maneira habitual nos primeiros programas: programação estruturada](../01-entidades-estado-acoes.md#a-maneira-habitual-nos-primeiros-programas-programação-estruturada) e [Exemplo guiado: seguir os valores passo a passo](../01-entidades-estado-acoes.md#exemplo-guiado-seguir-os-valores-passo-a-passo).

1. Escreve no `inventario.py` a função que decide cada pedido de retirada:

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
   ```

   A função recebe em `quantidade` as unidades que existem, e em `unidades` as que o pedido quer retirar. O `if` só deixa passar um pedido de 1 ou mais, que não leve mais do que existe.

   Guarda e executa. O que deves ver: nada, nem uma mensagem de erro. O Python leu a função, mas ainda nenhuma linha a chamou.

2. No fim do ficheiro, deixa duas linhas em branco e acrescenta a flecha e o primeiro pedido:

   ```python partial
   # O item A01 fica guardado em três variáveis separadas.
   codigo_flecha = "A01"
   nome_flecha = "Flecha"
   quantidade_flecha = 6

   quantidade_flecha = retirar(quantidade_flecha, 2)
   print(nome_flecha, quantidade_flecha)
   ```

   Os valores entram na função pela ordem em que estão escritos: a `quantidade_flecha` vai para `quantidade`, e o 2 vai para `unidades`.

   Guarda e executa. O que deves ver: `Flecha 4`. O pedido foi aceite, e 6 - 2 dá 4. Se aparecer outra coisa, vê [Se alguma coisa falhar](#se-alguma-coisa-falhar).

3. No fim do ficheiro, deixa uma linha em branco e acrescenta um segundo pedido, de 5 flechas:

   ```python partial
   quantidade_flecha = retirar(quantidade_flecha, 5)
   print(nome_flecha, quantidade_flecha)
   ```

   Antes de executares, prevê a linha nova que vai aparecer. Depois guarda e executa. O que deves ver:

   ```text
   Flecha 4
   Flecha 4
   ```

   O pedido de 5 chegou quando já só havia 4 flechas. Foi recusado, e a quantidade ficou como estava. O traço dos dois pedidos mostra-o:

   | Passo | Pedido | O que acontece | Quantidade depois |
   | --- | --- | --- | ---: |
   | Início | Nenhum | A ficha indica 6 unidades | 6 |
   | 1 | Retirar 2 | 2 é um inteiro positivo e não passa de 6; fazemos 6 - 2 | 4 |
   | 2 | Retirar 5 | 5 é um inteiro positivo, mas só existem 4; o pedido é recusado | 4 |

   Cada linha do ecrã é a quantidade depois de um dos passos.

### Paragem 1

O programa mostra `Flecha 4` duas vezes. Confere o teu `inventario.py` com este, completo:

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

A função vem primeiro, porque o Python lê o ficheiro de cima para baixo e tem de a conhecer antes de a chamar. Por baixo ficam a flecha e os dois pedidos, cada um com o seu `print`.

## Fase 2: Uma operação tem de respeitar regras

Mudas o número do primeiro pedido e encontras dois zeros: o da quantidade que fica e o do pedido. Rever: [Uma operação tem de respeitar regras](../01-entidades-estado-acoes.md#uma-operação-tem-de-respeitar-regras).

1. Experimenta um pedido que leva tudo o que existe. Na primeira chamada, troca o 2 por 6:

   ```python partial
   quantidade_flecha = retirar(quantidade_flecha, 6)
   ```

   Guarda e executa. O que deves ver: `Flecha 0` duas vezes. Retirar 6 com 6 flechas é aceite, e ficar com 0 é um estado válido. O pedido de 5 já encontrou 0 flechas, e foi recusado.

2. Experimenta agora um pedido de 0. Na mesma linha, troca o 6 por 0. Antes de executares, segue os dois pedidos de cabeça, como no traço da fase 1, e prevê as duas linhas. Depois guarda e executa. O que deves ver:

   ```text
   Flecha 6
   Flecha 1
   ```

   | Passo | Pedido | O que acontece | Quantidade depois |
   | --- | --- | --- | ---: |
   | Início | Nenhum | A ficha indica 6 unidades | 6 |
   | 1 | Retirar 0 | 0 não é um inteiro positivo; o pedido é recusado | 6 |
   | 2 | Retirar 5 | 5 é um inteiro positivo e não passa de 6; fazemos 6 - 5 | 1 |

   Se previste `Flecha 0` na primeira linha, confundiste o zero do pedido com o zero do estado. Pedir 0 não cumpre a regra dos pedidos, e um pedido recusado não mexe na quantidade. O ecrã, sozinho, não prova a recusa, porque 6 - 0 também dava 6. Quem recusa é a condição `unidades > 0`.

   O pedido de 5 foi recusado há pouco e agora foi aceite, porque encontrou 6 flechas em vez de 0. Um pedido decide-se sempre com a quantidade que existe quando ele chega.

3. Volta a pôr o 2 na primeira chamada, guarda e executa.

### Paragem 2

O programa voltou a mostrar `Flecha 4` duas vezes, como na paragem 1.

## Fase 3: A função devolve um valor, e a atribuição guarda-o

Tiras a atribuição da primeira chamada e vês o que acontece ao valor que ninguém guarda. Rever: [A função devolve um valor, e a atribuição guarda-o](../01-entidades-estado-acoes.md#a-função-devolve-um-valor-e-a-atribuição-guarda-o).

1. Provoca um engano de propósito. Na primeira chamada, apaga `quantidade_flecha =` e o espaço a seguir, para a linha começar junto à margem:

   ```python partial
   retirar(quantidade_flecha, 2)
   ```

   Antes de executares, prevê as duas linhas. Depois guarda e executa. O que deves ver, sem nenhuma mensagem de erro:

   ```text
   Flecha 6
   Flecha 1
   ```

   A chamada verificou o pedido, fez a conta e devolveu 4. É a atribuição que guarda o resultado, e sem ela o 4 perdeu-se. A variável continuou com 6, e por isso o pedido de 5 foi aceite. Se aparecer `IndentationError: unexpected indent`, vê [o problema com esse nome](#aparece-indentationerror-unexpected-indent).

2. Compara com o pedido de 0, da fase 2: o ecrã é o mesmo, mas a causa não. Lá, a função recusou o pedido e devolveu 6. Aqui aceitou-o e devolveu 4, que ninguém guardou. Só pelo ecrã não sabes qual das duas aconteceu: é preciso ler o código ou fazer o traço.

   Volta a pôr a linha como estava, junto à margem, guarda e executa:

   ```python partial
   quantidade_flecha = retirar(quantidade_flecha, 2)
   ```

### Paragem 3

O programa voltou a mostrar `Flecha 4` duas vezes.

## Fase 4: O problema das variáveis soltas

Acrescentas a tocha ao programa, com um engano no pedido, e corriges-o. Rever: [O problema das variáveis soltas](../01-entidades-estado-acoes.md#o-problema-das-variáveis-soltas).

1. Muda a primeira linha do ficheiro para esta:

   ```python partial
   # inventario.py: a flecha e a tocha, cada uma guardada em três variáveis soltas.
   ```

   Depois, apaga tudo o que está por baixo da função e escreve isto no lugar, com duas linhas em branco antes. O pedido devia retirar 1 tocha, mas tem um engano:

   ```python partial
   codigo_flecha = "A01"
   nome_flecha = "Flecha"
   quantidade_flecha = 6

   codigo_tocha = "A02"
   nome_tocha = "Tocha"
   quantidade_tocha = 2

   quantidade_flecha = retirar(quantidade_tocha, 1)

   print(nome_flecha, quantidade_flecha)
   print(nome_tocha, quantidade_tocha)
   ```

   Antes de executares, prevê as duas linhas, com as variáveis que estão mesmo escritas no pedido. Depois guarda e executa. O que deves ver:

   ```text
   Flecha 1
   Tocha 2
   ```

   A função recebeu as 2 tochas e devolveu 1, mas o 1 foi guardado na variável da flecha. Perderam-se 5 flechas, e continua a haver 2 tochas. O Python não mostrou nenhuma mensagem de erro.

2. Corrige o engano. À esquerda do `=`, troca a `quantidade_flecha` pela `quantidade_tocha`:

   ```python partial
   quantidade_tocha = retirar(quantidade_tocha, 1)
   ```

   Guarda e executa. O que deves ver:

   ```text
   Flecha 6
   Tocha 1
   ```

   O Python não deu pela troca, porque para ele as duas variáveis são só números com nomes diferentes. Dá-se por ela a comparar o ecrã com o que o programa devia mostrar: de 2 tochas, tirar 1 deixa 1, e as flechas não mudam.

### Paragem 4

O programa mostra `Flecha 6` e `Tocha 1`. O teu `inventario.py` deve estar assim:

```python
# inventario.py: a flecha e a tocha, cada uma guardada em três variáveis soltas.


def retirar(quantidade, unidades):
    """Devolve a quantidade que fica depois de um pedido de retirada.

    Se o pedido for possível, devolve a quantidade menos as unidades pedidas.
    Se não for possível, devolve a quantidade que recebeu, sem mudanças.
    """
    if unidades > 0 and unidades <= quantidade:
        return quantidade - unidades
    return quantidade


codigo_flecha = "A01"
nome_flecha = "Flecha"
quantidade_flecha = 6

codigo_tocha = "A02"
nome_tocha = "Tocha"
quantidade_tocha = 2

quantidade_tocha = retirar(quantidade_tocha, 1)

print(nome_flecha, quantidade_flecha)
print(nome_tocha, quantidade_tocha)
```

A função é a da fase 1, sem mudanças, e serve para os dois itens. Por baixo estão os dois, cada um em três variáveis. No tema seguinte, cada item passa a ser um objeto, que guarda os seus dados e faz as suas operações.

## Se alguma coisa falhar

1. Guardaste o ficheiro antes de executar? Se o programa mostra o mesmo que antes, apesar de teres mudado o código, quase sempre é isto.
2. Estás a executar o `inventario.py` da pasta `tema-01`, e o ficheiro inteiro, em vez de só uma linha selecionada?
3. Desfizeste a última alteração feita de propósito? Se te perderes nas fases 1 a 3, copia o ficheiro da paragem 1 e refaz os passos da fase onde estás. Na fase 4, copia o mesmo ficheiro e refaz o passo 1.
4. Apareceu uma mensagem de erro? Lê primeiro a última linha, que diz o tipo de erro e a razão, e procura-a aqui em baixo.

### Aparece `NameError: name 'retirar' is not defined`

A função falta no ficheiro, ou está escrita depois das linhas que a usam. Põe-na no início, antes de todas as chamadas. O mesmo vale para a função que escreveres nos desafios.

### Aparece `NameError` com o nome de uma variável, como `quantidade_toch`

O nome da variável está escrito de duas maneiras. Copia-o da linha onde ela recebeu o primeiro valor. Nas versões recentes do Python, a mensagem acaba com uma sugestão, como `Did you mean: 'quantidade_tocha'?`. Se o nome da mensagem é um texto, como `A02` ou `Flecha`, faltam as aspas à volta dele.

### Aparece `TypeError: retirar() missing 1 required positional argument: 'unidades'`

A chamada tem só um valor dentro dos parênteses. Escreve os dois, separados por uma vírgula: primeiro a quantidade, depois as unidades.

### Aparece `SyntaxError`

O Python não consegue ler uma linha. Com `expected ':'`, faltam os dois pontos no fim do `def` ou do `if`. Com outra mensagem, compara a linha que ela aponta, e a de cima, com a do laboratório. Pode faltar uma vírgula, um parêntese, uma aspa ou uma das três aspas da docstring.

### Aparece `IndentationError: expected an indented block`

As linhas de dentro da função ou do `if` não estão mais afastadas da margem do que a linha do `def` ou do `if`. Compara-as com as da paragem 1.

### Aparece `IndentationError: unexpected indent`

Uma linha fora da função começa com espaços, como acontece na fase 3 se fica o espaço que vinha a seguir ao `=`. Apaga-os.

### Aparece `None` no lugar de uma quantidade

Uma função que escreveste acaba sem `return` quando recusa o pedido. Acrescenta a última linha, a que devolve a quantidade sem mudanças, como na `retirar`.

### A quantidade não muda depois de um pedido, e não aparece nenhum erro

Falta a atribuição à esquerda da chamada, como na fase 3. Ou o nome à esquerda do `=` tem um engano, e o Python criou uma variável nova com esse nome. Se a linha do pedido estiver certa, falta o `return` na linha a seguir ao `if` da função.

## Desafios

Os dois desafios continuam o ficheiro da paragem 4, um a seguir ao outro.

1. O pão. O jogador leva também o item `A03`, `Pão`, com 10 unidades.

   - Guarda-o em três variáveis, com nomes no padrão das outras, a seguir às da tocha.
   - No fim do ficheiro, faz dois pedidos: retirar 6 pães e, depois, retirar 5. Depois de cada um, mostra o nome e a quantidade.
   - Antes de executares, prevê as duas linhas novas.

2. A operação adicionar. Quando o jogador fabrica pão, a quantidade tem de aumentar.

   - A seguir à `retirar`, escreve a função `adicionar(quantidade, unidades)`, com uma docstring. Se o pedido for aceite, devolve a quantidade mais as unidades. Se for recusado, devolve a quantidade que recebeu.
   - Antes de a escreveres, decide: das duas condições do `if` da `retirar`, qual faz sentido num pedido para adicionar?
   - No fim do ficheiro, faz dois pedidos ao pão: adicionar 5 e, depois, adicionar -3, cada um seguido do seu `print`.

   O programa mostra agora seis linhas, e as duas últimas são iguais: `Pão 9`.

## Antes de terminares

- [ ] O `inventario.py` mostra primeiro `Flecha 6` e `Tocha 1`, como na paragem 4.
- [ ] Sabes dizer porque é que o Python não deu pela variável trocada.
- [ ] Entregaste a pasta `tema-01`, pelo meio que o professor indicar.

![Rodapé](../../imagens/rodape.png)
