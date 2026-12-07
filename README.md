# Asistencia a Monitorías Académicas

Aplicación web en **React + Vite (JavaScript)** conectada a **Firebase Cloud Firestore** para que los monitores de programación registren los estudiantes que asisten a sus sesiones de refuerzo según la materia programada.

## Arquitectura y flujo de datos

- **`src/firebase/config.js`**: Inicializa Firebase y exporta la instancia `db` (`getFirestore`).
- **`src/components/SelectorMonitoria/SelectorMonitoria.jsx`**: Consulta la colección `materias` mediante `getDocs` dentro de un `useEffect` y renderiza las monitorías disponibles (asignatura, monitor y salón). Incluye también un botón de precarga rápida si la colección `materias` está vacía.
- **`src/components/RegistrarAsistencia/RegistrarAsistencia.jsx`**: Recibe la materia seleccionada mediante `props` desde `App.jsx`, muestra el formulario para ingresar nombre completo y semestre, valida los datos, guarda el documento en la colección `asistencias` usando `addDoc` y limpia el formulario.
- **`src/components/ListaAsistencias/ListaAsistencias.jsx`**: Escucha en tiempo real la colección `asistencias` mediante `onSnapshot` dentro de un `useEffect` para mostrar los estudiantes registrados en la sesión seleccionada.

## Estructura de colecciones en Firestore

### Colección 1 (consulta): `materias`
Precarga recomendada de 3 o 4 asignaturas con los siguientes campos:

| Campo        | Tipo     | Ejemplo               |
| ------------ | -------- | --------------------- |
| `asignatura` | `string` | `"Programación Web"`  |
| `monitor`    | `string` | `"Laura Martínez"`    |
| `salon`      | `string` | `"Lab 301"`           |

### Colección 2 (escritura): `asistencias`
Se llena desde la interfaz React al presionar **Registrar Asistencia**:

| Campo           | Tipo     | Ejemplo                    |
| --------------- | -------- | -------------------------- |
| `asignatura`    | `string` | `"Programación Web"`       |
| `monitor`       | `string` | `"Laura Martínez"`         |
| `estudiante`    | `string` | `"Ana María Rodríguez"`    |
| `semestre`      | `number` | `4`                        |
| `fechaRegistro` | `string` | `"07/12/2026, 08:25 a. m."`|

## Instalación y ejecución local

1. Instala las dependencias:
   ```bash
   npm install
   ```
2. Configura tus credenciales de Firebase copiando `.env.example` a `.env` (o editando `src/firebase/config.js` directamente):
   ```bash
   cp .env.example .env
   ```
3. Inicia el servidor de desarrollo:
   ```bash
   npm run dev
   ```
4. Compila para producción (opcional):
   ```bash
   npm run build
   ```
