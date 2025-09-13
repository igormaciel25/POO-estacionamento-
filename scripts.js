// Classe para gerenciar o estacionamento
class Estacionamento {
  constructor(valorInserido) {
    this.valor = valorInserido;
    this.tempo = 0;
    this.troco = 0;
  }

  calcularTempo() {
    if (this.valor < 1) {
      return "Valor insuficiente! Insira pelo menos R$1,00.";
    }

    if (this.valor >= 3) {
      this.tempo = 120; // máximo permitido
      this.troco = this.valor - 3;
    } else if (this.valor >= 1.75) {
      this.tempo = 60;
      this.troco = this.valor - 1.75;
    } else if (this.valor >= 1) {
      this.tempo = 30;
      this.troco = this.valor - 1;
    }

    return `Tempo concedido: ${this.tempo} minutos.`;
  }
}

// Função chamada ao clicar no botão
function calcular() {
  const valor = parseFloat(document.getElementById("valor").value);
  const mensagem = document.getElementById("mensagem");
  const resultado = document.getElementById("resultado");
  const troco = document.getElementById("troco");

  if (isNaN(valor)) {
    mensagem.textContent = "Por favor, insira um valor válido!";
    resultado.textContent = "";
    troco.textContent = "";
    return;
  }

  const estacionamento = new Estacionamento(valor);
  const msg = estacionamento.calcularTempo();

  mensagem.textContent = msg;

  if (estacionamento.tempo > 0) {
    resultado.textContent = `Você pagou R$${valor.toFixed(2)}.`;
    if (estacionamento.troco > 0) {
      troco.textContent = `Troco: R$${estacionamento.troco.toFixed(2)}`;
    } else {
      troco.textContent = "";
    }
  } else {
    resultado.textContent = "";
    troco.textContent = "";
  }
}
