# SPEAKER HUB

Panel web para reproducir archivos de audio locales desde Chromebook, aplicar un ecualizador real de tres bandas y utilizar la salida de audio predeterminada de ChromeOS.

## Cómo funciona

1. Conecta tu bocina Bluetooth desde los ajustes rápidos de ChromeOS.
2. Abre Speaker Hub desde GitHub Pages.
3. Selecciona un archivo de audio de tu Chromebook.
4. Reproduce la música. El navegador utiliza la salida de audio que ChromeOS tenga seleccionada.
5. Ajusta el volumen del reproductor y las bandas de graves, medios y agudos.

La ecualización se realiza con Web Audio API (filtros low-shelf, peaking y high-shelf) y solo afecta al audio reproducido en Speaker Hub. No ecualiza el audio del sistema ni de otras aplicaciones.

## Sitio web (GitHub Pages)

En el repositorio abre **Settings → Pages**. Selecciona **Deploy from a branch**, rama `main` y carpeta `/(root)`, y guarda.

URL prevista: https://mariojr1317.github.io/idknose/

## Extensión complementaria (Manifest V3)

La carpeta `extension/` contiene una extensión MV3 sencilla que abre Speaker Hub desde el menú de extensiones. No solicita permisos de Bluetooth ni lee dispositivos del sistema.

Para cargarla localmente, abre `chrome://extensions`, activa el modo de desarrollador si tu administrador lo permite y elige **Cargar descomprimida** apuntando a la carpeta `extension/`. En dispositivos administrados por una escuela, esta opción puede estar bloqueada por políticas del administrador. No intentes eludir esas políticas.

## Limitaciones Bluetooth

- La web usa la salida predeterminada del navegador/ChromeOS, por lo que el audio irá a la bocina que ya hayas seleccionado en el sistema.
- Una página web no puede enumerar todos los dispositivos Bluetooth emparejados ni confirmar cuál está conectado.
- Una página web no puede controlar el volumen general de ChromeOS ni detectar un cable AUX genérico.
- El dato de batería del dispositivo no está disponible a través de una página web estándar.

### Sobre `chrome.bluetooth`

La documentación de `chrome.bluetooth` está en la sección de **Platform Apps APIs** de Chrome, funciona en ChromeOS y describe propiedades como `connected`, `paired` y `batteryPercentage`. Sin embargo, no es una API disponible para una extensión MV3 normal. Además, Google indica que Chrome Apps dejaron de tener soporte general en ChromeOS en enero de 2025. Por eso no se incluye código que dependa de esa API como si fuera compatible con una extensión moderna.

Referencias oficiales:
- https://developer.chrome.com/docs/apps/reference/bluetooth
- https://developer.chrome.com/docs/apps/
- https://developer.chrome.com/docs/apps/migration/
- https://developer.chrome.com/docs/extensions/develop/concepts/messaging

## Archivos principales

- `index.html`: aplicación web, reproductor local, control de volumen y ecualizador.
- `extension/manifest.json`: manifiesto de la extensión MV3.
- `extension/popup.html` y `extension/popup.js`: ventana de acceso rápido de la extensión.
