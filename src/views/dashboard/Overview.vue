<template>
  <div class="overview">
    <header class="overview-header animate" style="animation-delay: 0s">
      <h1>Welcome Back to Umami, Muhammed</h1>

      <p>
        Step into elegance and manage your orders while exploring our latest scents and
        beauty collections
      </p>
    </header>

    <section class="promotion animate" style="animation-delay: 0.2s">
      <div class="promotion-banner">
        <img
          src="@/assets/images/aqua_serenity_perfume.png"
          alt="Aqua Serenity"
          class="promo-image"
        />

        <div class="promo-content">
          <h2>Exclusive Offer: 20% Off Aqua Serenity!</h2>

          <p>Embrace the Tranquil Tides with this limited-time deal.</p>

          <button class="btn-primary" @click="shopNow">Shop Now</button>
        </div>
      </div>
    </section>

    <section class="product-filters animate" style="animation-delay: 0.4s">
      <h3>Explore Our Fragrances</h3>

      <div class="filter-controls">
        <select v-model="selectedCategory" @change="filterProducts" class="filter-select">
          <option value="">All Categories</option>

          <option v-for="category in categories" :key="category" :value="category">
            {{ category }}
          </option>
        </select>

        <select
          v-model="selectedPriceRange"
          @change="filterProducts"
          class="filter-select"
        >
          <option value="">All Prices</option>

          <option value="0-20000">₦0 - ₦20,000</option>

          <option value="20000-30000">₦20,000 - ₦30,000</option>

          <option value="30000+">₦30,000+</option>
        </select>

        <input
          v-model="searchQuery"
          @input="filterProducts"
          placeholder="Search products..."
          class="filter-search"
        />
      </div>
    </section>

    <section class="products animate" style="animation-delay: 0.6s">
      <div class="product-grid">
        <div
          v-for="product in filteredProducts"
          :key="product.id"
          class="product-card animate"
          :style="{ animationDelay: `${0.2 * product.id}s` }"
        >
          <img :src="product.image" :alt="product.name" class="product-image" />

          <h3>{{ product.name }}</h3>

          <p class="volume">{{ product.volume }}</p>

          <p class="price">₦{{ product.price.toLocaleString() }}</p>

          <div class="product-actions">
            <button class="btn-secondary" @click="addToCart(product)">Add to Cart</button>

            <button class="btn-primary" @click="openOrderModal(product)">
              Order Now
            </button>
          </div>
        </div>

        <p v-if="filteredProducts.length === 0" class="no-products-message">
          No products match your current filters. Try adjusting your selections!
        </p>
      </div>
    </section>

    <section class="recent-orders animate" style="animation-delay: 0.8s">
      <h3>Recent Orders</h3>

      <div class="orders-table">
        <table>
          <thead>
            <tr>
              <th>Order ID</th>

              <th>Date</th>

              <th>Product</th>

              <th>Total</th>

              <th>Status</th>

              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            <tr v-for="order in orders" :key="order.id">
              <td>#{{ order.id }}</td>

              <td>{{ order.date }}</td>

              <td>{{ order.productName }}</td>

              <td>₦{{ order.total.toLocaleString() }}</td>

              <td :class="getStatusClass(order.status)">{{ order.status }}</td>

              <td>
                <button class="btn-action" @click="openTrackModal(order)">Track</button>
              </td>
            </tr>

            <tr v-if="orders.length === 0">
              <td colspan="6" class="no-orders-message">
                You haven't placed any orders yet. Start shopping now!
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="summary-section animate" style="animation-delay: 1s">
      <div class="cart-summary">
        <h3>Cart Summary</h3>

        <p>{{ cart.length }} item{{ cart.length === 1 ? "" : "s" }} in your cart</p>

        <router-link to="/dashboard-cart" class="btn-primary">View Cart</router-link>
      </div>

      <div class="profile-stats">
        <h3>Profile Completion</h3>

        <p>{{ profileCompletion }}% complete</p>

        <router-link to="/dashboard-profile" class="btn-primary"
          >Update Profile</router-link
        >
      </div>
    </section>

    <!-- Order Modal -->

    <div v-if="showOrderModal" class="modal-overlay animate">
      <div class="modal-content">
        <h3>Order {{ selectedProduct?.name }}</h3>

        <div class="order-form">
          <div class="quantity-selector">
            <label for="quantity">Quantity:</label>

            <div class="quantity-controls">
              <button
                class="btn-quantity"
                @click="updateQuantity(-1)"
                :disabled="orderQuantity <= 1"
              >
                -
              </button>

              <input
                type="number"
                v-model.number="orderQuantity"
                min="1"
                id="quantity"
                class="quantity-input"
                @input="restrictQuantity"
              />

              <button class="btn-quantity" @click="updateQuantity(1)">+</button>
            </div>
          </div>

          <div class="payment-options">
            <h4>Select Payment Method</h4>

            <div class="payment-method">
              <input
                type="radio"
                id="card"
                value="card"
                v-model="paymentMethod"
                name="payment"
              />

              <label for="card">Pay with Card</label>
            </div>

            <div class="payment-method">
              <input
                type="radio"
                id="whatsapp"
                value="whatsapp"
                v-model="paymentMethod"
                name="payment"
              />

              <label for="whatsapp">Pay via WhatsApp</label>
            </div>
          </div>

          <div v-if="paymentMethod === 'card'" class="card-payment">
            <p>Card payment integration coming soon. Please select WhatsApp for now.</p>
          </div>

          <div v-if="paymentMethod === 'whatsapp'" class="whatsapp-instructions">
            <p>
              You will be redirected to WhatsApp to discuss payment details with our sales
              rep. Please attach the product image in the chat if needed.
            </p>
          </div>

          <div class="modal-actions">
            <button class="btn-secondary" @click="closeOrderModal">Cancel</button>

            <button
              class="btn-primary"
              @click="proceedWithOrder"
              :disabled="!paymentMethod"
            >
              Proceed
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Track Order Modal -->

    <div v-if="showTrackModal" class="modal-overlay animate">
      <div class="modal-content">
        <h3>Track Order #{{ selectedOrder?.id }}</h3>

        <div class="tracking-timeline">
          <div
            v-for="(step, index) in selectedOrder?.tracking"
            :key="index"
            class="timeline-step"
            :class="{ active: step.completed }"
          >
            <div
              class="step-line-connector"
              v-if="index < selectedOrder.tracking.length - 1"
            ></div>

            <span class="step-icon">{{ step.completed ? "✓" : "●" }}</span>

            <div class="step-info">
              <p>{{ step.status }}</p>

              <small>{{ step.date || "Pending" }}</small>
            </div>
          </div>
        </div>

        <button class="btn-secondary modal-close-btn" @click="closeTrackModal">
          Close
        </button>
      </div>
    </div>

    <!-- Toast Notification -->

    <div v-if="showToast" class="toast animate" style="animation-delay: 0s">
      {{ toastMessage }}
    </div>
  </div>
</template>

<script>
export default {
  name: "OverviewPage",

  data() {
    return {
      products: [
        {
          id: 1,

          name: "Luxurious Elixir Rough",

          price: 25000,

          volume: "100ml",

          category: "Fragrance",

          image: require("@/assets/images/Old_balck_perfume.png"),

          // Replace with hosted URL if available, e.g.:

          // imageUrl: "https://your-cdn.com/images/Old_balck_perfume.png"
        },

        {
          id: 2,

          name: "The Golden Legacy",

          price: 30000,

          volume: "50ml",

          category: "Perfume",

          image: require("@/assets/images/Old_gold_perfume.png"),

          // imageUrl: "https://your-cdn.com/images/Old_gold_perfume.png"
        },

        {
          id: 3,

          name: "Luxurious Elixir",

          price: 28000,

          volume: "50ml",

          category: "Fragrance",

          image: require("@/assets/images/Old_perfume.png"),
        },

        {
          id: 4,

          name: "Luxurious Essence",

          price: 26000,

          volume: "100ml",

          category: "Perfume",

          image: require("@/assets/images/nice_perfume.png"),
        },

        {
          id: 5,

          name: "Mystic Aura Blend",

          price: 27500,

          volume: "75ml",

          category: "Fragrance",

          image: require("@/assets/images/product_placeholder_1.png"),
        },

        {
          id: 6,

          name: "Timeless Charm",

          price: 32000,

          volume: "100ml",

          category: "Perfume",

          image: require("@/assets/images/product_placeholder_2.png"),
        },

        {
          id: 7,

          name: "Velvet Embrace",

          price: 29000,

          volume: "60ml",

          category: "Fragrance",

          image: require("@/assets/images/product_placeholder_3.png"),
        },

        {
          id: 8,

          name: "Midnight Bloom",

          price: 31500,

          volume: "90ml",

          category: "Perfume",

          image: require("@/assets/images/product_placeholder_4.png"),
        },

        {
          id: 9,

          name: "Sandalwood Serenity",

          price: 24000,

          volume: "50ml",

          category: "Fragrance",

          image: require("@/assets/images/product_placeholder_5.png"),
        },

        {
          id: 10,

          name: "Ocean Whisper",

          price: 26500,

          volume: "100ml",

          category: "Perfume",

          image: require("@/assets/images/product_placeholder_6.png"),
        },

        {
          id: 11,

          name: "Enchanted Forest",

          price: 33000,

          volume: "75ml",

          category: "Fragrance",

          image: require("@/assets/images/product_placeholder_7.png"),
        },

        {
          id: 12,

          name: "Citrus Zest",

          price: 22000,

          volume: "50ml",

          category: "Perfume",

          image: require("@/assets/images/product_placeholder_8.png"),
        },
      ],

      filteredProducts: [],

      categories: ["Fragrance", "Perfume"],

      selectedCategory: "",

      selectedPriceRange: "",

      searchQuery: "",

      orders: [
        {
          id: 1001,

          date: "2025-06-20",

          productName: "Luxurious Elixir",

          total: 28000,

          status: "Shipped",

          tracking: [
            { status: "Order Placed", date: "2025-06-20", completed: true },

            { status: "Processing", date: "2025-06-21", completed: true },

            { status: "Shipped", date: "2025-06-22", completed: true },

            { status: "Delivered", date: "", completed: false },
          ],
        },

        {
          id: 1002,

          date: "2025-06-18",

          productName: "The Golden Legacy",

          total: 30000,

          status: "Processing",

          tracking: [
            { status: "Order Placed", date: "2025-06-18", completed: true },

            { status: "Processing", date: "2025-06-19", completed: true },

            { status: "Shipped", date: "", completed: false },

            { status: "Delivered", date: "", completed: false },
          ],
        },
      ],

      cart: [],

      profileCompletion: 75,

      showTrackModal: false,

      selectedOrder: null,

      showToast: false,

      toastMessage: "",

      showOrderModal: false,

      selectedProduct: null,

      orderQuantity: 1,

      paymentMethod: null,
    };
  },

  created() {
    this.filteredProducts = this.products;
  },

  methods: {
    filterProducts() {
      let filtered = this.products;

      if (this.selectedCategory) {
        filtered = filtered.filter((p) => p.category === this.selectedCategory);
      }

      if (this.selectedPriceRange) {
        const [min, max] = this.selectedPriceRange.split("-").map(Number);

        filtered = filtered.filter((p) => {
          if (this.selectedPriceRange === "30000+") {
            return p.price >= 30000;
          }

          return p.price >= min && (max ? p.price <= max : true);
        });
      }

      if (this.searchQuery) {
        filtered = filtered.filter((p) =>
          p.name.toLowerCase().includes(this.searchQuery.toLowerCase())
        );
      }

      this.filteredProducts = filtered;
    },

    addToCart(product) {
      const existingItem = this.cart.find((item) => item.id === product.id);

      if (existingItem) {
        existingItem.quantity++;
      } else {
        this.cart.push({ ...product, quantity: 1 });
      }

      this.showToastMessage(`${product.name} added to cart!`);
    },

    openOrderModal(product) {
      this.selectedProduct = product;

      this.orderQuantity = 1;

      this.paymentMethod = null;

      this.showOrderModal = true;

      // Prevent body scrolling

      document.body.style.overflow = "hidden";

      // Ensure modal is at the top of its own scrollable area

      setTimeout(() => {
        const modalOverlay = document.querySelector(".modal-overlay");

        if (modalOverlay) {
          modalOverlay.scrollTo(0, 0);
        }
      }, 0);
    },

    closeOrderModal() {
      this.showOrderModal = false;

      this.selectedProduct = null;

      this.orderQuantity = 1;

      this.paymentMethod = null;

      // Restore body scrolling

      document.body.style.overflow = "";
    },

    openTrackModal(order) {
      this.selectedOrder = order;

      this.showTrackModal = true;

      // Prevent body scrolling

      document.body.style.overflow = "hidden";

      // Ensure modal is at the top of its own scrollable area

      setTimeout(() => {
        const modalOverlay = document.querySelector(".modal-overlay");

        if (modalOverlay) {
          modalOverlay.scrollTo(0, 0);
        }
      }, 0);
    },

    closeTrackModal() {
      this.showTrackModal = false;

      this.selectedOrder = null;

      // Restore body scrolling

      document.body.style.overflow = "";
    },

    updateQuantity(change) {
      const newQuantity = this.orderQuantity + change;

      if (newQuantity >= 1) {
        this.orderQuantity = newQuantity;
      }
    },

    restrictQuantity() {
      if (this.orderQuantity < 1 || isNaN(this.orderQuantity)) {
        this.orderQuantity = 1;
      }
    },

    proceedWithOrder() {
      if (!this.paymentMethod) {
        this.showToastMessage("Please select a payment method!");

        return;
      }

      if (this.paymentMethod === "card") {
        // Placeholder for card payment processing

        this.showToastMessage("Card payment integration coming soon!");

        this.closeOrderModal();

        return;
      }

      if (this.paymentMethod === "whatsapp") {
        // Use imageUrl if available, otherwise describe the product

        const imageInfo = this.selectedProduct.imageUrl
          ? `Product image: ${this.selectedProduct.imageUrl}`
          : `Product: ${this.selectedProduct.name} (${this.selectedProduct.volume})`;

        const message = `Hello, I want to order ${this.orderQuantity} unit(s) of ${
          this.selectedProduct.name
        } (Price: ₦${this.selectedProduct.price.toLocaleString()} per unit). ${imageInfo}. Please provide payment details.`;

        const encodedMessage = encodeURIComponent(message);

        const phoneNumber = "+2348036924631";

        const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

        window.open(whatsappLink, "_blank");
      }

      // Place the order

      const newOrder = {
        id: this.orders.length + 1001,

        date: new Date().toISOString().split("T")[0],

        productName: this.selectedProduct.name,

        total: this.selectedProduct.price * this.orderQuantity,

        status: "Order Placed",

        tracking: [
          {
            status: "Order Placed",

            date: new Date().toISOString().split("T")[0],

            completed: true,
          },

          { status: "Processing", date: "", completed: false },

          { status: "Shipped", date: "", completed: false },

          { status: "Delivered", date: "", completed: false },
        ],
      };

      this.orders.unshift(newOrder);

      this.showToastMessage(
        `Order placed for ${this.orderQuantity} ${this.selectedProduct.name}!`
      );

      this.closeOrderModal();
    },

    showToastMessage(message) {
      this.toastMessage = message;

      this.showToast = true;

      setTimeout(() => {
        this.showToast = false;
      }, 3000);
    },

    shopNow() {
      this.$router.push("/shop");
    },

    getStatusClass(status) {
      return {
        "status-shipped": status === "Shipped",

        "status-processing": status === "Processing",

        "status-delivered": status === "Delivered",

        "status-placed": status === "Order Placed",
      };
    },
  },
};
</script>

<style scoped>
/* General Layout */
.overview {
  color: #fff;
  font-family: "Helvetica Neue", Arial, sans-serif;
  padding: 0;
  margin: 0;
  width: 100%;
  box-sizing: border-box;
}

section {
  padding: 40px;
  margin-bottom: 40px;
  background: #1a1a1a;
  border-radius: 12px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.3);
}

.overview-header {
  background: none;
  box-shadow: none;
  padding: 0;
  margin-bottom: 50px;
}

.promotion {
  background: linear-gradient(135deg, #ff8c42, #001a2c);
}

/* Animations */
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

@keyframes slideInRight {
  from {
    opacity: 0;
    transform: translateX(100px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes zoomIn {
  from {
    transform: scale(0.9);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}

.animate {
  opacity: 0;
  animation: fadeInUp 0.6s ease-out forwards;
}

/* Header */
.overview-header {
  text-align: center;
}

.overview-header h1 {
  font-size: 3.2rem;
  color: #ff8c42;
  font-family: "Playfair Display", serif;
  font-weight: 700;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
}

.overview-header p {
  font-size: 1.3rem;
  color: #ccc;
  margin-top: 10px;
}

/* Promotion Banner */
.promotion-banner {
  display: flex;
  align-items: center;
  padding: 40px;
  border-radius: 15px;
}

.promo-image {
  width: 40%;
  max-height: 300px;
  object-fit: contain;
  border-radius: 10px;
}

.promo-content {
  flex: 1;
  padding-left: 30px;
  text-align: left;
}

.promo-content h2 {
  font-size: 2.5rem;
  color: #fff;
  margin-bottom: 15px;
}

.promo-content p {
  font-size: 1.2rem;
  color: #ccc;
  margin-bottom: 20px;
}

/* Dashboard Insights - Metric Cards */
.dashboard-insights {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
  padding: 30px;
}

.metric-card {
  background: #0a0a0a;
  padding: 25px;
  border-radius: 12px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.3);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.metric-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
}

.metric-title {
  font-size: 1.1rem;
  color: #ccc;
  font-weight: 500;
}

.metric-icon {
  color: #555;
  cursor: pointer;
}

.metric-value {
  font-size: 2.5rem;
  font-weight: bold;
  color: #fff;
  margin-bottom: 10px;
}

.metric-value-group {
  display: flex;
  gap: 20px;
  margin-bottom: 10px;
}

.metric-value-item .value {
  font-size: 2.5rem;
  font-weight: bold;
  color: #fff;
  display: block;
}

.metric-value-item .label {
  font-size: 0.9rem;
  color: #ccc;
}

.metric-value-item .canceled-value {
  color: #f44336; /* Red for canceled */
}

.metric-trend {
  font-size: 0.95rem;
  display: flex;
  align-items: center;
  margin-bottom: 15px;
}

.metric-trend.positive {
  color: #4caf50; /* Green */
}

.metric-trend.negative {
  color: #f44336; /* Red */
}

.metric-trend i {
  margin-right: 5px;
}

.metric-period {
  color: #777;
  margin-left: 10px;
  font-size: 0.85rem;
}

.btn-details {
  background: none;
  border: 1px solid #ff8c42;
  color: #ff8c42;
  padding: 8px 15px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.9rem;
  align-self: flex-start;
  transition: background 0.3s ease, color 0.3s ease;
}

.btn-details:hover {
  background: #ff8c42;
  color: #fff;
}

/* Dashboard Secondary Row (Chart and Sales by Country) */
.dashboard-secondary-row {
  display: grid;
  grid-template-columns: 2fr 1fr; /* Adjust ratio as needed */
  gap: 30px;
  padding: 30px;
}

.report-chart-card,
.sales-country-card {
  background: #0a0a0a;
  padding: 25px;
  border-radius: 12px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.3);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.card-header h3 {
  font-size: 1.4rem;
  color: #fff;
  margin: 0;
}

.chart-controls {
  display: flex;
  align-items: center;
  gap: 5px;
  color: #ccc;
  font-size: 0.9rem;
  cursor: pointer;
}

.chart-summary-stats {
  display: flex;
  justify-content: space-around;
  margin-bottom: 20px;
  text-align: center;
}

.stat-item .stat-value {
  font-size: 1.5rem;
  font-weight: bold; /* Added this to complete the CSS from your snippet */
}

/* Continue with the rest of your CSS styles here */

/* Sales by Country Card */
.sales-country-card {
  display: flex;
  flex-direction: column;
}

.sales-country-card .user-stats {
  text-align: center;
  margin-bottom: 20px;
}

.sales-country-card .users-value {
  font-size: 2rem;
  font-weight: bold;
  color: #fff;
  display: block;
}

.sales-country-card .users-label {
  font-size: 0.9rem;
  color: #777;
}

.sales-country-card .users-per-minute {
  text-align: center;
  margin-bottom: 20px;
}

.sales-country-card .tiny-chart-placeholder {
  max-width: 100%;
  height: auto;
  opacity: 0.7; /* Make it slightly faded as a placeholder */
}

.country-list {
  display: flex;
  flex-direction: column;
  gap: 15px;
  margin-bottom: 20px;
}

.country-item {
  display: flex;
  align-items: center;
  gap: 10px;
}

.country-flag {
  width: 30px;
  height: 20px;
  object-fit: cover;
  border-radius: 3px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
}

.country-name {
  flex-grow: 1;
  color: #ccc;
}

.sales-bar-container {
  width: 100px;
  background: #333;
  border-radius: 5px;
  overflow: hidden;
  height: 8px;
}

.sales-bar {
  height: 100%;
  background: linear-gradient(90deg, #ff8c42, #ffb380);
  border-radius: 5px;
}

.sales-percentage {
  font-size: 0.9rem;
  color: #ff8c42;
  font-weight: bold;
  width: 40px; /* Fixed width for alignment */
  text-align: right;
}

.btn-view-insight {
  background: none;
  border: 1px solid #ff8c42;
  color: #ff8c42;
  padding: 10px 20px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 1rem;
  align-self: flex-start;
  transition: background 0.3s ease, color 0.3s ease;
  width: 100%; /* Make button full width */
  text-align: center;
  margin-top: auto; /* Push to bottom */
}

.btn-view-insight:hover {
  background: #ff8c42;
  color: #fff;
}

/* Products and Orders Row */
.dashboard-products-orders-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 30px;
  padding: 30px;
}

.best-selling-product-card,
.top-products-add-new-card {
  background: #0a0a0a;
  padding: 25px;
  border-radius: 12px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.3);
  display: flex;
  flex-direction: column;
}

.best-selling-product-list {
  display: flex;
  flex-direction: column;
  gap: 15px;
  margin-bottom: 20px;
}

.best-selling-item {
  display: flex;
  align-items: center;
  gap: 15px;
  background: #1a1a1a;
  padding: 10px;
  border-radius: 8px;
  transition: transform 0.2s ease;
}

.best-selling-item:hover {
  transform: translateY(-3px);
}

.best-selling-image {
  width: 50px;
  height: 50px;
  object-fit: cover;
  border-radius: 6px;
}

.best-selling-name {
  flex-grow: 1;
  color: #fff;
  font-weight: 500;
}

.best-selling-total {
  font-size: 0.9rem;
  color: #ccc;
}

.best-selling-status {
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 0.8rem;
  font-weight: bold;
}

.status-processing {
  background: #2196f333; /* Light blue */
  color: #2196f3;
}

.best-selling-price {
  font-weight: bold;
  color: #ff8c42;
}

.top-product-list {
  display: flex;
  flex-direction: column;
  gap: 15px;
  margin-bottom: 20px;
}

.top-product-item {
  display: flex;
  align-items: center;
  gap: 15px;
  background: #1a1a1a;
  padding: 10px;
  border-radius: 8px;
  transition: transform 0.2s ease;
}

.top-product-item:hover {
  transform: translateY(-3px);
}

.top-product-image {
  width: 60px;
  height: 60px;
  object-fit: contain;
  border-radius: 6px;
}

.top-product-info {
  flex-grow: 1;
  display: flex;
  flex-direction: column;
}

.top-product-name {
  color: #fff;
  font-weight: 500;
  margin-bottom: 5px;
}

.top-product-price {
  color: #ff8c42;
  font-weight: bold;
}

.add-new-product {
  margin-top: 30px;
  padding-top: 20px;
  border-top: 1px solid #333;
}

.add-new-product h4 {
  color: #fff;
  font-size: 1.2rem;
  margin-bottom: 15px;
}

.category-selection {
  display: grid;
  grid-template-columns: repeat(2, 1fr); /* Two columns */
  gap: 10px;
  margin-bottom: 20px;
}

.category-item {
  background: #1a1a1a;
  padding: 10px 15px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  gap: 10px;
  color: #ccc;
  cursor: pointer;
  transition: background 0.2s ease;
}

.category-item:hover {
  background: #2a2a2a;
}

.category-item i {
  color: #ff8c42;
}

.category-item span {
  flex-grow: 1;
}

.see-more {
  text-align: center;
  grid-column: 1 / -1; /* Span across all columns */
  color: #ff8c42;
  cursor: pointer;
  font-size: 0.9rem;
  margin-top: 10px;
}

.product-suggestions {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.suggestion-item {
  display: flex;
  align-items: center;
  background: #1a1a1a;
  padding: 8px 12px;
  border-radius: 6px;
  gap: 10px;
}

.suggestion-name {
  flex-grow: 1;
  color: #ccc;
}

.suggestion-price {
  font-weight: bold;
  color: #ff8c42;
}

.btn-add {
  background: #ff8c42;
  color: #fff;
  border: none;
  padding: 6px 12px;
  border-radius: 5px;
  cursor: pointer;
  font-size: 0.8rem;
  transition: background 0.3s ease;
}

.btn-add:hover {
  background: #e67e3a;
}

/* Recent Orders */
.recent-orders .orders-table {
  overflow-x: auto; /* Enable horizontal scrolling for small screens */
}

.recent-orders table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 20px;
}

.recent-orders th,
.recent-orders td {
  padding: 12px 15px;
  text-align: left;
  border-bottom: 1px solid #333;
}

.recent-orders th {
  background: #0a0a0a;
  color: #ff8c42;
  font-weight: 600;
  text-transform: uppercase;
  font-size: 0.9rem;
}

.recent-orders td {
  color: #ccc;
}

.recent-orders tr:last-child td {
  border-bottom: none;
}

.recent-orders tbody tr:hover {
  background: #2a2a2a;
}

.recent-orders .status-shipped {
  color: #4caf50; /* Green */
  font-weight: bold;
}

.recent-orders .status-processing {
  color: #2196f3; /* Blue */
  font-weight: bold;
}

.recent-orders .status-delivered {
  color: #00bcd4; /* Cyan */
  font-weight: bold;
}

.recent-orders .status-placed {
  color: #ffc107; /* Amber/Yellow */
  font-weight: bold;
}

.btn-action {
  background: #ff8c42;
  color: #fff;
  border: none;
  padding: 8px 12px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.85rem;
  transition: background 0.3s ease;
}

.btn-action:hover {
  background: #e67e3a;
}

.no-orders-message,
.no-products-message {
  text-align: center;
  padding: 30px;
  font-style: italic;
  color: #999;
  grid-column: 1 / -1; /* Span across entire grid */
}

/* Product Filters */
.product-filters .filter-controls {
  display: flex;
  gap: 15px;
  margin-top: 20px;
}

.product-filters .filter-select,
.product-filters .filter-search {
  padding: 10px 15px;
  border: 1px solid #555;
  border-radius: 8px;
  background: #0a0a0a;
  color: #fff;
  font-size: 1rem;
}

.product-filters .filter-select option {
  background: #0a0a0a;
  color: #fff;
}

.product-filters .filter-search::placeholder {
  color: #888;
}

/* Products Grid */
.products .product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 30px;
  padding: 30px;
}

.product-card {
  background: #0a0a0a;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.3);
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  transition: transform 0.3s ease;
}

.product-card:hover {
  transform: translateY(-5px);
}

.product-image {
  width: 150px;
  height: 150px;
  object-fit: contain;
  margin-bottom: 15px;
}

.product-card h3 {
  font-size: 1.3rem;
  color: #fff;
  margin-bottom: 5px;
}

.product-card .volume {
  color: #999;
  font-size: 0.9rem;
  margin-bottom: 10px;
}

.product-card .price {
  font-size: 1.5rem;
  font-weight: bold;
  color: #ff8c42;
  margin-bottom: 20px;
}

.product-actions {
  display: flex;
  gap: 10px;
  width: 100%;
  justify-content: center;
  margin-top: auto; /* Push actions to the bottom */
}

.btn-primary,
.btn-secondary {
  padding: 10px 15px;
  border-radius: 8px;
  cursor: pointer;
  font-weight: bold;
  transition: all 0.3s ease;
  flex-grow: 1; /* Allow buttons to grow and fill space */
  text-align: center;
  text-decoration: none; /* For router-link styling */
  display: inline-block; /* For router-link styling */
}

.btn-primary {
  background: #ff8c42;
  color: #fff;
  border: none;
}

.btn-primary:hover {
  background: #e67e3a;
}

.btn-secondary {
  background: none;
  color: #ff8c42;
  border: 1px solid #ff8c42;
}

.btn-secondary:hover {
  background: #ff8c42;
  color: #fff;
}

/* Summary Section */
.summary-section {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 30px;
  padding: 30px;
}

.cart-summary,
.profile-stats {
  background: #0a0a0a;
  padding: 25px;
  border-radius: 12px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.3);
  text-align: center;
}

.cart-summary h3,
.profile-stats h3 {
  font-size: 1.4rem;
  color: #fff;
  margin-bottom: 10px;
}

.cart-summary p,
.profile-stats p {
  color: #ccc;
  margin-bottom: 20px;
}

/* Modals */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
  backdrop-filter: blur(5px);
  animation: fadeIn 0.3s ease-out forwards;
  overflow-y: auto; /* Enable scrolling for modal content if it overflows */
}

.modal-content {
  background: #1a1a1a;
  padding: 30px;
  border-radius: 12px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.5);
  width: 90%;
  max-width: 500px;
  position: relative;
  animation: zoomIn 0.3s ease-out forwards;
  max-height: 90vh; /* Limit modal height */
  overflow-y: auto; /* Enable scrolling within modal content */
}

.modal-content h3 {
  color: #ff8c42;
  font-size: 1.8rem;
  margin-bottom: 25px;
  text-align: center;
}

.order-form,
.tracking-timeline {
  margin-bottom: 20px;
}

.quantity-selector {
  display: flex;
  align-items: center;
  margin-bottom: 20px;
  gap: 10px;
}

.quantity-selector label {
  color: #ccc;
  font-size: 1.1rem;
  min-width: 80px; /* Align labels */
}

.quantity-controls {
  display: flex;
  align-items: center;
  border: 1px solid #555;
  border-radius: 8px;
  overflow: hidden;
}

.btn-quantity {
  background: #2a2a2a;
  color: #fff;
  border: none;
  padding: 10px 15px;
  font-size: 1.2rem;
  cursor: pointer;
  transition: background 0.3s ease;
}

.btn-quantity:hover:not(:disabled) {
  background: #ff8c42;
}

.btn-quantity:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.quantity-input {
  width: 60px;
  text-align: center;
  background: #0a0a0a;
  border: none;
  color: #fff;
  font-size: 1.1rem;
  padding: 10px 0;
  appearance: textfield;
  -moz-appearance: textfield; /* Hide arrows in Firefox */
}

.quantity-input::-webkit-outer-spin-button,
.quantity-input::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

.payment-options {
  margin-bottom: 20px;
}

.payment-options h4 {
  color: #fff;
  font-size: 1.2rem;
  margin-bottom: 15px;
}

.payment-method {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
}

.payment-method input[type="radio"] {
  accent-color: #ff8c42;
  width: 18px;
  height: 18px;
}

.payment-method label {
  color: #ccc;
  font-size: 1rem;
  cursor: pointer;
}

.card-payment,
.whatsapp-instructions {
  background: #0a0a0a;
  padding: 15px;
  border-radius: 8px;
  margin-top: 15px;
  border: 1px solid #333;
}

.card-payment p,
.whatsapp-instructions p {
  color: #ccc;
  font-size: 0.95rem;
  line-height: 1.5;
}

.modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 15px;
  margin-top: 30px;
}

/* Tracking Timeline */
.tracking-timeline {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 20px;
  background: #0a0a0a;
  border-radius: 8px;
  position: relative;
}

.timeline-step {
  display: flex;
  align-items: flex-start;
  gap: 15px;
  position: relative;
  padding-left: 30px; /* Space for line and icon */
}

.timeline-step .step-line-connector {
  position: absolute;
  left: 14px; /* Adjust to align with the center of the icon */
  top: 30px; /* Start below the icon */
  bottom: -20px; /* Extend downwards */
  width: 2px;
  background: #333;
  z-index: 0;
}

.timeline-step:last-child .step-line-connector {
  display: none; /* No line after the last step */
}

.step-icon {
  position: absolute;
  left: 0;
  top: 0;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: #333;
  color: #fff;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 1.1rem;
  font-weight: bold;
  z-index: 1; /* Above the line */
  box-shadow: 0 0 0 4px #0a0a0a; /* Creates a ring effect */
}

.timeline-step.active .step-icon {
  background: #4caf50; /* Green for completed steps */
}

.step-info {
  flex-grow: 1;
}

.step-info p {
  color: #fff;
  font-weight: 500;
  margin-bottom: 5px;
}

.step-info small {
  color: #999;
  font-size: 0.85rem;
}

.modal-close-btn {
  margin-top: 30px;
  width: 100%;
  padding: 12px 20px;
  font-size: 1rem;
}

/* Toast Notification */
@keyframes fadeInOut {
  0% {
    opacity: 0;
    transform: translateY(20px);
  }
  10% {
    opacity: 1;
    transform: translateY(0);
  }
  90% {
    opacity: 1;
    transform: translateY(0);
  }
  100% {
    opacity: 0;
    transform: translateY(20px);
  }
}

.toast {
  position: fixed;
  bottom: 30px;
  left: 50%;
  transform: translateX(-50%);
  background: #333;
  color: #fff;
  padding: 15px 25px;
  border-radius: 8px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.4);
  z-index: 2000;
  font-size: 1rem;
  opacity: 0;
  animation: fadeInOut 3s ease-in-out forwards;
}

/* Responsive Design */
@media (max-width: 1200px) {
  .dashboard-secondary-row {
    grid-template-columns: 1.5fr 1fr;
  }
  .dashboard-products-orders-row {
    grid-template-columns: 1fr; /* Stack on smaller desktops */
  }
}

@media (max-width: 992px) {
  .promotion-banner {
    flex-direction: column;
    text-align: center;
    padding: 30px;
  }
  .promo-image {
    width: 80%;
    margin-bottom: 20px;
  }
  .promo-content {
    padding-left: 0;
  }
  .dashboard-secondary-row {
    grid-template-columns: 1fr; /* Stack chart and sales */
  }
}

@media (max-width: 768px) {
  section {
    padding: 20px;
    margin-bottom: 20px;
  }
  .overview-header h1 {
    font-size: 2.5rem;
  }
  .overview-header p {
    font-size: 1rem;
  }
  .dashboard-insights,
  .dashboard-secondary-row,
  .dashboard-products-orders-row,
  .summary-section {
    grid-template-columns: 1fr; /* Single column layout */
    padding: 20px;
  }
  .product-grid {
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    padding: 20px;
  }
  .metric-value,
  .metric-value-item .value {
    font-size: 2rem;
  }
  .modal-content {
    width: 95%;
    padding: 20px;
  }
  .chart-summary-stats {
    flex-wrap: wrap;
    justify-content: center;
  }
  .stat-item {
    flex: 0 0 45%; /* Two items per row */
    margin-bottom: 15px;
  }
  .best-selling-item,
  .top-product-item,
  .suggestion-item {
    flex-direction: column;
    text-align: center;
  }
  .best-selling-name,
  .top-product-name,
  .suggestion-name {
    flex-grow: unset;
  }
  .best-selling-product-list .best-selling-image {
    margin-bottom: 10px;
  }
  .top-product-info {
    align-items: center;
  }
  .product-actions {
    flex-direction: column;
  }
}

@media (max-width: 480px) {
  .overview-header h1 {
    font-size: 2rem;
  }
  .promo-content h2 {
    font-size: 1.8rem;
  }
  .modal-content {
    padding: 15px;
  }
  .payment-method {
    flex-direction: column;
    align-items: flex-start;
  }
  .product-filters .filter-controls {
    flex-direction: column;
  }
  .product-filters .filter-select,
  .product-filters .filter-search {
    width: 100%;
  }
}
</style>
