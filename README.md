# Landing Page - Subsecretaría de Defensa al Consumidor de Formosa

Proyecto creado con React + Vite, separado por componentes, datos y estilos.

## Requisitos

- Node.js 18 o superior
- npm

## Instalación desde cero

```bash
npm install
npm run dev
```

Luego abrir:

```bash
http://localhost:5173
```

## Compilar para producción

```bash
npm run build
npm run preview
```

## Dónde colocar tus archivos

Colocá los logos en:

```txt
public/assets/logos/subse-blanco.png
public/assets/logos/sub-negro.png
```

Colocá el membrete en:

```txt
public/assets/images/Membretes2.png
```

Colocá los videos en:

```txt
public/assets/videos/video.mp4
public/assets/videos/video2.mp4
public/assets/videos/video3.mp4
```

## Imágenes reemplazables

La web usa imágenes placeholder con estos nombres:

```txt
public/assets/images/hero-consumidor.jpg
public/assets/images/bg-institucional.jpg
public/assets/images/contacto-bg.jpg
public/assets/images/video-poster-1.jpg
public/assets/images/video-poster-2.jpg
public/assets/images/video-poster-3.jpg
public/assets/images/atencion-consumidor-1.jpg
public/assets/images/oficina-consumidor-2.jpg
public/assets/images/asesoramiento-3.jpg
public/assets/images/audiencia-4.jpg
public/assets/images/consumidores-5.jpg
public/assets/images/formosa-6.jpg
```

Podés reemplazarlas por fotos reales manteniendo el mismo nombre.

## Facebook

La sección de Facebook usa el plugin oficial `fb-page`.

Puede no verse en local o en algunos navegadores si hay bloqueo de cookies, extensiones, restricciones de privacidad o si la página no permite el embed. En producción, conviene probarlo con dominio real y HTTPS.

Para una integración real de publicaciones administradas desde Facebook, lo ideal es usar la Graph API con un token válido desde un backend. No se recomienda exponer tokens en el frontend.

## Gmail

Los botones de correo abren Gmail con el destinatario preparado. También se mantiene el `mailto:` en la sección de contacto.


## Imagen de Facebook

Reemplazar:

```txt
public/assets/images/facebook-publicaciones.jpg
```
