# 🏥 HealthCare RAG Chatbot - Frontend

![Estado del Proyecto](https://img.shields.io/badge/Estado-En_Desarrollo-yellow)
![Licencia](https://img.shields.io/badge/Licencia-MIT-blue)
![React](https://img.shields.io/badge/React-20232A?style=flat&logo=react&logoColor=61DAFB)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=flat&logo=tailwind-css&logoColor=white)

> Interfaz de usuario moderna y responsiva para el Asistente Médico basado en IA con arquitectura RAG (Retrieval-Augmented Generation).

## 📖 Descripción

Este repositorio contiene el código fuente del **Frontend** para el HealthCare Chatbot. La aplicación permite a los usuarios realizar consultas médicas y recibir respuestas generadas por inteligencia artificial, fundamentadas en documentos oficiales y protocolos médicos.

El sistema destaca por su capacidad de mostrar las **fuentes exactas** (documento y página) de donde se extrajo la información, garantizando transparencia y fiabilidad.

## ✨ Características Principales

* **💬 Chat Interactivo:** Interfaz fluida tipo chat para consultas en tiempo real.
* **📚 Citas de Fuentes (RAG):** Visualización de documentos fuente y números de página utilizados para generar la respuesta.
* **📂 Historial de Conversaciones:** Guardado y recuperación de consultas anteriores con capacidad de edición de títulos.
* **🔐 Autenticación:** Gestión de sesiones de usuario (Login/Registro/Logout).
* **🎨 Diseño Responsivo:** Estilizado con Tailwind CSS para una experiencia óptima en escritorio y móvil.
* **⚡ Estado Global:** Gestión eficiente del estado de la aplicación utilizando **Zustand**.

## 📸 Capturas de Pantalla

![Interfaz del Chat](https://via.placeholder.com/800x450?text=Captura+del+Chatbot)
*(Sube aquí una captura de tu aplicación funcionando)*

## 🛠️ Tecnologías Utilizadas

* **Framework:** [React](https://reactjs.org/) (Vite)
* **Estilos:** [Tailwind CSS](https://tailwindcss.com/)
* **Enrutamiento:** [React Router DOM](https://reactrouter.com/)
* **Gestión de Estado:** [Zustand](https://github.com/pmndrs/zustand)
* **Iconos:** Heroicons / SVGs personalizados

## 🚀 Instalación y Despliegue

Sigue estos pasos para ejecutar el proyecto en tu entorno local:

### Prerrequisitos
* Node.js (v16 o superior)
* NPM o Yarn

### Pasos

1.  **Clonar el repositorio:**
    ```bash
    git clone [https://github.com/Daniel-Loli/healthcare-frontend.git](https://github.com/Daniel-Loli/healthcare-frontend.git)
    cd healthcare-frontend
    ```

2.  **Instalar dependencias:**
    ```bash
    npm install
    ```

3.  **Configuración de Variables de Entorno:**
    Crea un archivo `.env` en la raíz del proyecto y añade la URL de tu backend:
    ```env
    VITE_API_URL=http://localhost:8000
    ```

4.  **Ejecutar el servidor de desarrollo:**
    ```bash
    npm run dev
    ```

5.  Abre tu navegador en `http://localhost:5173`.

## 📂 Estructura del Proyecto

El proyecto sigue una arquitectura escalable y modular basada en Vite:

```text
healthcare-frontend/
└── frontend/                  # Directorio raíz de la aplicación React
    ├── public/                # Archivos estáticos públicos (favicon, etc.)
    ├── src/
    │   ├── api/               # Configuración de cliente HTTP (Axios)
    │   │   └── axiosClient.js
    │   ├── assets/            # Recursos estáticos (Logos, imágenes)
    │   ├── components/        # Componentes de UI reutilizables
    │   │   ├── ConversationItem.jsx
    │   │   ├── MessageBubble.jsx
    │   │   └── TypingLoader.jsx
    │   ├── pages/             # Vistas/Páginas principales
    │   │   ├── Chat.jsx
    │   │   ├── Conversations.jsx
    │   │   ├── Login.jsx
    │   │   └── Register.jsx
    │   ├── router/            # Configuración de rutas de la app
    │   ├── store/             # Gestión de estado global (Zustand)
    │   │   ├── authStore.js   # Estado de sesión/usuario
    │   │   └── chatStore.js   # Estado de mensajes y conversaciones
    │   ├── App.jsx            # Componente raíz
    │   └── main.jsx           # Punto de entrada de la aplicación
    ├── .env                   # Variables de entorno
    └── package.json           # Dependencias y scripts
