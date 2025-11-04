import { Bar, Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
} from "chart.js";
import { animated } from "react-spring";
import styles from "./Chart.module.css";
import { useState } from "react";

// Registrar los componentes de Chart.js
ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement);

// Datos del gráfico
const data = {
  labels: ["Metepec II", "Xonacatlán", "Tultitlán", "Nicolás Romero I", "Lerma", "San Miguel"],
  datasets: [
    {
      label: "Promedios por planteles",
      data: [8.1, 8.5, 8.0, 7.8, 8.5, 4.5],
      backgroundColor: "#0071e3",
      borderColor: "#0071e3",
      fill: false,
      tension: 0.4,
    },
  ],
};

export const SalesChart = () => {
  const [chartType, setChartType] = useState("bar");

  const handleToggle = () => {
    setChartType(chartType === "bar" ? "line" : "bar");
  };

  return (
    <animated.div className={styles.chartContainer}>
      <center>
        <h2>Promedio por planteles</h2>
      </center>
      <button onClick={handleToggle} className={styles.toggleButton}>
        Cambiar a gráfico de {chartType === "bar" ? "líneas" : "barras"}
      </button>

      {chartType === "bar" ? <Bar data={data} /> : <Line data={data} />}
    </animated.div>
  );
};
