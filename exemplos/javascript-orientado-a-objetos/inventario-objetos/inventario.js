// inventario.js: o comportamento da página do inventário.
// Cada item é um objeto da classe Item, e cada botão retira unidades a um deles.

/**
 * Um item do inventário do jogo, com código, nome e quantidade.
 */
class Item {
  /**
   * Cria um item com os três dados que recebe.
   * @param {string} codigo o código do item, como "A01"
   * @param {string} nome o nome do item, como "Flecha"
   * @param {number} quantidade as unidades que existem
   */
  constructor(codigo, nome, quantidade) {
    this.codigo = codigo;
    this.nome = nome;
    this.quantidade = quantidade;
  }

  /**
   * Retira unidades a este item, se o pedido for possível, e devolve a quantidade que fica.
   * Um pedido impossível deixa a quantidade como estava.
   * @param {number} unidades as unidades que se querem retirar
   * @returns {number} a quantidade que fica depois do pedido
   */
  retirar(unidades) {
    if (unidades > 0 && unidades <= this.quantidade) {
      this.quantidade = this.quantidade - unidades;
    }
    return this.quantidade;
  }

  /**
   * Devolve o texto que descreve este item, com o código, o nome e a quantidade.
   * @returns {string} o texto do item, como "A01 Flecha, quantidade: 6"
   */
  descrever() {
    return this.codigo + " " + this.nome + ", quantidade: " + this.quantidade;
  }
}

// O new cria um objeto novo da classe e chama o constructor com estes três valores.
const flecha = new Item("A01", "Flecha", 6);
const tocha = new Item("A02", "Tocha", 2);

const campoUnidades = document.querySelector("#unidades");
const botaoFlecha = document.querySelector("#botao-flecha");
const botaoTocha = document.querySelector("#botao-tocha");
const saidaFlecha = document.querySelector("#saida-flecha");
const saidaTocha = document.querySelector("#saida-tocha");

/**
 * Mostra na página a descrição dos dois itens, cada uma na sua saída.
 * Não devolve nada: muda o texto das duas saídas.
 */
function mostrarItens() {
  saidaFlecha.textContent = flecha.descrever();
  saidaTocha.textContent = tocha.descrever();
}

/**
 * Trata o clique no botão "Retirar flechas": retira à flecha as unidades escritas no campo.
 * Não devolve nada: muda a quantidade da flecha e o texto das saídas.
 */
function aoRetirarFlechas() {
  const unidades = Number(campoUnidades.value);
  // A flecha está antes do ponto, por isso é o this do método: só a quantidade dela muda.
  flecha.retirar(unidades);
  mostrarItens();
}

/**
 * Trata o clique no botão "Retirar tochas": retira à tocha as unidades escritas no campo.
 * Não devolve nada: muda a quantidade da tocha e o texto das saídas.
 */
function aoRetirarTochas() {
  const unidades = Number(campoUnidades.value);
  tocha.retirar(unidades);
  mostrarItens();
}

// Cada botão recebe uma função que lê o campo e faz o pedido, e não o método: assim o this é o item.
botaoFlecha.addEventListener("click", aoRetirarFlechas);
botaoTocha.addEventListener("click", aoRetirarTochas);

// As saídas começam vazias no HTML; esta chamada mostra os dois itens ao abrir.
mostrarItens();
