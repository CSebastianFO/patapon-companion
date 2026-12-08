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

### Paso 1: Clonar el repositorio

```bash
git clone <URL_DEL_REPOSITORIO>
cd p3
```

### Paso 2: Configurar la IP local (`.env`)

Copia el archivo de ejemplo `.env.example` a `.env` para configurar la dirección IP de tu computadora en la red Wi-Fi local (necesaria para conectar **Expo Go** desde tu teléfono físico):

- **Windows (PowerShell):**
  ```powershell
  Copy-Item .env.example .env
  ```
- **Linux / macOS:**
  ```bash
  cp .env.example .env
  ```

Abre el archivo `.env` y reemplaza `192.168.1.X` con la IP local de tu equipo:

```env
HOST_IP=192.168.1.X
```

> Si no defines `HOST_IP`, el contenedor usará `localhost` por defecto.

### Paso 3: Levantar el entorno de desarrollo

Inicia el servicio `dev` con Docker Compose:

```bash
docker compose up dev
```

Este comando instalará las dependencias dentro del volumen Linux aislado (`node_modules_cache`), expondrá los puertos `8081`, `19000` y `19001` e iniciará Metro Bundler (`npx expo start --clear`). Escanea el código QR mostrado en la terminal usando la aplicación **Expo Go** en tu teléfono.

### Paso 4: Compilar el APK de Android localmente

Para generar el instalador `.apk` en modo *release*, ejecuta el servicio `builder`:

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
├── data/                # Datos estáticos de héroes, clases, equipamiento y encantamientos
├── database/            # Esquema, seed y repositorios de SQLite (expo-sqlite)
├── Dockerfile           # Imagen portable con Node 20, JDK 17 y Android SDK/NDK
├── docker-compose.yml   # Orquestación de los servicios `dev` y `builder`
└── .env.example         # Plantilla de variables de entorno (HOST_IP)
```
