let movimientos = 0;
const cards = document.querySelectorAll(".mesa");

let tarjetaGirada = false;
let bloquearTablero = false;
let primeraTarjeta, segundaTarjeta;

const reiniciarBtn = document.getElementById("reiniciar-btn");

const imagenModal = document.querySelector(".question-img");
const textoModal = document.querySelector(".question-text");

function reiniciar() {
  reiniciarBtn.addEventListener("click", startGame());
}

function startGame() {
  function start() {
    cards.forEach((card) => {
      setTimeout(() => {
        card.classList.add("flip");
      }, 500);
      setTimeout(() => {
        card.classList.remove("flip");
      }, 3000);
    });
  }

  start();

  function repartirTarjetas() {
    cards.forEach((card) => {
      let randomPos = Math.floor(Math.random() * 24);
      card.style.order = randomPos;
    });
  }

  repartirTarjetas();

  function actualizarContador() {
    var movimientosTexto;
    movimientos++;
    movimientosTexto = movimientos;

    if (movimientos < 10) {
      movimientosTexto = "0" + movimientos;
    }
    document.querySelector("#mov").innerHTML = movimientosTexto;
  }

  function girarTarjeta() {
    if (bloquearTablero) return;
    if (this === primeraTarjeta) return;

    this.classList.toggle("flip");

    if (!tarjetaGirada) {
      tarjetaGirada = true;
      primeraTarjeta = this;
      return;
    }

    segundaTarjeta = this;

    emparejar();

    function emparejar() {
      let sonPareja =
        primeraTarjeta.dataset.name === segundaTarjeta.dataset.name;
      sonPareja
        ? inhabilitarTarjetas(primeraTarjeta.dataset.name)
        : cubrirTarjetas();
    }

    function inhabilitarTarjetas(datasetName) {
      primeraTarjeta.removeEventListener("click", girarTarjeta);
      segundaTarjeta.removeEventListener("click", girarTarjeta);

      setTimeout(() => {
        document.getElementById("showed").classList.add("aparece");
        document.getElementById("container").classList.add("visible");
      }, 500);

      switch (datasetName) {
        case "card01":
          imagenModal.src = modal1.imagen;
          textoModal.innerHTML = modal1.texto;
          break;

        case "card02":
          imagenModal.src = modal2.imagen;
          textoModal.innerHTML = modal2.texto;
          break;

        case "card03":
          imagenModal.src = modal3.imagen;
          textoModal.innerHTML = modal3.texto;
          break;

        case "card04":
          imagenModal.src = modal4.imagen;
          textoModal.innerHTML = modal4.texto;
          break;

        case "card05":
          imagenModal.src = modal5.imagen;
          textoModal.innerHTML = modal5.texto;
          break;

        case "card06":
          imagenModal.src = modal6.imagen;
          textoModal.innerHTML = modal6.texto;
          break;

        case "card07":
          imagenModal.src = modal7.imagen;
          textoModal.innerHTML = modal7.texto;
          break;

        case "card08":
          imagenModal.src = modal8.imagen;
          textoModal.innerHTML = modal8.texto;
          break;

        case "card09":
          imagenModal.src = modal9.imagen;
          textoModal.innerHTML = modal9.texto;
          break;

        case "card10":
          imagenModal.src = modal10.imagen;
          textoModal.innerHTML = modal10.texto;
          break;

        case "card11":
          imagenModal.src = modal11.imagen;
          textoModal.innerHTML = modal11.texto;
          break;

        default:
          imagenModal.src = modal12.imagen;
          textoModal.innerHTML = modal12.texto;
      }

      let flipedCards = document.querySelectorAll(".mesa:not(.flip)");

      if (flipedCards.length === 0) {
        endGame();
      }

      function endGame() {
        setTimeout(() => {
          document.getElementById("end").classList.add("aparece");
          document.getElementById("container-end").classList.add("visible");
        }, 3000);
      }

      reiniciarTablero();
    }

    function cubrirTarjetas() {
      bloquearTablero = true;

      setTimeout(() => {
        primeraTarjeta.classList.remove("flip");
        segundaTarjeta.classList.remove("flip");

        reiniciarTablero();
      }, 500);
    }

    function reiniciarTablero() {
      [tarjetaGirada, bloquearTablero] = [false, false];
      [primeraTarjeta, segundaTarjeta] = [null, null];
    }

    actualizarContador();
  }

  cards.forEach((card) => card.addEventListener("click", girarTarjeta));
}

startGame();

function closeModal() {
  let closeIcon = document.querySelector(".close");

  closeIcon.addEventListener(
    "click",

    () => {
      setTimeout(() => {
        document.getElementById("showed").classList.remove("aparece");
        document.getElementById("container").classList.remove("visible");
      }, 100);
    }
  );
}

closeModal();
