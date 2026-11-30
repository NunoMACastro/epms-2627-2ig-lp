// inventario.js: o comportamento da página do inventário.
// O inventário cria e guarda os artigos, e o botão pede-lhe que retire unidades pelo código.

/**
 * Um artigo do inventário da sala: um material com código, nome e quantidade.
 */
class Artigo {
  // O # torna o campo privado: só o código de dentro da classe o lê ou o muda.
  #quantidade;

  /**
   * Cria um artigo com os três dados que recebe.
   * @param {string} codigo o código do artigo, como "A01"
   * @param {string} nome o nome do artigo, como "Caderno"
   * @param {number} quantidade as unidades que existem
   */
  constructor(codigo, nome, quantidade) {
    this.codigo = codigo;
    this.nome = nome;
    // Sem o #, passa pelo setter: um artigo com uma quantidade inválida nunca chega a existir.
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
    // O throw para o setter aqui: com um valor inválido, a linha que guarda nunca corre.
    if (!Artigo.quantidadeValida(valor)) {
      throw new Error("A quantidade tem de ser um número inteiro, 0 ou mais.");
    }
    this.#quantidade = valor;
  }

  /**
   * Diz se um valor serve para quantidade de um artigo: um número inteiro, 0 ou mais.
   * É static: pertence à classe, e chama-se com o nome dela, como Artigo.quantidadeValida(4).
   * @param {number} valor o valor a verificar
   * @returns {boolean} true se o valor serve, false se não serve
   */
  static quantidadeValida(valor) {
    return Number.isInteger(valor) && valor >= 0;
  }

  /**
   * Retira unidades a este artigo e devolve a quantidade que fica.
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
    // A quantidade muda pelo setter, que guarda a invariante.
    this.quantidade = this.quantidade - unidades;
    return this.quantidade;
  }

  /**
   * Devolve o texto que descreve este artigo, com o código, o nome e a quantidade.
   * @returns {string} o texto do artigo, como "A01 Caderno, quantidade: 6"
   */
  descrever() {
    return this.codigo + " " + this.nome + ", quantidade: " + this.quantidade;
  }
}

/**
 * O inventário da sala: cria, guarda e controla os seus artigos.
 * Garante a regra que nenhum artigo garante sozinho: não há dois artigos com o mesmo código.
 * Os pedidos sobre um artigo passam para esse artigo, que continua a proteger a sua quantidade.
 */
class Inventario {
  // Os artigos ficam num array privado: só o inventário lhes chega.
  #artigos;

  /**
   * Cria um inventário vazio, ainda sem artigos.
   */
  constructor() {
    this.#artigos = [];
  }

  /**
   * Cria um artigo novo e guarda-o no inventário. Não devolve nada.
   * Lança um erro, sem mudar nada, se já existir um artigo com este código,
   * ou se a quantidade for inválida (quem a recusa é o setter do artigo).
   * @param {string} codigo o código do artigo novo, como "A01"
   * @param {string} nome o nome do artigo novo, como "Caderno"
   * @param {number} quantidade as unidades com que o artigo começa
   */
  registar(codigo, nome, quantidade) {
    for (const artigo of this.#artigos) {
      if (artigo.codigo === codigo) {
        throw new Error("Já existe um artigo com o código " + codigo + ".");
      }
    }
    // É o inventário que cria o artigo: o artigo nasce dentro dele.
    const novo = new Artigo(codigo, nome, quantidade);
    this.#artigos.push(novo);
  }

  /**
   * Método privado: devolve o artigo com este código.
   * Lança um erro se não houver nenhum artigo com este código.
   * @param {string} codigo o código do artigo, como "A01"
   * @returns {Artigo} o artigo guardado com esse código
   */
  #procurar(codigo) {
    for (const artigo of this.#artigos) {
      if (artigo.codigo === codigo) {
        return artigo;
      }
    }
    // Só se chega aqui quando nenhuma volta encontrou o código.
    throw new Error("Não existe nenhum artigo com o código " + codigo + ".");
  }

  /**
   * Passa um pedido de retirada ao artigo com este código e devolve a quantidade que fica.
   * Lança um erro, sem mudar nada, se o código não existir ou se o artigo recusar o pedido.
   * @param {string} codigo o código do artigo, como "A01"
   * @param {number} unidades as unidades que se querem retirar
   * @returns {number} a quantidade que fica no artigo
   */
  retirar(codigo, unidades) {
    const artigo = this.#procurar(codigo);
    return artigo.retirar(unidades);
  }

  /**
   * Devolve o texto que descreve o artigo com este código.
   * Lança um erro se o código não existir.
   * @param {string} codigo o código do artigo, como "A01"
   * @returns {string} o texto do artigo, como "A01 Caderno, quantidade: 6"
   */
  descreverArtigo(codigo) {
    const artigo = this.#procurar(codigo);
    return artigo.descrever();
  }
}

// O inventário nasce vazio, e os dois artigos nascem dentro dele.
const inventario = new Inventario();
inventario.registar("A01", "Caderno", 6);
inventario.registar("A02", "Pasta", 2);

const campoCodigo = document.querySelector("#codigo");
const campoUnidades = document.querySelector("#unidades");
const botaoRetirar = document.querySelector("#botao-retirar");
const saidaMensagem = document.querySelector("#mensagem");
const saidaCaderno = document.querySelector("#saida-caderno");
const saidaPasta = document.querySelector("#saida-pasta");

/**
 * Mostra na página a descrição dos dois artigos, cada uma na sua saída.
 * Não devolve nada: muda o texto das duas saídas.
 */
function mostrarArtigos() {
  saidaCaderno.textContent = inventario.descreverArtigo("A01");
  saidaPasta.textContent = inventario.descreverArtigo("A02");
}

/**
 * Trata o clique no botão: pede ao inventário que retire as unidades ao artigo do código escrito.
 * Não devolve nada: muda a quantidade desse artigo, ou mostra porque o pedido foi recusado.
 */
function aoCarregarEmRetirar() {
  const codigo = campoCodigo.value;
  const unidades = Number(campoUnidades.value);
  try {
    inventario.retirar(codigo, unidades);
    saidaMensagem.textContent = "";
  } catch (erro) {
    // A recusa pode vir do inventário (o código) ou do artigo (as unidades).
    saidaMensagem.textContent = "Pedido recusado. " + erro.message;
  }
  mostrarArtigos();
}

botaoRetirar.addEventListener("click", aoCarregarEmRetirar);

// As saídas começam vazias no HTML; esta chamada mostra os dois artigos ao abrir.
mostrarArtigos();
