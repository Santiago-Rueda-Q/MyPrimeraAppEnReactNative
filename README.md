# Mi Primera App - React Native 🚀

## 👨‍💻 Sobre el Autor
**Santiago Rueda Quintero**  
7° Semestre de Ingeniería de Software | Tecnólogo en Desarrollo de Software.  
Apasionado por crear soluciones tecnológicas eficientes y escalables.

---

## 📱 Descripción del Proyecto
Esta es mi primera aplicación móvil desarrollada con **React Native** y **Expo**. El objetivo del proyecto fue crear una base sólida para una aplicación móvil multiplataforma, implementando buenas prácticas de arquitectura y diseño que garanticen la escalabilidad y el mantenimiento del código a largo plazo.

### 🎯 Características Principales
- **Navegación Fluida:** Implementación de *React Navigation (Stack)* para transiciones profesionales entre pantallas.
- **Buscador Interactivo:** Filtrado en tiempo real de tecnologías.
- **Modo Claro / Oscuro:** Implementación de un sistema de temas dinámico mediante React Context API.
- **Diseño Profesional:** Uso de iconos vectoriales (`@expo/vector-icons`) en lugar de emojis.
- **Arquitectura Escalable:** Separación total de lógica y estilos.

---

## 🏗️ Arquitectura de Carpetas
Inspirado por la forma de trabajo en frameworks como **Laravel**, decidí organizar el proyecto siguiendo el principio de **Separación de Responsabilidades (Separation of Concerns)**. Esto permite que la lógica del componente y su diseño no colisionen en el mismo archivo.

```text
MiPrimeraApp/
├── src/
│   ├── components/       # Componentes reutilizables (Botones, Tarjetas)
│   ├── screens/          # Pantallas principales (Home, About, Technologies)
│   ├── navigation/       # Configuración del Stack de navegación
│   ├── data/             # Fuentes de datos (Mock Data)
│   ├── context/          # Gestión del estado global (ThemeContext)
│   └── styles/           # ⬅️ CENTRALIZACIÓN DE ESTILOS
│       ├── colors.ts     # Paleta de colores (Light/Dark themes)
│       ├── components/   # Estilos específicos de componentes
│       └── screens/      # Estilos específicos de pantallas
├── App.js                # Punto de entrada y proveedor de contexto
└── package.json          # Dependencias y scripts del proyecto
```

---

## 🛠️ Tecnologías y Herramientas
- **React Native:** Framework base.
- **Expo:** Plataforma para agilizar el desarrollo y despliegue.
- **TypeScript:** Para un tipado fuerte y menos errores en producción.
- **React Navigation:** Gestión de rutas.
- **Context API:** Para el manejo global del tema (Light/Dark).

---

## 📸 Evidencias y Funcionalidad
La aplicación cuenta con una funcionalidad nativa de **cambio de modo claro y oscuro**, accesible desde la pantalla principal. Esto no solo mejora la estética sino también la accesibilidad y la experiencia del usuario.

### Pantallas Principales (Comparativa B&W)

| Pantalla | Modo Claro | Modo Oscuro |
| :--- | :---: | :---: |
| **Home** | ![Home Light](./evidencias/home_light.png) | ![Home Dark](./evidencias/home_dark.png) |
| **Tecnologías** | ![Tech Light](./evidencias/tech_light.png) | ![Tech Dark](./evidencias/tech_dark.png) |
| **Acerca De** | ![About Light](./evidencias/about_light.png) | ![About Dark](./evidencias/about_dark.png) |

---

## 🚀 Cómo ejecutar el proyecto
1. Clonar el repositorio.
2. Instalar dependencias:
   ```bash
   npm install
   ```
3. Iniciar el servidor de desarrollo:
   ```bash
   npx expo start -c
   ```
4. Escanear el código QR con la app **Expo Go**.

---
*Universidad FESC - Ingeniería de Software - 2026*
