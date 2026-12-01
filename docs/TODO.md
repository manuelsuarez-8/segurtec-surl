# TODO — SEGURTEC.SURL.

## Página corporativa responsive
- [x] Implementar una landing page en español con identidad visual profesional en negro y rojo, basada en la estructura, clases Tailwind y composición de los archivos de referencia, y alineada con la tesis.
  - [x] Hero con el mensaje «Aumente la Seguridad de su Negocio», navegación por anclas y llamadas a la acción.
  - [x] Presentación institucional de SEGURTEC.SURL., especialización, experiencia y propuesta de valor.
  - [x] Catálogo de cámaras de seguridad, sistemas de alarmas, videoporteros, puertas automáticas, sistemas biométricos, reparación electrónica, luminarias LED, energías renovables y baterías o respaldo.
  - [x] Producto destacado: generador de niebla de seguridad con beneficios y llamada a la acción.
  - [x] Portafolio con sistema CCTV comercial, control de acceso, alarma perimetral, automatización, panel solar y videoportero IP.
  - [x] Clientes y métricas de experiencia conforme a la tesis.
  - [x] Dirección, cinco teléfonos, correo, horario y enlaces de redes sociales.
  - [x] Formulario responsive con nombre, teléfono, servicio requerido y mensaje, validación básica y confirmación visual de envío.
  - [x] Adaptación de navegación, jerarquía, tarjetas y espaciado a computadora, tableta y teléfono.
- [x] Segunda revisión visual contra la referencia: header rojo, fondos oscuros, servicios 3×3 con iconos rojos, solución destacada oscura, institucional, proyectos, clientes y contacto sobre paneles oscuros.

## Funcionalidad y calidad
- [x] Implementar navegación, enlaces telefónicos, correo, ubicación, redes sociales y desplazamiento suave.
- [x] Crear `manus-routes.json` y mantenerlo sincronizado con la única ruta pública `/`.
- [x] Preparar el servidor de desarrollo y comprobar que la página y el manifiesto de rutas respondan correctamente.
- [x] Revisar código, diagnósticos, enlaces, formulario y responsive antes de la primera entrega.
- [x] Volver a comprobar sintaxis JavaScript/JSON, enlaces internos, vista móvil y navegación por anclas después de la corrección visual.
- [x] Integrar los archivos de referencia: estructura HTML, Tailwind CSS compilado localmente, estilos CSS personalizados y JavaScript del slider/menú.
- [x] Sustituir la información empresarial y de contacto por SEGURTEC.SURL., cinco teléfonos, correo, dirección, horario y servicios de la tesis.
- [x] Mantener el formulario con validación y flujo `mailto:` hacia `segurtecsurl@gmail.com`, sin almacenamiento de solicitudes.
- [x] Eliminar Tailwind CSS por CDN y configurar compilación local con `tailwindcss`, `@tailwindcss/cli`, `package.json`, `package-lock.json` y `src/tailwind.css`.
- [x] Actualizar el build administrado para ejecutar `npm ci`, compilar Tailwind y publicar únicamente los archivos estáticos generados.
- [x] Guardar el checkpoint de la compilación local en la rama canónica y publicar la versión resultante.
- [x] Fijar las versiones de Tailwind, excluir dependencias y artefactos generados, y documentar el flujo reproducible de build.
- [x] Añadir un workflow oficial de GitHub Pages que instala dependencias, compila Tailwind y publica la salida estática.

## Pendiente de confirmación con SEGURTEC.SURL.
- [ ] Confirmar autorización académica y pública de nombres, logotipos, fotografías y referencias institucionales.
- [ ] Confirmar si se desea un proveedor de formularios/backend para almacenar y gestionar solicitudes, en lugar del flujo `mailto:` actual.
- [ ] Confirmar las URL oficiales de Instagram y demás redes sociales antes de la publicación definitiva.
