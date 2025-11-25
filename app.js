/* Load JSON data, render chart, and fill table */

async function loadBudgetData() {
  try {
    const response = await fetch("data/budget.json");
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }

    const data = await response.json();
    renderTable(data);
    renderChart(data);
  } catch (error) {
    console.error("Error loading budget data:", error);
    const tableBody = document.getElementById("budget-table-body");
    if (tableBody) {
      tableBody.innerHTML =
        '<tr><td colspan="4">Unable to load data at the moment.</td></tr>';
    }
  }
}

/* Fill HTML table body */

function renderTable(data) {
  const tbody = document.getElementById("budget-table-body");
  if (!tbody) return;

  tbody.innerHTML = "";

  data.forEach((row) => {
    const tr = document.createElement("tr");

    const yearCell = document.createElement("th");
    yearCell.scope = "row";
    yearCell.textContent = row.year;

    const healthCell = document.createElement("td");
    healthCell.textContent = row.health.toFixed(1);

    const educationCell = document.createElement("td");
    educationCell.textContent = row.education.toFixed(1);

    const climateCell = document.createElement("td");
    climateCell.textContent = row.climate.toFixed(1);

    tr.appendChild(yearCell);
    tr.appendChild(healthCell);
    tr.appendChild(educationCell);
    tr.appendChild(climateCell);

    tbody.appendChild(tr);
  });
}

/* Render Chart.js line chart */

function renderChart(data) {
  const ctx = document.getElementById("budgetChart");
  if (!ctx) return;

  const labels = data.map((item) => item.year);

  const healthValues = data.map((item) => item.health);
  const educationValues = data.map((item) => item.education);
  const climateValues = data.map((item) => item.climate);

  new Chart(ctx, {
    type: "line",
    data: {
      labels,
      datasets: [
        {
          label: "Health",
          data: healthValues,
          borderWidth: 2,
          tension: 0.2
        },
        {
          label: "Education",
          data: educationValues,
          borderWidth: 2,
          tension: 0.2
        },
        {
          label: "Climate",
          data: climateValues,
          borderWidth: 2,
          tension: 0.2
        }
      ]
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          position: "bottom"
        },
        tooltip: {
          callbacks: {
            label(context) {
              const value = context.parsed.y;
              return `${context.dataset.label}: ${value.toFixed(1)} B$`;
            }
          }
        }
      },
      scales: {
        y: {
          title: {
            display: true,
            text: "Billions of dollars"
          }
        },
        x: {
          title: {
            display: true,
            text: "Year"
          }
        }
      }
    }
  });
}

/* Run on load */

document.addEventListener("DOMContentLoaded", loadBudgetData);