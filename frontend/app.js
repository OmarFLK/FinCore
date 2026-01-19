/* =========================
   FAKE LOADING (OK)
========================= */
window.addEventListener("load", () => {
  const loading = document.getElementById("loading-screen");

  const TYPING_TIME = 2000;
  const EXTRA_DELAY = 300;
  const FADE_TIME = 800;

  setTimeout(() => {
    loading.style.opacity = "0";
    startEntranceAnimations();

    setTimeout(() => {
      loading.remove();
    }, FADE_TIME);
  }, TYPING_TIME + EXTRA_DELAY);
});

/* =========================
   ENTRADA DO SITE
========================= */
function startEntranceAnimations() {
  document
    .querySelectorAll(
      ".header-content h1, .header-content i, #date, .form-card, .table-card, .chart-card",
    )
    .forEach((el) => {
      el.style.animationPlayState = "running";
    });
}

/* =========================
   ESTADO
========================= */
let balance = 0;
let transactions = {
  entradas: [],
  custos: [],
};

document.getElementById("date").innerText = new Date().toLocaleDateString(
  "pt-BR",
);

/* =========================
   ADD TRANSACTION
========================= */
document.getElementById("addBtn").onclick = () => {
  const desc = document.getElementById("desc").value.trim();
  const value = parseFloat(
    document.getElementById("value").value.replace(",", "."),
  );
  const type = document.getElementById("type").value;

  if (!desc || isNaN(value) || value <= 0) return;

  if (type === "entrada") {
    transactions.entradas.push({ desc, value });
  } else {
    transactions.custos.push({ desc, value });
  }

  updateBalance();
  updateTables();
  updateCharts();

  document.getElementById("desc").value = "";
  document.getElementById("value").value = "";

  document
    .querySelector(".form-card")
    .animate(
      [
        { transform: "scale(1)" },
        { transform: "scale(1.035)" },
        { transform: "scale(1)" },
      ],
      { duration: 260, easing: "ease-out" },
    );
};

/* =========================
   BALANCE
========================= */
function updateBalance() {
  const entradasTotal = transactions.entradas.reduce((s, t) => s + t.value, 0);
  const custosTotal = transactions.custos.reduce((s, t) => s + t.value, 0);
  balance = entradasTotal - custosTotal;
}

/* =========================
   CENTER TEXT PLUGIN (FIX REAL)
========================= */
const centerTextPlugin = {
  id: "centerText",
  afterDraw(chart) {
    const { ctx, chartArea } = chart;
    if (!chartArea) return;

    const x = (chartArea.left + chartArea.right) / 2;
    const y = (chartArea.top + chartArea.bottom) / 2;

    ctx.save();
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = "bold 22px Segoe UI";

    ctx.fillStyle = balance >= 0 ? "#4caf50" : "#f44336";

    const valueText =
      "R$ " +
      balance.toLocaleString("pt-BR", {
        minimumFractionDigits: 2,
      });

    ctx.fillText(valueText, x, y);
    ctx.restore();
  },
};

/* =========================
   PIE CHART (DISTRIBUIÇÃO)
========================= */
const pie = new Chart(document.getElementById("pie"), {
  type: "doughnut",
  data: {
    labels: ["Entradas", "Custos"],
    datasets: [
      {
        data: [0, 0],
        backgroundColor: ["#4caf50", "#f44336"],
        hoverBackgroundColor: ["#66bb6a", "#ef5350"],
        borderColor: "#0b1c2d",
        borderWidth: 3,
      },
    ],
  },
  plugins: [ChartDataLabels, centerTextPlugin],
  options: {
    cutout: "70%",
    animation: {
      duration: 700,
      easing: "easeOutQuart",
    },
    plugins: {
      legend: {
        labels: {
          color: "#e6b800",
          font: { size: 14, weight: "bold" },
        },
      },
      datalabels: {
        color: "#fff",
        font: { size: 12, weight: "bold" },
        formatter: (value, context) => {
          const total = context.dataset.data.reduce((a, b) => a + b, 0);
          return total ? ((value / total) * 100).toFixed(1) + "%" : "0%";
        },
      },
    },
  },
});

/* =========================
   BAR CHART (COMPARAÇÃO)
========================= */
const bar = new Chart(document.getElementById("bar"), {
  type: "bar",
  data: {
    labels: ["Entradas", "Custos"],
    datasets: [
      {
        data: [0, 0],
        backgroundColor: ["#e6b800", "#f44336"],
        borderRadius: 8,
      },
    ],
  },
  plugins: [ChartDataLabels],
  options: {
    animation: {
      duration: 700,
      easing: "easeOutQuart",
    },
    scales: {
      x: {
        ticks: { color: "#e6b800" },
        grid: { color: "rgba(255,255,255,0.05)" },
      },
      y: {
        ticks: { color: "#e6b800" },
        grid: { color: "rgba(255,255,255,0.05)" },
      },
    },
    plugins: {
      legend: { display: false },
      datalabels: {
        color: "#fff",
        font: { size: 14, weight: "bold" },
        anchor: "end",
        align: "top",
        formatter: (value) =>
          "R$ " +
          value.toLocaleString("pt-BR", {
            minimumFractionDigits: 2,
          }),
      },
    },
  },
});

/* =========================
   TABLES
========================= */
function updateTables() {
  const entradas = document.querySelector("#entradasTable tbody");
  const custos = document.querySelector("#custosTable tbody");

  entradas.innerHTML = "";
  custos.innerHTML = "";

  transactions.entradas.forEach((t, i) => {
    entradas.insertAdjacentHTML(
      "beforeend",
      `<tr>
        <td>${t.desc}</td>
        <td>R$ ${t.value.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}</td>
        <td><button onclick="removeItem('entradas', ${i})">X</button></td>
      </tr>`,
    );
  });

  transactions.custos.forEach((t, i) => {
    custos.insertAdjacentHTML(
      "beforeend",
      `<tr>
        <td>${t.desc}</td>
        <td>R$ ${t.value.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}</td>
        <td><button onclick="removeItem('custos', ${i})">X</button></td>
      </tr>`,
    );
  });
}

function removeItem(type, index) {
  transactions[type].splice(index, 1);
  updateBalance();
  updateTables();
  updateCharts();
}

/* =========================
   UPDATE CHARTS
========================= */
function updateCharts() {
  const entradasTotal = transactions.entradas.reduce((s, t) => s + t.value, 0);
  const custosTotal = transactions.custos.reduce((s, t) => s + t.value, 0);

  pie.data.datasets[0].data = [entradasTotal, custosTotal];
  bar.data.datasets[0].data = [entradasTotal, custosTotal];

  pie.update();
  bar.update();
}
