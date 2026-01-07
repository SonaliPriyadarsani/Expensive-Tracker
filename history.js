document.addEventListener("DOMContentLoaded", () => {
  const user = JSON.parse(localStorage.getItem("loggedInUser"));
  if (!user) {
    window.location.href = "login.html";
    return;
  }

  const logoutBtn = document.getElementById("logoutBtn");
  logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("loggedInUser");
    window.location.href = "login.html";
  });

  const historyContainer = document.getElementById("historyContainer");

  const now = new Date();
  const currentYear = now.getFullYear();
  const regDate = new Date(user.registerDate || now); // store registerDate when user signs up

  function renderHistory() {
    historyContainer.innerHTML = "";

    for (let year = regDate.getFullYear(); year <= currentYear; year++) {
      let yearTotalIncome = 0;
      let yearTotalExpense = 0;

      const yearCard = document.createElement("div");
      yearCard.className = "card mb-4 shadow-sm";
      yearCard.innerHTML = `<div class="card-header bg-primary text-white"><h5>${year}</h5></div>`;

      const yearBody = document.createElement("div");
      yearBody.className = "card-body";

      const table = document.createElement("table");
      table.className = "table table-bordered";
      table.innerHTML = `
        <thead>
          <tr>
            <th>Month</th>
            <th>Income</th>
            <th>Expense</th>
            <th>Balance</th>
            <th>Transactions</th>
          </tr>
        </thead>
        <tbody></tbody>
      `;

      const tbody = table.querySelector("tbody");

      const startMonth = (year === regDate.getFullYear()) ? regDate.getMonth() + 1 : 1;
      const endMonth = (year === currentYear) ? now.getMonth() + 1 : 12;

      for (let m = startMonth; m <= endMonth; m++) {
        const keyIncome = `income_${year}-${m}_${user.email}`;
        const keyTransactions = `transactions_${year}-${m}_${user.email}`;

        const income = parseFloat(localStorage.getItem(keyIncome)) || 0;
        const transactions = JSON.parse(localStorage.getItem(keyTransactions)) || [];
        const expense = transactions.filter(t => t.amount < 0).reduce((s, t) => s + Math.abs(t.amount), 0);
        const balance = income - expense;

        yearTotalIncome += income;
        yearTotalExpense += expense;

        const tr = document.createElement("tr");
        tr.innerHTML = `
          <td>${new Date(year, m - 1).toLocaleString("default", { month: "long" })}</td>
          <td>₹${income.toFixed(2)}</td>
          <td>₹${expense.toFixed(2)}</td>
          <td>₹${balance.toFixed(2)}</td>
          <td>
            ${transactions.length > 0
              ? transactions.map(t => `<div>${t.desc} (${t.amount > 0 ? "+" : "-"}₹${Math.abs(t.amount)})</div>`).join("")
              : "<em>No transactions</em>"
            }
          </td>
        `;
        tbody.appendChild(tr);
      }

      const summaryRow = document.createElement("tr");
      summaryRow.className = "table-secondary fw-bold";
      summaryRow.innerHTML = `
        <td>Total</td>
        <td>₹${yearTotalIncome.toFixed(2)}</td>
        <td>₹${yearTotalExpense.toFixed(2)}</td>
        <td>₹${(yearTotalIncome - yearTotalExpense).toFixed(2)}</td>
        <td></td>
      `;
      tbody.appendChild(summaryRow);

      yearBody.appendChild(table);
      yearCard.appendChild(yearBody);
      historyContainer.appendChild(yearCard);
    }
  }

  renderHistory();
});
