// inventario.js: o comportamento da página do inventário.
// O inventário cria e guarda os itens, e o botão pede-lhe que retire unidades pelo código.

/**
 * Um item do inventário do jogo, com código, nome e quantidade.
 */
class Item {
  // O # torna o campo privado: só o código de dentro da classe o lê ou o muda.
  #quantidade;

  /**
   * Cria um item com os três dados que recebe.
   * @param {string} codigo o código do item, como "A01"
   * @param {string} nome o nome do item, como "Flecha"
   * @param {number} quantidade as unidades que existem
   */
  constructor(codigo, nome, quantidade) {
    this.codigo = codigo;
    this.nome = nome;
    // Sem o #, passa pelo setter: um item com uma quantidade inválida nunca chega a existir.
    this.quantidade = quantidade;
  }

  /**
   * Getter: devolve a quantidade atual, sem a mudar.
   * @returns {number} as unidades que existem
   */
  get quantidade() {
    return this.#quantidade;
  }

  /**
   * Setter: guarda a quantidade, se for um número inteiro, 0 ou mais; senão, lança um erro.
   * @param {number} valor a nova quantidade
   */
  set quantidade(valor) {
    // O throw interrompe o setter aqui: com um valor inválido, a linha que guarda nunca corre.
    if (!Item.quantidadeValida(valor)) {
      throw new Error("A quantidade tem de ser um número inteiro, 0 ou mais.");
    }
    this.#quantidade = valor;
  }

  /**
   * Diz se um valor serve para quantidade de um item: um número inteiro, 0 ou mais.
   * É static: pertence à classe, e chama-se com o nome dela, como Item.quantidadeValida(4).
   * @param {number} valor o valor a verificar
   * @returns {boolean} true se o valor serve, false se não serve
   */
  static quantidadeValida(valor) {
    return Number.isInteger(valor) && valor >= 0;
  }

  /**
   * Retira unidades a este item e devolve a quantidade que fica.
   * Lança um erro, sem mudar nada, se o pedido não for um número inteiro de 1 ou mais,
   * ou se não houver unidades suficientes.
   * @param {number} unidades as unidades que se querem retirar
   * @returns {number} a quantidade que fica depois do pedido
   */
  retirar(unidades) {
    if (!Number.isInteger(unidades) || unidades < 1) {
      throw new Error("As unidades a retirar têm de ser um número inteiro, 1 ou mais.");
    }
    if (unidades > this.quantidade) {
      throw new Error("Não há unidades suficientes.");
    }
    // A quantidade muda pelo setter, que faz cumprir a invariante.
    this.quantidade = this.quantidade - unidades;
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

/**
 * O inventário do jogador: cria, guarda e controla os seus itens.
 * Garante a regra que nenhum item garante sozinho: não há dois itens com o mesmo código.
 * Os pedidos sobre um item passam para esse item, que continua a proteger a sua quantidade.
 */
class Inventario {
  // Os itens ficam num array privado: só o inventário lhes chega.
  #itens;

  /**
   * Cria um inventário vazio, ainda sem itens.
   */
  constructor() {
    this.#itens = [];
  }

  /**
   * Cria um item novo e guarda-o no inventário. Não devolve nada.
   * Lança um erro, sem mudar nada, se já existir um item com este código,
   * ou se a quantidade for inválida (quem a recusa é o setter do item).
   * @param {string} codigo o código do item novo, como "A01"
   * @param {string} nome o nome do item novo, como "Flecha"
   * @param {number} quantidade as unidades com que o item começa
   */
  registar(codigo, nome, quantidade) {
    for (const item of this.#itens) {
      if (item.codigo === codigo) {
        throw new Error("Já existe um item com o código " + codigo + ".");
      }
    }
    // É o inventário que cria o item: o item nasce dentro dele.
    const novo = new Item(codigo, nome, quantidade);
    this.#itens.push(novo);
  }

  /**
   * Método privado: devolve o item com este código.
   * Lança um erro se não houver nenhum item com este código.
   * @param {string} codigo o código do item, como "A01"
   * @returns {Item} o item guardado com esse código
   */
  #procurar(codigo) {
    for (const item of this.#itens) {
      if (item.codigo === codigo) {
        return item;
      }
    }
    // Só se chega aqui quando nenhuma volta encontrou o código.
    throw new Error("Não existe nenhum item com o código " + codigo + ".");
  }

  /**
   * Passa um pedido de retirada ao item com este código e devolve a quantidade que fica.
   * Lança um erro, sem mudar nada, se o código não existir ou se o item recusar o pedido.
   * @param {string} codigo o código do item, como "A01"
   * @param {number} unidades as unidades que se querem retirar
   * @returns {number} a quantidade que fica no item
   */
  retirar(codigo, unidades) {
    const item = this.#procurar(codigo);
    return item.retirar(unidades);
  }

  /**
   * Devolve o texto que descreve o item com este código.
   * Lança um erro se o código não existir.
   * @param {string} codigo o código do item, como "A01"
   * @returns {string} o texto do item, como "A01 Flecha, quantidade: 6"
   */
  descreverItem(codigo) {
    const item = this.#procurar(codigo);
    return item.descrever();
  }
}

// O inventário nasce vazio, e os dois itens nascem dentro dele.
const inventario = new Inventario();
inventario.registar("A01", "Flecha", 6);
inventario.registar("A02", "Tocha", 2);

const campoCodigo = document.querySelector("#codigo");
const campoUnidades = document.querySelector("#unidades");
const botaoRetirar = document.querySelector("#botao-retirar");
const saidaMensagem = document.querySelector("#mensagem");
const saidaFlecha = document.querySelector("#saida-flecha");
const saidaTocha = document.querySelector("#saida-tocha");

/**
 * Mostra na página a descrição dos dois itens, cada uma na sua saída.
 * Não devolve nada: muda o texto das duas saídas.
 */
function mostrarItens() {
  saidaFlecha.textContent = inventario.descreverItem("A01");
  saidaTocha.textContent = inventario.descreverItem("A02");
}

/**
 * Trata o clique no botão: pede ao inventário que retire as unidades ao item do código escrito.
 * Não devolve nada: muda a quantidade desse item, ou mostra porque o pedido foi recusado.
 */
function aoRetirar() {
  const codigo = campoCodigo.value;
  const unidades = Number(campoUnidades.value);
  try {
    inventario.retirar(codigo, unidades);
    saidaMensagem.textContent = "";
  } catch (erro) {
    // A recusa pode vir do inventário (o código) ou do item (as unidades).
    saidaMensagem.textContent = "Pedido recusado. " + erro.message;
  }
  mostrarItens();
}

botaoRetirar.addEventListener("click", aoRetirar);

// As saídas começam vazias no HTML; esta chamada mostra os dois itens ao abrir.
mostrarItens();
