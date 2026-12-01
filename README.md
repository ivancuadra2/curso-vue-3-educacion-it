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

## Herramientas recomendadas

- [VS Code](https://code.visualstudio.com/) + [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar)
- [Vue.js devtools](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)
