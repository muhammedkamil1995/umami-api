<template>
  <div
    class="customers-container"
    :class="{ 'dark-theme': isDarkTheme, 'light-theme': !isDarkTheme }"
  >
    <header class="customers-header">
      <h1 data-aos="fade-right">Customers</h1>
    </header>

    <section class="overview-cards-section">
      <div class="overview-card" data-aos="fade-up" data-aos-delay="100">
        <div class="card-top">
          <h3>Total Customers</h3>
          <button class="more-options">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <circle cx="12" cy="12" r="1.5"></circle>
              <circle cx="19.5" cy="12" r="1.5"></circle>
              <circle cx="4.5" cy="12" r="1.5"></circle>
            </svg>
          </button>
        </div>
        <p class="value">{{ customerAnalytics.totalCustomers.toLocaleString() }}</p>
        <p class="change success">
          <span class="arrow">▲</span> {{ customerAnalytics.totalCustomersChange }}%
          <span class="period">Last 7 days</span>
        </p>
      </div>

      <div class="overview-card" data-aos="fade-up" data-aos-delay="200">
        <div class="card-top">
          <h3>New Customers</h3>
          <button class="more-options">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <circle cx="12" cy="12" r="1.5"></circle>
              <circle cx="19.5" cy="12" r="1.5"></circle>
              <circle cx="4.5" cy="12" r="1.5"></circle>
            </svg>
          </button>
        </div>
        <p class="value">{{ customerAnalytics.newCustomers.toLocaleString() }}</p>
        <p class="change success">
          <span class="arrow">▲</span> {{ customerAnalytics.newCustomersChange }}%
          <span class="period">Last 7 days</span>
        </p>
      </div>

      <div
        class="overview-card customer-overview-card"
        data-aos="fade-up"
        data-aos-delay="300"
      >
        <div class="card-top">
          <h3>Customer Overview</h3>
          <div class="time-period-toggle">
            <button
              :class="{ active: timePeriod === 'thisWeek' }"
              @click="timePeriod = 'thisWeek'"
            >
              This week
            </button>
            <button
              :class="{ active: timePeriod === 'lastWeek' }"
              @click="timePeriod = 'lastWeek'"
            >
              Last week
            </button>
          </div>
        </div>
        <div class="customer-stats">
          <div class="stat-item">
            <p class="stat-value">
              {{ customerAnalytics.activeCustomers.toLocaleString() }}k
            </p>
            <p class="stat-label">Active Customers</p>
          </div>
          <div class="stat-item">
            <p class="stat-value">
              {{ customerAnalytics.shopVisitor.toLocaleString() }}k
            </p>
            <p class="stat-label">Shop Visitor</p>
          </div>
          <div class="stat-item">
            <p class="stat-value">{{ customerAnalytics.conversionRate }}%</p>
            <p class="stat-label">Conversion Rate</p>
          </div>
        </div>
      </div>
    </section>

    <section class="customer-chart-section" data-aos="fade-up" data-aos-delay="400">
      <div class="chart-header">
        <h3>Customer Overview</h3>
        <div class="chart-options">
          <button class="option-btn">Weekly</button>
          <button class="option-btn active">Monthly</button>
          <button class="option-btn">Yearly</button>
        </div>
      </div>
      <div class="chart-container">
        <CustomerOverviewChart :isDarkTheme="isDarkTheme" />
      </div>
    </section>

    <section class="customers-table-section" data-aos="fade-up" data-aos-delay="500">
      <div class="table-header-controls">
        <h2>Customer List</h2>
        <div class="table-actions">
          <button class="add-customer-btn" @click="openAddUserModal">Add Customer</button>
        </div>
      </div>

      <div class="responsive-table-wrapper">
        <table class="customers-table">
          <thead>
            <tr>
              <th>Customer Id</th>
              <th>Name</th>
              <th>Phone</th>
              <th>Order Count</th>
              <th>Total Spend</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="customer in paginatedCustomers" :key="customer.id">
              <td>{{ customer.id }}</td>
              <td>{{ customer.name }}</td>
              <td>{{ customer.phone }}</td>
              <td>{{ customer.orderCount }}</td>
              <td>₦{{ customer.totalSpend.toLocaleString() }}</td>
              <td>
                <span :class="['status-badge', customer.status.toLowerCase()]">
                  {{ customer.status }}
                </span>
              </td>
              <td class="action-buttons">
                <button
                  class="icon-action-btn view"
                  title="View Details"
                  @click="openUserModal(customer)"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="#ff8c42"
                  >
                    <path
                      d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zm0 13c-3.03 0-5.5-2.47-5.5-5.5S8.97 6.5 12 6.5s5.5 2.47 5.5 5.5-2.47 5.5-5.5 5.5zm0-9c-1.93 0-3.5 1.57-3.5 3.5s1.57 3.5 3.5 3.5 3.5-1.57 3.5-3.5-1.57-3.5-3.5-3.5z"
                    />
                  </svg>
                </button>
                <button
                  class="icon-action-btn delete"
                  title="Delete User"
                  @click="deleteUser(customer.id)"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="#dc3545"
                  >
                    <path
                      d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"
                    />
                  </svg>
                </button>
                <button
                  class="icon-action-btn chat"
                  title="Chat with User"
                  @click="startChat(customer.email)"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="#28a745"
                  >
                    <path
                      d="M20 2H4c-1.1 0-1.99.9-1.99 2L2 22l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z"
                    />
                  </svg>
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="pagination">
        <button @click="prevPage" :disabled="currentPage === 1">← Previous</button>
        <button
          v-for="page in totalPages"
          :key="page"
          :class="{ active: page === currentPage }"
          @click="goToPage(page)"
        >
          {{ page }}
        </button>
        <button @click="nextPage" :disabled="currentPage === totalPages">Next →</button>
      </div>
    </section>

    <div v-if="showModal" class="modal" @click.self="closeModal">
      <div class="modal-content">
        <h3>{{ selectedUser.name }}'s Details</h3>
        <img
          :src="
            selectedUser.profilePicture ||
            `https://ui-avatars.com/api/?name=${encodeURIComponent(
              selectedUser.name
            )}&background=ff8c42&color=fff&rounded=true&size=120`
          "
          class="modal-avatar"
          alt="User Avatar"
        />
        <p><strong>Name:</strong> {{ selectedUser.name }}</p>
        <p><strong>Email:</strong> {{ selectedUser.email }}</p>
        <p><strong>Address:</strong> {{ selectedUser.address || "N/A" }}</p>
        <p><strong>Phone:</strong> {{ selectedUser.phone || "N/A" }}</p>
        <p><strong>Order Count:</strong> {{ selectedUser.orderCount || "N/A" }}</p>
        <p>
          <strong>Total Spend:</strong> ₦{{
            selectedUser.totalSpend ? selectedUser.totalSpend.toLocaleString() : "N/A"
          }}
        </p>
        <p><strong>Status:</strong> {{ selectedUser.status || "N/A" }}</p>
        <button @click="closeModal" class="close-button">Close</button>
      </div>
    </div>

    <div v-if="showUserFormModal" class="modal" @click.self="closeUserFormModal">
      <div class="modal-content user-form-modal-content">
        <h3>{{ editingUser ? "Edit Customer" : "Add New Customer" }}</h3>
        <form @submit.prevent="saveUser">
          <div class="form-group">
            <label>Full Name</label>
            <input
              v-model="userForm.name"
              placeholder="Enter full name"
              required
              type="text"
              pattern="[A-Za-z\s]+"
              title="Please enter a valid full name (letters and spaces only)"
            />
          </div>
          <div class="form-group">
            <label>Email</label>
            <input
              v-model="userForm.email"
              type="email"
              placeholder="Enter email"
              required
            />
          </div>
          <div class="form-group">
            <label>Address</label>
            <input v-model="userForm.address" placeholder="Enter address" type="text" />
          </div>
          <div class="form-group">
            <label>Phone Number</label>
            <input
              v-model="userForm.phone"
              placeholder="Enter phone number"
              type="text"
            />
          </div>
          <div class="form-group">
            <label>Profile Picture</label>
            <input type="file" accept="image/*" @change="handleImageUpload" />
            <img
              v-if="userForm.profilePicture"
              :src="userForm.profilePicture"
              class="preview-image"
              alt="Preview"
            />
          </div>
          <div class="form-group">
            <label>Status</label>
            <select v-model="userForm.status">
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
              <option value="VIP">VIP</option>
            </select>
          </div>
          <div class="form-actions">
            <button type="submit" class="submit-button">
              {{ editingUser ? "Update Customer" : "Add Customer" }}
            </button>
            <button type="button" class="cancel-button" @click="closeUserFormModal">
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
import { mapState } from "vuex";
import AOS from "aos";
import "aos/dist/aos.css";
import CustomerOverviewChart from "@/components/CustomerOverviewChart.vue";

export default {
  name: "CustomersView",
  components: {
    CustomerOverviewChart,
  },
  data() {
    return {
      userForm: {
        name: "",
        email: "",
        address: "",
        phone: "",
        profilePicture: "",
        status: "Active",
      },
      editingUser: null,
      isDarkTheme: false,
      showModal: false,
      selectedUser: null,
      showUserFormModal: false,

      customerAnalytics: {
        totalCustomers: 11040,
        totalCustomersChange: 14.4,
        newCustomers: 2370,
        newCustomersChange: 20,
        activeCustomers: 25,
        shopVisitor: 5.6,
        conversionRate: 5.5,
      },
      timePeriod: "thisWeek",

      itemsPerPage: 10,
      currentPage: 1,
    };
  },
  computed: {
    ...mapState(["adminUsers"]),

    customersForTable() {
      return this.adminUsers.map((user) => ({
        ...user,
        orderCount: user.orderCount || Math.floor(Math.random() * 50) + 1,
        totalSpend: user.totalSpend || parseFloat((Math.random() * 5000).toFixed(2)) + 50,
        status:
          user.status ||
          (Math.random() < 0.7 ? "Active" : Math.random() < 0.9 ? "Inactive" : "VIP"),
      }));
    },

    paginatedCustomers() {
      const start = (this.currentPage - 1) * this.itemsPerPage;
      const end = start + this.itemsPerPage;
      return this.customersForTable.slice(start, end);
    },
    totalPages() {
      return Math.ceil(this.customersForTable.length / this.itemsPerPage);
    },
  },
  created() {
    this.$store.dispatch("fetchAdminUsers");
    AOS.init({ duration: 800, once: true });
    if (localStorage.getItem("isDarkTheme") !== null) {
      this.isDarkTheme = JSON.parse(localStorage.getItem("isDarkTheme"));
    }
  },
  methods: {
    saveUser() {
      if (this.editingUser) {
        this.$store.dispatch("updateAdminUser", {
          ...this.userForm,
          id: this.editingUser.id,
        });
      } else {
        const newId =
          this.adminUsers.length > 0
            ? Math.max(...this.adminUsers.map((u) => u.id)) + 1
            : 1;
        this.$store.dispatch("addAdminUser", { ...this.userForm, id: newId });
      }
      this.resetUserForm();
      this.closeUserFormModal();
    },
    editUser(user) {
      this.userForm = { ...user };
      this.editingUser = user;
      this.openUserFormModal();
    },
    deleteUser(userId) {
      if (confirm("Are you sure you want to delete this customer?")) {
        this.$store.dispatch("deleteAdminUser", userId);
        if (this.currentPage > this.totalPages) {
          this.currentPage = this.totalPages;
          if (this.currentPage < 1) this.currentPage = 1;
        }
      }
    },
    handleImageUpload(event) {
      const file = event.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = () => {
          this.userForm.profilePicture = reader.result;
        };
        reader.readAsDataURL(file);
      }
    },
    resetUserForm() {
      this.userForm = {
        name: "",
        email: "",
        address: "",
        phone: "",
        profilePicture: "",
        status: "Active",
      };
      this.editingUser = null;
    },

    openUserModal(user) {
      this.selectedUser = user;
      this.showModal = true;
    },
    closeModal() {
      this.showModal = false;
      this.selectedUser = null;
    },
    openAddUserModal() {
      this.resetUserForm();
      this.showUserFormModal = true;
    },
    closeUserFormModal() {
      this.showUserFormModal = false;
      this.resetUserForm();
    },

    startChat(email) {
      this.$router.push({ name: "AdminChat", query: { user: email } });
    },

    toggleTheme() {
      this.isDarkTheme = !this.isDarkTheme;
      localStorage.setItem("isDarkTheme", this.isDarkTheme);
    },

    prevPage() {
      if (this.currentPage > 1) {
        this.currentPage--;
      }
    },
    nextPage() {
      if (this.currentPage < this.totalPages) {
        this.currentPage++;
      }
    },
    goToPage(page) {
      this.currentPage = page;
    },
  },
};
</script>

<style scoped>
/* Base container styling */
.customers-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  padding: 25px;
  max-width: 100%;
  width: 100%;
  margin: 0 auto;
  transition: background-color 0.3s ease, color 0.3s ease;
  font-family: "Inter", sans-serif;
}

/* Theme-specific colors */
.light-theme {
  background: #f9f9f9;
  color: #333;
}

.dark-theme {
  background: #0a0a0a;
  color: #e0e0e0;
}

/* Header styling */
.customers-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
  padding-bottom: 15px;
  border-bottom: 1px solid #eee;
}

.dark-theme .customers-header {
  border-bottom-color: #333;
}

.customers-header h1 {
  font-size: 2.5rem;
  color: #333;
  font-weight: 700;
  margin: 0;
}

.dark-theme .customers-header h1 {
  color: #ff8c42;
}

/* Overview Cards Section */
.overview-cards-section {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  margin-bottom: 30px;
}

.overview-card {
  background: #fff;
  border-radius: 12px;
  padding: 25px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
  display: flex;
  flex-direction: column;
  transition: transform 0.2s ease-in-out;
}

.dark-theme .overview-card {
  background: #1a1a1a;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
}

.overview-card:hover {
  transform: translateY(-3px);
}

.card-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}

.card-top h3 {
  font-size: 1.1rem;
  color: #666;
  font-weight: 500;
  margin: 0;
}

.dark-theme .card-top h3 {
  color: #aaa;
}

.more-options {
  background: none;
  border: none;
  color: #999;
  cursor: pointer;
  padding: 5px;
  border-radius: 50%;
}

.more-options:hover {
  background-color: #eee;
}

.dark-theme .more-options:hover {
  background-color: #333;
}

.more-options svg {
  width: 20px;
  height: 20px;
}

.overview-card .value {
  font-size: 2.2rem;
  font-weight: 700;
  color: #333;
  margin-bottom: 5px;
}

.dark-theme .overview-card .value {
  color: #ff8c42;
}

.overview-card .change {
  font-size: 0.9rem;
  font-weight: 500;
  display: flex;
  align-items: center;
}

.overview-card .change.success {
  color: #28a745;
}

.overview-card .change.danger {
  color: #dc3545;
}

.overview-card .change .arrow {
  margin-right: 4px;
  font-size: 0.8em;
}

.overview-card .change .period {
  color: #999;
  margin-left: 5px;
}

/* Customer Overview Card (the larger one) */
.customer-overview-card {
  grid-column: span 2;
}

.time-period-toggle {
  display: flex;
  background: #f0f0f0;
  border-radius: 6px;
  overflow: hidden;
}

.dark-theme .time-period-toggle {
  background: #333;
}

.time-period-toggle button {
  background: none;
  border: none;
  padding: 8px 15px;
  color: #666;
  font-size: 0.9rem;
  cursor: pointer;
  transition: background-color 0.3s, color 0.3s;
}

.dark-theme .time-period-toggle button {
  color: #aaa;
}

.time-period-toggle button.active {
  background: #ff8c42;
  color: #fff;
  font-weight: 600;
}

.dark-theme .time-period-toggle button.active {
  background: #ff8c42;
  color: #fff;
}

.time-period-toggle button:not(.active):hover {
  background-color: #e0e0e0;
}

.dark-theme .time-period-toggle button:not(.active):hover {
  background-color: #555;
}

.customer-stats {
  display: flex;
  justify-content: space-around;
  margin-top: 15px;
  gap: 15px;
  flex-wrap: wrap;
}

.stat-item {
  text-align: center;
  flex: 1;
  min-width: 100px;
}

.stat-item .stat-value {
  font-size: 1.8rem;
  font-weight: 700;
  color: #ff8c42;
  margin-bottom: 5px;
}

.stat-item .stat-label {
  font-size: 0.9rem;
  color: #666;
  font-weight: 500;
}

.dark-theme .stat-item .stat-label {
  color: #aaa;
}

/* Customer Chart Section */
.customer-chart-section {
  background: #fff;
  border-radius: 12px;
  padding: 25px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
  margin-bottom: 30px;
}

.dark-theme .customer-chart-section {
  background: #1a1a1a;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
}

.chart-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.chart-header h3 {
  font-size: 1.4rem;
  color: #333;
  font-weight: 600;
  margin: 0;
}

.dark-theme .chart-header h3 {
  color: #e0e0e0;
}

.chart-options {
  display: flex;
  background: #f0f0f0;
  border-radius: 6px;
  overflow: hidden;
}

.dark-theme .chart-options {
  background: #333;
}

.chart-options .option-btn {
  background: none;
  border: none;
  padding: 8px 15px;
  color: #666;
  font-size: 0.9rem;
  cursor: pointer;
  transition: background-color 0.3s, color 0.3s;
}

.dark-theme .chart-options .option-btn {
  color: #aaa;
}

.chart-options .option-btn.active {
  background: #ff8c42;
  color: #fff;
  font-weight: 600;
}

.chart-options .option-btn:not(.active):hover {
  background-color: #e0e0e0;
}

.dark-theme .chart-options .option-btn:not(.active):hover {
  background-color: #555;
}

/* Chart Container */
.chart-container {
  position: relative;
  height: 350px; /* Set a fixed height for the chart */
  width: 100%;
  padding: 10px;
  box-sizing: border-box;
}

/* Customers Table Section */
.customers-table-section {
  background: #fff;
  border-radius: 12px;
  padding: 25px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
  margin-bottom: 30px;
}

.dark-theme .customers-table-section {
  background: #1a1a1a;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
}

.table-header-controls {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.table-header-controls h2 {
  font-size: 1.4rem;
  color: #333;
  font-weight: 600;
  margin: 0;
}

.dark-theme .table-header-controls h2 {
  color: #e0e0e0;
}

.add-customer-btn {
  background: #ff8c42;
  color: #fff;
  border: none;
  padding: 10px 20px;
  border-radius: 8px;
  font-size: 0.9rem;
  cursor: pointer;
  transition: background-color 0.3s, transform 0.2s;
  font-weight: 600;
}

.add-customer-btn:hover {
  background: #e07b3a;
  transform: translateY(-2px);
}

.responsive-table-wrapper {
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  margin-bottom: 20px;
}

.customers-table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  min-width: 700px;
}

.customers-table th,
.customers-table td {
  padding: 15px;
  text-align: left;
  font-size: 0.95rem;
  border-bottom: 1px solid #eee;
}

.dark-theme .customers-table th,
.dark-theme .customers-table td {
  border-bottom: 1px solid #333;
}

.customers-table th {
  background-color: #f8f8f8;
  color: #666;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  position: sticky;
  top: 0;
  z-index: 1;
}

.dark-theme .customers-table th {
  background-color: #2a2a2a;
  color: #aaa;
}

.customers-table th:first-child {
  border-top-left-radius: 8px;
}

.customers-table th:last-child {
  border-top-right-radius: 8px;
}

.customers-table tbody tr:last-child td {
  border-bottom: none;
}

.customers-table tbody tr:hover {
  background-color: #f5f5f5;
}

.dark-theme .customers-table tbody tr:hover {
  background-color: #2a2a2a;
}

.status-badge {
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 600;
  text-transform: capitalize;
  display: inline-block;
}

.status-badge.active {
  background: #e6f7ea;
  color: #28a745;
}

.status-badge.inactive {
  background: #ffe6e6;
  color: #dc3545;
}

.status-badge.vip {
  background: #fff3e6;
  color: #ff8c42;
}

.action-buttons {
  display: flex;
  gap: 5px;
}

.icon-action-btn {
  background: none;
  border: none;
  cursor: pointer;
  padding: 8px;
  border-radius: 50%;
  transition: background-color 0.2s;
}

.icon-action-btn svg {
  width: 18px;
  height: 18px;
}

.icon-action-btn:hover {
  background-color: #eee;
}

.dark-theme .icon-action-btn:hover {
  background-color: #333;
}

/* Pagination */
.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  margin-top: 20px;
}

.pagination button {
  background: #f0f0f0;
  color: #666;
  border: 1px solid #ddd;
  padding: 8px 14px;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.3s, color 0.3s, border-color 0.3s;
  font-size: 0.9rem;
}

.dark-theme .pagination button {
  background: #333;
  color: #aaa;
  border-color: #555;
}

.pagination button.active {
  background: #ff8c42;
  border-color: #ff8c42;
  color: #fff;
  font-weight: 600;
}

.dark-theme .pagination button.active {
  background: #ff8c42;
  border-color: #ff8c42;
  color: #fff;
}

.pagination button:hover:not(.active):not(:disabled) {
  background: #e0e0e0;
  border-color: #ccc;
}

.dark-theme .pagination button:hover:not(.active):not(:disabled) {
  background: #555;
  border-color: #777;
}

.pagination button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

/* Modals */
.modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
  backdrop-filter: blur(5px);
}

.modal-content {
  background: #fff;
  padding: 30px;
  border-radius: 12px;
  max-width: 500px;
  width: 90%;
  text-align: center;
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.2);
  transform: translateY(-20px);
  opacity: 0;
  animation: modalFadeIn 0.3s forwards cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

.dark-theme .modal-content {
  background: #1a1a1a;
  color: #e0e0e0;
}

@keyframes modalFadeIn {
  from {
    transform: translateY(-20px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

.modal-content h3 {
  font-size: 1.8rem;
  color: #ff8c42;
  margin-bottom: 20px;
}

.modal-avatar {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  margin-bottom: 20px;
  border: 4px solid #ff8c42;
  object-fit: cover;
  box-shadow: 0 0 0 4px rgba(255, 140, 66, 0.3);
}

.modal-content p {
  font-size: 1.1rem;
  color: inherit;
  margin: 10px 0;
  line-height: 1.5;
}

.modal-content strong {
  color: #555;
}

.dark-theme .modal-content strong {
  color: #bbb;
}

.close-button {
  background: #ff8c42;
  color: #fff;
  border: none;
  padding: 12px 25px;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.3s ease, transform 0.2s ease;
  margin-top: 25px;
  font-size: 1rem;
  font-weight: 600;
}

.close-button:hover {
  background: #e07b3a;
  transform: translateY(-2px);
}

/* User Form Modal Specific Styles */
.user-form-modal-content {
  text-align: left;
}

.user-form-modal-content .form-group {
  margin-bottom: 18px;
}

.user-form-modal-content label {
  display: block;
  font-size: 0.95rem;
  margin-bottom: 6px;
  color: #555;
  font-weight: 500;
}

.dark-theme .user-form-modal-content label {
  color: #aaa;
}

.user-form-modal-content input[type="text"],
.user-form-modal-content input[type="email"],
.user-form-modal-content select {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #ddd;
  border-radius: 8px;
  background-color: #fcfcfc;
  color: #333;
  font-size: 1rem;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.dark-theme .user-form-modal-content input[type="text"],
.dark-theme .user-form-modal-content input[type="email"],
.dark-theme .user-form-modal-content select {
  background-color: #2a2a2a;
  border-color: #444;
  color: #e0e0e0;
}

.user-form-modal-content input:focus,
.user-form-modal-content select:focus {
  outline: none;
  border-color: #ff8c42;
  box-shadow: 0 0 0 3px rgba(255, 140, 66, 0.2);
}

.user-form-modal-content .preview-image {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  object-fit: cover;
  margin-top: 8px;
  border: 2px solid #ff8c42;
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 25px;
}

.form-actions .submit-button,
.form-actions .cancel-button {
  padding: 10px 20px;
  border-radius: 8px;
  font-weight: 600;
  transition: background-color 0.3s, transform 0.2s;
  cursor: pointer;
  border: none;
}

.form-actions .submit-button {
  background: #ff8c42;
  color: #fff;
}

.form-actions .submit-button:hover {
  background: #e07b3a;
  transform: translateY(-2px);
}

.form-actions .cancel-button {
  background: #ccc;
  color: #333;
}

.dark-theme .form-actions .cancel-button {
  background: #555;
  color: #e0e0e0;
}

.form-actions .cancel-button:hover {
  background: #bbb;
  transform: translateY(-2px);
}

.dark-theme .form-actions .cancel-button:hover {
  background: #777;
}

/* AOS Animations */
@keyframes fadeInDown {
  from {
    opacity: 0;
    transform: translateY(-20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Responsive adjustments */
@media (max-width: 1200px) {
  .overview-cards-section {
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  }
  .customer-overview-card {
    grid-column: span 1;
  }
}

@media (max-width: 992px) {
  .customers-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 15px;
  }
  .customers-header h1 {
    font-size: 2.2rem;
  }
  .overview-cards-section {
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  }
  .customers-table-section {
    padding: 15px;
  }
}

@media (max-width: 768px) {
  .customers-container {
    padding: 15px;
  }
  .customers-header h1 {
    font-size: 2rem;
  }
  .overview-cards-section {
    grid-template-columns: 1fr;
  }
  .customer-overview-card {
    grid-column: span 1;
  }
  .customer-stats {
    flex-direction: column;
    gap: 10px;
  }
  .table-header-controls {
    flex-direction: column;
    align-items: flex-start;
    gap: 15px;
  }
  .add-customer-btn {
    width: 100%;
  }
  .customers-table th,
  .customers-table td {
    padding: 12px 10px;
    font-size: 0.9rem;
  }
  .action-buttons {
    flex-wrap: wrap;
    justify-content: flex-start;
  }
  .icon-action-btn {
    padding: 6px;
  }
  .modal-content {
    padding: 20px;
  }
  .modal-content h3 {
    font-size: 1.5rem;
  }
  .pagination button {
    padding: 6px 10px;
    font-size: 0.85rem;
  }
}

@media (max-width: 480px) {
  .customers-container {
    padding: 10px;
  }
  .customers-header h1 {
    font-size: 1.8rem;
  }
  .add-customer-btn {
    font-size: 0.85rem;
    padding: 8px 15px;
  }
  .customers-table {
    min-width: unset;
  }
  .customers-table th,
  .customers-table td {
    white-space: nowrap;
  }
  .pagination {
    flex-wrap: wrap;
  }
}
</style>
