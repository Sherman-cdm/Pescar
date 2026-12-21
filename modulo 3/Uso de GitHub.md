# Uso de GitHub

Esta guía explica, paso a paso y desde cero, cómo subir un proyecto desde tu computadora a **GitHub** usando **Git**.

## ¿Qué es Git y qué es GitHub?

- **Git** es una herramienta que se instala en tu computadora y guarda el historial de cambios de tus archivos (como si sacara "fotos" del proyecto en distintos momentos).
- **GitHub** es una página web donde podés guardar y compartir ese proyecto en internet, dentro de un **repositorio** (una carpeta online del proyecto).

---

## Los 7 comandos básicos para subir un proyecto

Abrí una terminal (PowerShell, Git Bash o la terminal de VS Code) **dentro de la carpeta de tu proyecto** y seguí estos pasos en orden:

### 1. `git init`
Activa Git dentro de esa carpeta para que empiece a seguir los cambios de tus archivos.

```bash
git init
```

- Se hace **una sola vez** por proyecto.
- Crea una carpeta oculta llamada `.git` (no la borres, ahí se guarda todo el historial).

---

### 2. `git status`
Muestra el estado actual de tu carpeta: qué archivos son nuevos, cuáles modificaste y cuáles están listos para guardarse.

```bash
git status
```

- No modifica nada, solo informa.
- Usalo seguido para ver qué estás por subir y evitar subir archivos por error.

---

### 3. `git add .`
Prepara los archivos que querés guardar en la próxima "foto" (commit). Imaginalo como **poner los archivos dentro de una caja** antes de cerrarla.

```bash
git add .
```

- El punto (`.`) significa **todos los archivos y carpetas** de la carpeta actual.
- Si querés preparar solo un archivo puntual, escribí su nombre en lugar del punto:
  ```bash
  git add index.html
  ```

---

### 4. `git commit -m "Mensaje descriptivo"`
Cierra esa caja y guarda una versión permanente en el historial de Git, con un mensaje corto que explique qué hiciste.

```bash
git commit -m "Primera carga del proyecto"
```

- El `-m` significa "mensaje".
- Escribí mensajes claros (por ejemplo: `"Agregar pantalla de inicio"` o `"Corregir cálculo de precios"`), así después sabés qué cambió en cada paso.

---

### 5. `git branch -M main`
Le pone el nombre `main` a la rama principal de tu proyecto. Una **rama** es simplemente la línea principal donde se van guardando tus cambios.

```bash
git branch -M main
```

- GitHub usa `main` como nombre estándar, así que este paso evita diferencias de nombres al subir por primera vez.

---

### 6. `git remote add origin URL_DEL_REPOSITORIO`
Conecta tu carpeta de la computadora con el repositorio vacío que creaste en GitHub.

```bash
git remote add origin https://github.com/TU_USUARIO/TU_REPOSITORIO.git
```

- `origin` es simplemente el apodo que se le da a esa dirección en GitHub.
- Por ejemplo, para este repositorio sería: `https://github.com/Sherman-cdm/Pescar.git`.
- Se hace **una sola vez** por proyecto.

---

### 7. `git push -u origin main`
Sube tus commits (las versiones que guardaste) desde tu computadora hasta GitHub.

```bash
git push -u origin main
```

- La primera vez se agrega `-u origin main` para dejar enlazada tu rama local `main` con la de GitHub.
- Si recargás la página del repositorio en GitHub, ya vas a ver tus carpetas y archivos publicados.

---

## Resumen rápido

### Primera vez que subís el proyecto
```bash
git init
git status
git add .
git commit -m "Primera carga del proyecto"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/TU_REPOSITORIO.git
git push -u origin main
```

### Cuando hacés cambios después
No hace falta repetir `git init`, `git branch` ni `git remote add`. Solo repetís estos tres pasos (y `git status` si querés revisar antes):

```bash
git status
git add .
git commit -m "Explicación corta del cambio"
git push
```

> **Tip para la primera vez en una PC nueva:** antes del primer `git commit`, Git te va a pedir configurar tu nombre y correo (se hace una sola vez por computadora):
> ```bash
> git config --global user.name "Tu Nombre"
> git config --global user.email "tu-correo@ejemplo.com"
> ```
