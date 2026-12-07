import { useState } from "react";
import SelectorMonitoria from "./components/SelectorMonitoria/SelectorMonitoria.jsx";
import RegistrarAsistencia from "./components/RegistrarAsistencia/RegistrarAsistencia.jsx";
import ListaAsistencias from "./components/ListaAsistencias/ListaAsistencias.jsx";
import { isFirebaseConfigured } from "./firebase/config.js";
import "./App.css";

const HOY = new Date();
const FECHA_ISO = HOY.toISOString().slice(0, 10);
const FECHA_HOY = HOY.toLocaleDateString("es-CO", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
});

const App = () => {
  const [materiaSeleccionada, setMateriaSeleccionada] = useState(null);

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="app-header__inner">
          <div>
            <p className="app-header__kicker">Monitorías de Programación</p>
            <h1 className="app-header__title">
              Registro de Asistencia Académica
            </h1>
            <p className="app-header__subtitle">
              Selecciona la sesión de refuerzo programada y registra los
              estudiantes asistentes directamente en Cloud Firestore.
            </p>
          </div>
          <time className="app-header__date" dateTime={FECHA_ISO}>
            {FECHA_HOY}
          </time>
        </div>
      </header>

      <main className="app-main">
        {!isFirebaseConfigured && (
          <div className="config-banner" role="note">
            <strong>Configura tu proyecto de Firebase para iniciar</strong>
            Copia <code>.env.example</code> como <code>.env</code> con las
            credenciales de tu app web en Firebase Console, o reemplaza los
            valores en <code>src/firebase/config.js</code> y reinicia el
            servidor de Vite.
          </div>
        )}

        <div className="workspace-grid">
          <SelectorMonitoria
            materiaSeleccionada={materiaSeleccionada}
            onSeleccionarMateria={setMateriaSeleccionada}
          />
          <RegistrarAsistencia
            key={materiaSeleccionada?.id ?? "sin-materia"}
            materiaSeleccionada={materiaSeleccionada}
          />
        </div>

        <ListaAsistencias materiaSeleccionada={materiaSeleccionada} />
      </main>

      <footer className="app-footer">
        <div className="app-footer__inner">
          <span>Sistema de control de monitorías · React + Vite + Firebase</span>
          <span className="app-footer__collections">
            Firestore: materias → asistencias
          </span>
        </div>
      </footer>
    </div>
  );
};

export default App;
