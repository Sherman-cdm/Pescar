// Gestion de Barberias
// Traducción directa de: modulo 1/Pseudocodigo barber.txt

const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});
const lineas = rl[Symbol.asyncIterator]();

async function leer() {
  const { value, done } = await lineas.next();
  return done ? "" : value.trim();
}

async function main() {
  try {
    // Declaracion de variables
    let nombreCliente, telefonoCliente, servicioSeleccionado;
    let fechaTurno, codigoCupon, respuestaServicio, metodoPago, mensajeWhatsApp;
    let horaTurno, precioBase, duracionMinutos, descuento, precioFinal, cupoDisponible;
    let turnoConfirmado, pagoAprobado, siguienteHoraBloqueada;

    // El inicio del usuario
    cupoDisponible = 1;
    turnoConfirmado = false;
    pagoAprobado = false;
    siguienteHoraBloqueada = false;
    precioBase = 0;
    duracionMinutos = 0;
    servicioSeleccionado = "";

    // Datos
    console.log(" RESERVA DE TURNOS - BARBERÍA ");
    console.log("Ingrese su nombre y apellido:");
    nombreCliente = await leer();

    console.log("Ingrese su teléfono:");
    telefonoCliente = await leer();

    console.log("Ingrese la fecha del turno:");
    fechaTurno = await leer();

    console.log("Ingrese la hora del turno (entre 10am y 20pm):");
    horaTurno = Number(await leer());

    // Valida hora y cupo disponible
    // (Se omitió el bloque duplicado marcado como posible error; el descuento PROMO20 se aplica más abajo)
    if (horaTurno >= 10 && horaTurno <= 20 && cupoDisponible > 0) {
      // Selección de Servicios Combinables

      console.log("¿Desea Corte ($14000 - 45 min)? (S/N):");
      respuestaServicio = await leer();
      if (respuestaServicio === "S" || respuestaServicio === "s") {
        precioBase = precioBase + 14000;
        duracionMinutos = duracionMinutos + 45;
        servicioSeleccionado = servicioSeleccionado + "Corte ";
      }

      console.log("¿Desea Barba ($5000 - 30 min)? (S/N):");
      respuestaServicio = await leer();
      if (respuestaServicio === "S" || respuestaServicio === "s") {
        precioBase = precioBase + 5000;
        duracionMinutos = duracionMinutos + 30;
        servicioSeleccionado = servicioSeleccionado + "Barba ";
      }

      console.log("¿Desea Ceja ($2000 - 15 min)? (S/N):");
      respuestaServicio = await leer();
      if (respuestaServicio === "S" || respuestaServicio === "s") {
        precioBase = precioBase + 2000;
        duracionMinutos = duracionMinutos + 15;
        servicioSeleccionado = servicioSeleccionado + "Ceja ";
      }

      console.log("¿Desea Global ($40000 - 120 min)? (S/N):");
      respuestaServicio = await leer();
      if (respuestaServicio === "S" || respuestaServicio === "s") {
        precioBase = precioBase + 40000;
        duracionMinutos = duracionMinutos + 120;
        servicioSeleccionado = servicioSeleccionado + "Global ";
      }

      // Cálculo de Tiempo y Bloqueo de Siguiente Hora
      if (duracionMinutos > 60) {
        siguienteHoraBloqueada = true;
        console.log(
          `El turno supera los 60 minutos: se bloqueará también el horario de las ${horaTurno + 1}:00 hs.`
        );
      }

      // Validación de Servicio Seleccionado
      if (precioBase > 0) {
        // Lectura y Validación de Cupón
        console.log("Ingrese código de cupón promocional (o presione Enter para omitir):");
        codigoCupon = await leer();

        if (codigoCupon === "PROMO20") {
          descuento = precioBase * 0.2;
          precioFinal = precioBase - descuento;
          console.log("Cupón PROMO20 aplicado: 20% de descuento.");
        } else {
          descuento = 0;
          precioFinal = precioBase;
          console.log("Continuando sin promoción.");
        }

        // Elección de Método de Pago: Mercado Pago o Efectivo
        console.log("Total a abonar:", precioFinal);
        console.log("Seleccione método de pago: [1] Mercado Pago | [2] Efectivo");
        metodoPago = await leer();

        if (metodoPago === "1") {
          // Redirección y validación en Mercado Pago
          console.log("Redirigiendo a Mercado Pago por el monto", precioFinal, "...");
          console.log("Pago aprobado en Mercado Pago? (Verdadero/Falso):");
          const respuestaPago = (await leer()).toLowerCase();
          pagoAprobado = respuestaPago === "verdadero" || respuestaPago === "true";

          if (pagoAprobado === true) {
            turnoConfirmado = true;
          } else {
            console.log("Pago rechazado. Reserva no confirmada.");
          }
        } else {
          // Pago en efectivo en el local
          console.log("Seleccionó pagar en efectivo en el local.");
          turnoConfirmado = true;
        }

        // Confirmación, Registro y Redirección a WhatsApp
        if (turnoConfirmado === true) {
          mensajeWhatsApp =
            "Hola! Soy " +
            nombreCliente +
            ". Reservé " +
            servicioSeleccionado +
            "para el " +
            fechaTurno +
            " a las " +
            horaTurno +
            ":00 hs. Total:" +
            precioFinal;

          console.log("Guardando reserva en base de datos...");
          console.log("Reserva Confirmada para", nombreCliente, "- Total:", precioFinal);
          console.log("Servicios:", servicioSeleccionado, "(", duracionMinutos, "min)");
          console.log("Redirigiendo a WhatsApp con el mensaje:");
          console.log(mensajeWhatsApp);
        }
      } else {
        console.log("Debe elegir al menos un servicio.");
      }
    } else {
      console.log("Horario no disponible. Atención de 10am a 20pm hs.");
    }
  } finally {
    rl.close();
  }
}

main();
