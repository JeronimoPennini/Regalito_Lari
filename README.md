# El mapa de nuestros recuerdos

Experiencia web interactiva de búsqueda del tesoro romántica, diseñada para celulares (Android y iPhone) y pensada para publicarse gratuitamente en **GitHub Pages**, sin backend, sin bases de datos y sin frameworks externos.

---

## Estructura del proyecto

```text
Regalito_Lari/
├── index.html                 # Página principal
├── css/
│   ├── styles.css             # Identidad visual, paleta patagónica y componentes
│   ├── animations.css         # Transiciones cinematográficas y partículas
│   └── responsive.css         # Adaptación móvil y escritorio
├── js/
│   ├── config.js              # ★ PANEL DE PERSONALIZACIÓN (editar acá)
│   ├── app.js                 # Orquestador principal
│   ├── intro.js               # Pantalla inicial fullscreen
│   ├── map.js                 # Mapa ilustrado dinámico con ruta punteada
│   ├── clues.js               # Estaciones, pistas y ayuda opcional
│   ├── codes.js               # Validación de códigos numéricos
│   ├── progress.js            # Persistencia en localStorage
│   ├── letter.js              # Sobre con sello de cera y carta manuscrita
│   ├── album.js               # Álbum Polaroid interactivo con swipe y zoom
│   └── audio.js               # Música opcional y efectos de sonido
├── assets/
│   ├── backgrounds/           # Paisaje patagónico y textura de pergamino
│   ├── photos/                # Fotos del álbum y pistas visuales
│   ├── icons/                 # Ícono de brújula
│   └── music/                 # Archivo opcional ambiente.mp3
├── qr/
│   ├── generate-qr.mjs        # Generador de QR (PNG alta res + SVG)
│   └── tarjeta-imprimible.html# Tarjeta romántica lista para imprimir
└── README.md
```

---

## 1. Cómo crear el repositorio en GitHub

1. Ingresá a [github.com](https://github.com) e iniciá sesión (o creá una cuenta gratuita).
2. Hacé clic en el botón **+** (arriba a la derecha) → **New repository**.
3. Elegí un nombre corto y lindo (por ejemplo `nuestra-historia` o `Regalito_Lari`).
4. Dejá el repositorio como **Public** (necesario para GitHub Pages gratuito en cuentas personales).
5. Hacé clic en **Create repository**.

---

## 2. Cómo subir los archivos

### Opción A: Desde la web de GitHub (más simple)
1. En tu repositorio recién creado, hacé clic en **uploading an existing file**.
2. Arrastrá todo el contenido de la carpeta del proyecto (`index.html`, `css/`, `js/`, `assets/`, `qr/`, `README.md`).
3. Escribí un mensaje breve (por ejemplo `"Primera versión de nuestra aventura"`) y hacé clic en **Commit changes**.

### Opción B: Desde la terminal con Git
```bash
git init
git add .
git commit -m "Primera versión de El mapa de nuestros recuerdos"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/TU-REPOSITORIO.git
git push -u origin main
```

---

## 3. Cómo habilitar GitHub Pages

1. Entrá a tu repositorio en GitHub.
2. Andá a **Settings** (Configuración) → **Pages** (en el menú lateral izquierdo).
3. En **Build and deployment** → **Source**, elegí **Deploy from a branch**.
4. En **Branch**, seleccioná **`main`** y la carpeta **`/ (root)`**.
5. Hacé clic en **Save**.

---

## 4. Cómo obtener la URL definitiva

1. Esperá entre 1 y 3 minutos después de guardar la configuración de Pages.
2. Recargá la sección **Settings → Pages**.
3. En la parte superior aparecerá un recuadro con el mensaje:  
   **Your site is live at `https://TU-USUARIO.github.io/TU-REPOSITORIO/`**
4. Abrí esa URL desde tu celular para confirmar que carga correctamente.

---

## 5. Cómo agregar fotografías

1. Guardá tus fotos (JPG o WebP optimizadas, idealmente menores a 500 KB cada una) dentro de la carpeta `assets/photos/` (por ejemplo `foto-01.jpg`, `foto-02.jpg`, etc.).
2. Abrí `js/config.js` y buscá la sección `album.photos`.
3. Agregá o modificá los objetos con la ruta relativa, fecha y descripción:
   ```js
   {
     src: "assets/photos/foto-01.jpg",
     date: "14 de Febrero, 2024",
     caption: "Nuestro primer atardecer frente al lago."
   }
   ```
4. Podés agregar tantas fotos como quieras sin tocar ningún otro archivo JavaScript.

---

## 6. Cómo modificar las pistas, códigos, carta y música

Todo se edita en un único archivo: **`js/config.js`**:

- **Nombres y textos iniciales:** `recipientName`, `senderName`, `title`, `intro`.
- **Cantidad de estaciones:** Agregá o quitá elementos dentro del array `stations` (manteniendo `id` y `order` correlativos: `1, 2, 3, 4...`).
- **Pistas y ayudas:** Editá `clue`, `clueType`, `hint` (solo aparece si ella presiona *"Necesito una pista"*), `image` e `isMysteryImage: true` (si querés que la foto aparezca difuminada hasta resolver la estación).
- **Códigos numéricos:** Editá `code` en cada estación.
  > **Nota sobre seguridad:** Al ser una web estática en GitHub Pages sin servidor, los códigos están almacenados en `js/config.js`. Nunca se muestran en pantalla ni en los mensajes de error, pero no ofrecen protección frente a una inspección manual del código fuente.
- **Carta de amor:** Editá `letter.date`, `letter.greeting`, `letter.paragraphs` y `letter.signature`.
- **Música de ambiente (opcional):** Colocá un archivo MP3 llamado `ambiente.mp3` en `assets/music/` (o cambiá `music.src`).

---

## 7. Cómo actualizar la página

Cada vez que edites `js/config.js` o agregues fotos nuevas:
1. Subí los cambios a GitHub (`git add . && git commit -m "Actualizar pistas" && git push`, o desde la web de GitHub).
2. Esperá ~1 minuto a que GitHub Pages recompile automáticamente.
3. Recargá la página en el celular (si no ves los cambios al instante, recargá con caché limpia).

---

## Generación del código QR definitivo y tarjeta imprimible

> **Importante:** Generá el QR únicamente cuando ya tengas confirmada tu URL pública de GitHub Pages (`https://TU-USUARIO.github.io/TU-REPOSITORIO/`).

Con Node.js instalado, ejecutá desde la raíz del proyecto:

```bash
node qr/generate-qr.mjs "https://TU-USUARIO.github.io/TU-REPOSITORIO/"
```

Esto generará automáticamente en `qr/`:
- `qr/codigo-qr.png` (alta resolución, 1024×1024 px)
- `qr/codigo-qr.svg` (vectorial)

Luego abrí `qr/tarjeta-imprimible.html` en tu navegador para imprimir o exportar a PDF la tarjeta romántica con el QR y la frase *"Una aventura comienza aquí"*.
