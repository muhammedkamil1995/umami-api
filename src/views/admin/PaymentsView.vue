<template>
  <div class="payments" :class="{ 'dark-theme': true }">
    <h1 data-aos="slide-left">Transaction</h1>

    <div class="analytics-cards-container">
      <div class="analytics-card" data-aos="fade-right">
        <div class="card-header">
          <h3>Total Revenue</h3>
          <span class="icon">📈</span>
        </div>
        <div class="card-content">
          <p class="value">₦{{ totalRevenue.toLocaleString() }}</p>
          <p class="change success">
            +14.4% <span class="last-7-days">Last 7 days</span>
          </p>
        </div>
      </div>

      <div class="analytics-card" data-aos="fade-up">
        <div class="card-header">
          <h3>Completed Transactions</h3>
          <span class="icon">✅</span>
        </div>
        <div class="card-content">
          <p class="value">{{ completedTransactions.toLocaleString() }}</p>
          <p class="change success">+20% <span class="last-7-days">Last 7 days</span></p>
        </div>
      </div>

      <div class="analytics-card" data-aos="fade-up">
        <div class="card-header">
          <h3>Pending Transactions</h3>
          <span class="icon">⏳</span>
        </div>
        <div class="card-content">
          <p class="value">{{ pendingTransactions }}</p>
          <p class="change danger">-85% <span class="last-7-days">Last 7 days</span></p>
        </div>
      </div>

      <div class="analytics-card" data-aos="fade-left">
        <div class="card-header">
          <h3>Failed Transactions</h3>
          <span class="icon">❌</span>
        </div>
        <div class="card-content">
          <p class="value">{{ failedTransactions }}</p>
          <p class="change danger">-15% <span class="last-7-days">Last 7 days</span></p>
        </div>
      </div>

      <div class="payment-method-card-wrapper">
        <div class="payment-method-card" data-aos="fade-left">
          <div class="card-inner">
            <div class="card-top">
              <span class="card-logo">SYNTRUST</span>
              <span class="card-type">DEBIT</span>
            </div>
            <div class="card-middle">
              <p class="account-number">9073 **** **** 6049</p>
            </div>
            <div class="card-bottom">
              <div class="account-details">
                <p class="account-name">Muhammed Kamil</p>
                <p class="bank-name">syntrust Bank</p>
              </div>
              <div class="card-expiry">
                <span class="status active">Active</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="transaction-history" data-aos="fade-up">
      <div class="transaction-header">
        <div class="transaction-tabs">
          <button
            class="tab-button"
            :class="{ active: currentTab === 'all' }"
            @click="currentTab = 'all'"
          >
            All order ({{ adminPayments.length }})
          </button>
          <button
            class="tab-button"
            :class="{ active: currentTab === 'complete' }"
            @click="currentTab = 'complete'"
          >
            Completed
          </button>
          <button
            class="tab-button"
            :class="{ active: currentTab === 'pending' }"
            @click="currentTab = 'pending'"
          >
            Pending
          </button>
          <button
            class="tab-button"
            :class="{ active: currentTab === 'canceled' }"
            @click="currentTab = 'canceled'"
          >
            Canceled
          </button>
        </div>
        <div class="search-export">
          <div class="search-input-wrapper">
            <input
              type="text"
              placeholder="Search payment history"
              class="search-input"
              v-model="searchQuery"
              @input="filterPayments"
            />
            <svg
              class="search-icon"
              viewBox="0 0 24 24"
              fill="currentColor"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M10.5 18C14.6421 18 18 14.6421 18 10.5C18 6.35786 14.6421 3 10.5 3C6.35786 3 3 6.35786 3 10.5C3 14.6421 6.35786 18 10.5 18Z"
                stroke="#ff8c42"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M16.6199 16.62L20.9999 21"
                stroke="#ff8c42"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </div>
          <button class="icon-button" title="Filter">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="feather feather-filter"
            >
              <path d="M22 3H2L10 12.46V19L14 21V12.46L22 3Z" />
            </svg>
          </button>
          <div class="download-dropdown">
            <button
              class="icon-button"
              title="Download"
              @click="showDownloadOptions = !showDownloadOptions"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class顽stroked="feather feather-download"
              >
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                <polyline points="7 10 12 15 17 10"></polyline>
                <line x1="12" y1="15" x2="12" y2="3"></line>
              </svg>
            </button>
            <div class="dropdown-content" v-if="showDownloadOptions">
              <a href="#" @click.prevent="downloadTransactions('pdf')">PDF</a>
              <a href="#" @click.prevent="downloadTransactions('excel')">Excel</a>
              <a href="#" @click.prevent="downloadTransactions('word')">Word</a>
            </div>
          </div>
        </div>
      </div>

      <div v-if="filteredPayments.length">
        <table class="payments-table">
          <thead>
            <tr>
              <th>Customer Id</th>
              <th>Name</th>
              <th>Date</th>
              <th>Total</th>
              <th>Method</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="payment in filteredPayments" :key="payment.id" data-aos="fade-up">
              <td>{{ payment.id }}</td>
              <td>{{ payment.name }}</td>
              <td>{{ payment.date }}</td>
              <td>₦{{ payment.total.toFixed(2) }}</td>
              <td>{{ payment.method }}</td>
              <td>
                <span :class="['status-badge', payment.status.toLowerCase()]">
                  {{ payment.status }}
                </span>
              </td>
              <td>
                <button
                  @click="processPayment(payment)"
                  :disabled="payment.status === 'Complete'"
                >
                  {{ payment.status === "Complete" ? "Done" : "View Details" }}
                </button>
              </td>
            </tr>
          </tbody>
        </table>
        <div class="pagination">
          <button>← Previous</button>
          <button class="active">1</button>
          <button>2</button>
          <button>3</button>
          <button>4</button>
          <button>5</button>
          <span>...</span>
          <button>24</button>
          <button>Next →</button>
        </div>
      </div>

      <div v-else class="empty-state" data-aos="fade-up">
        <p>No payments available for this filter.</p>
      </div>
    </div>
  </div>
</template>

<script>
import { mapState } from "vuex";
import AOS from "aos";
import "aos/dist/aos.css";
import jsPDF from "jspdf";
import * as XLSX from "xlsx";
import { Document, Packer, Paragraph, Table, TableCell, TableRow } from "docx";

export default {
  name: "PaymentsView",
  data() {
    return {
      currentTab: "all", // 'all', 'complete', 'pending', 'canceled'
      showDownloadOptions: false,
      searchQuery: "",
    };
  },
  computed: {
    ...mapState([
      "adminPayments",
      "totalRevenue",
      "completedTransactions",
      "pendingTransactions",
      "failedTransactions",
    ]),
    filteredPayments() {
      let payments = [...this.adminPayments];
      if (this.currentTab !== "all") {
        payments = payments.filter(
          (payment) => payment.status.toLowerCase() === this.currentTab
        );
      }
      if (this.searchQuery) {
        payments = payments.filter(
          (payment) =>
            payment.name.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
            payment.id.toString().includes(this.searchQuery)
        );
      }
      return payments;
    },
  },
  created() {
    this.$store.dispatch("fetchAdminPayments");
    this.$store.dispatch("fetchPaymentAnalytics");
    AOS.init({ duration: 800, once: true });
  },
  methods: {
    processPayment(payment) {
      const updatedPayment = { ...payment, status: "Complete" };
      this.$store.commit(
        "SET_ADMIN_PAYMENTS",
        this.adminPayments.map((p) => (p.id === payment.id ? updatedPayment : p))
      );
      alert(`✅ Payment ${payment.id} has been processed.`);
    },
    downloadTransactions(format) {
      const payments = this.filteredPayments;
      if (format === "pdf") {
        const doc = new jsPDF();
        doc.text("Transaction History", 20, 20);
        let y = 30;
        payments.forEach((payment, index) => {
          doc.text(
            `${payment.id} | ${payment.name} | ${payment.date} | ₦${payment.total.toFixed(
              2
            )} | ${payment.method} | ${payment.status}`,
            20,
            y + index * 10
          );
        });
        doc.save("transactions.pdf");
      } else if (format === "excel") {
        const ws = XLSX.utils.json_to_sheet(payments);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "Transactions");
        XLSX.writeFile(wb, "transactions.xlsx");
      } else if (format === "word") {
        const doc = new Document({
          sections: [
            {
              children: [
                new Paragraph({ text: "Transaction History", heading: "Heading1" }),
                new Table({
                  rows: [
                    new TableRow({
                      children: [
                        new TableCell({ children: [new Paragraph("Customer Id")] }),
                        new TableCell({ children: [new Paragraph("Name")] }),
                        new TableCell({ children: [new Paragraph("Date")] }),
                        new TableCell({ children: [new Paragraph("Total")] }),
                        new TableCell({ children: [new Paragraph("Method")] }),
                        new TableCell({ children: [new Paragraph("Status")] }),
                      ],
                    }),
                    ...payments.map(
                      (payment) =>
                        new TableRow({
                          children: [
                            new TableCell({
                              children: [new Paragraph(payment.id.toString())],
                            }),
                            new TableCell({ children: [new Paragraph(payment.name)] }),
                            new TableCell({ children: [new Paragraph(payment.date)] }),
                            new TableCell({
                              children: [new Paragraph(`₦${payment.total.toFixed(2)}`)],
                            }),
                            new TableCell({ children: [new Paragraph(payment.method)] }),
                            new TableCell({ children: [new Paragraph(payment.status)] }),
                          ],
                        })
                    ),
                  ],
                }),
              ],
            },
          ],
        });
        Packer.toBlob(doc).then((blob) => {
          const url = window.URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          a.download = "transactions.docx";
          a.click();
          window.URL.revokeObjectURL(url);
        });
      }
      this.showDownloadOptions = false;
    },
    filterPayments() {
      // Trigger computed property to re-filter
      this.$forceUpdate();
    },
  },
};
</script>

<style scoped>
.payments {
  padding: 20px;
  min-height: 100vh;
  background-color: #0a0a0a;
  color: #fff;
}

h1 {
  font-size: 2.5rem;
  margin-bottom: 30px;
  color: #ff8c42; /* Orange */
  animation: slideInLeft 0.6s ease-out;
}

.analytics-cards-container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 20px;
  margin-bottom: 30px;
}

.analytics-card,
.payment-method-card {
  background: #1a1a1a;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 0 15px rgba(0, 0, 0, 0.3);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
}

.card-header h3 {
  font-size: 1.2rem;
  color: #fff;
  margin: 0;
}

.card-header .icon {
  font-size: 1.5rem;
  color: #ff8c42; /* Orange */
}

.card-content .value {
  font-size: 2rem;
  font-weight: bold;
  color: #ff8c42; /* Orange */
  margin-bottom: 5px;
}

.card-content .change {
  font-size: 0.9rem;
  font-weight: 500;
  display: flex;
  align-items: center;
}

.card-content .change.success {
  color: #28a745;
}

.card-content .change.danger {
  color: #dc3545;
}

.card-content .last-7-days {
  color: #aaa;
  margin-left: 5px;
}

.payment-method-card-wrapper {
  grid-column: span 2; /* Occupy 2 columns for better distribution */
  display: flex;
  justify-content: center; /* Center the card horizontally */
  align-items: center;
}

.payment-method-card {
  width: 100%; /* Take full width of its container */
  max-width: 400px; /* Still limit max width for better appearance */
  background: linear-gradient(135deg, #28a745, #218838); /* Green gradient */
  color: #fff;
  padding: 0; /* Remove padding here, add to inner for ATM effect */
  position: relative;
  overflow: hidden;
  display: flex;
  justify-content: center;
  align-items: center;
  aspect-ratio: 1.585 / 1; /* Standard ATM card aspect ratio */
  box-shadow: 0 0 20px rgba(0, 0, 0, 0.4);
}

.payment-method-card::before {
  content: "";
  position: absolute;
  top: -50px;
  left: -50px;
  width: 150px;
  height: 150px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 50%;
  transform: rotate(45deg);
}

.payment-method-card .card-inner {
  padding: 25px; /* Apply padding here for inner content */
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.payment-method-card .card-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 15px;
}

.payment-method-card .card-logo {
  font-family: "Arial Black", sans-serif;
  font-size: 1.8rem;
  font-weight: 900;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.3);
}

.payment-method-card .card-type {
  font-size: 0.9rem;
  font-weight: bold;
  background: rgba(255, 255, 255, 0.2);
  padding: 3px 8px;
  border-radius: 4px;
}

.payment-method-card .card-middle {
  flex-grow: 1; /* Allows middle section to take available space */
  display: flex;
  align-items: center;
  justify-content: center;
}

.payment-method-card .account-number {
  font-family: "monospace";
  font-size: 1.5rem;
  letter-spacing: 3px;
  margin-bottom: 0;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.3);
}

.payment-method-card .card-bottom {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
}

.payment-method-card .account-details .account-name {
  font-size: 1.1rem;
  font-weight: bold;
  margin-bottom: 3px;
}

.payment-method-card .account-details .bank-name {
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.8);
}

.payment-method-card .card-expiry .status {
  background: #28a745; /* Green status for the card */
  padding: 5px 12px;
  border-radius: 15px;
  font-size: 0.8rem;
  font-weight: bold;
}

.transaction-history {
  background: #1a1a1a;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 0 20px rgba(0, 0, 0, 0.2);
}

.transaction-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  flex-wrap: wrap;
  gap: 15px;
}

.transaction-tabs .tab-button {
  background: #333;
  color: #fff;
  padding: 8px 15px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: 0.3s;
  margin-right: 10px;
}

.transaction-tabs .tab-button.active {
  background: #ff8c42; /* Orange active tab */
}

.transaction-tabs .tab-button:hover:not(.active) {
  background: #555;
}

.search-export {
  display: flex;
  align-items: center;
  gap: 10px;
}

.search-input-wrapper {
  position: relative;
  width: 250px;
}

.search-input {
  background: #333;
  border: 1px solid #555;
  border-radius: 6px;
  padding: 8px 12px 8px 35px; /* Adjust padding for icon */
  color: #fff;
  width: 100%;
  outline: none;
}

.search-input::placeholder {
  color: #aaa;
}

.search-icon {
  position: absolute;
  left: 10px;
  top: 50%;
  transform: translateY(-50%);
  width: 20px;
  height: 20px;
  color: #ff8c42; /* Orange for the search icon */
}

.search-export .icon-button {
  background: #333;
  color: #ff8c42; /* Orange for icons */
  border: 1px solid #ff8c42; /* Orange border */
  border-radius: 6px;
  padding: 8px 12px;
  cursor: pointer;
  transition: 0.3s;
  display: flex; /* To center SVG */
  align-items: center;
  justify-content: center;
}

.search-export .icon-button:hover {
  background: #ff8c42;
  color: #1a1a1a;
}

.search-export .icon-button svg {
  width: 20px;
  height: 20px;
}

.download-dropdown {
  position: relative;
  display: inline-block;
}

.dropdown-content {
  display: none;
  position: absolute;
  background-color: #1a1a1a;
  min-width: 120px;
  box-shadow: 0px 8px 16px 0px rgba(0, 0, 0, 0.5);
  z-index: 1;
  border-radius: 6px;
  overflow: hidden;
  right: 0; /* Align to the right of the button */
  top: 100%; /* Position below the button */
  margin-top: 5px; /* Small gap */
}

.download-dropdown .dropdown-content {
  display: block; /* Show when showDownloadOptions is true */
}

.dropdown-content a {
  color: #fff;
  padding: 12px 16px;
  text-decoration: none;
  display: block;
  transition: background-color 0.3s;
}

.dropdown-content a:hover {
  background-color: #333;
  color: #ff8c42; /* Orange on hover for dropdown items */
}

.payments-table {
  width: 100%;
  border-collapse: collapse;
  border-radius: 12px;
  overflow: hidden;
  margin-bottom: 20px;
}

.payments-table th,
.payments-table td {
  padding: 16px;
  text-align: left;
  font-size: 0.95rem;
}

.payments-table th {
  background-color: #ff8c42; /* Orange table header */
  color: #fff;
}

.payments-table tr {
  border-bottom: 1px solid #333;
}

.payments-table tr:hover {
  background-color: #2a2a2a;
}

.status-badge {
  padding: 4px 10px;
  border-radius: 12px;
  font-size: 0.85rem;
  font-weight: bold;
  text-transform: capitalize;
}

.status-badge.complete {
  background: #28a745;
  color: #fff;
}

.status-badge.pending {
  background: #ffc107;
  color: #000;
}

.status-badge.canceled {
  background: #dc3545;
  color: #fff;
}

.payments-table button {
  padding: 8px 15px;
  border: none;
  border-radius: 6px;
  background: #ff8c42; /* Orange button */
  color: #fff;
  cursor: pointer;
  transition: 0.3s;
  font-size: 0.9rem;
}

.payments-table button:disabled {
  background: #555;
  cursor: not-allowed;
}

.payments-table button:hover:not(:disabled) {
  background: #e67e22; /* Darker orange on hover */
}

.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  margin-top: 20px;
}

.pagination button {
  background: #333;
  color: #fff;
  border: 1px solid #555;
  padding: 8px 15px;
  border-radius: 6px;
  cursor: pointer;
  transition: 0.3s;
}

.pagination button.active {
  background: #ff8c42; /* Orange active pagination button */
  border-color: #ff8c42;
}

.pagination button:hover:not(.active) {
  background: #555;
}

.pagination span {
  color: #aaa;
}

.empty-state {
  text-align: center;
  padding: 40px 0;
  color: #aaa;
  font-size: 1.1rem;
}

@keyframes slideInLeft {
  from {
    opacity: 0;
    transform: translateX(-2rem);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@media (max-width: 1024px) {
  .analytics-cards-container {
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  }
  .payment-method-card-wrapper {
    grid-column: span 1; /* Reset span for smaller screens */
  }
  .payment-method-card {
    max-width: none; /* Remove max-width on smaller screens if it causes issues */
  }
}

@media (max-width: 768px) {
  .payments-table th,
  .payments-table td {
    font-size: 0.85rem;
    padding: 12px;
  }

  h1 {
    font-size: 2rem;
  }

  .analytics-cards-container {
    grid-template-columns: 1fr; /* Stack cards on very small screens */
  }

  .transaction-header {
    flex-direction: column;
    align-items: flex-start;
  }

  .search-export {
    width: 100%;
    justify-content: space-between;
  }

  .search-input-wrapper {
    width: calc(100% - 70px); /* Adjust width to make room for icons */
  }

  .search-input {
    flex-grow: 1;
  }

  .transaction-tabs {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    width: 100%;
    margin-bottom: 10px;
  }

  .transaction-tabs .tab-button {
    flex-grow: 1;
    margin: 5px;
  }
}
</style>
