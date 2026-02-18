const intro = document.querySelector(".logo-container");

let instruccionesBtn = document.querySelector("#instrucciones-btn");
let contenedorModal = document.querySelector(".inst-cont");
let instruccionesModal = document.querySelector(".inst-box");
let closeInstrucciones = document.querySelector(".close-instrucciones");
let izqBtn = document.getElementById("izq");
let derBtn = document.getElementById("der");

instruccionesBtn.addEventListener("click", abrirModal);

function abrirModal() {
  contenedorModal.style.visibility = "visible";
  contenedorModal.style.opacity = "1";
  instruccionesModal.style.transform = "scale(1)";
  izqBtn.innerHTML = inst1.izq;
  derBtn.innerHTML = inst1.der;
}

function cerrarModal() {
  contenedorModal.style.visibility = "hidden";
  contenedorModal.style.opacity = "0";
  instruccionesModal.style.transform = "scale(0)";
  izqBtn.innerHTML = inst1.izq;
  derBtn.innerHTML = inst1.der;
}

function moverIzquierda(inst) {
  instruccionesModal.style.transform = "translateX(-100rem)";
  instruccionesModal.style.opacity = "0";
  setTimeout(() => {
    instruccionesModal.style.transform = "translateX(200rem)";
  }, 350);
  setTimeout(() => {
    instruccionesModal.style.transform = "translateX(0)";
    instruccionesModal.style.opacity = "1";
    izqBtn.innerHTML = inst.izq;
    derBtn.innerHTML = inst.der;
  }, 700);

  console.log("a la instruccion anterior");
}

function moverDerecha(inst) {
  instruccionesModal.style.transform = "translateX(100rem)";
  instruccionesModal.style.opacity = "0";
  setTimeout(() => {
    instruccionesModal.style.transform = "translateX(-200rem)";
  }, 350);
  setTimeout(() => {
    instruccionesModal.style.transform = "translateX(0)";
    instruccionesModal.style.opacity = "1";
    izqBtn.innerHTML = inst.izq;
    derBtn.innerHTML = inst.der;
  }, 700);

  console.log("a la siguiente instruccion");
}
