# Instrucciones para Antigravity

Copia y pega este prompt en el agente de Antigravity, con esta carpeta abierta como workspace:

---
Tienes un proyecto web estático listo (HTML/CSS/JS, sin build) en la carpeta actual. Realiza lo siguiente:

1. Revisa `README.md` y verifica que `index.html` abre sin errores en consola (`npx serve .`).
2. Inicializa Git en la rama `main`, haz commit inicial ("Presentador de herramientas de Gestión Humana").
3. Crea un repositorio en GitHub llamado `presentador-herramientas-gh` (privado, salvo que yo indique lo contrario) y haz push a `main`.
4. Despliega el repositorio en Vercel como proyecto estático: Framework Preset = Other, sin build command, output directory = raíz. Usa el `vercel.json` existente.
5. Entrégame la URL de producción y confirma que carga el menú lateral, las 8 herramientas y las 4 capturas del Agente entrevistador.
6. No modifiques el contenido de `js/data.js` salvo que te pase las URLs reales de cada herramienta (campo `url`).

Si falta autenticación en GitHub o Vercel, indícame exactamente qué paso debo hacer yo.
---
