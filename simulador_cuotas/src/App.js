import { useState } from "react";

function App() {
  const [nombre, setNombre] = useState("");
  const [monto, setMonto] = useState("");
  const [tasa, setTasa] = useState("");
  const [plazo, setPlazo] = useState("");

  const [cuota, setCuota] = useState("");
  const [estado, setEstado] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [color, setColor] = useState("");

  function calcular() {
    if (
      nombre === "" ||
      monto === "" ||
      tasa === "" ||
      plazo === ""
    ) {
      alert("Complete todos los campos");
      return;
    }

    if (
      Number(monto) < 0 ||
      Number(tasa) < 0 ||
      Number(plazo) <= 0
    ) {
      alert("No se permiten números negativos");
      return;
    }

    let resultado =
      (Number(monto) +
        (Number(monto) * Number(tasa)) / 100) /
      Number(plazo);

    setCuota(Math.round(resultado));

    if (resultado > 250000) {
      setEstado("Riesgo / Cuota Alta");
      setMensaje("Advertencia de endeudamiento");
      setColor("alert-danger");
    } else if (resultado >= 100000) {
      setEstado("Cuota Moderada");
      setMensaje("Deuda equilibrada");
      setColor("alert-warning");
    } else {
      setEstado("Cuota Cómoda");
      setMensaje("Totalmente asumible");
      setColor("alert-secondary");
    }
  }

  return (
    <div className="container mt-5">
      <div
        className="card p-4 mx-auto"
        style={{ maxWidth: "500px" }}
      >
        <h2 className="text-center mb-4">
          Simulador de Cuotas de Crédito
        </h2>

        <div className="mb-3">
          <label className="form-label">
            Nombre del cliente
          </label>

          <input
            type="text"
            className="form-control"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">
            Monto del préstamo
          </label>

          <input
            type="number"
            className="form-control"
            min="0"
            value={monto}
            onChange={(e) => {
              if (e.target.value >= 0) {
                setMonto(e.target.value);
              }
            }}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">
            Tasa de interés mensual (%)
          </label>

          <input
            type="number"
            className="form-control"
            min="0"
            value={tasa}
            onChange={(e) => {
              if (e.target.value >= 0) {
                setTasa(e.target.value);
              }
            }}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">
            Plazo en meses
          </label>

          <input
            type="number"
            className="form-control"
            min="1"
            value={plazo}
            onChange={(e) => {
              if (
                e.target.value === "" ||
                e.target.value >= 1
              ) {
                setPlazo(e.target.value);
              }
            }}
          />
        </div>

        <button
          className="btn btn-primary"
          onClick={calcular}
        >
          Calcular cuota
        </button>

        {cuota !== "" && (
          <div className={"alert mt-4 " + color}>
            <h4>Resultado</h4>

            <p>
              <strong>Cliente:</strong> {nombre}
            </p>

            <p>
              <strong>Cuota mensual:</strong> ${cuota}
            </p>

            <p>
              <strong>Estado:</strong> {estado}
            </p>

            <p>{mensaje}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;