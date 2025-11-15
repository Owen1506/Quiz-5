import React, { useEffect, useState } from "react";
import "./App.css";

export default function App() {

  const [semaforos, setSemaforos] = useState({
    norte: "rojo",
    sur: "rojo",
    este: "rojo",
    oeste: "rojo",
  });

  useEffect(() => {
    let fase = 0;

    const controlador = setInterval(() => {
      fase = (fase + 1) % 4;

      switch (fase) {
        case 0:
          setSemaforos({
            norte: "verde",
            sur: "verde",
            este: "rojo",
            oeste: "rojo",
          });
          break;

        case 1:
          setSemaforos((prev) => ({
            ...prev,
            norte: "amarillo",
            sur: "amarillo",
          }));
          break;

        case 2:
          setSemaforos({
            norte: "rojo",
            sur: "rojo",
            este: "verde",
            oeste: "verde",
          });
          break;

        case 3:
          setSemaforos((prev) => ({
            ...prev,
            este: "amarillo",
            oeste: "amarillo",
          }));
          break;

        default:
          break;
      }

    }, 2000);

    return () => clearInterval(controlador);

  }, []);


  const getLuz = (id, color) => {
    return semaforos[id] === color ? color + " activo" : color;
  };

  return (
    <div className="lienzo">
      <div className="canvas-cruce">

        <div className="carretera carretera-vertical"></div>
        <div className="carretera carretera-horizontal"></div>

        <div className="carretera-linea linea-vertical lv1"></div>
        <div className="carretera-linea linea-vertical lv2"></div>
        <div className="carretera-linea linea-horizontal lh1"></div>
        <div className="carretera-linea linea-horizontal lh2"></div>

        {/* === SEMÁFOROS === */}
        <div className="semaforo sem-norte">
          <div className={`luz ${getLuz("norte", "rojo")}`}></div>
          <div className={`luz ${getLuz("norte", "amarillo")}`}></div>
          <div className={`luz ${getLuz("norte", "verde")}`}></div>
        </div>

        <div className="semaforo sem-sur">
          <div className={`luz ${getLuz("sur", "rojo")}`}></div>
          <div className={`luz ${getLuz("sur", "amarillo")}`}></div>
          <div className={`luz ${getLuz("sur", "verde")}`}></div>
        </div>

        <div className="semaforo sem-este">
          <div className={`luz ${getLuz("este", "rojo")}`}></div>
          <div className={`luz ${getLuz("este", "amarillo")}`}></div>
          <div className={`luz ${getLuz("este", "verde")}`}></div>
        </div>

        <div className="semaforo sem-oeste">
          <div className={`luz ${getLuz("oeste", "rojo")}`}></div>
          <div className={`luz ${getLuz("oeste", "amarillo")}`}></div>
          <div className={`luz ${getLuz("oeste", "verde")}`}></div>
        </div>


        {/* NORTE */}
        <div className={`flecha flecha-norte-recto ${semaforos.norte === "verde" ? "flecha-activa" : ""}`}>
          ↑
        </div>
        <div className={`flecha flecha-norte-giro ${semaforos.norte === "verde" ? "flecha-activa" : ""}`}>
          ↰
        </div>

        {/* SUR */}
        <div className={`flecha flecha-sur-recto ${semaforos.sur === "verde" ? "flecha-activa" : ""}`}>
          ↑
        </div>
        <div className={`flecha flecha-sur-giro ${semaforos.sur === "verde" ? "flecha-activa" : ""}`}>
          ↰
        </div>

        {/* ESTE */}
        <div className={`flecha flecha-este-recto ${semaforos.este === "verde" ? "flecha-activa" : ""}`}>
          ↑
        </div>
        <div className={`flecha flecha-este-giro ${semaforos.este === "verde" ? "flecha-activa" : ""}`}>
          ↰
        </div>

        {/* OESTE */}
        <div className={`flecha flecha-oeste-recto ${semaforos.oeste === "verde" ? "flecha-activa" : ""}`}>
          ↑
        </div>
        <div className={`flecha flecha-oeste-giro ${semaforos.oeste === "verde" ? "flecha-activa" : ""}`}>
          ↰
        </div>

      </div>
    </div>
  );
}
