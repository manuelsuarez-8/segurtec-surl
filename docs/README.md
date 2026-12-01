# SEGURTEC.SURL.

Sitio corporativo estático de SEGURTEC.SURL. para presentar soluciones de seguridad electrónica y energías renovables, proyectos, clientes y canales de contacto.

## Tecnologías

- HTML semántico para la estructura y accesibilidad.
- Tailwind CSS 4.3.5 compilado localmente con `@tailwindcss/cli`.
- CSS generado y minificado como artefacto de producción; no se utiliza Tailwind CSS por CDN.
- JavaScript Vanilla para navegación móvil, desplazamiento suave, carrusel, validación del formulario y comportamiento de la interfaz.
- Git para control de versiones.
- GitHub Pages mediante GitHub Actions para compilar y publicar la versión estática.

## Estructura

- `index.html`: contenido y estructura de la página.
- `src/tailwind.css`: hoja fuente de Tailwind y tokens visuales de SEGURTEC.SURL.
- `script.js`: interacciones del sitio.
- `manus-routes.json`: manifiesto de la ruta pública `/`.
- `segurtec-mark.svg`: marca utilizada por el proyecto.
- `segurtec-logo-icon.png`: escudo oficial de SEGURTEC.SURL. utilizado en la cabecera, la sección institucional y el pie de página.
- `segurtec-logo-square.png`: composición cuadrada del logo completo, centrada y sin recorte para el panel visual de la sección Nosotros.
- `segurtec-logo-header.png`: versión cuadrada del escudo oficial sobre fondo blanco para la cabecera y el pie de página, sin títulos ni subtítulos.
- `segurtec-favicon.png`: versión del escudo con esquinas ligeramente redondeadas para el favicon y el icono móvil.
- `grupo-gaviota.png`: logotipo proporcionado de Grupo Gaviota utilizado en la sección de clientes.
- `cubanacan.png`: logotipo proporcionado de Cubanacán Hoteles utilizado en la sección de clientes.
- `.github/workflows/deploy-pages.yml`: instalación, compilación y despliegue en GitHub Pages.
- `styles.css`: salida generada por el build; no se versiona.

## Desarrollo local

Requisitos: Node.js 18 o superior y Python 3.

```bash
npm ci
npm run build
npm run dev
```

Después de ejecutar el build, el servidor estático queda disponible en `http://localhost:3000`.

## Build de producción

El comando `npm run build` utiliza las versiones fijadas en `package-lock.json` para generar un `styles.css` minificado a partir de `src/tailwind.css`. El HTML carga ese archivo local, por lo que la página no depende de una red de distribución de Tailwind ni de scripts externos para sus estilos.

Para GitHub Pages, el workflow oficial instala las dependencias con `npm ci`, ejecuta el build, ensambla `dist/` y despliega ese directorio mediante el entorno `github-pages`. En el repositorio de GitHub se debe seleccionar **Settings → Pages → Source: GitHub Actions**.

## Formulario de contacto

El formulario valida los campos en el navegador y prepara un mensaje `mailto:` dirigido a `segurtecsurl@gmail.com`. No almacena datos en un servidor. Si SEGURTEC.SURL. desea gestionar solicitudes en línea, deberá incorporar posteriormente un proveedor de formularios o un backend y actualizar la política de privacidad.
