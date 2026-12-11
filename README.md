# SPEAKER HUB

Panel web para reproducir archivos de audio locales desde Chromebook, aplicar un ecualizador real de tres bandas y elegir una salida de audio disponible en el navegador (por ejemplo, una bocina Bluetooth ya conectada en ChromeOS).

## Cómo funciona

1. Conecta tu bocina desde los ajustes rápidos de ChromeOS.
2. Abre Speaker Hub desde GitHub Pages (HTTPS).
3. Pulsa **Elegir bocina / salida**. Chrome mostrará el selector de salidas de audio que permite utilizar.
4. Selecciona la bocina que ya aparece conectada en ChromeOS.
5. El ecualizador dirige el audio a esa salida mediante `AudioContext.setSinkId()`, cuando el navegador lo admite.
6. También puedes escoger **Usar salida de ChromeOS** para volver a la salida predeterminada.

La ecualización se realiza con Web Audio API (filtros low-shelf, peaking y high-shelf) y solo afecta al audio reproducido en Speaker Hub. No ecualiza el audio del sistema ni de otras aplicaciones.

## Sitio web (GitHub Pages)

En el repositorio abre **Settings → Pages**. Selecciona **Deploy from a branch**, rama `main` y carpeta `/(root)`, y guarda.

URL prevista: https://mariojr1317.github.io/idknose/

## Extensión complementaria (Manifest V3)

La carpeta `extension/` contiene una extensión MV3 sencilla que abre Speaker Hub desde el menú de extensiones. No solicita permisos de Bluetooth ni lee dispositivos del sistema.

Para cargarla localmente, abre `chrome://extensions`, activa el modo de desarrollador si tu administrador lo permite y elige **Cargar descomprimida** apuntando a la carpeta `extension/`. En dispositivos administrados por una escuela, esta opción puede estar bloqueada por políticas del administrador. No intentes eludir esas políticas.

## Selector de salida de audio

Speaker Hub usa `navigator.mediaDevices.selectAudioOutput()` para abrir el selector seguro del navegador y `AudioContext.setSinkId()` para dirigir el sonido procesado al dispositivo seleccionado. Estas funciones requieren un contexto seguro (HTTPS), una acción del usuario y compatibilidad del navegador.

El selector muestra las salidas de audio que el navegador permite usar; no es un administrador Bluetooth y no enumera todos los dispositivos emparejados. Si la bocina no aparece en el selector aunque figure conectada en ChromeOS, ChromeOS o el navegador no la está exponiendo como una salida seleccionable para esa página. En ese caso, usa **Usar salida de ChromeOS** y verifica la salida desde los ajustes rápidos del sistema.

La página no puede leer todos los dispositivos Bluetooth emparejados, obtener de forma fiable su estado de conexión, controlar el volumen general de ChromeOS ni detectar un cable AUX genérico. Tampoco puede consultar la batería Bluetooth mediante una API web estándar.

### Sobre `chrome.bluetooth`

La API `chrome.bluetooth` documentada por Google es una API de ChromeOS dentro de **Platform Apps APIs**. Puede devolver propiedades `connected`, `paired` y `batteryPercentage`, pero no es una API que se deba declarar en una extensión Manifest V3 normal. La migración oficial señala Web Bluetooth como soporte parcial, no como acceso a la lista del sistema.

Google está retirando Chrome Apps gradualmente: el soporte para Chrome Apps instaladas por usuarios terminó en julio de 2025; algunas aplicaciones instaladas por administradores siguen sujetas a las fechas de retirada de ChromeOS. Por eso SPEAKER HUB no depende de una Chrome App heredada.

Referencias oficiales:
- https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/selectAudioOutput
- https://developer.mozilla.org/en-US/docs/Web/API/AudioContext/setSinkId
- https://developer.chrome.com/blog/audiocontext-setsinkid
- https://developer.chrome.com/docs/apps/reference/bluetooth
- https://www.chromium.org/chrome-apps/
- https://support.google.com/chrome/a/answer/15950395

## Archivos principales

- `index.html`: aplicación web, reproductor local, control de volumen y ecualizador.
- `extension/manifest.json`: manifiesto de la extensión MV3.
- `extension/popup.html` y `extension/popup.js`: ventana de acceso rápido de la extensión.
