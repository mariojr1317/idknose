# Speaker Hub

Administrador web de audio y dispositivos Bluetooth, pensado para Chromebook y navegadores compatibles.

## Ejecutar
Abre `index.html` desde GitHub Pages (HTTPS). Para activar Web Bluetooth, usa Chrome o Edge en un contexto seguro y pulsa **Buscar dispositivo**.

## Estado de esta primera versión
- Interfaz de panel de audio.
- Reproductor de archivos de audio locales.
- Control de volumen y silencio del reproductor de esta página.
- Solicitud de dispositivos Bluetooth mediante Web Bluetooth.
- Lectura de servicios GATT y nivel de batería cuando la bocina lo exponga.

## Limitaciones importantes
Los navegadores no exponen una lista de todos los dispositivos emparejados, el perfil Bluetooth de audio del sistema, ni el estado físico de una entrada AUX. La conexión GATT de esta página no sustituye el emparejamiento de audio desde ChromeOS. El ecualizador visual todavía no procesa el audio; se implementará en una siguiente etapa.

## Publicación en GitHub Pages
En el repositorio, entra a **Settings → Pages**, selecciona **Deploy from a branch**, elige `main` y `/(root)`, y guarda.
