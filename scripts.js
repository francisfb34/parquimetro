// Classe Parquimetro
class Parquimetro {
  constructor(valor) {
    this.valor = valor;
  }

  calcular() {
    if (this.valor < 1) {
      return "Valor insuficiente";
    }

    let tempo = 0;
    let troco = 0;

    if (this.valor >= 3) {
      tempo = "1h30";
      troco = this.valor - 3;
    } else if (this.valor >= 2) {
      tempo = "1h";
      troco = this.valor - 2;
    } else if (this.valor >= 1) {
      tempo = "30min";
      troco = this.valor - 1;
    }

    return `Tempo: ${tempo} | Troco: R$${troco.toFixed(2)}`;
  }
}

// Função chamada pelo botão
function calcularTempo() {
  const valor = parseFloat(document.getElementById("valor").value);
  const parquimetro = new Parquimetro(valor);
  document.getElementById("resultado").innerText = parquimetro.calcular();
}
