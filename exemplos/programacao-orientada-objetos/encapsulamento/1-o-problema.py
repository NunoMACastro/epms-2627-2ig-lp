# 1-o-problema.py: um item sem regras aceita quantidades impossíveis.
# Exemplo da aula do tema 03. Acaba com uma mensagem de erro, de propósito.

class Item:
    """Item do inventário do jogo, só com nome e quantidade, ainda sem nenhuma regra."""

    def __init__(self, nome, quantidade):
        """Guarda o nome (texto) e a quantidade inicial (número), sem os verificar."""
        self.nome = nome
        self.quantidade = quantidade

    def retirar(self, unidades):
        """Subtrai as unidades (número) à quantidade, sem verificar o pedido. Não devolve nada."""
        self.quantidade = self.quantidade - unidades


flecha = Item("Flecha", 6)

flecha.retirar(9)
print("Depois de retirar 9:", flecha.quantidade)

flecha.quantidade = 2.5
print("Depois de escrever 2.5:", flecha.quantidade)

flecha.quantidade = "muitas"
print("Depois de escrever muitas:", flecha.quantidade)

# O erro só aparece aqui, mas a causa está mais acima, na linha que guardou "muitas".
flecha.retirar(1)
