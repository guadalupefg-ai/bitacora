
# Guía de Edición Editorial Web

Este proyecto replica una bitácora PDF en formato web scrolleable con proporciones A4.

### 1. Reemplazar imágenes
Busca las etiquetas `<img>` dentro de los archivos en `components/pages/`. Reemplaza el atributo `src` con la ruta de tus imágenes reales (por ejemplo, exportadas del PDF original en alta resolución).

### 2. Agregar Links
Utiliza la etiqueta `<a>` de HTML. Puedes envolver cualquier imagen o bloque de texto:
```tsx
<a href="https://tu-link.com" target="_blank" className="hover:opacity-80 transition">
  <img src="..." />
</a>
```

### 3. Incrustar Videos
En las páginas 3 y 6 hay placeholders preparados. Reemplaza el contenedor de imagen por un `<iframe>` de YouTube/Vimeo o una etiqueta `<video>`:
```tsx
<video controls className="w-full aspect-video">
  <source src="tu-video.mp4" type="video/mp4" />
</video>
```

### 4. Hotspots e Interactividad
Puedes usar `position: absolute` dentro de las secciones de las páginas para colocar botones invisibles sobre áreas específicas de una imagen, simulando interactividad de PDF enriquecido.
