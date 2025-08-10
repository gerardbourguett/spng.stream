# SPNG Media - Portal de Noticias

Portal de noticias moderno construido con Astro y integrado con WordPress Headless CMS.

## 🚀 Características

- **Portal de noticias completo** con categorías: Nacional, Internacional, Deportes, No Somos Nada, Calendario Electoral, Opinión
- **Sección de podcast** integrada con reproductor
- **Diseño responsive** con colores verde limón y negro
- **Integración con WordPress Headless CMS**
- **SEO optimizado**
- **Comentarios y suscripción a newsletter**

## 🛠 Configuración

### 1. Clonar e instalar dependencias

```bash
npm install
```

### 2. Configurar WordPress

1. Copia el archivo de configuración:

```bash
cp .env.example .env
```

2. Edita el archivo `.env` y configura tu dominio de WordPress:

```env
WP_DOMAIN=https://tu-sitio-wordpress.com
```

### 3. Configurar WordPress Headless CMS

Asegúrate de que tu WordPress tenga:

- **REST API habilitada** (viene por defecto)
- **CORS configurado** si está en un dominio diferente
- **Categorías creadas** para las secciones del portal

### 4. Ejecutar en desarrollo

```bash
npm run dev
```

El sitio estará disponible en `http://localhost:4321`

## 📁 Estructura del Proyecto

```
src/
├── components/          # Componentes reutilizables
│   ├── Header.astro    # Navegación principal
│   ├── Footer.astro    # Pie de página
│   ├── NewsGrid.astro  # Grid de noticias
│   ├── PodcastSection.astro # Sección de podcast
│   └── CategoriesSection.astro # Categorías
├── layouts/
│   └── Layout.astro    # Layout principal
├── lib/
│   └── wp.ts          # Funciones para WordPress API
├── pages/
│   ├── index.astro    # Página principal
│   ├── podcast.astro  # Página del podcast
│   ├── articulo/
│   │   └── [slug].astro # Páginas de artículos dinámicas
│   └── categoria/
│       └── nacional.astro # Ejemplo de página de categoría
└── styles/
    └── global.css     # Estilos globales
```

## 🎨 Personalización

### Colores

Los colores principales están definidos en:

- `src/styles/global.css` (variables CSS)
- `tailwind.config.mjs` (configuración de Tailwind)

### Categorías

Para agregar nuevas categorías:

1. Crea la categoría en WordPress
2. Agrega la ruta en `src/components/Header.astro`
3. Crea la página correspondiente en `src/pages/categoria/`

## 📝 API de WordPress

El sitio consume las siguientes rutas de la REST API de WordPress:

- `GET /wp-json/wp/v2/posts` - Obtener todos los posts
- `GET /wp-json/wp/v2/posts?slug={slug}` - Obtener post por slug
- `GET /wp-json/wp/v2/posts?categories={id}` - Obtener posts por categoría
- `GET /wp-json/wp/v2/categories` - Obtener categorías

## 🚀 Deployment

### Build para producción

```bash
npm run build
```

### Preview del build

```bash
npm run preview
```

## 📱 Responsive Design

El sitio está completamente optimizado para:

- **Desktop** (1024px+)
- **Tablet** (768px - 1023px)
- **Mobile** (320px - 767px)

## ⚙️ Tecnologías Utilizadas

- **Astro** - Framework web moderno
- **TypeScript** - Tipado estático
- **Tailwind CSS** - Framework de CSS utilitario
- **WordPress REST API** - Headless CMS
- **Responsive Design** - Diseño adaptativo

## 🔧 Desarrollo

### Agregar nuevas páginas

1. Crea el archivo `.astro` en `src/pages/`
2. Importa los componentes necesarios
3. Agrega la ruta al menú de navegación

### Agregar nuevos componentes

1. Crea el archivo `.astro` en `src/components/`
2. Define las props con TypeScript
3. Exporta el componente para uso

## 📞 Soporte

Para soporte técnico o consultas sobre el desarrollo, contacta al equipo de SPNG Media.

---

**SPNG Media** - Tu fuente confiable de noticias 🎙️
