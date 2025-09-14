<template>
  <div class="cart-page animate">
    <h2>Your Shopping Cart</h2>

    <div v-if="cart.length > 0" class="cart-container">
      <div class="cart-items">
        <div
          class="cart-item"
          v-for="(item, index) in cart"
          :key="item.id"
          :style="{ animationDelay: `${0.15 * index}s` }"
        >
          <img :src="getImagePath(item.image)" :alt="item.name" class="cart-item-image" />
          <div class="cart-item-info">
            <h3>{{ item.name }}</h3>
            <p class="desc">{{ item.description || "Premium luxury fragrance" }}</p>
            <p class="price">₦{{ item.price.toLocaleString() }} • {{ item.volume }}</p>

            <div class="quantity">
              <button @click="updateQuantity(item, -1)">−</button>
              <span>{{ item.quantity }}</span>
              <button @click="updateQuantity(item, 1)">+</button>
            </div>

            <p class="subtotal">
              Subtotal: ₦{{ (item.price * item.quantity).toLocaleString() }}
            </p>
          </div>
          <button class="remove-item" @click="removeItem(item)">Remove</button>
        </div>
      </div>

      <div class="cart-summary">
        <div class="promo-section">
          <input type="text" placeholder="Promo code" class="promo-input" />
          <button class="apply-promo">Apply</button>
        </div>

        <div class="summary-details">
          <div class="summary-row">
            <span>Subtotal</span>
            <span>₦{{ subtotal.toLocaleString() }}</span>
          </div>
          <div class="summary-row">
            <span>VAT (7.5%)</span>
            <span>₦{{ vat.toLocaleString() }}</span>
          </div>
          <div class="summary-row total">
            <strong>Total</strong>
            <strong>₦{{ total.toLocaleString() }}</strong>
          </div>
        </div>

        <button class="checkout-button" @click="openCheckoutModal">
          Proceed to Checkout
        </button>
      </div>
    </div>

    <div v-else class="empty-cart">
      <p>Your cart is empty.</p>
      <router-link to="/shop" class="back-to-shop">Continue Shopping</router-link>
    </div>

    <!-- Checkout Modal -->
    <div v-if="showCheckoutModal" class="modal-overlay animate">
      <div class="modal-content">
        <h3>Checkout Your Order</h3>
        <div class="order-form">
          <div class="cart-review">
            <h4>Order Summary</h4>
            <div v-for="item in cart" :key="item.id" class="cart-item-summary">
              <p>{{ item.name }} ({{ item.volume }})</p>
              <p>₦{{ item.price.toLocaleString() }} x {{ item.quantity }}</p>
              <p>Subtotal: ₦{{ (item.price * item.quantity).toLocaleString() }}</p>
            </div>
            <div class="summary-total">
              <p><strong>Total (incl. VAT):</strong> ₦{{ total.toLocaleString() }}</p>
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
              rep. Please attach product images in the chat if needed.
            </p>
          </div>
          <div class="modal-actions">
            <button class="btn-secondary" @click="closeCheckoutModal">Cancel</button>
            <button
              class="btn-primary"
              @click="proceedWithCheckout"
              :disabled="!paymentMethod"
            >
              Proceed
            </button>
          </div>
        </div>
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
  name: "CartPage",
  data() {
    return {
      cart: [
        {
          id: 1,
          name: "Luxurious Elixir Rough",
          price: 25000,
          volume: "100ml",
          quantity: 1,
          description: "A bold fragrance with rich woody notes",
          image: "Old_balck_perfume.png",
          // Replace with hosted URL if available, e.g.:
          // imageUrl: 'https://your-cdn.com/images/Old_balck_perfume.png'
        },
        {
          id: 2,
          name: "The Golden Legacy",
          price: 30000,
          volume: "50ml",
          quantity: 1,
          description: "Opulent scent with golden amber tones",
          image: "Old_gold_perfume.png",
          // imageUrl: 'https://your-cdn.com/images/Old_gold_perfume.png'
        },
      ],
      showCheckoutModal: false,
      paymentMethod: null,
      showToast: false,
      toastMessage: "",
    };
  },
  created() {
    // Load cart from localStorage if available
    const savedCart = localStorage.getItem("umamiCart");
    if (savedCart && JSON.parse(savedCart).length > 0) {
      this.cart = JSON.parse(savedCart);
    }
  },
  computed: {
    subtotal() {
      return this.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    },
    vat() {
      return Math.round(this.subtotal * 0.075);
    },
    total() {
      return this.subtotal + this.vat;
    },
  },
  methods: {
    getImagePath(imageName) {
      // Handle both imported images and local paths
      try {
        return require(`@/assets/images/${imageName}`);
      } catch {
        return imageName; // fallback to direct path if require fails
      }
    },
    updateQuantity(item, delta) {
      item.quantity = Math.max(1, item.quantity + delta);
      this.saveCart();
    },
    removeItem(item) {
      this.cart = this.cart.filter((i) => i.id !== item.id);
      this.saveCart();
    },
    openCheckoutModal() {
      this.paymentMethod = null;
      this.showCheckoutModal = true;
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
    closeCheckoutModal() {
      this.showCheckoutModal = false;
      this.paymentMethod = null;
      // Restore body scrolling
      document.body.style.overflow = "";
    },
    proceedWithCheckout() {
      if (!this.paymentMethod) {
        this.showToastMessage("Please select a payment method!");
        return;
      }

      if (this.paymentMethod === "card") {
        // Placeholder for card payment processing
        this.showToastMessage("Card payment integration coming soon!");
        this.closeCheckoutModal();
        return;
      }

      if (this.paymentMethod === "whatsapp") {
        // Generate WhatsApp message with all cart items
        const cartDetails = this.cart
          .map((item) => {
            const imageInfo = item.imageUrl
              ? `Product image: ${item.imageUrl}`
              : `Product: ${item.name} (${item.volume})`;
            return `${item.quantity} unit(s) of ${
              item.name
            } (Price: ₦${item.price.toLocaleString()} per unit). ${imageInfo}`;
          })
          .join("\n");
        const message = `Hello, I want to place an order:\n${cartDetails}\nTotal (incl. VAT): ₦${this.total.toLocaleString()}\nPlease provide payment details.`;
        const encodedMessage = encodeURIComponent(message);
        const phoneNumber = "+2348036924631";
        const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
        window.open(whatsappLink, "_blank");
      }

      // Clear cart after placing order
      this.cart = [];
      this.saveCart();
      this.showToastMessage("Order placed successfully! Check WhatsApp for details.");
      this.closeCheckoutModal();
    },
    saveCart() {
      localStorage.setItem("umamiCart", JSON.stringify(this.cart));
    },
    showToastMessage(message) {
      this.toastMessage = message;
      this.showToast = true;
      setTimeout(() => {
        this.showToast = false;
      }, 3000);
    },
  },
  watch: {
    cart: {
      handler() {
        this.saveCart();
      },
      deep: true,
    },
  },
};
</script>

<style scoped>
.cart-page {
  padding: 30px;
  color: #fff;
  background-color: #121212;
}

h2 {
  font-size: 2.5rem;
  color: #ff8c42;
  margin-bottom: 20px;
}

.cart-container {
  display: flex;
  flex-direction: column;
  gap: 40px;
}

.cart-items {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.cart-item {
  display: flex;
  gap: 20px;
  background: #1a1a1a;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
  animation: fadeInUp 0.5s ease forwards;
}

.cart-item-image {
  width: 100px;
  height: 100px;
  border-radius: 10px;
  object-fit: contain;
  background: #2a2a2a;
  padding: 10px;
}

.cart-item-info {
  flex: 1;
}

.cart-item-info h3 {
  font-size: 1.4rem;
  margin: 0 0 5px;
}

.cart-item-info .desc {
  font-size: 0.9rem;
  color: #aaa;
  margin-bottom: 10px;
}

.cart-item-info .price {
  font-weight: bold;
  color: #ff8c42;
  margin-bottom: 10px;
}

.quantity {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
}

.quantity button {
  background: #ff8c42;
  border: none;
  padding: 5px 12px;
  color: #fff;
  font-size: 1rem;
  border-radius: 5px;
  cursor: pointer;
}

.subtotal {
  font-size: 1rem;
  color: #ccc;
}

.remove-item {
  align-self: flex-start;
  background: #e74c3c;
  border: none;
  padding: 8px 15px;
  color: #fff;
  border-radius: 8px;
  cursor: pointer;
  font-size: 0.9rem;
}

.remove-item:hover {
  background: #c0392b;
}

.cart-summary {
  background: #1a1a1a;
  padding: 25px;
  border-radius: 12px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.3);
}

.promo-section {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}

.promo-input {
  flex: 1;
  padding: 10px;
  border-radius: 6px;
  border: none;
  background: #2c2c2c;
  color: #fff;
}

.apply-promo {
  background: #ff8c42;
  border: none;
  padding: 10px 20px;
  color: #fff;
  border-radius: 6px;
  cursor: pointer;
}

.summary-details {
  border-top: 1px solid #333;
  padding-top: 15px;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  padding: 8px 0;
  color: #ccc;
}

.summary-row.total {
  font-size: 1.2rem;
  font-weight: bold;
  color: #fff;
}

.checkout-button {
  margin-top: 20px;
  width: 100%;
  padding: 15px;
  background: #ff8c42;
  color: #fff;
  font-size: 1.2rem;
  font-weight: bold;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.3s ease, transform 0.2s ease;
}

.checkout-button:hover {
  background: #e07b39;
  transform: scale(1.03);
}

.empty-cart {
  text-align: center;
  padding: 50px;
  color: #aaa;
}

.back-to-shop {
  margin-top: 15px;
  display: inline-block;
  color: #ff8c42;
  text-decoration: none;
  font-weight: bold;
  padding: 10px 20px;
  border: 1px solid #ff8c42;
  border-radius: 8px;
  transition: all 0.3s ease;
}

.back-to-shop:hover {
  background: #ff8c42;
  color: #fff;
}

/* Modal Styles */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0, 0, 0, 0.9);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
  overflow-y: auto;
  padding: 20px;
  box-sizing: border-box;
}

.modal-content {
  background: #1a1a1a;
  padding: 30px;
  border-radius: 15px;
  max-width: 500px;
  width: 90%;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.7);
  animation: zoomIn 0.3s ease-out forwards;
  position: relative;
}

.modal-content h3 {
  font-size: 1.8rem;
  color: #ff8c42;
  margin-bottom: 20px;
  text-align: center;
}

.order-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.cart-review {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.cart-review h4 {
  font-size: 1.2rem;
  color: #ff8c42;
  margin-bottom: 10px;
}

.cart-item-summary {
  background: #2a2a2a;
  padding: 10px;
  border-radius: 8px;
}

.cart-item-summary p {
  margin: 5px 0;
  color: #ccc;
  font-size: 0.95rem;
}

.summary-total {
  margin-top: 10px;
  padding-top: 10px;
  border-top: 1px solid #333;
}

.summary-total p {
  font-size: 1.1rem;
  color: #fff;
}

.payment-options {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.payment-options h4 {
  font-size: 1.2rem;
  color: #ff8c42;
  margin-bottom: 10px;
}

.payment-method {
  display: flex;
  align-items: center;
  gap: 10px;
}

.payment-method input {
  accent-color: #ff8c42;
}

.payment-method label {
  font-size: 1rem;
  color: #fff;
}

.card-payment p,
.whatsapp-instructions p {
  font-size: 1rem;
  color: #ccc;
  text-align: center;
}

.modal-actions {
  display: flex;
  justify-content: space-between;
  gap: 10px;
}

.btn-primary {
  background: #ff8c42;
  color: #fff;
  padding: 12px 24px;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: bold;
  cursor: pointer;
  transition: background 0.3s ease, transform 0.2s ease, box-shadow 0.3s ease;
}

.btn-primary:hover {
  background: #e07b39;
  transform: scale(1.05);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
}

.btn-primary:disabled {
  background: #666;
  cursor: not-allowed;
  transform: none;
  box-shadow: none;
}

.btn-secondary {
  background: #2a2a2a;
  color: #ff8c42;
  padding: 10px 20px;
  border: 1px solid #ff8c42;
  border-radius: 8px;
  font-size: 1rem;
  cursor: pointer;
  transition: background 0.3s ease, color 0.3s ease;
}

.btn-secondary:hover {
  background: #ff8c42;
  color: #fff;
}

/* Toast */
.toast {
  position: fixed;
  bottom: 30px;
  right: 30px;
  background: #ff8c42;
  color: #fff;
  padding: 15px 30px;
  border-radius: 8px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.3);
  z-index: 1000;
  animation: slideInRight 0.5s ease-out forwards;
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

/* Responsive Design */
@media (max-width: 768px) {
  .cart-item {
    flex-direction: column;
  }

  .cart-item-image {
    width: 100%;
    height: auto;
    max-height: 200px;
  }

  .remove-item {
    align-self: flex-end;
  }

  .modal-content {
    padding: 20px;
  }

  .modal-content h3 {
    font-size: 1.6rem;
  }

  .toast {
    bottom: 20px;
    right: 20px;
    left: 20px;
    text-align: center;
  }
}

@media (max-width: 480px) {
  h2 {
    font-size: 2rem;
  }

  .cart-item-info h3 {
    font-size: 1.2rem;
  }

  .btn-primary,
  .btn-secondary {
    padding: 10px 20px;
    font-size: 0.9rem;
  }
}
</style>
