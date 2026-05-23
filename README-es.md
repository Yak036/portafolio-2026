# Portfolio 2025

Portafolio personal hecho con **Vue 3**, **TypeScript** y **Vite**. La experiencia combina una SPA con secciones de home/proyectos, animaciones con **GSAP** y **Lenis**, escenas 3D con **three.js**, shaders GLSL y audio con **Howler**.

## Requisitos

- **Node.js 22.x** recomendado. El proyecto esta configurado en Trunk con `node@22.16.0` y fue compilado correctamente con `node v22.22.0`.
- **npm 10.8.3 o superior** recomendado. Con `npm 10.8.2` la instalacion funciona, pero `vite-plugin-glsl` muestra una advertencia de engine.
- Acceso a una terminal desde la raiz del proyecto.

## Instalacion

Desde la raiz del repositorio:

```sh
npm ci
```

Usa `npm ci` porque el proyecto tiene `package-lock.json`; asi se instalan exactamente las versiones bloqueadas.

Opcionalmente, crea tu archivo de entorno local:

```sh
cp .env.example .env
```

Variable disponible:

```env
VITE_SHOW_ATTRIBUTION=true
```

Si defines `VITE_SHOW_ATTRIBUTION=false`, se oculta la atribucion del footer. Mantener la atribucion es importante si usas este proyecto como base, segun la licencia y el README original.

## Desarrollo Local

```sh
npm run dev
```

Vite levanta el servidor en el puerto **3000**. La configuracion usa `strictPort: true`, asi que si el puerto esta ocupado el servidor fallara en vez de elegir otro puerto.

Abre:

```txt
http://localhost:3000
```

## Compilar Para Produccion

```sh
npm run build
```

Este comando ejecuta dos pasos:

```txt
npm run build
        |
        +-- vue-tsc -b     -> valida TypeScript y Vue
        |
        +-- vite build     -> empaqueta la app en dist/
```

La salida final queda en:

```txt
dist/
```

La compilacion verificada genero correctamente `dist/index.html`, assets estaticos y chunks JavaScript/CSS.

## Previsualizar El Build

Despues de compilar:

```sh
npm run preview
```

Esto sirve localmente el contenido generado en `dist/`. Si necesitas verlo desde otro dispositivo en la red:

```sh
npm run preview -- --host 0.0.0.0
```

## Scripts Disponibles

| Comando             | Uso                                                     |
| ------------------- | ------------------------------------------------------- |
| `npm run dev`       | Servidor de desarrollo con Vite en puerto `3000`.       |
| `npm run build`     | Typecheck con `vue-tsc` y build de produccion con Vite. |
| `npm run preview`   | Sirve localmente el build generado en `dist/`.          |
| `npm run typecheck` | Ejecuta solo la validacion de tipos.                    |

## Flujo General De La App

```txt
index.html
  |
  v
src/main.ts
  |
  +-- registra GSAP ScrollTrigger
  +-- monta Vue en #app
        |
        v
      App.vue
        |
        +-- Header / Cursor
        +-- Home
        |    |
        |    +-- canvas three.js
        |    +-- About / Projects / Contact / Footer
        |
        +-- ProjectBackground
        +-- Project overlay
             |
             +-- carga contenido desde src/content/projects/{es,en}
```

## Estructura Importante

```txt
src/
  assets/              fuentes, estilos, modelos, texturas, audio y videos
  animations/          transiciones y animaciones GSAP
  components/          componentes Vue compartidos
  composables/         estado y utilidades reactivas
  content/             proyectos, redes sociales y datos editables
  features/
    home/              secciones del home
    projects/          vista y componentes de proyectos
    sounds/            integracion de Howler y sprites de audio
  i18n/                mensajes, locale y helpers de traduccion
  three/               escena WebGL, objetos 3D, shaders y renderer
```

Archivos clave:

- `vite.config.ts`: configura Vue, GLSL, SCSS global, assets y salida de build.
- `tsconfig.app.json`: typecheck estricto para `src`.
- `src/sources.ts`: declara modelos `.glb` y texturas que carga three.js.
- `src/content/projects/index.ts`: define los slugs de proyectos y carga contenido por idioma.
- `sounds/README.md`: explica como regenerar sprites de audio con `audiosprite`.

## Notas De Compilacion

- Los shaders `.glsl`, `.vert` y `.frag` se procesan con `vite-plugin-glsl`.
- Los modelos `.glb`, texturas, imagenes y videos se empaquetan como assets de Vite.
- El build puede mostrar una advertencia de chunk grande alrededor del bundle principal. Actualmente no bloquea la compilacion porque `vite.config.ts` define `chunkSizeWarningLimit: 1000`.
- `npm ci` puede mostrar advertencias de auditoria de dependencias. Para revisarlas:

```sh
npm audit
```

No ejecutes `npm audit fix` sin revisar el diff, porque puede cambiar versiones del lockfile.

## Despliegue

Para desplegar, sube el contenido de `dist/` a un hosting estatico compatible con SPA.

Si el hosting no reescribe rutas hacia `index.html`, rutas como `/project/streakon` pueden devolver 404 al recargar. Configura un fallback SPA:

```txt
cualquier ruta no encontrada -> /index.html
```

## Creditos Y Atribucion

Este proyecto fue creado y disenado originalmente por **David Heckhoff**.

Si usas este proyecto o partes sustanciales de su codigo como base para otro portafolio o trabajo, conserva:

- Los comentarios de credito existentes en el codigo.
- La seccion de atribucion del README.
- Una referencia visible al proyecto original: https://david-hckh.com

La reutilizacion comercial o redistribucion de partes sustanciales del proyecto sin permiso esta prohibida.

1. Identidad base
   -> nombre, correo, redes, SEO, idioma ES/EN

2. Contenido real
   -> proyectos, screenshots, textos, CTAs

3. Estilo propio
   -> colores, tipografía, copywriting, tono visual

4. 3D distintivo
   -> modelo/texturas/shaders que representen tu marca

5. Limpieza técnica
   -> accesibilidad, h1 duplicados, bundle, legales

