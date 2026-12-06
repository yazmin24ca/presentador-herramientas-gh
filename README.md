# Presentador · Herramientas Digitales de Gestión Humana

Sitio **estático** (HTML + CSS + JS, sin build ni dependencias) que presenta 8 herramientas con su explicación,
aporte de valor, optimización, capturas y enlace directo a cada herramienta.

## Estructura
```
index.html            Estructura de la página
css/styles.css        Estilos (modo claro/oscuro automático)
js/data.js            CONTENIDO: herramientas, orden, métricas, URLs y pasos
js/app.js             Lógica: navegación, animaciones, galería
assets/capturas/      Capturas de Agente entrevistador, Visualizador de candidatos y Evaluador de inglés
vercel.json           Configuración de Vercel
```

## Ejecutar local
```bash
npx serve .      # o abrir index.html directamente
```

## Editar contenido
- **URL de cada herramienta:** en `js/data.js`, campo `url:""` de cada herramienta (ej. `url:"https://mi-herramienta.vercel.app"`).
  También se puede pegar en vivo en la página (se guarda en el navegador).
- **Capturas de otra herramienta:** guardar imágenes en `assets/capturas/` y agregar `steps:[[titulo, descripcion, indiceImagen]]`
  como en el Agente entrevistador (ajustar el arreglo `IM`).
- **Orden:** el orden del arreglo `T` es el orden de presentación (diapositivas 4–11 de la presentación).

## Desplegar
1. `git init && git add . && git commit -m "Presentador inicial"`
2. Crear repo en GitHub y `git remote add origin <url> && git push -u origin main`
3. En Vercel: **Add New → Project → Import** el repo. Framework: *Other*. Build command: vacío. Output directory: `.` (raíz). Deploy.

Cada `git push` a `main` redespliega automáticamente.
