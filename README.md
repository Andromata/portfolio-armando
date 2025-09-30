# Portfolio Armando

Un portfolio moderno construido con Next.js 15, React 19, TypeScript, Tailwind CSS, GSAP y Lenis.

## 🚀 Tecnologías

- **Next.js 15** - Framework de React con App Router
- **React 19** - Biblioteca de interfaz de usuario
- **TypeScript** - Tipado estático
- **Tailwind CSS** - Framework de CSS utilitario
- **CSS Modules** - CSS con scope local
- **GSAP** - Biblioteca de animaciones
- **Lenis** - Scroll suave

## 📦 Instalación

```bash
npm install
```

## 🛠️ Desarrollo

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## 🏗️ Build

```bash
npm run build
```

## 📁 Estructura del Proyecto

```
├── app/
│   ├── components/          # Componentes reutilizables
│   ├── globals.css         # Estilos globales con Tailwind
│   ├── layout.tsx          # Layout principal
│   └── page.tsx            # Página de inicio
├── hooks/
│   ├── useGSAP.ts          # Hook personalizado para GSAP
│   └── useLenis.ts         # Hook para scroll suave
├── lib/
│   └── utils.ts            # Funciones utilitarias
├── public/
│   └── images/             # Imágenes del portfolio
└── styles/                 # Archivos de estilo adicionales
```

## 🎨 Características

- ✅ **Responsive Design** - Optimizado para todos los dispositivos
- ✅ **Animaciones Suaves** - GSAP para animaciones avanzadas
- ✅ **Scroll Suave** - Lenis para una mejor experiencia de navegación
- ✅ **CSS Modules** - Estilos con scope local
- ✅ **TypeScript** - Tipado estático para mejor desarrollo
- ✅ **Tailwind CSS** - Estilos utilitarios rápidos

## 🔧 Hooks Personalizados

### useGSAP
Hook para animaciones con GSAP:
```tsx
const elementRef = useGSAP()
```

### useLenis
Hook para configurar scroll suave:
```tsx
useLenis()
```

## 📝 Próximos Pasos

- [ ] Agregar más secciones al portfolio
- [ ] Implementar animaciones más complejas
- [ ] Agregar modo oscuro/claro
- [ ] Optimizar imágenes
- [ ] Agregar tests
