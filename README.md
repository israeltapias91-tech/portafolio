# Portafolio · Israel Samir Tapias Rodríguez

Desarrollador backend y frontend · Electrónica básica · Cofundador de **AgroTech-T**.
San José del Guaviare, Colombia.

## Estructura

```
portafolio/
├── index.html            # Página principal (contenido)
├── assets/
│   ├── css/styles.css    # Estilos
│   ├── js/main.js        # Animaciones, filtros, menú móvil
│   └── img/              # Imágenes (foto.jpg = foto de perfil)
└── README.md
```

## Cómo editar

- **Textos y proyectos:** `index.html`. Para añadir un proyecto, copia un `<article class="card proj">`.
  El atributo `data-lang` (`python`, `java`, `javascript`) controla el filtro.
- **Colores:** variables al inicio de `assets/css/styles.css`.
- **Foto:** guarda tu imagen como `assets/img/foto.jpg`.
- **Contacto:** quita el comentario de los enlaces en la sección `#contacto`.

## Ver en local

Abre `index.html` en el navegador o ejecuta:

```bash
python -m http.server 8000
```

## Despliegue

Sitio estático: funciona directo en Vercel, Netlify o GitHub Pages sin configuración.
