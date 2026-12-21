// Lógica principal de caja y reservas - Proyecto Barbería

// Nombre comercial de la empresa
const nombreBarberia = "Barbería Studio";

// Precios fijos de los servicios (mismos valores que en modulo 1 y modulo 2)
const precioCorte = 14000;
const precioBarba = 5000;
const precioCeja = 2000;
const precioGlobal = 40000;

// Datos mutables para simular una reserva en caja
let cliente = "Juan Perez";
let servicioElegido = "Corte"; // Opciones válidas: "Corte", "Barba", "Ceja", "Global"
let dineroIngresado = 20000;

// Variables auxiliares para el cálculo
let costoServicio = 0;
let vuelto = 0;
let dineroFaltante = 0;
let servicioValido = true;

console.log("=== " + nombreBarberia + " - Caja de Reservas ===");

// Evaluación del servicio seleccionado por el cliente
if (servicioElegido === "Corte") {
  costoServicio = precioCorte;
} else if (servicioElegido === "Barba") {
  costoServicio = precioBarba;
} else if (servicioElegido === "Ceja") {
  costoServicio = precioCeja;
} else if (servicioElegido === "Global") {
  costoServicio = precioGlobal;
} else {
  servicioValido = false;
  console.log("Error: el servicio '" + servicioElegido + "' no existe.");
}

// Comparación financiera si el servicio es válido
if (servicioValido === true) {
  if (dineroIngresado >= costoServicio) {
    vuelto = dineroIngresado - costoServicio;
    console.log("Reserva confirmada para " + cliente + ".");
    console.log("Servicio elegido: " + servicioElegido);
    console.log("Costo: $" + costoServicio);
    console.log("Dinero ingresado: $" + dineroIngresado);
    console.log("Vuelto: $" + vuelto);
  } else {
    dineroFaltante = costoServicio - dineroIngresado;
    console.log("Alerta: dinero insuficiente para " + servicioElegido + ".");
    console.log("Costo: $" + costoServicio);
    console.log("Dinero ingresado: $" + dineroIngresado);
    console.log("Faltan: $" + dineroFaltante);
  }
}
