//Clases
class Modal {
  constructor(imagen, texto) {
    this.imagen = imagen;
    this.texto = texto;
  }
}

//Objetos
const modal1 = new Modal(
  "/img/card1.png",
  "¡Excelente! descubriste la tarjeta 1"
);

const modal2 = new Modal(
  "/img/card2.png",
  "¡Excelente! descubriste la tarjeta 2"
);

const modal3 = new Modal(
  "/img/card3.png",
  "¡Excelente! descubriste la tarjeta 3"
);

const modal4 = new Modal(
  "/img/card4.png",
  "¡Excelente! descubriste la tarjeta 4"
);

const modal5 = new Modal(
  "/img/card5.png",
  "¡Excelente! descubriste la tarjeta 5"
);

const modal6 = new Modal(
  "/img/card6.png",
  "¡Excelente! descubriste la tarjeta 6"
);

const modal7 = new Modal(
  "/img/card7.png",
  "¡Excelente! descubriste la tarjeta 7"
);

const modal8 = new Modal(
  "/img/card8.png",
  "¡Excelente! descubriste la tarjeta 8"
);

const modal9 = new Modal(
  "/img/card9.png",
  "¡Excelente! descubriste la tarjeta 9"
);

const modal10 = new Modal(
  "/img/card10.png",
  "¡Excelente! descubriste la tarjeta 10"
);

const modal11 = new Modal(
  "/img/card11.png",
  "¡Excelente! descubriste la tarjeta 11"
);

const modal12 = new Modal(
  "/img/card12.png",
  "¡Excelente! descubriste la tarjeta 12"
);

/* Instrucciones */

let izquierdo = document.getElementById("izq");
let derecho = document.getElementById("der");

class Instruccion {
  constructor(izq, der) {
    this.izq = izq;
    this.der = der;
  }
}

const inst1 = new Instruccion(
  '<i class="fa-solid fa-xmark" onclick="cerrarModal()"></i>',
  '<i class="fa-solid fa-angle-right" onclick="moverDerecha(inst2)"></i>'
);

const inst2 = new Instruccion(
  '<i class="fa-solid fa-angle-left" onclick="moverIzquierda(inst1)"></i>',
  '<i class="fa-solid fa-angle-right" onclick="moverDerecha(inst3)"></i>'
);

const inst3 = new Instruccion(
  '<i class="fa-solid fa-angle-left" onclick="moverIzquierda(inst2)"></i>',
  '<i class="fa-solid fa-xmark" onclick="cerrarModal()"></i>'
);
