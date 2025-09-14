<template>
  <div class="orders">
    <h1 data-aos="slide-left">Order Management</h1>

    <div class="summary-cards" data-aos="fade-up">
      <div class="card">
        <div class="card-content">
          <p class="card-title">Total Orders</p>
          <p class="card-value">{{ totalOrders }}</p>
          <span class="card-change positive">{{ totalOrdersChange }}%</span>
        </div>
        <i class="card-icon fas fa-shopping-bag"></i>
      </div>
      <div class="card">
        <div class="card-content">
          <p class="card-title">New Orders</p>
          <p class="card-value">{{ newOrders }}</p>
          <span class="card-change positive">{{ newOrdersChange }}%</span>
        </div>
        <i class="card-icon fas fa-cart-plus"></i>
      </div>
      <div class="card">
        <div class="card-content">
          <p class="card-title">Completed Orders</p>
          <p class="card-value">{{ completedOrders }}</p>
          <span class="card-change positive">{{ completedOrdersChange }}%</span>
        </div>
        <i class="card-icon fas fa-check-circle"></i>
      </div>
      <div class="card">
        <div class="card-content">
          <p class="card-title">Canceled Orders</p>
          <p class="card-value">{{ canceledOrders }}</p>
          <span class="card-change negative">{{ canceledOrdersChange }}%</span>
        </div>
        <i class="card-icon fas fa-times-circle"></i>
      </div>
    </div>

    <div class="order-list-section" data-aos="fade-up">
      <div class="order-list-header">
        <div class="tabs">
          <button
            :class="{ active: currentTab === 'All orders' }"
            @click="currentTab = 'All orders'"
          >
            All orders ({{ allOrdersCount }})
          </button>
          <button
            :class="{ active: currentTab === 'Completed' }"
            @click="currentTab = 'Completed'"
          >
            Completed
          </button>
          <button
            :class="{ active: currentTab === 'Pending' }"
            @click="currentTab = 'Pending'"
          >
            Pending
          </button>
          <button
            :class="{ active: currentTab === 'Canceled' }"
            @click="currentTab = 'Canceled'"
          >
            Canceled
          </button>
        </div>
        <div class="search-and-filter">
          <div class="search-bar">
            <input type="text" placeholder="Search order report" v-model="searchQuery" />
            <i class="fas fa-search"></i>
          </div>
          <button class="icon-button"><i class="fas fa-filter"></i></button>
          <button class="icon-button"><i class="fas fa-sort-amount-down-alt"></i></button>
          <button class="icon-button"><i class="fas fa-ellipsis-h"></i></button>
        </div>
      </div>

      <div v-if="filteredOrders.length">
        <table class="orders-table">
          <thead>
            <tr>
              <th>No.</th>
              <th>Order Id</th>
              <th>Product</th>
              <th>Date</th>
              <th>Price</th>
              <th>Payment</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="(order, index) in paginatedOrders"
              :key="order.id"
              data-aos="fade-up"
            >
              <td>{{ (currentPage - 1) * itemsPerPage + index + 1 }}</td>
              <td>{{ order.id }}</td>
              <td class="product-info">
                <img
                  :src="order.productImage"
                  :alt="order.productName"
                  class="product-thumbnail"
                />
                <span>{{ order.productName }}</span>
              </td>
              <td>{{ order.date }}</td>
              <td>₦{{ order.price.toLocaleString() }}</td>
              <td>
                <span :class="['payment-status', order.paymentStatus.toLowerCase()]">
                  {{ order.paymentStatus }}
                </span>
              </td>
              <td>
                <span :class="['status-badge', order.status.toLowerCase()]">
                  {{ order.status }}
                </span>
              </td>
              <td class="actions">
                <button
                  @click="updateOrderStatus(order, 'Shipped')"
                  :disabled="order.status === 'Shipped' || order.status === 'Delivered'"
                >
                  Ship
                </button>
                <button
                  @click="updateOrderStatus(order, 'Delivered')"
                  :disabled="order.status === 'Delivered'"
                >
                  Deliver
                </button>
              </td>
            </tr>
          </tbody>
        </table>
        <div class="pagination">
          <button @click="prevPage" :disabled="currentPage === 1">Previous</button>
          <button
            v-for="page in totalPages"
            :key="page"
            @click="goToPage(page)"
            :class="{ active: page === currentPage }"
          >
            {{ page }}
          </button>
          <button @click="nextPage" :disabled="currentPage === totalPages">Next</button>
        </div>
      </div>

      <div v-else class="empty-state" data-aos="fade-up">
        <p>No orders found for this filter.</p>
      </div>
    </div>
  </div>
</template>

<script>
import { mapState } from "vuex";
import AOS from "aos";
import "aos/dist/aos.css";

export default {
  name: "OrdersView",
  data() {
    return {
      currentTab: "All orders",
      searchQuery: "",
      currentPage: 1,
      itemsPerPage: 8, // Matching the number of rows in the screenshot
      // Placeholder for summary card data (you'll fetch this from your backend)
      totalOrders: 1240,
      totalOrdersChange: 14.4,
      newOrders: 240,
      newOrdersChange: 20,
      completedOrders: 960,
      completedOrdersChange: 85,
      canceledOrders: 87,
      canceledOrdersChange: -5,
      // Mapping for product images based on your provided product data and new ones
      productImages: {
        "Luxurious Elixir Rough": require("@/assets/images/Old_balck_perfume.png"),
        "Golden Aura Perfume": require("@/assets/images/Old_gold_perfume.png"), // New image for the new perfume
        "Hydra Glow Moisturizer":
          "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=688&q=80", // External URL
        "Matte Lipstick Red":
          "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80", // External URL
        "Silky Smooth Hair Serum":
          "https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80", // Placeholder image for hair serum
        "Ocean Breeze Diffuser":
          "https://images.unsplash.com/photo-1628177142898-cd3a30d52b9b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80", // Placeholder for diffuser
        // Keep other existing product image mappings if you plan to use them elsewhere or if they might appear in future orders
        "The Golden Legacy": require("@/assets/images/Old_gold_perfume.png"),
        "Luxurious Elixir": require("@/assets/images/Old_perfume.png"),
        "Luxurious Essence": require("@/assets/images/nice_perfume.png"),
        "Mystic Aura Blend": require("@/assets/images/product_placeholder_1.png"),
        "Timeless Charm": require("@/assets/images/product_placeholder_2.png"),
        "Velvet Embrace": require("@/assets/images/product_placeholder_3.png"),
        "Midnight Bloom": require("@/assets/images/product_placeholder_4.png"),
        "Sandalwood Serenity": require("@/assets/images/product_placeholder_5.png"),
        "Ocean Whisper": require("@/assets/images/product_placeholder_6.png"),
        "Enchanted Forest": require("@/assets/images/product_placeholder_7.png"),
        "Citrus Zest": require("@/assets/images/product_placeholder_8.png"),
        "Silky Straight Wig":
          "https://images.unsplash.com/photo-1600585152915-d208bec867a1",
        "Curly Charm Wig": "https://images.unsplash.com/photo-1600585153490-419d8b0c14eb",
        "Radiance Cream":
          "https://images.unsplash.com/photo-1625772452859-1c03d5bf1137?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
        "Dewy Skin Lotion":
          "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=688&q=80",
        "Glow Foundation":
          "https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
        "Smokey Eyeshadow Palette":
          "https://images.unsplash.com/photo-1625772452859-1c03d5bf1137?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
      },
    };
  },
  computed: {
    ...mapState(["adminOrders", "adminProducts"]), // Also map adminProducts to use for dynamic image paths
    allOrdersCount() {
      return this.adminOrders.length;
    },
    filteredOrders() {
      let orders = this.adminOrders;

      // Filter by tab
      if (this.currentTab === "Completed") {
        orders = orders.filter((order) => order.status === "Delivered");
      } else if (this.currentTab === "Pending") {
        orders = orders.filter(
          (order) => order.status === "Pending" || order.status === "Shipped"
        );
      } else if (this.currentTab === "Canceled") {
        orders = orders.filter((order) => order.status === "Canceled");
      }

      // Filter by search query
      if (this.searchQuery) {
        const query = this.searchQuery.toLowerCase();
        orders = orders.filter(
          (order) =>
            order.id.toLowerCase().includes(query) ||
            order.productName.toLowerCase().includes(query) ||
            (order.customerName && order.customerName.toLowerCase().includes(query))
        );
      }
      return orders;
    },
    paginatedOrders() {
      const start = (this.currentPage - 1) * this.itemsPerPage;
      const end = start + this.itemsPerPage;
      return this.filteredOrders.slice(start, end).map((order) => ({
        ...order,
        // Dynamically get product image from the mapped productImages or a fallback
        productImage:
          this.productImages[order.productName] ||
          "https://via.placeholder.com/50/CCCCCC/FFFFFF?text=NoImg",
      }));
    },
    totalPages() {
      return Math.ceil(this.filteredOrders.length / this.itemsPerPage);
    },
  },
  created() {
    // Ensure orders are fetched and processed to include product images
    this.$store.dispatch("fetchAdminOrders");
    AOS.init({ duration: 800, once: true });
  },
  methods: {
    updateOrderStatus(order, status) {
      const updatedOrder = { ...order, status };
      // Find the index of the order to update in the store's adminOrders array
      const orderIndex = this.adminOrders.findIndex((o) => o.id === order.id);
      if (orderIndex !== -1) {
        // Create a new array to ensure reactivity when updating nested objects
        const newAdminOrders = [...this.adminOrders];
        newAdminOrders[orderIndex] = updatedOrder;
        this.$store.commit("SET_ADMIN_ORDERS", newAdminOrders);
        alert(`✅ Order ${order.id} marked as ${status}`);
      }
    },
    goToPage(page) {
      this.currentPage = page;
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
  },
  watch: {
    currentTab() {
      this.currentPage = 1;
    },
    searchQuery() {
      this.currentPage = 1;
    },
  },
};
</script>

<style scoped>
/* Base styles from your existing code */
.orders {
  padding: 20px;
  min-height: 100vh;
  background-color: #0a0a0a;
  color: #fff;
}

h1 {
  font-size: 2.5rem;
  margin-bottom: 30px;
  color: #ff8c42;
  animation: slideInLeft 0.6s ease-out;
}

/* Summary Cards Section */
.summary-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 20px;
  margin-bottom: 30px;
}

.card {
  background: #1a1a1a;
  border-radius: 10px;
  padding: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 0 15px rgba(0, 0, 0, 0.3);
}

.card-content {
  display: flex;
  flex-direction: column;
}

.card-title {
  font-size: 1rem;
  color: #aaa;
  margin-bottom: 5px;
}

.card-value {
  font-size: 2rem;
  font-weight: bold;
  color: #ff8c42; /* Use your primary color */
}

.card-change {
  font-size: 0.9rem;
  font-weight: bold;
}

.card-change.positive {
  color: #28a745; /* Green for positive change */
}

.card-change.negative {
  color: #dc3545; /* Red for negative change */
}

.card-icon {
  font-size: 2.5rem;
  color: #ff8c42; /* Use your primary color */
  opacity: 0.7;
}

/* Order List Section */
.order-list-section {
  background: #1a1a1a;
  border-radius: 10px;
  padding: 20px;
  box-shadow: 0 0 15px rgba(0, 0, 0, 0.3);
}

.order-list-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  flex-wrap: wrap; /* Allow wrapping on smaller screens */
  gap: 15px; /* Spacing between elements */
}

.tabs {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.tabs button {
  background: #2a2a2a;
  color: #eee;
  padding: 8px 15px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 500;
  transition: background 0.3s ease, color 0.3s ease;
}

.tabs button:hover {
  background: #3a3a3a;
}

.tabs button.active {
  background: #ff8c42;
  color: #fff;
}

.search-and-filter {
  display: flex;
  gap: 10px;
  align-items: center;
  flex-wrap: wrap;
}

.search-bar {
  position: relative;
}

.search-bar input {
  padding: 8px 10px 8px 35px; /* Left padding for icon */
  border: 1px solid #333;
  border-radius: 8px;
  background: #2a2a2a;
  color: #fff;
  outline: none;
  width: 250px;
  transition: border-color 0.3s ease;
}

.search-bar input::placeholder {
  color: #aaa;
}

.search-bar input:focus {
  border-color: #ff8c42;
}

.search-bar i {
  position: absolute;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
  color: #aaa;
}

.icon-button {
  background: #2a2a2a;
  color: #eee;
  border: none;
  border-radius: 8px;
  padding: 8px 12px;
  cursor: pointer;
  transition: background 0.3s ease;
}

.icon-button:hover {
  background: #3a3a3a;
}

/* Orders Table */
.orders-table {
  width: 100%;
  border-collapse: collapse;
  background: #1a1a1a;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 0 15px rgba(0, 0, 0, 0.3);
  margin-top: 20px; /* Adjust spacing */
}

.orders-table th,
.orders-table td {
  padding: 15px;
  text-align: left;
  font-size: 0.95rem;
  border-bottom: 1px solid #2a2a2a; /* Lighter border for rows */
}

.orders-table th {
  background: #ff8c42;
  color: #fff;
  font-weight: bold;
}

.orders-table tr:nth-child(even) {
  background: #222;
}

.orders-table tr:hover {
  background: #2a2a2a;
}

/* Product Info in Table */
.product-info {
  display: flex;
  align-items: center;
  gap: 10px;
}

.product-thumbnail {
  width: 50px;
  height: 50px;
  border-radius: 8px;
  object-fit: contain; /* Changed from cover to contain for better image display */
  border: 1px solid #333;
}

/* Status Badges */
.status-badge {
  padding: 4px 10px;
  border-radius: 12px;
  font-size: 0.85rem;
  font-weight: bold;
  text-transform: uppercase;
  display: inline-block; /* To allow padding/margins */
}

.status-badge.pending {
  background: #ffc107; /* Orange/Yellow */
  color: #000;
}

.status-badge.shipped {
  background: #17a2b8; /* Info Blue */
  color: #fff;
}

.status-badge.delivered {
  background: #28a745; /* Success Green */
  color: #fff;
}

.status-badge.canceled {
  background: #dc3545; /* Danger Red */
  color: #fff;
}

/* Payment Status */
.payment-status {
  padding: 4px 10px;
  border-radius: 12px;
  font-size: 0.85rem;
  font-weight: bold;
  text-transform: capitalize;
}

.payment-status.paid {
  background: rgba(40, 167, 69, 0.2); /* Green tint */
  color: #28a745;
}

.payment-status.unpaid {
  background: rgba(220, 53, 69, 0.2); /* Red tint */
  color: #dc3545;
}

/* Actions Buttons */
.actions button {
  padding: 6px 12px;
  margin-right: 5px;
  border: none;
  border-radius: 6px;
  color: #fff;
  cursor: pointer;
  background: #ff8c42;
  transition: background 0.3s ease;
}

.actions button:hover:not(:disabled) {
  background: #e67e22;
}

.actions button:disabled {
  background: #666;
  cursor: not-allowed;
  opacity: 0.7;
}

.empty-state {
  text-align: center;
  padding: 40px 0;
  color: #aaa;
  font-size: 1.1rem;
}

/* Pagination */
.pagination {
  display: flex;
  justify-content: flex-end; /* Align to the right as in screenshot */
  align-items: center;
  margin-top: 20px;
  gap: 8px; /* Spacing between pagination buttons */
}

.pagination button {
  background: #2a2a2a;
  color: #eee;
  padding: 8px 15px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 500;
  transition: background 0.3s ease, color 0.3s ease;
}

.pagination button:hover:not(:disabled) {
  background: #3a3a3a;
}

.pagination button.active {
  background: #ff8c42;
  color: #fff;
}

.pagination button:disabled {
  background: #333;
  color: #666;
  cursor: not-allowed;
}

/* Animations */
@keyframes slideInLeft {
  from {
    opacity: 0;
    transform: translateX(-1.5rem);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

/* Responsive adjustments */
@media (max-width: 992px) {
  .summary-cards {
    grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  }
  .order-list-header {
    flex-direction: column;
    align-items: flex-start;
  }
  .search-and-filter {
    width: 100%;
    justify-content: flex-start;
  }
  .search-bar input {
    width: calc(100% - 100px); /* Adjust width for small screens */
  }
}

@media (max-width: 768px) {
  h1 {
    font-size: 2rem;
  }

  .orders-table th,
  .orders-table td {
    padding: 10px;
    font-size: 0.85rem;
  }

  .summary-cards {
    grid-template-columns: 1fr; /* Stack cards on very small screens */
  }

  .search-bar input {
    width: 100%;
  }

  .order-list-header {
    align-items: center;
  }
  .tabs {
    justify-content: center;
    width: 100%;
  }
}

@media (max-width: 480px) {
  .orders {
    padding: 10px;
  }
  .card-value {
    font-size: 1.5rem;
  }
  .card-icon {
    font-size: 2rem;
  }
  .orders-table th,
  .orders-table td {
    padding: 8px;
    font-size: 0.8rem;
  }
  .actions button {
    padding: 4px 8px;
    font-size: 0.75rem;
    margin-right: 2px;
  }
  .status-badge,
  .payment-status {
    font-size: 0.75rem;
    padding: 3px 6px;
  }
  .pagination button {
    padding: 6px 10px;
    font-size: 0.8rem;
  }
}
</style>
