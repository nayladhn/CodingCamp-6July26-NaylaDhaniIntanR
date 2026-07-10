let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

const form = document.getElementById("transactionForm");
const itemInput = document.getElementById("item");
const amountInput = document.getElementById("amount");
const categoryInput = document.getElementById("category");

const balance = document.getElementById("balance");
const transactionList = document.getElementById("transactionList");

let pieChart;

// ==========================
// ADD TRANSACTION
// ==========================

form.addEventListener("submit", function (e) {

    e.preventDefault();

    const item = itemInput.value.trim();
    const amount = parseFloat(amountInput.value);
    const category = categoryInput.value;

    if (item === "" || isNaN(amount) || category === "") {
        alert("Please fill all fields.");
        return;
    }

    transactions.push({
        item,
        amount,
        category
    });

    saveData();

    form.reset();

    render();
});

// ==========================
// SAVE LOCAL STORAGE
// ==========================

function saveData() {

    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );

}

// ==========================
// DELETE
// ==========================

function deleteTransaction(index) {

    transactions.splice(index, 1);

    saveData();

    render();

}

// ==========================
// TOTAL BALANCE
// ==========================

function updateBalance() {

    let total = 0;

    transactions.forEach(function (transaction) {

        total += transaction.amount;

    });

    balance.textContent = "$" + total.toFixed(2);

}

// ==========================
// TRANSACTION LIST
// ==========================

function renderTransactions() {

    transactionList.innerHTML = "";

    if (transactions.length === 0) {

        transactionList.innerHTML =
            "<p>No transactions yet.</p>";

        return;

    }

    transactions.forEach(function (transaction, index) {

        transactionList.innerHTML += `

        <div class="transaction">

            <div class="transaction-info">

                <h3>${transaction.item}</h3>

                <p>$${transaction.amount.toFixed(2)}</p>

                <span class="badge">
                    ${transaction.category}
                </span>

            </div>

            <button
                class="delete-btn"
                onclick="deleteTransaction(${index})"
            >
                Delete
            </button>

        </div>

        `;

    });

}

// ==========================
// PIE CHART
// ==========================

function updateChart() {

    const food = transactions
        .filter(t => t.category === "Food")
        .reduce((sum, t) => sum + t.amount, 0);

    const transport = transactions
        .filter(t => t.category === "Transport")
        .reduce((sum, t) => sum + t.amount, 0);

    const fun = transactions
        .filter(t => t.category === "Fun")
        .reduce((sum, t) => sum + t.amount, 0);

    const data = [food, transport, fun];

    if (pieChart) {

        pieChart.destroy();

    }

    pieChart = new Chart(
        document.getElementById("pieChart"),
        {

            type: "pie",

            data: {

                labels: [

                    "Food",
                    "Transport",
                    "Fun"

                ],

                datasets: [{

                    data: data,

                    backgroundColor: [

                        "#2ecc71",
                        "#3498db",
                        "#e67e22"

                    ]

                }]

            },

            options: {

                responsive: true,

                plugins: {

                    legend: {

                        position: "bottom"

                    }

                }

            }

        }

    );

}

// ==========================
// RENDER
// ==========================

function render() {

    updateBalance();

    renderTransactions();

    updateChart();

}

// ==========================
// FIRST LOAD
// ==========================

render();