// script.js
document.addEventListener("DOMContentLoaded", () => {
  const user = JSON.parse(localStorage.getItem("loggedInUser"));
  if (!user) {
    window.location.href = "login.html";
    return;
  }

  const logoutBtn = document.getElementById("logoutBtn");
  const incomeSetup = document.getElementById("incomeSetup");
  const overview = document.getElementById("overview");
  const transactionSection = document.getElementById("transactionSection");
  const incomeDisplay = document.getElementById("incomeDisplay");
  const expenseDisplay = document.getElementById("expenseDisplay");
  const balanceDisplay = document.getElementById("balanceDisplay");
  const saveIncomeBtn = document.getElementById("saveIncomeBtn");
  const updateIncomeBtn = document.getElementById("updateIncomeBtn");
  const transactionList = document.getElementById("transactionList");

  const date = new Date();
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const keyIncome = `income_${year}-${month}_${user.email}`;
  const keyTransactions = `transactions_${year}-${month}_${user.email}`;

  function loadData() {
    const income = parseFloat(localStorage.getItem(keyIncome)) || 0;
    const transactions = JSON.parse(localStorage.getItem(keyTransactions)) || [];

    if (income > 0) {
      incomeSetup.classList.add("d-none");
      overview.classList.remove("d-none");
      transactionSection.classList.remove("d-none");
    }

    updateUI(income, transactions);
  }

  function updateUI(income, transactions) {
    const expense = transactions.filter(t => t.amount < 0).reduce((sum, t) => sum + Math.abs(t.amount), 0);
    const balance = income - expense;

    incomeDisplay.textContent = income.toFixed(2);
    expenseDisplay.textContent = expense.toFixed(2);
    balanceDisplay.textContent = balance.toFixed(2);

    transactionList.innerHTML = "";
    transactions.forEach(t => {
      const li = document.createElement("li");
      li.className = "list-group-item d-flex justify-content-between";
      li.innerHTML = `<span>${t.desc}</span><span>${t.amount > 0 ? "+" : "-"}₹${Math.abs(t.amount)}</span>`;
      transactionList.appendChild(li);
    });
  }

  saveIncomeBtn.addEventListener("click", () => {
    const val = parseFloat(document.getElementById("monthlyIncomeInput").value);
    if (val > 0) {
      localStorage.setItem(keyIncome, val);
      loadData();
    }
  });

  updateIncomeBtn.addEventListener("click", () => {
    incomeSetup.classList.remove("d-none");
  });

  document.getElementById("addTransactionBtn").addEventListener("click", () => {
  const desc = document.getElementById("desc").value.trim();
  const amount = parseFloat(document.getElementById("amount").value);

  // Validation
  if (!desc || isNaN(amount) || amount <= 0) {
    alert("Please enter a valid description and amount!");
    return;
  }

  // Get existing transactions for the month
  const transactions = JSON.parse(localStorage.getItem(keyTransactions)) || [];

  // Every transaction = expense (negative value)
  const expenseAmount = -Math.abs(amount);

  // Create a new transaction object
  const transaction = {
    desc,
    amount: expenseAmount,
    date: new Date().toISOString(),
  };

  // Save in monthly transactions
  transactions.push(transaction);
  localStorage.setItem(keyTransactions, JSON.stringify(transactions));

  // Save in global history (for all months)
  const allHistory = JSON.parse(localStorage.getItem("history")) || [];
  allHistory.push({
    ...transaction,
    user: user.email,
    monthYear: `${year}-${month}`,
  });
  localStorage.setItem("history", JSON.stringify(allHistory));

  // Clear inputs
  document.getElementById("desc").value = "";
  document.getElementById("amount").value = "";

  // Reload data to update expense & balance
  loadData();
});


  logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("loggedInUser");
    window.location.href = "login.html";
  });

  loadData();
});
