// src/components/ChartSection.jsx
import React from "react";
import Chart from "react-apexcharts";

export default function ChartSection() {
  const series = [
    { name: "ROI", data: [20, 40, 60, 80, 100] } // replace with your real values
  ];

  const options = {
    chart: {
      id: "roi-chart",
      toolbar: { show: true },
      animations: { enabled: true }
    },
    stroke: {
      curve: "smooth",
      width: 5
    },
    colors: ["#b27702"], // same color as original SVG line
    xaxis: {
      categories: ["2024", "2025", "2026", "2027", "2028"]
    },
    yaxis: {
      min: 0,
      max: 100,
      tickAmount: 10
    },
    grid: {
      borderColor: "#e0e0e0",
      strokeDashArray: 0
    },
    tooltip: {
      enabled: true
    },
    legend: { show: false }
  };

  return (
    <section className="section-chart">
      <span id="charts" className="block h-0 overflow-hidden"></span>

      <div className="max-w-6xl mx-auto py-5 px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {/* Left column */}
          <div className="pt-4">
            <h2
              className="section-heading mt-2"
              style={{ "--clr-strip-bg": "#d7d7d7", "--clr-strip": "var(--clr-p)" }}
            >
              ROI Maximized
            </h2>

            <p className="font-bold mb-4 text-lg text-center">
              Double Your Investment: Dubai’s Residential Market Set for 100% ROI
            </p>

            <p className="text-sm leading-relaxed">
              Dubai's Residential Property Market is Set to Experience a 100% Growth
              in Investment Value Over the Next Five Years. This Surge is Fueled by an
              Increasing Demand for Luxury Apartments and Villas, Driven by a Thriving
              Economy, an Influx of Expatriates, and Attractive Government Incentives.
              As Dubai Continues to Expand Its Infrastructure and Enhance Its Quality
              of Life, Residential Properties Are Expected to Offer High Returns,
              Making It a Prime Destination for Investors Seeking Substantial Long-term Gains.
            </p>
          </div>

          {/* Right column - ApexCharts */}
          <div>
            <div className="chart min-h-[365px]" >
              <Chart options={options} series={series} type="line" height={350} />
              {/* <img src="../Assets/roi-chart.svg" alt="headerlogo" className="w-auto h-auto" /> */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
