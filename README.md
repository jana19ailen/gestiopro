# GestioPro

App de gestión para un taller de papelería e impresión: costos de tinta y papel, productos, presupuestos, pedidos, cobros, clientes, calendario y mermas.
Funciona sin cuenta (los datos quedan en el navegador) o con tu cuenta de Google (los datos quedan en la nube, en tu propio proyecto de Firebase, y se ven igual en el celu y en la compu).

**Este repositorio es el sitio publicado**: los archivos de la raíz son la app ya compilada y GitHub Pages los sirve tal cual.
El código fuente se entrega aparte (`gestio-pro-v2.zip`).

---

## 1. Publicar la app en GitHub Pages (una sola vez)

1. En GitHub: **New repository** → nombre `gestiopro` (o el que quieras) → **Public** → **Create repository**.
2. En el repositorio nuevo: **Add file → Upload files** → arrastrá los 13 archivos de `gestiopro-para-github.zip` (no hay carpetas: todo el programa está dentro de `index.html`) → abajo, **Commit changes**.
3. **Settings** (del repositorio) → menú izquierdo **Pages** → en *Build and deployment*: Source = **Deploy from a branch** → Branch = **main**, carpeta **/ (root)** → **Save**.
4. Esperá un minuto y recargá esa misma pantalla: arriba aparece la dirección, con esta forma: `https://TU-USUARIO.github.io/gestiopro/`.
5. Abrí esa dirección en el celu y en la compu. Para instalarla como app: tocá **Instalar la app** (Android / Chrome) o, en iPhone, Safari → Compartir → **Agregar a inicio**.

### Actualizar la app a una versión nueva
Volvé a **Add file → Upload files** y arrastrá los archivos nuevos: los que se llaman igual se reemplazan. Como los nombres de los archivos no cambian entre versiones, no quedan archivos viejos sueltos. En un minuto la app avisa "Hay una versión nueva" en los dispositivos.

---

## 2. Conectar tu cuenta de Google (para que todo se guarde en la nube)

Todo se hace desde la app misma: **Ajustes → Cuenta, nube e instalación**. Ahí están los 5 pasos con los textos para copiar. En resumen:

1. **Crear el proyecto en Firebase**: `console.firebase.google.com` → Crear un proyecto → nombre `gestiopro` → Crear.
2. **Registrar la app web y pegar la configuración**: ícono `</>` → Registrar app → copiar el bloque `const firebaseConfig = {...}` → pegarlo en la app → **Conectar mi cuenta**.
3. **Activar Google**: Authentication → Comenzar → Sign-in method → Google → Habilitar → Guardar.
4. **Autorizar la dirección de la app**: Authentication → Settings → Authorized domains → Add domain → `TU-USUARIO.github.io`.
5. **Crear la base y publicar las reglas**: Firestore Database → Crear base de datos → modo producción → pestaña Reglas → pegar las reglas que muestra la app (también están en `firestore.rules` dentro del código fuente) → Publicar.

Al entrar por primera vez con la cuenta, la app ofrece subir lo que ya tenías cargado sin cuenta.
El plan gratuito de Firebase (Spark) alcanza de sobra y no pide tarjeta.

---

## 3. Para programar (opcional)

El código está en `gestio-pro-v2.zip`. Requiere Node.js 20 o más nuevo.

```
npm install
npm run dev      # abre en http://localhost:3000
npm run lint     # chequea los tipos (TypeScript)
npm run build    # genera la carpeta dist/ (lo que se sube a GitHub)
```

Hecho con React 19, TypeScript, Tailwind v4, Vite y Firebase (Auth con Google + Firestore). `CAMBIOS.md` tiene el historial de cambios.
