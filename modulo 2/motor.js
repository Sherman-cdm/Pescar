/**
 * Motor de reserva de turnos - Gestión de Barberías
 * Basado en:
 * - modulo 1/Pseudocodigo barber.txt
 * - modulo 1/Diagrama_de_barberia.drawio
 *
 * Uso por consola:   node "modulo 2/motor.js"
 * Uso como módulo:   const { procesarReserva } = require("./motor.js");
 */

const CONFIG = {
  horaApertura: 10,
  horaCierre: 20,
  cupoInicial: 1,
  limiteBloqueoMinutos: 60,
  cuponPromocional: "PROMO20",
  porcentajeDescuento: 0.2,
  telefonoBarberia: "", // Opcional: ej. "5491112345678" para armar enlace wa.me directo
};

const SERVICIOS = {
  corte: { nombre: "Corte", precio: 14000, duracionMinutos: 45 },
  barba: { nombre: "Barba", precio: 5000, duracionMinutos: 30 },
  ceja: { nombre: "Ceja", precio: 2000, duracionMinutos: 15 },
  global: { nombre: "Global", precio: 40000, duracionMinutos: 120 },
};

/**
 * Valida que la hora esté dentro de la franja (10 a 20 hs) y haya cupo disponible.
 */
function validarHorario(horaTurno, cupoDisponible = CONFIG.cupoInicial) {
  const hora = Number(horaTurno);
  const horaValida =
    Number.isInteger(hora) &&
    hora >= CONFIG.horaApertura &&
    hora <= CONFIG.horaCierre;

  return horaValida && cupoDisponible > 0;
}

/**
 * Suma precio, duración y nombres de los servicios combinables seleccionados.
 * @param {{ corte?: boolean, barba?: boolean, ceja?: boolean, global?: boolean }} seleccion
 */
function calcularServicios(seleccion = {}) {
  let precioBase = 0;
  let duracionMinutos = 0;
  const serviciosElegidos = [];

  for (const [clave, servicio] of Object.entries(SERVICIOS)) {
    if (seleccion[clave]) {
      precioBase += servicio.precio;
      duracionMinutos += servicio.duracionMinutos;
      serviciosElegidos.push(servicio.nombre);
    }
  }

  const siguienteHoraBloqueada = duracionMinutos > CONFIG.limiteBloqueoMinutos;
  const servicioSeleccionado = serviciosElegidos.join(" ");

  return {
    precioBase,
    duracionMinutos,
    servicioSeleccionado,
    serviciosElegidos,
    siguienteHoraBloqueada,
  };
}

/**
 * Aplica el cupón promocional PROMO20 (20% de descuento) luego de calcular precioBase.
 */
function aplicarCupon(precioBase, codigoCupon = "") {
  const cuponNormalizado = String(codigoCupon ?? "").trim().toUpperCase();

  if (cuponNormalizado === CONFIG.cuponPromocional) {
    const descuento = precioBase * CONFIG.porcentajeDescuento;
    return {
      cuponAplicado: true,
      codigoCupon: cuponNormalizado,
      descuento,
      precioFinal: precioBase - descuento,
      mensaje: "Cupón PROMO20 aplicado: 20% de descuento.",
    };
  }

  return {
    cuponAplicado: false,
    codigoCupon: cuponNormalizado,
    descuento: 0,
    precioFinal: precioBase,
    mensaje: "Continuando sin promoción.",
  };
}

/**
 * Procesa el método de pago elegido: [1] Mercado Pago | [2] Efectivo.
 */
function procesarPago(metodoPago, pagoAprobado = false) {
  const opcion = String(metodoPago ?? "").trim();

  if (opcion === "1") {
    const aprobado = Boolean(pagoAprobado);
    return {
      metodoValido: true,
      metodoPago: "Mercado Pago",
      pagoAprobado: aprobado,
      turnoConfirmado: aprobado,
      mensaje: aprobado
        ? "Pago aprobado en Mercado Pago."
        : "Pago rechazado. Reserva no confirmada.",
    };
  }

  if (opcion === "2") {
    return {
      metodoValido: true,
      metodoPago: "Efectivo",
      pagoAprobado: true,
      turnoConfirmado: true,
      mensaje: "Seleccionó pagar en efectivo en el local.",
    };
  }

  return {
    metodoValido: false,
    metodoPago: opcion,
    pagoAprobado: false,
    turnoConfirmado: false,
    mensaje: "Método de pago inválido. Debe elegir [1] Mercado Pago o [2] Efectivo.",
  };
}

/**
 * Genera el mensaje y enlace de confirmación para WhatsApp.
 */
function crearEnlaceWhatsApp({
  nombreCliente,
  servicioSeleccionado,
  fechaTurno,
  horaTurno,
  precioFinal,
  telefonoBarberia = CONFIG.telefonoBarberia,
}) {
  const mensajeWhatsApp =
    `Hola! Soy ${nombreCliente}. Reservé ${servicioSeleccionado} ` +
    `para el ${fechaTurno} a las ${horaTurno}:00 hs. Total: $${precioFinal}`;

  const numeroLimpio = String(telefonoBarberia ?? "").replace(/\D/g, "");
  const enlaceWhatsApp =
    `https://wa.me/${numeroLimpio}?text=${encodeURIComponent(mensajeWhatsApp)}`;

  return { mensajeWhatsApp, enlaceWhatsApp };
}

/**
 * Ejecuta el flujo completo de reserva según el pseudocódigo y el diagrama de flujo.
 */
function procesarReserva(datos) {
  const {
    nombreCliente = "",
    telefonoCliente = "",
    fechaTurno = "",
    horaTurno,
    cupoDisponible = CONFIG.cupoInicial,
    servicios = {},
    codigoCupon = "",
    metodoPago = "1",
    pagoAprobado = false,
  } = datos ?? {};

  const hora = Number(horaTurno);

  // 1. Validación de horario y cupo disponible
  if (!validarHorario(hora, cupoDisponible)) {
    return {
      ok: false,
      turnoConfirmado: false,
      etapa: "horario",
      mensaje: `Horario no disponible. Atención de ${CONFIG.horaApertura} a ${CONFIG.horaCierre} hs.`,
    };
  }

  // 2. Cálculo de servicios combinables, precio base y duración
  const calculo = calcularServicios(servicios);
  const horasBloqueadas = calculo.siguienteHoraBloqueada
    ? [hora, hora + 1]
    : [hora];

  // 3. Validación de al menos un servicio seleccionado
  if (calculo.precioBase <= 0) {
    return {
      ok: false,
      turnoConfirmado: false,
      etapa: "servicios",
      mensaje: "Debe elegir al menos un servicio.",
    };
  }

  // 4. Lectura y validación de cupón promocional
  const promo = aplicarCupon(calculo.precioBase, codigoCupon);

  // 5. Pago: Mercado Pago o Efectivo
  const pago = procesarPago(metodoPago, pagoAprobado);

  if (!pago.metodoValido || !pago.turnoConfirmado) {
    return {
      ok: false,
      turnoConfirmado: false,
      etapa: "pago",
      nombreCliente,
      telefonoCliente,
      fechaTurno,
      horaTurno: hora,
      ...calculo,
      horasBloqueadas,
      codigoCupon: promo.codigoCupon,
      descuento: promo.descuento,
      precioFinal: promo.precioFinal,
      metodoPago: pago.metodoPago,
      pagoAprobado: pago.pagoAprobado,
      mensaje: pago.mensaje,
    };
  }

  // 6. Confirmación, registro simulado y enlace de WhatsApp
  const { mensajeWhatsApp, enlaceWhatsApp } = crearEnlaceWhatsApp({
    nombreCliente,
    servicioSeleccionado: calculo.servicioSeleccionado,
    fechaTurno,
    horaTurno: hora,
    precioFinal: promo.precioFinal,
  });

  return {
    ok: true,
    turnoConfirmado: true,
    etapa: "confirmado",
    nombreCliente,
    telefonoCliente,
    fechaTurno,
    horaTurno: hora,
    cupoDisponible,
    ...calculo,
    horasBloqueadas,
    codigoCupon: promo.codigoCupon,
    cuponAplicado: promo.cuponAplicado,
    descuento: promo.descuento,
    precioFinal: promo.precioFinal,
    metodoPago: pago.metodoPago,
    pagoAprobado: pago.pagoAprobado,
    mensajeWhatsApp,
    enlaceWhatsApp,
    mensaje: `Reserva Confirmada para ${nombreCliente} - Total: $${promo.precioFinal}`,
  };
}

/**
 * Ejecución interactiva por consola (Node.js) siguiendo el flujo de Leer/Escribir.
 */
async function ejecutarConsola() {
  const readline = require("readline");
  const { stdin: input, stdout: output } = require("process");
  const rl = readline.createInterface({ input, output });
  const iter = rl[Symbol.asyncIterator]();
  const preguntar = async (texto) => {
    output.write(texto);
    const { value, done } = await iter.next();
    return done ? "" : String(value ?? "");
  };

  const esSi = (resp) => String(resp ?? "").trim().toUpperCase() === "S";

  try {
    console.log(" RESERVA DE TURNOS - BARBERÍA ");

    const nombreCliente = (await preguntar("Ingrese su nombre y apellido: ")).trim();
    const telefonoCliente = (await preguntar("Ingrese su teléfono: ")).trim();
    const fechaTurno = (await preguntar("Ingrese la fecha del turno: ")).trim();
    const horaTurno = Number(
      (await preguntar(`Ingrese la hora del turno (entre ${CONFIG.horaApertura} y ${CONFIG.horaCierre}): `)).trim()
    );

    if (!validarHorario(horaTurno, CONFIG.cupoInicial)) {
      console.log(`Horario no disponible. Atención de ${CONFIG.horaApertura} a ${CONFIG.horaCierre} hs.`);
      return;
    }

    const servicios = {
      corte: esSi(await preguntar("¿Desea Corte ($14000 - 45 min)? (S/N): ")),
      barba: esSi(await preguntar("¿Desea Barba ($5000 - 30 min)? (S/N): ")),
      ceja: esSi(await preguntar("¿Desea Ceja ($2000 - 15 min)? (S/N): ")),
      global: esSi(await preguntar("¿Desea Global ($40000 - 120 min)? (S/N): ")),
    };

    const calculo = calcularServicios(servicios);

    if (calculo.siguienteHoraBloqueada) {
      console.log(
        `El turno supera los ${CONFIG.limiteBloqueoMinutos} minutos: ` +
          `se bloqueará también el horario de las ${horaTurno + 1}:00 hs.`
      );
    }

    if (calculo.precioBase <= 0) {
      console.log("Debe elegir al menos un servicio.");
      return;
    }

    const codigoCupon = await preguntar(
      "Ingrese código de cupón promocional (o presione Enter para omitir): "
    );
    const promo = aplicarCupon(calculo.precioBase, codigoCupon);
    console.log(promo.mensaje);

    console.log(`Total a abonar: $${promo.precioFinal}`);
    const metodoPago = (
      await preguntar("Seleccione método de pago: [1] Mercado Pago | [2] Efectivo: ")
    ).trim();

    let pagoAprobado = false;
    if (metodoPago === "1") {
      console.log(`Redirigiendo a Mercado Pago por el monto $${promo.precioFinal}...`);
      const respPago = (
        await preguntar("¿Pago aprobado en Mercado Pago? (Verdadero/Falso): ")
      )
        .trim()
        .toLowerCase();
      pagoAprobado = respPago === "verdadero" || respPago === "true" || respPago === "si" || respPago === "s";
    } else if (metodoPago === "2") {
      console.log("Seleccionó pagar en efectivo en el local.");
    }

    const resultado = procesarReserva({
      nombreCliente,
      telefonoCliente,
      fechaTurno,
      horaTurno,
      cupoDisponible: CONFIG.cupoInicial,
      servicios,
      codigoCupon,
      metodoPago,
      pagoAprobado,
    });

    if (!resultado.ok) {
      console.log(resultado.mensaje);
      return;
    }

    console.log("Guardando reserva en base de datos...");
    console.log(resultado.mensaje);
    console.log(`Servicios: ${resultado.servicioSeleccionado} (${resultado.duracionMinutos} min)`);
    console.log(`Método de pago: ${resultado.metodoPago}`);
    console.log("Redirigiendo a WhatsApp con el mensaje:");
    console.log(resultado.mensajeWhatsApp);
    console.log(`Enlace WhatsApp: ${resultado.enlaceWhatsApp}`);
  } finally {
    rl.close();
  }
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    CONFIG,
    SERVICIOS,
    validarHorario,
    calcularServicios,
    aplicarCupon,
    procesarPago,
    crearEnlaceWhatsApp,
    procesarReserva,
  };
}

if (typeof require !== "undefined" && require.main === module) {
  ejecutarConsola();
}
