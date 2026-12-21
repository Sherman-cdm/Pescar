# Entregables del Módulo 4

## 1. Ingeniería de Prompts Aplicada

Texto literal del Prompt de Contexto Total (PCT) utilizado:

```text
Actúa como un Ingeniero de Software experto en JavaScript y automatización de negocios.
Necesito que escribas el código de lógica principal para mi archivo app.js correspondiente a mi proyecto: [NOMBRE DE TU PROYECTO / RUBRO].

Contexto de Datos de Entrada:
- Declara una constante para el nombre comercial de la empresa.
- Declara variables mutables con let para simular una reserva en caja: cliente, servicioElegido, dineroIngresado, etc.
- Declara las constantes de precios fijos de los servicios que ofrece el negocio.

Reglas Lógicas de Negocio (Algoritmo):
- Modela la evaluación condicional mediante if / else if / else para verificar qué servicio seleccionó el cliente.
- Realiza la comparación financiera para verificar si el dinero ingresado cubre el costo del servicio.
- Si el dinero cubre el costo, calcula el vuelto y muestra un mensaje de confirmación en consola.
- Si no cubre, muestra una alerta indicando cuánto dinero falta.
- Si el servicio no existe, muestra un mensaje de error en el bloque else final.

Restricciones Técnicas:
- Devuélveme el código JavaScript puro, estructurado, bajo convención camelCase, con comentarios explicativos cortos y sin funciones avanzadas no vistas en los fundamentos.
```

---

## 2. Código Fuente del Motor Lógico (`app.js`)

Archivo en este módulo: [`app.js`](./app.js)

```javascript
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
```

### Validación ejecutada (`node`)
- `Corte` con `$20000`: reserva confirmada, vuelto `$6000`.
- `Barba` con `$3500`: alerta de dinero insuficiente, faltan `$1500`.
- `Tintura`: error indicando que el servicio no existe.

---

## 3. Parágrafo de Auditoría Técnica Humana

> **Borrador sugerido** (adaptalo con tus propias palabras antes de entregar y verificá que en tu documento final ocupe exactamente 3 renglones según la fuente y los márgenes):

El if / else valida que el servicio exista y asigna su precio fijo para evitar errores.  
Luego compara el pago con el costo: si alcanza da el vuelto y si no avisa cuánto falta.  
Así protege la caja de la barbería, evitando cobrar de menos o confirmar turnos impagos.
