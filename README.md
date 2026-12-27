# Tus Recetas

Aplicación web para descubrir recetas de todo el mundo, guardar las favoritas y crear las propias. Proyecto final de la Diplomatura en Frontend.

## Funcionalidades

- Catálogo de recetas de [TheMealDB](https://www.themealdb.com/) con búsqueda, categorías y paginación.
- Detalle de cada receta con ingredientes e instrucciones.
- **Mis recetas** con operaciones CRUD completas: crear, ver, editar y eliminar, con imagen y listas editables.
- Guardado de recetas del catálogo en la colección personal.
- Autenticación de demostración: registro, ingreso y cierre de sesión, con recetas separadas por cuenta.
- Formulario de contacto con validación, confirmación de envío y manejo de errores, mediante [FormSubmit](https://formsubmit.co/).
- Diseño responsive desde 320px, con navegación inferior en móviles.
- Transiciones entre páginas con la View Transitions API.
- Página 404.

## Tecnologías

- [React](https://react.dev/) 19
- [Vite](https://vite.dev/)
- [React Router](https://reactrouter.com/)
- CSS Modules
- ESLint

## Instalación

Requiere [Node.js](https://nodejs.org/) 20.19 o superior.

```bash
git clone https://github.com/NicolasCorera/Tus-Recetas.git
cd Tus-Recetas
npm install
npm run dev
```

La aplicación queda disponible en `http://localhost:5173`.

## Scripts

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Inicia el servidor de desarrollo. |
| `npm run build` | Genera la versión de producción en `dist/`. |
| `npm run preview` | Sirve la versión de producción. |
| `npm run lint` | Analiza el código con ESLint. |

## Rutas

| Ruta | Página | Requiere sesión |
| --- | --- | --- |
| `/` | Inicio | No |
| `/recetas` | Catálogo | No |
| `/recetas/:id` | Detalle de receta | No |
| `/mis-recetas` | Mis recetas | Sí |
| `/mis-recetas/nueva` | Nueva receta | Sí |
| `/mis-recetas/:id` | Detalle de receta propia | Sí |
| `/mis-recetas/:id/editar` | Editar receta | Sí |
| `/contacto` | Contacto | No |
| `/ingresar` | Ingresar | No |
| `/registro` | Crear cuenta | No |

## Estructura

```
src/
  assets/       Imágenes
  components/   Componentes reutilizables y sus CSS Modules
  hooks/        Hooks propios
  pages/        Páginas
  routes/       Definición de rutas
  services/     API, envío de contacto y localStorage
  styles/       Estilos globales
  utils/        Funciones auxiliares
```

## Persistencia y autenticación

El proyecto es solo frontend: no tiene backend ni base de datos. Las cuentas, la sesión y las recetas se guardan en el `localStorage` del navegador.

La autenticación es una demostración y **no es segura para producción**. No uses contraseñas reales.

## Contacto

El formulario envía los mensajes a través de FormSubmit. El primer envío dispara un correo de activación a la casilla de destino, que debe confirmarse para empezar a recibir mensajes. La dirección se configura en `src/services/contactApi.js`.

## Autor

[Nicolás Corera](https://github.com/NicolasCorera)

## Licencia

Todos los derechos reservados. Ver [LICENSE.md](LICENSE.md).
