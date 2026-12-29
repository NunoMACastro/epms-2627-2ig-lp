# 5-propriedade.py: a propriedade quantidade, que recusa valores, também ao criar o item.
# Exemplo da aula do tema 03.

class Item:
    """Item do inventário do jogo; a quantidade é uma propriedade que recusa valores inválidos."""

    def __init__(self, nome, quantidade):
        """Guarda o nome (texto) e a quantidade inicial, que passa pelo setter.

        Se a quantidade for inválida, o setter lança ValueError e a criação é interrompida.
        """
        self.nome = nome
        # Sem sublinhado: o construtor também passa pelo setter.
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


flecha = Item("Flecha", 6)
flecha.quantidade = 4
print("Quantidade:", flecha.quantidade)

try:
    flecha.quantidade = -3
except ValueError as erro:
    print("Recusado:", erro)
print("Quantidade:", flecha.quantidade)

try:
    pao = Item("Pão", -5)
except ValueError as erro:
    print("O pão não chegou a ser criado:", erro)
