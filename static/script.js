const symbolEl = document.getElementById("symbol");
const priceEl = document.getElementById("price");
const changeEl = document.getElementById("change");
const percentEl = document.getElementById("percent");
const ctx = document.getElementById("chart").getContext("2d");

let labels = [];
let prices = [];

const chart = new Chart(ctx, {
  type: 'line',
  data: {
    labels: labels,
    datasets: [{
      label: 'Stock Price ($)',
      data: prices,
      borderColor: '#3b82f6',
      backgroundColor: 'rgba(59,130,246,0.2)',
      tension: 0.3,
      fill: true
    }]
  },
  options: {
    scales: {
      x: { ticks: { color: "#aaa" } },
      y: { ticks: { color: "#aaa" } }
    },
    plugins: {
      legend: { labels: { color: "white" } }
    }
  }
});

async function fetchData() {
  try {
    const res = await fetch("/data");
    const data = await res.json();

    if (data.error) throw new Error(data.error);

    const time = new Date().toLocaleTimeString();
    labels.push(time);
    prices.push(data.current);

    if (labels.length > 30) { // Keep only last 30 data points
      labels.shift();
      prices.shift();
    }

    chart.update();

    symbolEl.textContent = data.symbol;
    priceEl.textContent = data.current.toFixed(2);
    changeEl.textContent = (data.change >= 0 ? "+" : "") + data.change.toFixed(2);
    percentEl.textContent = (data.percent >= 0 ? "+" : "") + data.percent.toFixed(2) + "%";

    changeEl.className = data.change >= 0 ? "positive" : "negative";
    percentEl.className = data.percent >= 0 ? "positive" : "negative";

  } catch (err) {
    console.error("Error fetching stock data:", err);
  }
}

// Fetch data every 2 seconds
setInterval(fetchData, 2000);
fetchData();
