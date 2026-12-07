import { useState } from "react";
import { collection, addDoc } from "firebase/firestore";
import { db, isFirebaseConfigured } from "../../firebase/config.js";
import "./RegistrarAsistencia.css";

const RegistrarAsistencia = ({ materiaSeleccionada }) => {
  const [estudiante, setEstudiante] = useState("");
  const [semestre, setSemestre] = useState("");
  const [guardando, setGuardando] = useState(false);
  const [estadoEnvio, setEstadoEnvio] = useState({ tipo: "", mensaje: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setEstadoEnvio({ tipo: "", mensaje: "" });

    if (!isFirebaseConfigured) {
      setEstadoEnvio({
        tipo: "error",
        mensaje:
          "Configura tus credenciales de Firebase en src/firebase/config.js antes de registrar asistencias.",
      });
      return;
    }

    if (!materiaSeleccionada) {
      setEstadoEnvio({
        tipo: "error",
        mensaje: "Debes seleccionar una monitoría antes de registrar asistencia.",
      });
      return;
    }

    const nombreLimpio = estudiante.trim();
    const semestreNumero = Number(semestre);

    if (!nombreLimpio) {
      setEstadoEnvio({
        tipo: "error",
        mensaje: "Ingresa tu nombre completo.",
      });
      return;
    }

    if (
      !Number.isInteger(semestreNumero) ||
      semestreNumero < 1 ||
      semestreNumero > 12
    ) {
      setEstadoEnvio({
        tipo: "error",
        mensaje: "Ingresa un número de semestre válido (entre 1 y 12).",
      });
      return;
    }

    const fechaRegistro = new Date().toLocaleString("es-CO", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });

    const nuevoDocumento = {
      asignatura: materiaSeleccionada.asignatura,
      monitor: materiaSeleccionada.monitor,
      estudiante: nombreLimpio,
      semestre: semestreNumero,
      fechaRegistro,
    };

    setGuardando(true);
    try {
      await addDoc(collection(db, "asistencias"), nuevoDocumento);

      setEstudiante("");
      setSemestre("");
      setEstadoEnvio({
        tipo: "success",
        mensaje: `Asistencia registrada para ${nombreLimpio} en ${materiaSeleccionada.asignatura} (${fechaRegistro}).`,
      });
    } catch (err) {
      console.error("Error al guardar la asistencia en Firestore:", err);
      setEstadoEnvio({
        tipo: "error",
        mensaje:
          "No se pudo guardar la asistencia en Firestore. Revisa tu conexión y las reglas de escritura.",
      });
    } finally {
      setGuardando(false);
    }
  };

  return (
    <section className="panel-card" aria-labelledby="titulo-registrar-asistencia">
      <div className="panel-card__header">
        <div>
          <p className="panel-card__step">Paso 02 · Colección asistencias</p>
          <h2 id="titulo-registrar-asistencia" className="panel-card__title">
            Registrar asistencia
          </h2>
          <p className="panel-card__desc">
            Completa tus datos para confirmar tu participación en la sesión.
          </p>
        </div>
      </div>

      {!materiaSeleccionada ? (
        <div className="asistencia-empty">
          <p className="asistencia-empty__title">
            Ninguna monitoría seleccionada
          </p>
          <p className="asistencia-empty__text">
            Selecciona una asignatura en la lista de monitorías programadas para
            habilitar el formulario de asistencia.
          </p>
        </div>
      ) : (
        <>
          <div className="session-summary" aria-live="polite">
            <span className="session-summary__label">Monitoría seleccionada</span>
            <span className="session-summary__subject">
              {materiaSeleccionada.asignatura}
            </span>
            <div className="session-summary__details">
              <span>
                Monitor: <strong>{materiaSeleccionada.monitor}</strong>
              </span>
              {materiaSeleccionada.salon && (
                <span className="session-summary__room">
                  Salón: {materiaSeleccionada.salon}
                </span>
              )}
            </div>
          </div>

          <form
            id="form-registrar-asistencia"
            className="asistencia-form"
            onSubmit={handleSubmit}
            noValidate
          >
            <div className="form-field">
              <label htmlFor="input-estudiante" className="form-field__label">
                Nombre completo del estudiante
              </label>
              <input
                id="input-estudiante"
                name="estudiante"
                type="text"
                className="form-field__input"
                placeholder="Ej. Ana María Rodríguez"
                value={estudiante}
                onChange={(e) => setEstudiante(e.target.value)}
                disabled={guardando}
                autoComplete="name"
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="input-semestre" className="form-field__label">
                Semestre actual
              </label>
              <input
                id="input-semestre"
                name="semestre"
                type="number"
                min="1"
                max="12"
                step="1"
                className="form-field__input"
                placeholder="Ej. 4"
                value={semestre}
                onChange={(e) => setSemestre(e.target.value)}
                disabled={guardando}
                required
              />
              <span className="form-field__hint">
                Ingresa un número entero del 1 al 12.
              </span>
            </div>

            {estadoEnvio.mensaje && (
              <div
                className={`form-feedback form-feedback--${estadoEnvio.tipo}`}
                role={estadoEnvio.tipo === "error" ? "alert" : "status"}
              >
                {estadoEnvio.mensaje}
              </div>
            )}

            <button
              id="btn-registrar-asistencia"
              type="submit"
              className="submit-btn"
              disabled={guardando}
            >
              {guardando ? "Registrando..." : "Registrar Asistencia"}
            </button>
          </form>
        </>
      )}
    </section>
  );
};

export default RegistrarAsistencia;
