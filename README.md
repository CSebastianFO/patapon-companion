# Patapon 3 Companion

**Patapon 3 Companion** es una aplicación móvil multiplataforma y **100% offline**, diseñada como guía de referencia rápida para *Patapon 3* (PSP). Está construida con React Native, Expo y SQLite, y cuenta con un entorno completamente portable en Docker para desarrollar y compilar el APK de Android desde cualquier máquina (Windows, Linux o macOS) sin instalaciones locales ni conflictos de rutas.

---

## Características principales

- **Catálogo de las 21 clases jugables:** Consulta todas las clases de héroe, sus ramas de evolución y los requisitos de desbloqueo.
- **Habilidades de clase y herencias (*Class & Set Skills*):** Explora las habilidades propias y heredables con navegación cruzada directa entre héroes.
- **Equipamiento y compatibilidad por clase:** Revisa armas, armaduras, encantamientos y qué clases pueden equiparlos.
- **Base de datos local SQLite (`expo-sqlite`):** Toda la información se almacena y consulta localmente en el dispositivo sin necesidad de conexión a internet.
- **Entorno portable con Docker:** Contenedor Linux preconfigurado con Node.js 20, JDK 17 y Android SDK/NDK para programar en Expo y compilar el APK desde cualquier PC sin instalar dependencias globales.

---

## Tecnologías utilizadas

- **React Native** (`0.88.1`)
- **Expo SDK** (`~58.0.23`) con **Expo Router** (`~58.0.30`)
- **TypeScript** (`~6.0.3`)
- **SQLite** (`expo-sqlite` `~58.0.15`)
- **Docker** y **Docker Compose** (`node:20-bookworm`, OpenJDK 17, Android SDK/NDK)

---

## Requisitos previos

Únicamente necesitas tener instalados en tu equipo:

- **Git**
- **Docker** (Docker Engine en Linux o Docker Desktop en Windows/macOS)

No es necesario instalar Node.js, Java, Android Studio ni el SDK de Android en tu sistema anfitrión.

---

## Guía de instalación y uso paso a paso

### Fase 1: Preparar el entorno de desarrollo y probar en Expo

#### Paso 1 — Clonar el repositorio

```bash
git clone https://github.com/CSebastianFO/patapon-companion.git
cd patapon-companion
```

#### Paso 2 — Configurar la IP local (`.env`)

Copia el archivo de ejemplo `.env.example` a `.env` para configurar la dirección IPv4 local de tu computadora (necesaria para conectar **Expo Go** desde tu teléfono físico):

- **Windows (PowerShell):**
  ```powershell
  Copy-Item .env.example .env
  ```
- **Linux / macOS:**
  ```bash
  cp .env.example .env
  ```

Abre el archivo `.env` y reemplaza `192.168.1.X` con la dirección IPv4 local de tu equipo:

```env
HOST_IP=192.168.1.X
```

> Si no defines `HOST_IP`, el contenedor usará `localhost` por defecto.

#### Paso 3 — Levantar el servidor y probar en Expo Go

Inicia el servicio `dev` con Docker Compose:

```bash
docker compose up dev
```

Este comando instalará las dependencias dentro del volumen Linux aislado (`node_modules_cache`), expondrá los puertos `8081`, `19000` y `19001` e iniciará Metro Bundler (`npx expo start --clear`). Espera a que aparezca el código QR en la terminal y escanéalo con la aplicación **Expo Go** en tu teléfono (asegurándote de que ambos dispositivos estén conectados a la misma red Wi-Fi) para desarrollar y comprobar los cambios en tiempo real.

---

### Fase 2: Compilar el APK tras comprobar todos los cambios

#### Paso 4 — Detener el entorno de desarrollo

Una vez verificados todos los cambios en Expo Go, presiona `Ctrl + C` en la terminal donde está corriendo el servicio `dev` (o abre otra terminal en la raíz del proyecto).

#### Paso 5 — Generar el instalador `.apk`

Ejecuta el servicio `builder`:

```bash
docker compose run --rm builder
```

El contenedor ejecutará `npm install`, `npx expo prebuild --platform android --clean` y `./gradlew assembleRelease`, dejando el archivo compilado en:

```text
output/Patapon3Companion.apk
```

---

## Estructura del proyecto

```text
.
├── app/                 # Pantallas y rutas de la aplicación (Expo Router)
├── assets/              # Imágenes, íconos y recursos gráficos
├── components/          # Componentes reutilizables de interfaz
├── constants/           # Tema visual, índices de navegación y mapa de assets
├── contexts/            # Contextos globales de React (idioma)
├── data/                # Datos estáticos de héroes, clases, equipamiento y encantamientos
├── database/            # Esquema, seed y repositorios de SQLite (expo-sqlite)
├── locales/             # Traducciones de la interfaz (es / en)
├── models/              # Definiciones de tipos e interfaces TypeScript
├── scripts/
│   └── validateData.ts  # Script de validación de integridad de datos
├── Dockerfile           # Imagen portable con Node 20, JDK 17 y Android SDK/NDK
├── docker-compose.yml   # Orquestación de los servicios `dev` y `builder`
├── .dockerignore        # Exclusiones del contexto de construcción de Docker
└── .env.example         # Plantilla de variables de entorno (HOST_IP)
```
