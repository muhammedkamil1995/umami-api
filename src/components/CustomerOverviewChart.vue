<template>
  <Line :data="chartData" :options="chartOptions" />
</template>

<script>
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "vue-chartjs";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

export default {
  name: "CustomerOverviewChart",
  components: {
    Line,
  },
  props: {
    isDarkTheme: {
      type: Boolean,
      default: false,
    },
  },
  computed: {
    chartData() {
      const orange = "#ff8c42";
      const lightBlue = "#6bb9f0";

      return {
        labels: [
          "Jan",
          "Feb",
          "Mar",
          "Apr",
          "May",
          "Jun",
          "Jul",
          "Aug",
          "Sep",
          "Oct",
          "Nov",
          "Dec",
        ],
        datasets: [
          {
            label: "New Customers",
            backgroundColor: this.isDarkTheme
              ? "rgba(255, 140, 66, 0.3)"
              : "rgba(255, 140, 66, 0.4)",
            borderColor: orange,
            pointBackgroundColor: orange,
            pointBorderColor: "#fff",
            data: [65, 59, 80, 81, 56, 55, 40, 60, 70, 75, 85, 90],
            tension: 0.4,
            fill: true,
            borderWidth: 2,
            pointRadius: 4,
            pointHoverRadius: 6,
          },
          {
            label: "Returning Customers",
            backgroundColor: this.isDarkTheme
              ? "rgba(107, 185, 240, 0.2)"
              : "rgba(107, 185, 240, 0.3)",
            borderColor: lightBlue,
            pointBackgroundColor: lightBlue,
            pointBorderColor: "#fff",
            data: [45, 50, 70, 75, 60, 65, 50, 70, 80, 85, 90, 95],
            tension: 0.4,
            fill: true,
            borderWidth: 2,
            pointRadius: 4,
            pointHoverRadius: 6,
          },
        ],
      };
    },
    chartOptions() {
      const textColor = this.isDarkTheme ? "#e0e0e0" : "#666";
      const gridColor = this.isDarkTheme
        ? "rgba(255, 255, 255, 0.1)"
        : "rgba(0, 0, 0, 0.1)";
      const tooltipBgColor = this.isDarkTheme ? "#333" : "#fff";
      const tooltipBorderColor = this.isDarkTheme ? "#555" : "#ccc";

      return {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            labels: {
              color: textColor,
              font: {
                size: 14,
                family: "Inter, sans-serif",
              },
            },
          },
          tooltip: {
            backgroundColor: tooltipBgColor,
            borderColor: tooltipBorderColor,
            borderWidth: 1,
            titleColor: this.isDarkTheme ? "#ff8c42" : "#333",
            bodyColor: textColor,
            titleFont: {
              family: "Inter, sans-serif",
              weight: "bold",
            },
            bodyFont: {
              family: "Inter, sans-serif",
            },
            boxPadding: 5,
            padding: 10,
            displayColors: true,
            callbacks: {
              label: function (context) {
                let label = context.dataset.label || "";
                if (label) {
                  label += ": ";
                }
                if (context.parsed.y !== null) {
                  label += context.parsed.y + " Customers";
                }
                return label;
              },
            },
          },
        },
        scales: {
          x: {
            grid: {
              color: gridColor,
              drawBorder: false,
            },
            ticks: {
              color: textColor,
              font: {
                family: "Inter, sans-serif",
              },
            },
          },
          y: {
            beginAtZero: true,
            grid: {
              color: gridColor,
              drawBorder: false,
            },
            ticks: {
              color: textColor,
              font: {
                family: "Inter, sans-serif",
              },
              callback: function (value) {
                return value + " C";
              },
            },
          },
        },
      };
    },
  },
};
</script>

<style scoped>
/* No specific scoped styles needed here, Chart.js handles rendering */
</style>
