# SPEAKER HUB

Panel web para reproducir archivos de audio locales desde Chromebook, aplicar un ecualizador real de tres bandas y elegir una salida de audio disponible en el navegador (por ejemplo, una bocina Bluetooth ya conectada en ChromeOS).

## Cómo funciona

1. Conecta tu bocina desde los ajustes de ChromeOS.
2. Abre Speaker Hub desde GitHub Pages.
3. Pulsa **Elegir audio** y selecciona un archivo desde Archivos de ChromeOS, o arrástralo hasta el área punteada.
4. Reproduce el audio y ajusta volumen y ecualizador.
5. En **Puertos y dispositivos conectados**, pulsa **Detectar puertos** para ver las entradas y salidas de audio que ChromeOS expone.
6. Si los nombres aparecen ocultos, puedes pulsar **Mostrar nombres de micrófonos (permiso)**. El navegador pedirá permiso; Speaker Hub cerrará inmediatamente las pistas de audio y no graba ni transmite el micrófono.
7. **Buscar USB compatibles** abre el selector de WebUSB. Solo se mostrarán dispositivos compatibles que el usuario pueda autorizar.

La ecualización se realiza con Web Audio API (filtros low-shelf, peaking y high-shelf) y solo afecta al audio reproducido en Speaker Hub. No ecualiza el audio del sistema ni de otras aplicaciones.

## Sitio web (GitHub Pages)

En el repositorio abre **Settings → Pages**. Selecciona **Deploy from a branch**, rama `main` y carpeta `/(root)`, y guarda.

URL prevista: https://mariojr1317.github.io/idknose/

## Extensión complementaria (Manifest V3)

La carpeta `extension/` contiene una extensión MV3 sencilla que abre Speaker Hub desde el menú de extensiones. No solicita permisos de Bluetooth ni lee dispositivos del sistema.

Para cargarla localmente, abre `chrome://extensions`, activa el modo de desarrollador si tu administrador lo permite y elige **Cargar descomprimida** apuntando a la carpeta `extension/`. En dispositivos administrados por una escuela, esta opción puede estar bloqueada por políticas del administrador. No intentes eludir esas políticas.

## Entradas, puertos y dispositivos

- `navigator.mediaDevices.enumerateDevices()` lista los dispositivos de audio que el navegador expone: entradas (micrófonos) y salidas (altavoces, auriculares, dispositivos Bluetooth o USB que ChromeOS registre como audio).
- Chrome puede ocultar nombres hasta que el usuario concede permiso de micrófono. El botón opcional solicita ese permiso y cierra el flujo inmediatamente; no se graba ni transmite audio.
- WebUSB puede listar con `getDevices()` los dispositivos USB previamente autorizados para este sitio. `requestDevice()` muestra un selector y requiere una acción explícita del usuario. No es un escáner de todos los puertos físicos ni todos los periféricos USB son accesibles desde una página web.
- Un micrófono o auricular USB normalmente se identifica en la lista de audio si ChromeOS lo reconoce y lo publica como entrada/salida. Algunos dispositivos de audio USB estándar están gestionados directamente por ChromeOS y no aparecen en la lista WebUSB.
- AUX es analógico. No existe una API web universal para consultar si hay un cable AUX insertado. Si ChromeOS expone el conector como un dispositivo de entrada o salida, puede aparecer en la lista de audio, pero no se garantiza que el navegador pueda distinguir si está conectado físicamente.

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
- https://developer.mozilla.org/en-US/docs/Web/API/USB
- https://developer.mozilla.org/en-US/docs/Web/API/USB/requestDevice
- https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/enumerateDevices
- https://developer.chrome.com/blog/audiocontext-setsinkid
- https://developer.chrome.com/docs/apps/reference/bluetooth
- https://www.chromium.org/chrome-apps/
- https://support.google.com/chrome/a/answer/15950395

## Archivos principales

- `index.html`: aplicación web, reproductor local, control de volumen y ecualizador.
- `extension/manifest.json`: manifiesto de la extensión MV3.
- `extension/popup.html` y `extension/popup.js`: ventana de acceso rápido de la extensión.
