let balance = 0;
let transactions = { entradas: [], custos: [] };

const balanceEl = document.getElementById("balance");

document.getElementById("date").innerText = new Date().toLocaleDateString(
  "pt-BR",
);

document.getElementById("addBtn").onclick = () => {
  const desc = document.getElementById("desc").value.trim();
  const value = parseFloat(
    document.getElementById("value").value.replace(",", "."),
  );
  const type = document.getElementById("type").value;

  if (!desc || isNaN(value) || value <= 0) return;

  if (type === "entrada") {
    balance += value;
    transactions.entradas.push({ desc, value });
  } else {
    balance -= value;
    transactions.custos.push({ desc, value });
  }

  updateTables();
  updateCharts();
  updateBalance();

  document.getElementById("desc").value = "";
  document.getElementById("value").value = "";

  document
    .querySelector(".form-card")
    .animate(
      [
        { transform: "scale(1)" },
        { transform: "scale(1.03)" },
        { transform: "scale(1)" },
      ],
      { duration: 250 },
    );
};

/* CHARTS */
const pie = new Chart(document.getElementById("pie"), {
  type: "doughnut",
  data: {
    labels: ["Entradas", "Custos"],
    datasets: [
      {
        data: [0, 0],
        backgroundColor: ["#4caf50", "#f44336"],
      },
    ],
  },
});

const bar = new Chart(document.getElementById("bar"), {
  type: "bar",
  data: {
    labels: ["Entradas", "Custos"],
    datasets: [
      {
        data: [0, 0],
        backgroundColor: ["#4caf50", "#f44336"],
      },
    ],
  },
});


function updateTables() {
  const entradas = document.querySelector("#entradasTable tbody");
  const custos = document.querySelector("#custosTable tbody");

  entradas.innerHTML = "";
  custos.innerHTML = "";

  transactions.entradas.forEach((t, i) => {
    entradas.innerHTML += `
      <tr>
        <td>${t.desc}</td>
        <td>R$ ${t.value.toFixed(2)}</td>
        <td><button onclick="removeItem('entradas', ${i})">X</button></td>
      </tr>`;
  });

  transactions.custos.forEach((t, i) => {
    custos.innerHTML += `
      <tr>
        <td>${t.desc}</td>
        <td>R$ ${t.value.toFixed(2)}</td>
        <td><button onclick="removeItem('custos', ${i})">X</button></td>
      </tr>`;
  });
}

function removeItem(type, index) {
  const item = transactions[type][index];
  if (type === "entradas") balance -= item.value;
  else balance += item.value;

  transactions[type].splice(index, 1);
  updateTables();
  updateCharts();
  updateBalance();
}

function updateBalance() {
  balanceEl.innerText = `R$ ${balance.toLocaleString("pt-BR", {
    minimumFractionDigits: 2,
  })}`;
}

function updateCharts() {
  const entradasTotal = transactions.entradas.reduce((s, t) => s + t.value, 0);
  const custosTotal = transactions.custos.reduce((s, t) => s + t.value, 0);

  pie.data.datasets[0].data = [entradasTotal, custosTotal];
  bar.data.datasets[0].data = [entradasTotal, custosTotal];

  pie.update();
  bar.update();
}
