# SPEAKER HUB

Panel web para reproducir archivos de audio locales desde Chromebook, aplicar un ecualizador real de tres bandas y elegir una salida de audio disponible en el navegador (por ejemplo, una bocina Bluetooth ya conectada en ChromeOS).

## Cómo funciona

1. Conecta tu bocina desde los ajustes rápidos de ChromeOS.
2. Abre Speaker Hub desde GitHub Pages (HTTPS).
3. Pulsa **Buscar salidas** para consultar los dispositivos que Chrome permite mostrar.
4. Si solo aparece la salida predeterminada, **Mostrar lista completa (permiso micrófono)** es una opción voluntaria: Chrome pedirá permiso, y la página cierra inmediatamente el flujo después de obtenerlo.
5. Cuando aparezca tu bocina, selecciónala en el menú de salida.
6. Reproduce música y ajusta el ecualizador y volumen del reproductor.

La ecualización se realiza con Web Audio API (filtros low-shelf, peaking y high-shelf) y solo afecta al audio reproducido en Speaker Hub. No ecualiza el audio del sistema ni de otras aplicaciones.

## Sitio web (GitHub Pages)

En el repositorio abre **Settings → Pages**. Selecciona **Deploy from a branch**, rama `main` y carpeta `/(root)`, y guarda.

URL prevista: https://mariojr1317.github.io/idknose/

## Extensión complementaria (Manifest V3)

La carpeta `extension/` contiene una extensión MV3 sencilla que abre Speaker Hub desde el menú de extensiones. No solicita permisos de Bluetooth ni lee dispositivos del sistema.

Para cargarla localmente, abre `chrome://extensions`, activa el modo de desarrollador si tu administrador lo permite y elige **Cargar descomprimida** apuntando a la carpeta `extension/`. En dispositivos administrados por una escuela, esta opción puede estar bloqueada por políticas del administrador. No intentes eludir esas políticas.

## Selector de salida de audio

Chrome no expone `MediaDevices.selectAudioOutput()` en la versión usada por este proyecto. Speaker Hub utiliza una alternativa compatible con Chrome:

1. **Buscar salidas** consulta `navigator.mediaDevices.enumerateDevices()`. Sin permiso de micrófono, Chrome puede mostrar solo la salida predeterminada.
2. **Mostrar lista completa** solicita permiso de micrófono de forma voluntaria. Chrome documenta que ese permiso permite enumerar la lista completa de dispositivos multimedia.
3. Si se concede el permiso, Speaker Hub detiene inmediatamente todas las pistas del flujo de micrófono y vuelve a consultar las salidas. No graba, almacena ni transmite audio del micrófono.
4. El usuario elige una salida en el menú. `AudioContext.setSinkId()` envía el audio ecualizado a esa salida, cuando el navegador lo admite.
5. El permiso puede denegarse; en ese caso el reproductor sigue utilizando la salida predeterminada de ChromeOS.

La conexión Bluetooth se realiza desde ChromeOS. Este selector no empareja dispositivos ni muestra todos los dispositivos Bluetooth conocidos: solo muestra las salidas de audio que Chrome expone a la página.

### Sobre `chrome.bluetooth`

La API `chrome.bluetooth` documentada por Google es una API de ChromeOS dentro de **Platform Apps APIs**. Puede devolver propiedades `connected`, `paired` y `batteryPercentage`, pero no es una API que se deba declarar en una extensión Manifest V3 normal. La migración oficial señala Web Bluetooth como soporte parcial, no como acceso a la lista del sistema.

Google está retirando Chrome Apps gradualmente: el soporte para Chrome Apps instaladas por usuarios terminó en julio de 2025; algunas aplicaciones instaladas por administradores siguen sujetas a las fechas de retirada de ChromeOS. Por eso SPEAKER HUB no depende de una Chrome App heredada.

Referencias oficiales:
- https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/enumerateDevices
- https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia
- https://developer.mozilla.org/en-US/docs/Web/API/AudioContext/setSinkId
- https://developer.chrome.com/blog/audiocontext-setsinkid
- https://developer.chrome.com/docs/apps/reference/bluetooth
- https://www.chromium.org/chrome-apps/
- https://support.google.com/chrome/a/answer/15950395

## Archivos principales

- `index.html`: aplicación web, reproductor local, control de volumen y ecualizador.
- `extension/manifest.json`: manifiesto de la extensión MV3.
- `extension/popup.html` y `extension/popup.js`: ventana de acceso rápido de la extensión.
