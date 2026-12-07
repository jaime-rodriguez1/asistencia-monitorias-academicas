import { useState, useEffect } from "react";
import { collection, getDocs, addDoc } from "firebase/firestore";
import { db, isFirebaseConfigured } from "../../firebase/config.js";
import "./SelectorMonitoria.css";

const MATERIAS_EJEMPLO = [
  {
    asignatura: "Programación Web",
    monitor: "Laura Martínez",
    salon: "Lab 301",
  },
  {
    asignatura: "Estructuras de Datos",
    monitor: "Carlos Andrés Gómez",
    salon: "Sala B-204",
  },
  {
    asignatura: "Bases de Datos",
    monitor: "Sofía Ramírez",
    salon: "Lab 105",
  },
  {
    asignatura: "Algoritmos y Programación",
    monitor: "Miguel Ángel Torres",
    salon: "Aula 402",
  },
];

const obtenerMateriasFirestore = async () => {
  const querySnapshot = await getDocs(collection(db, "materias"));
  return querySnapshot.docs
    .map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }))
    .sort((a, b) =>
      (a.asignatura || "").localeCompare(b.asignatura || "", "es")
    );
};

const SelectorMonitoria = ({ materiaSeleccionada, onSeleccionarMateria }) => {
  const [materias, setMaterias] = useState([]);
  const [cargando, setCargando] = useState(isFirebaseConfigured);
  const [precargando, setPrecargando] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isFirebaseConfigured) {
      return undefined;
    }

    let activo = true;

    const consultarMaterias = async () => {
      try {
        const listaMaterias = await obtenerMateriasFirestore();
        if (activo) {
          setMaterias(listaMaterias);
          setError("");
        }
      } catch (err) {
        console.error("Error al consultar la colección materias:", err);
        if (activo) {
          setError(
            "No se pudieron consultar las materias en Firestore. Verifica tu configuración y reglas de seguridad."
          );
        }
      } finally {
        if (activo) {
          setCargando(false);
        }
      }
    };

    consultarMaterias();

    return () => {
      activo = false;
    };
  }, []);

  const handleActualizar = async () => {
    if (!isFirebaseConfigured) return;

    setCargando(true);
    setError("");
    try {
      const listaMaterias = await obtenerMateriasFirestore();
      setMaterias(listaMaterias);
    } catch (err) {
      console.error("Error al consultar la colección materias:", err);
      setError(
        "No se pudieron consultar las materias en Firestore. Verifica tu configuración y reglas de seguridad."
      );
    } finally {
      setCargando(false);
    }
  };

  const handlePrecargarMaterias = async () => {
    setPrecargando(true);
    setError("");
    try {
      for (const materia of MATERIAS_EJEMPLO) {
        await addDoc(collection(db, "materias"), materia);
      }
      const listaMaterias = await obtenerMateriasFirestore();
      setMaterias(listaMaterias);
    } catch (err) {
      console.error("Error al precargar materias:", err);
      setError(
        "No fue posible precargar las materias en Firestore. Revisa los permisos de escritura."
      );
    } finally {
      setPrecargando(false);
    }
  };

  return (
    <section className="panel-card" aria-labelledby="titulo-selector-monitoria">
      <div className="panel-card__header">
        <div>
          <p className="panel-card__step">Paso 01 · Colección materias</p>
          <h2 id="titulo-selector-monitoria" className="panel-card__title">
            Monitorías programadas
          </h2>
          <p className="panel-card__desc">
            Elige la asignatura a la que asistes hoy para habilitar el registro.
          </p>
        </div>

        <div className="selector-actions">
          <button
            id="btn-recargar-materias"
            type="button"
            className="selector-refresh-btn"
            onClick={handleActualizar}
            disabled={cargando || precargando || !isFirebaseConfigured}
            title="Volver a consultar la colección materias en Firestore"
          >
            Actualizar
          </button>
        </div>
      </div>

      {!isFirebaseConfigured ? (
        <div className="selector-state">
          <p className="selector-state__title">
            Conexión con Firebase pendiente
          </p>
          <p className="selector-state__text">
            Agrega tus credenciales de Firebase en <code>src/firebase/config.js</code>{" "}
            (o en un archivo <code>.env</code>) para cargar automáticamente la
            colección <code>materias</code>.
          </p>
        </div>
      ) : cargando ? (
        <div className="selector-list" aria-busy="true" aria-label="Cargando materias">
          <div className="selector-skeleton" />
          <div className="selector-skeleton" />
          <div className="selector-skeleton" />
        </div>
      ) : error ? (
        <div className="selector-state selector-state--error" role="alert">
          <p className="selector-state__title">Error de consulta</p>
          <p className="selector-state__text">{error}</p>
        </div>
      ) : materias.length === 0 ? (
        <div className="selector-state">
          <p className="selector-state__title">
            No hay materias en la colección <code>materias</code>
          </p>
          <p className="selector-state__text">
            Puedes crear los documentos manualmente en Firebase Console (campos:{" "}
            <code>asignatura</code>, <code>monitor</code>, <code>salon</code>) o
            precargar 4 materias de ejemplo ahora mismo.
          </p>
          <button
            id="btn-precargar-materias"
            type="button"
            className="selector-seed-btn"
            onClick={handlePrecargarMaterias}
            disabled={precargando}
          >
            {precargando
              ? "Precargando materias..."
              : "Precargar 4 materias de ejemplo"}
          </button>
        </div>
      ) : (
        <div
          id="lista-selector-monitorias"
          className="selector-list"
          role="radiogroup"
          aria-label="Seleccionar monitoría"
        >
          {materias.map((materia) => {
            const estaSeleccionada = materiaSeleccionada?.id === materia.id;
            return (
              <button
                key={materia.id}
                id={`opcion-materia-${materia.id}`}
                type="button"
                role="radio"
                aria-checked={estaSeleccionada}
                className={`materia-option${
                  estaSeleccionada ? " materia-option--selected" : ""
                }`}
                onClick={() => onSeleccionarMateria(materia)}
              >
                <div className="materia-option__body">
                  <span className="materia-option__title">
                    {materia.asignatura}
                  </span>
                  <div className="materia-option__meta">
                    <span className="materia-option__monitor">
                      Monitor: <strong>{materia.monitor}</strong>
                    </span>
                    {materia.salon && (
                      <span className="materia-option__salon">
                        {materia.salon}
                      </span>
                    )}
                  </div>
                </div>

                <span
                  className="materia-option__indicator"
                  aria-hidden="true"
                >
                  {estaSeleccionada && (
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 12 12"
                      fill="none"
                    >
                      <path
                        d="M2.5 6.2L4.9 8.6L9.5 3.6"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
};

export default SelectorMonitoria;
