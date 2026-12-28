# Curso Vue 3 · Educación IT

Proyecto del curso hecho con Vue 3 + Vite.

## Cómo levantar el proyecto

```sh
npm install
npm run dev
```

En la app hay un menú arriba para cambiar entre lo visto en **Clase** y cada **Ejercicio**.

---

## 🔀 Cómo trabajar los ejercicios (cada uno en su rama)

1. Cloná el repositorio (una sola vez):
   ```sh
   git clone https://github.com/ivancuadra2/curso-vue-3-educacion-it.git
   cd curso-vue-3-educacion-it
   npm install
   ```
2. Traé lo último de `main` y creá **tu rama** con tu nombre:
   ```sh
   git checkout main
   git pull
   git checkout -b ejercicios/nombre-apellido
   ```
3. Resolvé los ejercicios. Cada archivo tiene comentarios `TODO` numerados que te guían.
4. Guardá y subí tus cambios:
   ```sh
   git add .
   git commit -m "Ejercicio 1 resuelto"
   git push -u origin ejercicios/nombre-apellido
   ```
5. (Opcional) Abrí un Pull Request en GitHub para que lo revisemos.

> ⚠️ No trabajes directamente sobre `main`.

---

## 📝 Ejercicio 1 · Listado de alumnos

**Temas:** `v-for`, `:key`, `v-if` / `v-else`, `v-model`, `:class`

**Archivo:** `src/ejercicios/ejercicio1/ListaAlumnos.vue`

Tenemos un array de alumnos con `nombre`, `nota` y `presente`. Hay que mostrarlos en pantalla y poder filtrarlos.

### Consigna
1. Conectá el `<select>` a la variable `filtro` con `v-model`.
2. Recorré los alumnos con `v-for` (usando `:key`) y mostrá nombre y nota.
3. Mostrá **"Aprobado"** (nota ≥ 6) o **"Desaprobado"** con `v-if` / `v-else`, y aplicá la clase `aprobado` o `desaprobado`.
4. Si el alumno está ausente, mostrá la etiqueta **"Ausente"**.
5. Agregá un botón **Eliminar** por alumno.
6. Completá `alumnosFiltrados()` para que el filtro funcione (todos / aprobados / desaprobados / ausentes).
7. Si el filtro no devuelve alumnos, mostrá **"No hay alumnos para mostrar"**.
8. Mostrá el resumen **"Aprobados: X de Y"**.

**Bonus:** formulario para agregar alumnos, checkbox de presente/ausente, usar `computed`.

---

## 🛒 Ejercicio 2 · Tienda online

**Temas:** comunicación padre ↔ hijo, `props`, `emits`, `v-for`, `v-if`

**Archivos:** `src/ejercicios/ejercicio2/`

| Componente | Rol |
|---|---|
| `TiendaOnline.vue` | **Padre.** Tiene los productos y el carrito. |
| `ProductoItem.vue` | **Hijo.** Recibe un producto por *prop* y avisa con un *emit* cuando se agrega. |
| `CarritoResumen.vue` | **Hijo.** Recibe el carrito por *prop* y avisa con un *emit* cuando se quita un item. |

```
TiendaOnline
 ├── ProductoItem  (props: producto)  ──emit('agregar', producto)──▶ padre
 └── CarritoResumen (props: items)     ──emit('quitar', id)────────▶ padre
```

### Consigna
1. **ProductoItem:** declarar la prop `producto` y el evento `agregar`. Mostrar nombre, precio y stock. Si el stock es 0 mostrar "Sin stock", deshabilitar el botón y aplicar la clase `agotado`.
2. **TiendaOnline:** recorrer los productos con `v-for` renderizando un `<ProductoItem>` por cada uno, pasando la prop y escuchando `@agregar`.
3. **TiendaOnline:** completar `agregarAlCarrito` (si ya existe suma cantidad, si no lo agrega) y descontar stock.
4. **CarritoResumen:** declarar la prop `items` y el evento `quitar`. Listar los items con su subtotal, mostrar el total y "El carrito está vacío" cuando corresponda.
5. **TiendaOnline:** completar `quitarDelCarrito` y devolver el stock.

> 💡 Regla de oro: **los hijos nunca modifican la prop**. Avisan al padre con `emit` y el padre cambia los datos.

---

## 📇 Ejercicio 3 · Agenda de contactos

**Temas:** `slots` (por defecto, con nombre y contenido de respaldo), `props`, `emits` con datos, `v-for`, `v-model`

**Archivos:** `src/ejercicios/ejercicio3/`

| Componente | Rol |
|---|---|
| `TarjetaBase.vue` | Tarjeta **genérica y reutilizable**. Recibe `titulo` y `destacada`, emite `cerrar` y expone slots. |
| `FormularioContacto.vue` | Formulario que emite `crear` con el contacto nuevo. |
| `AgendaContactos.vue` | **Padre.** Tiene la lista de contactos y usa los otros dos componentes. |

### Consigna
1. **TarjetaBase:**
   - Props: `titulo` (String, requerida) y `destacada` (Boolean, default `false`).
   - Emitir `cerrar` al tocar la ✕.
   - Un `<slot>` por defecto en el cuerpo, con el texto de respaldo "Sin contenido".
   - Un slot con nombre `acciones` en el pie.
   - Aplicar la clase `destacada` cuando corresponda.
2. **FormularioContacto:** conectar los inputs con `v-model`, y al enviar emitir `crear` con una copia del contacto y limpiar el formulario (no emitir si el nombre está vacío).
3. **AgendaContactos:**
   - Escuchar `@crear` y agregar el contacto con un id nuevo.
   - Recorrer los contactos con `v-for` usando `<TarjetaBase>`.
   - En el slot por defecto mostrar teléfono y email ("Sin email" si no tiene).
   - En `<template #acciones>` un botón para marcar/desmarcar favorito.
   - `@cerrar` elimina el contacto.
   - Mostrar la cantidad de favoritos y "La agenda está vacía" si no hay contactos.

**Bonus:** buscador por nombre, ordenar favoritos primero, reutilizar `TarjetaBase` para otra cosa.

---

## 🧭 Ejercicio 4 · Navegación con Vue Router

**Temas:** `createRouter`, `RouterLink`, `RouterView`, rutas dinámicas (`:id`), `useRoute`, `useRouter`, página 404

**Archivos a crear:** `src/router/index.js`, `src/views/ClaseView.vue` y en `src/ejercicios/ejercicio4/`: `cursos.js`, `CursosLista.vue`, `CursoDetalle.vue`, `NoEncontrado.vue`

Hoy el menú de arriba cambia de vista con un `ref` y muchos `v-if`. La idea es reemplazarlo por **rutas de verdad** (con URL propia, botón "atrás" del navegador, etc.) y sumar un mini catálogo de cursos con página de detalle.

```
/                       → ClaseView
/ejercicio1             → ListaAlumnos
/ejercicio2             → TiendaOnline
/ejercicio3             → AgendaContactos
/cursos                 → CursosLista
/cursos/:id             → CursoDetalle
/cualquier-otra-cosa    → NoEncontrado (404)
```

### Consigna
0. Instalá el router:
   ```sh
   npm install vue-router@4
   ```
1. **ClaseView.vue:** mové a este componente lo que hoy se muestra en "Clase" (`TarjetaSupermercado` y `TodoList`).
2. **router/index.js:** creá el router con `createRouter` y `createWebHistory`, y definí las rutas `/`, `/ejercicio1`, `/ejercicio2` y `/ejercicio3` apuntando a los componentes que ya existen.
3. **main.js:** registrá el router con `app.use(router)` antes del `mount`.
4. **App.vue:**
   - Reemplazá los `<button>` del menú por `<RouterLink>` (sumá uno para **Cursos**).
   - Reemplazá todo el bloque de `v-if` / `v-else-if` por un `<RouterView />`.
   - Borrá el `ref` `vista`, que ya no hace falta.
   - Hacé que el link de la página actual se vea resaltado (pista: la clase `router-link-exact-active` o la opción `linkActiveClass` del router).
5. **cursos.js:** exportá un array con al menos 4 cursos:
   ```js
   export const cursos = [
     { id: 1, nombre: 'Vue 3 desde cero', docente: 'Ana', horas: 24 },
     // ...
   ]
   ```
6. **CursosLista.vue** (ruta `/cursos`): listá los cursos con `v-for`, y que cada nombre sea un `<RouterLink>` a `/cursos/:id`.
7. **CursoDetalle.vue** (ruta `/cursos/:id`):
   - Leé el `id` de la URL con `useRoute()` (ojo: llega como **string**).
   - Buscá el curso y mostrá nombre, docente y horas.
   - Si no existe, mostrá **"Curso no encontrado"**.
   - Agregá un botón **Volver** que use `useRouter()` para ir a `/cursos`.
8. **NoEncontrado.vue:** agregá al final una ruta *catch-all* `/:pathMatch(.*)*` que muestre **"Página no encontrada"** y un link al inicio.

> 💡 Probá escribir a mano en la barra del navegador `/cursos/2`, `/cursos/99` y `/cualquiercosa` para verificar que todo funcione.

**Bonus:**
- Darle `name` a las rutas y navegar por nombre: `:to="{ name: 'curso', params: { id: curso.id } }"`.
- Usar `props: true` en la ruta de detalle para recibir el `id` como prop en lugar de usar `useRoute()`.
- Cargar las vistas con *lazy loading*: `component: () => import('...')`.
- Un buscador en `/cursos` que guarde el texto en la URL como query (`/cursos?buscar=vue`).

---

## 🛍️ Ejercicio 6 · Carrito en la barra superior

**Temas:** Pinia (`defineStore`, `storeToRefs`), `ref`, `computed`, `reduce`, `v-if` / `v-else`, `v-for`, `@click`

**Archivos:**

| Archivo | Rol |
|---|---|
| `src/stores/tienda.js` | **Store.** Tiene el carrito y las funciones que lo modifican. |
| `src/layouts/CarritoMenu.vue` | Ícono de la barra superior y panel con el resumen. Tiene los `TODO`. |

La barra superior ya tiene el ícono del carrito, pero es una maqueta: el panel está siempre abierto y muestra datos fijos. Hay que hacerlo funcionar para que, al agregar productos en la **Tienda**, el resumen se actualice solo.

```
TarjetaProductoMockApi ──agregarAlCarrito(producto)──▶ store tienda ──carrito──▶ CarritoMenu
```

### Consigna
1. **Abrir y cerrar:** el panel empieza cerrado y se abre o se cierra al tocar el ícono.
2. **Store:** completá `agregarAlCarrito` para que cada item tenga `cantidad`. Si el producto ya está en el carrito, sumale 1; si no, agregalo con cantidad 1.
3. **Conectar:** traé el carrito desde el store en `CarritoMenu`.
4. **Calcular:** obtené la cantidad total de productos y el precio total.
5. **Contador:** mostrá la cantidad total sobre el ícono. Si el carrito está vacío, el contador no se ve.
6. **Carrito vacío:** mostrá "El carrito está vacío" cuando no haya productos; si hay, mostrá la lista y el total.
7. **Lista:** por cada producto mostrá nombre, cantidad y subtotal (precio × cantidad).
8. **Total:** mostrá el precio total del carrito.

### Para comprobar que funciona
En la Tienda, agregá dos veces un producto y una vez otro:
- El contador muestra **3**.
- La lista tiene **2** renglones, y el primero dice **x 2**.
- El total es la suma de los subtotales.
- Si vas a otra sección desde el menú, el carrito se mantiene.

> 💡 La API manda el precio como **texto** (`"991.00"`). Convertilo con `Number()` antes de sumar.

> 🤔 Para pensar: ¿por qué el carrito está en el store y no llega por `props`? ¿Y la variable que abre y cierra el panel, dónde conviene que esté?

**Bonus:**
- Botón **Quitar** en cada producto: resta 1 a la cantidad y, si llega a 0, lo saca del carrito.
- Botón **Vaciar carrito**.
- Cerrar el panel con la tecla Escape (`@keydown.esc`).
- Guardar el carrito en `localStorage` para no perderlo al recargar la página.

---

## Herramientas recomendadas

- [VS Code](https://code.visualstudio.com/) + [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar)
- [Vue.js devtools](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)
