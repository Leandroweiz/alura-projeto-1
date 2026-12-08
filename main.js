const botoes = document.querySelectorAll(".botao");
const textos = document.querySelectorAll(".aba-conteudo");

// 1. Faz os botões trocarem tanto a cor quanto o texto exibido
for (let i = 0; i < botoes.length; i++) {
  botoes[i].onclick = function () {
    for (let j = 0; j < botoes.length; j++) {
      botoes[j].classList.remove("ativo");
      textos[j].classList.remove("ativo");
    }

    botoes[i].classList.add("ativo");
    textos[i].classList.add("ativo");
  };
}

// 2. Define as datas limite de cada objetivo (Ano-Mês-DiaTHora:Minuto:Segundo)
const contadores = document.querySelectorAll(".contador");
const tempoObjetivo1 = new Date("2027-01-01T00:00:00");
const tempoObjetivo2 = new Date("2027-03-01T00:00:00");
const tempoObjetivo3 = new Date("2027-06-01T00:00:00");
const tempoObjetivo4 = new Date("2027-12-31T23:59:59");

const tempos = [tempoObjetivo1, tempoObjetivo2, tempoObjetivo3, tempoObjetivo4];

// 3. Calcula o tempo restante com o resto da divisão (%)
function calculaTempo(tempoObjetivo) {
  let tempoAtual = new Date();
  let tempoFinal = tempoObjetivo - tempoAtual;
  let segundos = Math.floor(tempoFinal / 1000);
  let minutos = Math.floor(segundos / 60);
  let horas = Math.floor(minutos / 60);
  let dias = Math.floor(horas / 24);

  segundos %= 60;
  minutos %= 60;
  horas %= 24;

  if (tempoFinal > 0) {
    return (
      dias + " dias " + horas + " horas " + minutos + " minutos " + segundos + " segundos"
    );
  } else {
    return "Prazo Finalizado";
  }
}

// 4. Escreve o resultado na tela e atualiza a cada 1 segundo
function atualizaCronometro() {
  for (let i = 0; i < contadores.length; i++) {
    contadores[i].textContent = calculaTempo(tempos[i]);
  }
}

atualizaCronometro();
setInterval(atualizaCronometro, 1000);