<!-- src/views/admin/AdminOverview.vue -->
<template>
  <div
    class="admin-overview"
    :class="{ 'dark-theme': isDarkTheme, 'light-theme': !isDarkTheme }"
  >
    <header class="overview-header">
      <div class="header-content">
        <h1>Welcome to Umami Admin Dashboard</h1>
        <p>Manage your business with ease and elegance.</p>
      </div>
      <button class="theme-toggle" @click="toggleTheme">
        <svg
          v-if="isDarkTheme"
          class="theme-icon"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
        >
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
        <svg
          v-else
          class="theme-icon"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
        >
          <circle cx="12" cy="12" r="5" />
          <line x1="12" y1="1" x2="12" y2="3" />
          <line x1="12" y1="21" x2="12" y2="23" />
          <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
          <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
          <line x1="1" y1="12" x2="3" y2="12" />
          <line x1="21" y1="12" x2="23" y2="12" />
          <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
          <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
        </svg>
        {{ isDarkTheme ? "Light Mode" : "Dark Mode" }}
      </button>
    </header>
    <section class="quick-actions">
      <h2>Quick Actions</h2>
      <div class="actions-grid">
        <router-link to="/admin/products" class="action-card" data-aos="fade-up">
          <div class="action-icon">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
          </div>
          <span>Add Product</span>
        </router-link>
        <router-link
          to="/admin/orders"
          class="action-card"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          <div class="action-icon">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <path d="M3 6h18" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
          </div>
          <span>View Orders</span>
        </router-link>
        <router-link
          to="/admin/chat"
          class="action-card"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          <div class="action-icon">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <path d="M21 11.5a8.38 8.38 0 0 1-8.5 8.5H3l-3-3h3V3h18v8.5z" />
              <path d="M21 11.5v7a2 2 0 0 1-2 2h-7.5" />
            </svg>
          </div>
          <span
            >Respond to Chats
            <span v-if="unreadMessages > 0" class="notification-badge">{{
              unreadMessages
            }}</span>
          </span>
        </router-link>
      </div>
    </section>
    <section class="umami-advert">
      <div class="advert-content" data-aos="zoom-in">
        <h2>Taste the Universe with Umami!</h2>
        <p>
          Discover delicious flavors that are out of this world. Explore our cosmic
          collection now!
        </p>
        <router-link class="cta-button" to="/admin/products"
          >Explore Umami Products</router-link
        >
        <div class="space-decor">
          <div class="planet planet-1"></div>
          <div class="planet planet-2"></div>
          <div class="star star-1"></div>
          <div class="star star-2"></div>
        </div>
        <!-- Video Animation Option (Commented Out) -->
        <!--
        <video
          class="umami-video"
          controls
          poster="/path/to/poster-image.jpg"
          :class="{ 'dark-theme': isDarkTheme, 'light-theme': !isDarkTheme }"
        >
          <source src="/path/to/umami-advert.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        -->
      </div>
    </section>
    <section class="metrics-section">
      <h2>Key Metrics</h2>
      <div class="metrics-grid">
        <div class="metric-card" data-aos="fade-up">
          <div class="metric-icon">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
          </div>
          <h3>Total Users</h3>
          <p class="metric-value">{{ adminUsers.length }}</p>
        </div>
        <div class="metric-card" data-aos="fade-up" data-aos-delay="100">
          <div class="metric-icon">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <path d="M3 6h18" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
          </div>
          <h3>Total Orders</h3>
          <p class="metric-value">{{ adminOrders.length }}</p>
        </div>
        <div class="metric-card" data-aos="fade-up" data-aos-delay="200">
          <div class="metric-icon">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
          </div>
          <h3>Total Products</h3>
          <p class="metric-value">{{ adminProducts.length }}</p>
        </div>
        <div class="metric-card" data-aos="fade-up" data-aos-delay="300">
          <div class="metric-icon">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <path
                d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"
              />
            </svg>
          </div>
          <h3>Online Users</h3>
          <p class="metric-value">{{ adminOnlineUsers }}</p>
        </div>
      </div>
    </section>
    <section class="chart-section">
      <div class="chart-header">
        <h2>Performance Overview</h2>
        <select
          v-model="chartTimeRange"
          @change="updateChartData"
          class="time-range-selector"
        >
          <option value="all">All Time</option>
          <option value="week">Last Week</option>
          <option value="month">Last Month</option>
        </select>
      </div>
      <div class="chart-container">
        <Bar :data="chartData" :options="chartOptions" class="chart" />
      </div>
    </section>
    <section class="activity-feed">
      <h2>Recent Activity</h2>
      <div class="activity-list">
        <div
          v-for="activity in recentActivities"
          :key="activity.id"
          class="activity-item"
          data-aos="fade-up"
        >
          <span class="activity-icon" :class="activity.type">
            <svg
              v-if="activity.type === 'order'"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <path d="M3 6h18" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            <svg
              v-if="activity.type === 'user'"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
            </svg>
            <svg
              v-if="activity.type === 'message'"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <path d="M21 11.5a8.38 8.38 0 0 1-8.5 8.5H3l-3-3h3V3h18v8.5z" />
            </svg>
          </span>
          <div class="activity-content">
            <p>{{ activity.description }}</p>
            <span class="activity-time">{{ activity.timestamp }}</span>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import { mapState } from "vuex";
import { Bar } from "vue-chartjs";
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale,
} from "chart.js";

// Register Chart.js components
ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale);

export default {
  name: "AdminOverview",
  components: {
    Bar,
  },
  data() {
    return {
      isDarkTheme: true,
      chartTimeRange: "all",
      recentActivities: [
        {
          id: 1,
          type: "order",
          description: "New order placed by John Doe",
          timestamp: "2025-07-11 10:00",
        },
        {
          id: 2,
          type: "user",
          description: "New user registered: Jane Smith",
          timestamp: "2025-07-11 09:45",
        },
        {
          id: 3,
          type: "message",
          description: "New message from John Doe",
          timestamp: "2025-07-11 09:30",
        },
      ],
      recentOrders: [
        {
          id: "ORD001",
          customer: "John Doe",
          total: "$129.99",
          status: "Pending",
        },
        {
          id: "ORD002",
          customer: "Jane Smith",
          total: "$89.50",
          status: "Shipped",
        },
        {
          id: "ORD003",
          customer: "Alex Brown",
          total: "$249.00",
          status: "Delivered",
        },
      ],
    };
  },
  computed: {
    ...mapState([
      "adminUsers",
      "adminOrders",
      "adminProducts",
      "adminOnlineUsers",
      "adminMessages",
    ]),
    unreadMessages() {
      return this.adminMessages.filter((msg) => msg.sender !== "admin").length;
    },
    chartData() {
      let data = [
        this.adminUsers.length,
        this.adminOrders.length,
        this.adminProducts.length,
        this.adminOnlineUsers,
      ];
      if (this.chartTimeRange === "week") {
        data = data.map((val) => Math.round(val * 0.3)); // Mock reduced data
      } else if (this.chartTimeRange === "month") {
        data = data.map((val) => Math.round(val * 0.6)); // Mock reduced data
      }
      return {
        labels: ["Users", "Orders", "Products", "Online Users"],
        datasets: [
          {
            label: "Key Metrics",
            data,
            backgroundColor: "#ff8c42",
            borderColor: "#e07b3a",
            borderWidth: 1,
          },
        ],
      };
    },
    chartOptions() {
      return {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            labels: {
              color: this.isDarkTheme ? "#fff" : "#333",
              font: { size: 16 },
            },
            tooltip: {
              backgroundColor: this.isDarkTheme ? "#333" : "#fff",
              titleColor: this.isDarkTheme ? "#fff" : "#333",
              bodyColor: this.isDarkTheme ? "#fff" : "#333",
            },
          },
        },
        scales: {
          x: {
            ticks: { color: this.isDarkTheme ? "#fff" : "#333", font: { size: 14 } },
            grid: { color: this.isDarkTheme ? "#333" : "#ccc" },
          },
          y: {
            beginAtZero: true,
            ticks: { color: this.isDarkTheme ? "#fff" : "#333", font: { size: 14 } },
            grid: { color: this.isDarkTheme ? "#333" : "#ccc" },
          },
        },
      };
    },
  },
  methods: {
    toggleTheme() {
      this.isDarkTheme = !this.isDarkTheme;
    },
    updateChartData() {
      this.$forceUpdate();
    },
  },
  created() {
    this.$store.dispatch("fetchAdminUsers");
    this.$store.dispatch("fetchAdminOrders");
    this.$store.dispatch("fetchAdminProducts");
    setInterval(() => {
      this.$store.dispatch("updateAdminOnlineUsers", Math.floor(Math.random() * 100));
    }, 5000);
  },
};
</script>

<style scoped>
/* Modern Dashboard Styling */
.admin-overview {
  padding: 1.5rem;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  max-width: 100%;
  width: 100%;
  margin: 0 auto;
  font-family: "Poppins", -apple-system, BlinkMacSystemFont, sans-serif;
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
  transition: background-color 0.3s ease, color 0.3s ease;
  box-sizing: border-box;
}

.dark-theme {
  background: linear-gradient(135deg, #1e1e2f 0%, #12121b 100%);
  color: #d1d5db;
}

.light-theme {
  background: linear-gradient(135deg, #f1f5f9 0%, #e5e7eb 100%);
  color: #1f2937;
}

/* Header */
.overview-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.25rem;
  background: linear-gradient(
    90deg,
    rgba(255, 140, 66, 0.1) 0%,
    rgba(255, 255, 255, 0.05) 100%
  );
  border-radius: 16px;
  box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(12px);
  grid-column: 1 / -1;
}

.light-theme .overview-header {
  background: linear-gradient(
    90deg,
    rgba(255, 140, 66, 0.2) 0%,
    rgba(255, 255, 255, 0.8) 100%
  );
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
}

.header-content {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.overview-header h1 {
  font-size: 2rem;
  font-weight: 600;
  color: #ff8c42;
  letter-spacing: -0.025em;
  animation: slideInLeft 0.6s ease-out;
}

.overview-header p {
  font-size: 0.95rem;
  opacity: 0.85;
  animation: fadeInUp 0.6s ease-out 0.2s;
}

.theme-toggle {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: linear-gradient(45deg, #ff8c42, #f97316);
  color: #fff;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 10px;
  font-size: 0.9rem;
  font-weight: 500;
  cursor: pointer;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.theme-toggle:hover {
  transform: scale(1.05);
  box-shadow: 0 4px 15px rgba(255, 140, 66, 0.4);
}

.theme-icon {
  width: 1.2rem;
  height: 1.2rem;
  transition: transform 0.3s ease;
}

.theme-toggle:hover .theme-icon {
  transform: rotate(15deg);
}

/* Quick Actions */
.quick-actions {
  background: rgba(255, 255, 255, 0.05);
  padding: 1.5rem;
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(12px);
  grid-column: 1 / -1;
}

.light-theme .quick-actions {
  background: rgba(255, 255, 255, 0.8);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
}

.quick-actions h2 {
  font-size: 1.5rem;
  font-weight: 600;
  margin-bottom: 1rem;
  color: #ff8c42;
}

.actions-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 1rem;
}

.action-card {
  background: linear-gradient(
    145deg,
    rgba(255, 255, 255, 0.1),
    rgba(255, 255, 255, 0.05)
  );
  padding: 1.25rem;
  border-radius: 12px;
  text-align: center;
  text-decoration: none;
  color: inherit;
  font-weight: 500;
  transition: all 0.3s ease;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.light-theme .action-card {
  background: linear-gradient(145deg, rgba(255, 255, 255, 0.9), rgba(255, 255, 255, 0.7));
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
}

.action-card:hover {
  transform: translateY(-3px);
  background: linear-gradient(145deg, rgba(255, 140, 66, 0.2), rgba(255, 140, 66, 0.1));
  box-shadow: 0 6px 20px rgba(255, 140, 66, 0.3);
}

.action-icon {
  width: 2rem;
  height: 2rem;
  margin-bottom: 0.75rem;
  color: #ff8c42;
  transition: transform 0.3s ease;
}

.action-card:hover .action-icon {
  transform: scale(1.1);
}

.action-icon svg {
  width: 100%;
  height: 100%;
}

.notification-badge {
  background: #ef4444;
  color: #fff;
  border-radius: 12px;
  padding: 0.3rem 0.6rem;
  font-size: 0.75rem;
  font-weight: 600;
  margin-left: 0.5rem;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2);
}

/* Umami Advertisement */
.umami-advert {
  background: linear-gradient(135deg, #ff9ff3 0%, #a29bfe 100%);
  padding: 4rem 2rem; /* 👉 Reduce vertical padding here to make it shorter */
  border-radius: 24px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.15);
  backdrop-filter: blur(14px);
  grid-column: 1 / -1;
  position: relative;
  overflow: hidden;
  text-align: center;
  height: auto; /* 👉 You can set a fixed height like 300px to limit it */
  transition: all 0.4s ease-in-out;
}

.umami-advert::before {
  content: "";
  position: absolute;
  top: -20%;
  left: -20%;
  width: 140%;
  height: 140%;
  background: radial-gradient(
    circle at center,
    rgba(255, 255, 255, 0.15),
    transparent 60%
  );
  transform: rotate(45deg);
  pointer-events: none;
  z-index: 0;
}

.dark-theme .umami-advert {
  background: linear-gradient(135deg, #2c2c54 0%, #4834d4 100%);
}

.light-theme .umami-advert {
  background: linear-gradient(135deg, #ffccf9 0%, #d6a4ff 100%);
}

.advert-content {
  position: relative;
  z-index: 1;
}

.umami-advert h2 {
  font-size: 2.5rem; /* 👉 Reduce this if heading looks too big */
  font-weight: 800;
  color: #fff;
  margin-bottom: 1.2rem;
  font-family: "Comic Neue", cursive;
  text-shadow: 0 4px 10px rgba(0, 0, 0, 0.3);
  letter-spacing: 1px;
}

.umami-advert p {
  font-size: 1.3rem; /* 👉 Reduce this if paragraph is too large */
  margin-bottom: 2rem; /* 👉 Reduce this to shrink vertical space below text */
  color: #ffffff;
  font-weight: 500;
  opacity: 0.95;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
  line-height: 1.6;
}

.cta-button {
  display: inline-block;
  background: linear-gradient(45deg, #ff8c42, #f97316);
  color: #fff;
  padding: 0.75rem 2rem;
  border-radius: 20px;
  text-decoration: none;
  font-size: 1rem;
  font-weight: 600;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(255, 140, 66, 0.4);
}

.cta-button:hover {
  transform: scale(1.05);
  box-shadow: 0 6px 20px rgba(255, 140, 66, 0.6);
}

.space-decor {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.planet {
  position: absolute;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 255, 255, 0.3), rgba(255, 255, 255, 0.1));
}

.planet-1 {
  width: 80px;
  height: 80px;
  top: 10%;
  left: 10%;
  animation: float 6s ease-in-out infinite;
}

.planet-2 {
  width: 50px;
  height: 50px;
  bottom: 15%;
  right: 15%;
  animation: float 8s ease-in-out infinite;
}

.star {
  position: absolute;
  width: 10px;
  height: 10px;
  background: #fff;
  border-radius: 50%;
  opacity: 0.7;
  animation: twinkle 2s ease-in-out infinite;
}

.star-1 {
  top: 20%;
  right: 20%;
  animation-delay: 0.5s;
}

.star-2 {
  bottom: 25%;
  left: 25%;
  animation-delay: 1s;
}

.umami-video {
  width: 100%;
  max-width: 600px;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
  margin: 1rem auto;
  display: block;
}

/* Metrics Section */
.metrics-section {
  background: rgba(255, 255, 255, 0.05);
  padding: 1.5rem;
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(12px);
  grid-column: 1 / -1;
  height: fit-content;
  box-sizing: border-box;
  margin-bottom: 0.5rem;
}

.light-theme .metrics-section {
  background: rgba(255, 255, 255, 0.8);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
}

.metrics-section h2 {
  font-size: 1.5rem;
  font-weight: 600;
  margin-bottom: 1rem;
  color: #ff8c42;
}

.metrics-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
}

.metric-card {
  background: linear-gradient(
    145deg,
    rgba(255, 255, 255, 0.1),
    rgba(255, 255, 255, 0.05)
  );
  padding: 1.5rem;
  border-radius: 12px;
  text-align: center;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  height: fit-content;
}

.light-theme .metric-card {
  background: linear-gradient(145deg, rgba(255, 255, 255, 0.9), rgba(255, 255, 255, 0.7));
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
}

.metric-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 25px rgba(255, 140, 66, 0.3);
}

.metric-icon {
  width: 2.5rem;
  height: 2.5rem;
  margin: 0 auto 0.75rem;
  color: #ff8c42;
  background: rgba(255, 140, 66, 0.1);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.metric-icon svg {
  width: 1.5rem;
  height: 1.5rem;
}

.metric-card h3 {
  font-size: 1.1rem;
  font-weight: 500;
  color: inherit;
  margin-bottom: 0.5rem;
}

.metric-value {
  font-size: 2rem;
  font-weight: 700;
  color: #ff8c42;
  line-height: 1.2;
}

/* Chart Section (Performance Overview) */
.chart-section {
  background: rgba(255, 255, 255, 0.05);
  padding: 1.5rem;
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(12px);
  grid-column: 1 / -1;
  height: fit-content;
  margin-top: -1.5rem;
  margin-bottom: 0.5rem;
}

.light-theme .chart-section {
  background: rgba(255, 255, 255, 0.8);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
}

.chart-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.chart-header h2 {
  font-size: 1.5rem;
  font-weight: 600;
  color: #ff8c42;
}

.time-range-selector {
  padding: 0.5rem 1rem;
  background: rgba(255, 255, 255, 0.1);
  color: inherit;
  border: 1px solid rgba(255, 140, 66, 0.3);
  border-radius: 8px;
  font-size: 0.9rem;
  font-weight: 500;
  transition: all 0.3s ease;
}

.light-theme .time-range-selector {
  background: rgba(255, 255, 255, 0.9);
  border: 1px solid rgba(255, 140, 66, 0.5);
  color: #1f2937;
}

.time-range-selector:hover {
  background: rgba(255, 140, 66, 0.3);
  border-color: #ff8c42;
}

.chart-container {
  position: relative;
  height: 320px;
  width: 100%;
}

.chart {
  max-height: 320px;
}

/* Activity Feed */
.activity-feed {
  background: rgba(255, 255, 255, 0.05);
  padding: 1.5rem;
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(12px);
  grid-column: 1 / -1;
  margin-top: 0.5rem;
}

.light-theme .activity-feed {
  background: rgba(255, 255, 255, 0.8);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
}

.activity-feed h2 {
  font-size: 1.5rem;
  font-weight: 600;
  margin-bottom: 1rem;
  color: #ff8c42;
}

.activity-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.activity-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  background: linear-gradient(
    145deg,
    rgba(255, 255, 255, 0.1),
    rgba(255, 255, 255, 0.05)
  );
  border-radius: 12px;
  transition: all 0.3s ease;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.light-theme .activity-item {
  background: linear-gradient(145deg, rgba(255, 255, 255, 0.9), rgba(255, 255, 255, 0.7));
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
}

.activity-item:hover {
  transform: translateX(3px);
  background: linear-gradient(145deg, rgba(255, 140, 66, 0.2), rgba(255, 140, 66, 0.1));
}

.activity-icon {
  width: 1.5rem;
  height: 1.5rem;
  padding: 0.5rem;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.activity-icon.order {
  background: rgba(255, 140, 66, 0.2);
  color: #ff8c42;
}

.activity-icon.user {
  background: rgba(34, 197, 94, 0.2);
  color: #22c55e;
}

.activity-icon.message {
  background: rgba(59, 130, 246, 0.2);
  color: #3b82f6;
}

.activity-content p {
  margin: 0;
  font-size: 0.9rem;
  font-weight: 500;
}

.activity-time {
  font-size: 0.75rem;
  opacity: 0.7;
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

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(1.5rem);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes float {
  0% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
  100% {
    transform: translateY(0);
  }
}

@keyframes twinkle {
  0% {
    opacity: 0.7;
    transform: scale(1);
  }
  50% {
    opacity: 1;
    transform: scale(1.2);
  }
  100% {
    opacity: 0.7;
    transform: scale(1);
  }
}

/* Responsive Design */
@media (min-width: 1024px) {
  .admin-overview {
    grid-template-columns: 250px 1fr;
  }

  .overview-header {
    grid-column: 1 / -1;
  }

  .quick-actions {
    grid-column: 1 / 2;
    grid-row: 2 / 3;
    height: fit-content;
    position: sticky;
    top: 1.5rem;
  }

  .umami-advert {
    grid-column: 1 / 2;
    grid-row: 3 / 4;
    height: fit-content;
  }

  .actions-grid {
    grid-template-columns: 1fr;
    gap: 0.75rem;
  }

  .metrics-section {
    grid-column: 2 / 3;
    grid-row: 2 / 3;
  }

  .chart-section {
    grid-column: 2 / 3;
    grid-row: 3 / 4;
    margin-top: -11.5rem;
  }

  .activity-feed {
    grid-column: 2 / 3;
    grid-row: 4 / 5;
    margin-top: -26rem;
  }
}

@media (max-width: 1024px) {
  .admin-overview {
    padding: 1rem;
  }

  .overview-header h1 {
    font-size: 1.75rem;
  }

  .overview-header p {
    font-size: 0.9rem;
  }

  .metrics-grid {
    grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  }

  .metric-value {
    font-size: 1.75rem;
  }

  .chart-container {
    height: 280px;
  }

  .umami-advert h2 {
    font-size: 1.75rem;
  }

  .umami-advert p {
    font-size: 1rem;
  }
}

@media (max-width: 768px) {
  .admin-overview {
    padding: 0.75rem;
  }

  .overview-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
    padding: 1rem;
  }

  .overview-header h1 {
    font-size: 1.5rem;
  }

  .overview-header p {
    font-size: 0.85rem;
  }

  .quick-actions h2,
  .umami-advert h2,
  .metrics-section h2,
  .chart-section h2,
  .activity-feed h2 {
    font-size: 1.25rem;
  }

  .actions-grid {
    grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  }

  .metric-card {
    padding: 1rem;
  }

  .metric-value {
    font-size: 1.5rem;
  }

  .chart-container {
    height: 240px;
  }

  .umami-advert {
    padding: 1.5rem;
  }

  .umami-advert h2 {
    font-size: 1.5rem;
  }

  .umami-advert p {
    font-size: 0.9rem;
  }

  .cta-button {
    padding: 0.5rem 1.5rem;
    font-size: 0.9rem;
  }
}

@media (max-width: 480px) {
  .admin-overview {
    padding: 0.5rem;
  }

  .overview-header h1 {
    font-size: 1.25rem;
  }

  .overview-header p {
    font-size: 0.8rem;
  }

  .metrics-grid,
  .actions-grid {
    grid-template-columns: 1fr;
  }

  .metric-card,
  .action-card {
    padding: 0.75rem;
  }

  .metric-value {
    font-size: 1.25rem;
  }

  .chart-container {
    height: 200px;
  }

  .umami-advert h2 {
    font-size: 1.25rem;
  }

  .umami-advert p {
    font-size: 0.85rem;
  }

  .cta-button {
    padding: 0.5rem 1rem;
    font-size: 0.85rem;
  }

  .planet-1 {
    width: 60px;
    height: 60px;
  }

  .planet-2 {
    width: 40px;
    height: 40px;
  }

  .star {
    width: 8px;
    height: 8px;
  }
}
</style>
