const balanceEl = document.getElementById("balance-amount");
const incomeAmountEl = document.getElementById("income-amount");
const expensesAmountEl = document.getElementById("expense-amount");
const transactionsListEl = document.getElementById("transaction-list");
const transactionFormEl = document.getElementById("transaction-form");
const descriptionEl = document.getElementById("description");
const amountEl = document.getElementById("amount");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

transactionFormEl.addEventListener("submit", addTransaction);

function addTransaction(event) {
  event.preventDefault();
  const description = descriptionEl.value.trim();
  const amount = parseFloat(amountEl.value);

  transactions.push({
    id: Date.now(),
    description,
    amount,
  });
  localStorage.setItem("transactions", JSON.stringify(transactions));
  updateTransactionList();
  updateSummary();
  transactionFormEl.reset();
}
function updateTransactionList() {
  transactionsListEl.innerHTML = "";
  const sortedTransaction = [...transactions].reverse();
  sortedTransaction.forEach((transaction) => {
    const transactionEl = createTransactionElement(transaction);
    transactionsListEl.appendChild(transactionEl);
  });
}

function createTransactionElement(transaction) {
  const li = document.createElement("li");
  li.classList.add("transaction");
  li.classList.add(transaction.amount > 0 ? "income" : "expense");
  li.innerHTML = `
  <span>${transaction.description}</span>
    <span>
    ${formatCurrency(transaction.amount)}
    <button class="delete-button" onclick="deleteTransaction(${transaction.id})">x</button>
    </span>
  `;
  return li;
}
function updateSummary() {
  const balance = transactions.reduce(
    (acc, transaction) => acc + transaction.amount,
    0,
  );

  const income = transactions
    .filter((transaction) => transaction.amount > 0)
    .reduce((acc, transaction) => acc + transaction.amount, 0);
  const expense = transactions
    .filter((transaction) => transaction.amount < 0)
    .reduce((acc, transaction) => acc + transaction.amount, 0);

  balanceEl.textContent = formatCurrency(balance);
  incomeAmountEl.textContent = formatCurrency(income);
  expensesAmountEl.textContent = formatCurrency(expense);
}
function formatCurrency(number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(number);
}
function deleteTransaction(id) {
  transactions = transactions.filter((transaction) => transaction.id != id);
  updateSummary();
  updateTransactionList();
}
