# Patapon 3 Companion

**Patapon 3 Companion** es una aplicación móvil multiplataforma y **100% offline**, diseñada como guía de referencia rápida para *Patapon 3* (PSP). Está construida con React Native, Expo y SQLite, y cuenta con un entorno completamente portable en Docker para desarrollar y compilar el APK de Android desde cualquier máquina (Windows, Linux o macOS) sin instalaciones locales ni conflictos de rutas.

---

## Características principales

- **Catálogo de las 21 clases jugables:** Consulta todas las clases de héroe, sus ramas de evolución y los requisitos de desbloqueo.
- **Habilidades de clase y herencias (*Class & Set Skills*):** Explora las habilidades propias y heredables con navegación cruzada directa entre héroes.
- **Equipamiento y compatibilidad por clase:** Revisa armas, armaduras, encantamientos y qué clases pueden equiparlos.
- **Base de datos local SQLite (`expo-sqlite`):** Toda la información se almacena y consulta localmente en el dispositivo sin necesidad de conexión a internet.
- **Entorno portable con Docker:** Contenedor Linux preconfigurado con Node.js 22 LTS, JDK 17 y Android SDK/NDK para programar en Expo y compilar el APK desde cualquier PC sin instalar dependencias globales.

---

## Tecnologías utilizadas

- **React Native** (`0.88.1`)
- **Expo SDK** (`~58.0.23`) con **Expo Router** (`~58.0.30`)
- **TypeScript** (`~6.0.3`)
- **SQLite** (`expo-sqlite` `~58.0.15`)
- **Docker** y **Docker Compose** (`node:22-bookworm`, OpenJDK 17, Android SDK/NDK)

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

#### Paso 2 — Levantar el servidor con detección automática de IP y probar en Expo Go

No hace falta configurar archivos de entorno ni buscar tu IP manualmente. Ejecuta el comando según tu sistema operativo para detectar automáticamente la IPv4 local de tu interfaz con salida a internet e iniciar el contenedor de forma interactiva:

- **En Linux / macOS:**
  ```bash
  HOST_IP=$(ip route get 1.1.1.1 2>/dev/null | awk '{print $7; exit}' || ipconfig getifaddr en0) docker compose run --rm --service-ports dev
  ```
- **En Windows (PowerShell):**
  ```powershell
  $env:HOST_IP = (Get-NetIPAddress -AddressFamily IPv4 -InterfaceIndex (Get-NetRoute -DestinationPrefix '0.0.0.0/0' | Sort-Object RouteMetric | Select-Object -First 1).InterfaceIndex).IPAddress; docker compose run --rm --service-ports dev
  ```

Este comando instalará las dependencias dentro del volumen Linux aislado (`node_modules_cache`), expondrá los puertos `8081`, `19000` y `19001` e iniciará Metro Bundler (`npx expo start --clear`).

> **Nota:** Si Expo pregunta en consola si deseas iniciar sesión, baja con las flechas hasta **`Proceed anonymously`** y presiona **Enter**. Luego espera el código QR en la terminal y escanéalo con **Expo Go** en tu teléfono (conectado a la misma red Wi-Fi) para probar los cambios en tiempo real.

---

### Fase 2: Compilar el APK tras comprobar todos los cambios

#### Paso 3 — Detener el servidor de desarrollo

Una vez verificados todos los cambios en Expo Go, presiona `Ctrl + C` en la terminal donde está corriendo el servicio `dev` (o abre otra terminal en la raíz del proyecto).

#### Paso 4 — Generar el instalador `.apk`

Ejecuta el servicio `builder`:

```bash
docker compose run --rm builder
```

El contenedor ejecutará `npm install`, `npx expo prebuild --platform android --clean` y `./gradlew assembleRelease`, dejando el archivo compilado en:

```text
output/Patapon3Companion.apk
```

---

## Gestión del entorno Docker (Detener y Activar)

### Cómo detener el entorno al terminar de programar

1. Presiona `Ctrl + C` en la terminal donde está corriendo el servidor de desarrollo.
2. Ejecuta el siguiente comando para detener y liberar los contenedores en ejecución:

```bash
docker compose down
```

> `docker compose down` **no borra** tus dependencias ni cachés guardadas: todo se conserva en los volúmenes nombrados `node_modules_cache` y `gradle_cache`, por lo que no tendrás que volver a descargar todo desde cero.

### Cómo volver a activarlo en cualquier momento (una vez ya instalado)

1. Entra a la carpeta del proyecto:
   ```bash
   cd patapon-companion
   ```
2. Vuelve a ejecutar el comando de arranque con detección automática de IP de tu sistema operativo (**Paso 2**). Funcionará inmediatamente incluso si cambiaste de red Wi-Fi, reutilizando la imagen y los volúmenes ya creados.
