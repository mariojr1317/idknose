# Speaker Hub — extensión MV3

Extensión complementaria de acceso rápido para abrir:

https://mariojr1317.github.io/idknose/

## Carga local

1. Descarga o clona este repositorio.
2. Abre `chrome://extensions`.
3. Si la administración de ChromeOS permite el modo desarrollador, usa **Cargar descomprimida** y selecciona esta carpeta.
4. Abre la extensión y pulsa **Abrir Speaker Hub**.

En un Chromebook administrado, la instalación puede estar deshabilitada por el administrador.

## Alcance real

Esta extensión solo abre la página web. No solicita permisos de Bluetooth porque la API `chrome.bluetooth` está documentada para Chrome Platform Apps, no para extensiones MV3 normales. La extensión no afirma que pueda leer dispositivos emparejados, conexiones o batería.

La música sale por el dispositivo de audio que ChromeOS tenga seleccionado. El ecualizador se aplica únicamente al reproductor web.
