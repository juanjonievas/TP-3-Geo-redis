import { useState } from "react";

function App() {
  const [grupo, setGrupo] = useState("farmacias");
  const [nombre, setNombre] = useState("");
  const [lat, setLat] = useState("");
  const [lng, setLng] = useState("");
  const [resultados, setResultados] = useState([]);
  const [mensaje, setMensaje] = useState("");
  const [seleccionado, setSeleccionado] = useState(null);

  //  AGREGAR LUGAR (PUNTO 2)
  const agregarLugar = async () => {
    if (!grupo || !nombre || !lat || !lng) {
      setMensaje(" Te falta completar datos");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/lugar", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ grupo, nombre, lat, lng }),
      });

      if (!res.ok) {
        throw new Error();
      }

      setMensaje(" Lugar agregado correctamente");
    } catch {
      setMensaje(" Error al agregar el lugar");
    }
  };

  // BUSCAR CERCANOS (PUNTO 3)
  const buscarCercanos = async () => {
    if (!lat || !lng) {
      setMensaje("Te faltan completar datos");
      return;
    }

    try {
      const res = await fetch(
        `http://localhost:5000/cercanos?grupo=${grupo}&lat=${lat}&lng=${lng}`
      );

      if (!res.ok) {
        throw new Error();
      }

      const data = await res.json();

      if (data.length === 0) {
        setMensaje("No se encontró información");
        setResultados([]);
      } else {
        setMensaje("");
        setResultados(data);
      }

      setSeleccionado(null);
    } catch {
      setMensaje("Error al conectar con el servidor");
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>🌍 GeoRedis Turismo</h1>


      <div style={styles.card}>
        <h2>📍 Tu ubicación</h2>
        <input
          style={styles.input}
          placeholder="Latitud (ej: -32.48)"
          onChange={(e) => setLat(e.target.value)}
        />
        <input
          style={styles.input}
          placeholder="Longitud (ej: -58.23)"
          onChange={(e) => setLng(e.target.value)}
        />
      </div>


      <div style={styles.card}>
        <h2>➕ Agregar Lugar</h2>
        <input
          style={styles.input}
          placeholder="Grupo (ej: farmacias)"
          onChange={(e) => setGrupo(e.target.value)}
        />
        <input
          style={styles.input}
          placeholder="Nombre del lugar"
          onChange={(e) => setNombre(e.target.value)}
        />
        <button style={styles.button} onClick={agregarLugar}>
          Agregar
        </button>
      </div>

      <div style={styles.card}>
        <h2>🔎 Buscar cercanos</h2>
        <button style={styles.button} onClick={buscarCercanos}>
          Buscar
        </button>
      </div>

      {mensaje && (
        <p style={{ color: "red", fontWeight: "bold" }}>
          {mensaje}
        </p>
      )}


      <div style={styles.card}>
        <h3>Lugares dentro de 5 km</h3>

        <ul style={{ listStyle: "none", padding: 0 }}>
          {resultados.map((r, i) => (
            <li key={i} style={styles.item}>
              <span>
                {r.nombre} ({r.distancia_km} km)
              </span>

              <button
                style={styles.smallButton}
                onClick={() => setSeleccionado(r)}
              >
                Ver distancia
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/*DISTANCIA (PUNTO 4) */}
      {seleccionado && (
        <div style={styles.resultBox}>
          <h2>📏 Distancia al lugar elegido</h2>
          <p>
            {seleccionado.nombre}: <b>{seleccionado.distancia_km} km</b>
          </p>
        </div>
      )}
    </div>
  );
}


const styles = {
  container: {
    fontFamily: "Arial",
    background: "#f5f6fa",
    minHeight: "100vh",
    padding: 20,
  },
  title: {
    textAlign: "center",
    marginBottom: 20,
  },
  card: {
    background: "white",
    padding: 15,
    marginBottom: 20,
    borderRadius: 10,
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  },
  input: {
    display: "block",
    marginBottom: 10,
    padding: 8,
    width: "100%",
    borderRadius: 5,
    border: "1px solid #ccc",
  },
  button: {
    padding: 10,
    background: "#0984e3",
    color: "white",
    border: "none",
    borderRadius: 5,
    cursor: "pointer",
  },
  smallButton: {
    marginLeft: 10,
    padding: 6,
    background: "#00b894",
    color: "white",
    border: "none",
    borderRadius: 5,
    cursor: "pointer",
  },
  item: {
    background: "#dfe6e9",
    padding: 10,
    marginBottom: 8,
    borderRadius: 8,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  resultBox: {
    background: "#ffeaa7",
    padding: 15,
    borderRadius: 10,
    textAlign: "center",
    fontSize: 18,
  },
};

export default App;
