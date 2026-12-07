import { useState, useEffect } from "react";
import { collection, onSnapshot, query, where } from "firebase/firestore";
import { db, isFirebaseConfigured } from "../../firebase/config.js";
import "./ListaAsistencias.css";

const ListaAsistencias = ({ materiaSeleccionada }) => {
  const asignaturaFiltro = materiaSeleccionada?.asignatura ?? "__todas__";
  const [estado, setEstado] = useState({
    clave: "",
    registros: [],
    error: "",
  });

  useEffect(() => {
    if (!isFirebaseConfigured) {
      return undefined;
    }

    const coleccionRef = collection(db, "asistencias");
    const consulta = materiaSeleccionada
      ? query(
          coleccionRef,
          where("asignatura", "==", materiaSeleccionada.asignatura)
        )
      : coleccionRef;

    const unsubscribe = onSnapshot(
      consulta,
      (snapshot) => {
        const registros = snapshot.docs
          .map((doc) => ({
            id: doc.id,
            ...doc.data(),
          }))
          .sort((a, b) =>
            (b.fechaRegistro || "").localeCompare(a.fechaRegistro || "")
          );
        setEstado({
          clave: asignaturaFiltro,
          registros,
          error: "",
        });
      },
      (err) => {
        console.error("Error al escuchar la colección asistencias:", err);
        setEstado({
          clave: asignaturaFiltro,
          registros: [],
          error: "No se pudieron cargar las asistencias registradas.",
        });
      }
    );

    return () => unsubscribe();
  }, [materiaSeleccionada, asignaturaFiltro]);

  const cargando = isFirebaseConfigured && estado.clave !== asignaturaFiltro;
  const asistencias = cargando ? [] : estado.registros;
  const error = cargando ? "" : estado.error;

  return (
    <section className="panel-card" aria-labelledby="titulo-lista-asistencias">
      <div className="panel-card__header">
        <div>
          <p className="panel-card__step">Consulta en tiempo real · onSnapshot</p>
          <h2 id="titulo-lista-asistencias" className="panel-card__title">
            {materiaSeleccionada
              ? `Asistentes en ${materiaSeleccionada.asignatura}`
              : "Asistencias registradas"}
          </h2>
          <p className="panel-card__desc">
            {materiaSeleccionada
              ? `Monitor a cargo: ${materiaSeleccionada.monitor}`
              : "Listado general de estudiantes registrados en todas las monitorías."}
          </p>
        </div>

        <span className="asistencias-badge" aria-live="polite">
          {asistencias.length}{" "}
          {asistencias.length === 1 ? "registro" : "registros"}
        </span>
      </div>

      {!isFirebaseConfigured ? (
        <div className="asistencias-empty">
          Conecta tu proyecto de Firebase para visualizar los registros de
          asistencia en tiempo real.
        </div>
      ) : cargando ? (
        <div className="asistencias-empty">Cargando asistencias...</div>
      ) : error ? (
        <div className="asistencias-empty" role="alert">
          {error}
        </div>
      ) : asistencias.length === 0 ? (
        <div className="asistencias-empty">
          {materiaSeleccionada
            ? "Aún no hay estudiantes registrados en esta monitoría."
            : "Aún no se han registrado asistencias en Firestore."}
        </div>
      ) : (
        <div className="asistencias-table-wrap">
          <table className="asistencias-table">
            <thead>
              <tr>
                <th>Estudiante</th>
                <th>Semestre</th>
                <th>Asignatura</th>
                <th>Monitor</th>
                <th>Fecha de registro</th>
              </tr>
            </thead>
            <tbody>
              {asistencias.map((item) => (
                <tr key={item.id}>
                  <td className="asistencias-table__student">
                    {item.estudiante}
                  </td>
                  <td>
                    <span className="asistencias-table__semester">
                      Sem. {item.semestre}
                    </span>
                  </td>
                  <td>{item.asignatura}</td>
                  <td>{item.monitor}</td>
                  <td className="asistencias-table__date">
                    {item.fechaRegistro}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
};

export default ListaAsistencias;
