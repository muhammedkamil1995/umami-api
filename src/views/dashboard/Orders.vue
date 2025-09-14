<template>
  <div class="orders-page animate">
    <h2>Your Orders</h2>

    <div v-if="orders.length" class="order-list">
      <div
        class="order-card animate"
        v-for="(order, index) in orders"
        :key="order.id"
        :style="{ animationDelay: `${0.2 * index}s` }"
      >
        <div class="order-header">
          <h3>Order #{{ order.id }}</h3>
          <span class="status" :class="order.status.toLowerCase()">{{ order.status }}</span>
        </div>

        <p class="order-date">Placed on: {{ order.date }}</p>
        <p class="order-items">{{ order.items.length }} item<span v-if="order.items.length > 1">s</span> • ₦{{ order.total.toLocaleString() }}</p>

        <div class="order-products">
          <div v-for="product in order.items" :key="product.id" class="order-product">
            <img :src="getImagePath(product.image)" :alt="product.name" class="product-image" />
            <div class="info">
              <h4>{{ product.name }}</h4>
              <p>{{ product.volume }}</p>
              <p>₦{{ product.price.toLocaleString() }} × {{ product.quantity }}</p>
            </div>
          </div>
        </div>

        <div class="order-footer">
          <p>Est. Delivery: {{ order.estimatedDelivery }}</p>
          <button class="view-details" @click="viewDetails(order)">View Details</button>
        </div>
      </div>
    </div>

    <div v-else class="no-orders">
      
      <p>You haven't placed any orders yet.</p>
      <router-link to="/shop" class="browse-btn">Start Shopping</router-link>
    </div>
  </div>
</template>

<script>
export default {
  name: 'OrdersPage',
  data() {
    return {
      orders: [
        {
          id: '1001',
          date: '2025-06-20',
          total: 58000,
          status: 'Shipped',
          estimatedDelivery: 'June 25, 2025',
          items: [
            {
              id: 1,
              name: 'Luxurious Elixir Rough',
              price: 25000,
              quantity: 1,
              volume: '100ml',
              image: 'Old_balck_perfume.png',
            },
            {
              id: 2,
              name: 'The Golden Legacy',
              price: 30000,
              quantity: 1,
              volume: '50ml',
              image: 'Old_gold_perfume.png',
            },
          ],
          tracking: [
            { status: 'Order Placed', date: '2025-06-20', completed: true },
            { status: 'Processing', date: '2025-06-21', completed: true },
            { status: 'Shipped', date: '2025-06-22', completed: true },
            { status: 'Delivered', date: '', completed: false },
          ]
        },
        {
          id: '1002',
          date: '2025-06-18',
          total: 30000,
          status: 'Processing',
          estimatedDelivery: 'June 23, 2025',
          items: [
            {
              id: 3,
              name: 'Luxurious Elixir',
              price: 30000,
              quantity: 1,
              volume: '50ml',
              image: 'Old_perfume.png',
            },
          ],
          tracking: [
            { status: 'Order Placed', date: '2025-06-18', completed: true },
            { status: 'Processing', date: '2025-06-19', completed: true },
            { status: 'Shipped', date: '', completed: false },
            { status: 'Delivered', date: '', completed: false },
          ]
        },
      ],
    };
  },
  methods: {
    getImagePath(imageName) {
      try {
        return require(`@/assets/images/${imageName}`);
      } catch {
        return imageName;
      }
    },
    viewDetails(order) {
      this.$router.push({
        name: 'OrderDetails',
        params: { orderId: order.id },
        state: { orderData: order }
      });
    },
  },
};
</script>

<style scoped>
.orders-page {
  padding: 30px;
  color: #fff;
  background-color: #121212;
  min-height: 100vh;
}

h2 {
  font-size: 2.5rem;
  color: #ff8c42;
  margin-bottom: 25px;
  font-family: 'Playfair Display', serif;
}

.order-list {
  display: flex;
  flex-direction: column;
  gap: 30px;
}

.order-card {
  background: #1a1a1a;
  border-radius: 12px;
  padding: 25px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
  animation: fadeInUp 0.5s ease forwards;
  border: 1px solid #2a2a2a;
}

.order-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
}

.order-header h3 {
  font-size: 1.5rem;
  color: #fff;
  margin: 0;
  font-weight: 600;
}

.status {
  padding: 6px 15px;
  border-radius: 20px;
  font-size: 0.9rem;
  font-weight: 600;
  text-transform: uppercase;
}

.status.pending {
  background: rgba(255, 235, 59, 0.2);
  color: #ffeb3b;
}

.status.processing {
  background: rgba(255, 140, 66, 0.2);
  color: #ff8c42;
}

.status.shipped {
  background: rgba(33, 150, 243, 0.2);
  color: #2196f3;
}

.status.delivered {
  background: rgba(39, 174, 96, 0.2);
  color: #27ae60;
}

.order-date,
.order-items {
  margin: 8px 0;
  font-size: 1rem;
  color: #ccc;
}

.order-products {
  margin: 20px 0;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.order-product {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 15px;
  background: #0a0a0a;
  border-radius: 10px;
}

.product-image {
  width: 80px;
  height: 80px;
  border-radius: 8px;
  object-fit: contain;
  background: #2a2a2a;
  padding: 10px;
}

.order-product .info h4 {
  margin: 0;
  font-size: 1.1rem;
  color: #fff;
  margin-bottom: 5px;
}

.order-product .info p {
  font-size: 0.95rem;
  color: #aaa;
  margin: 3px 0;
}

.order-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-top: 1px solid #2c2c2c;
  padding-top: 20px;
  margin-top: 20px;
  font-size: 1rem;
  color: #ccc;
}

.view-details {
  background: #ff8c42;
  border: none;
  padding: 10px 20px;
  color: #fff;
  border-radius: 8px;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 0.95rem;
}

.view-details:hover {
  background: #e07b39;
  transform: translateY(-2px);
}

.no-orders {
  text-align: center;
  padding: 50px;
  color: #aaa;
  background: #1a1a1a;
  border-radius: 12px;
  margin-top: 30px;
}

.no-orders img {
  width: 150px;
  margin-bottom: 20px;
  opacity: 0.6;
}

.browse-btn {
  display: inline-block;
  margin-top: 20px;
  padding: 12px 25px;
  background: #ff8c42;
  color: #fff;
  text-decoration: none;
  border-radius: 8px;
  font-weight: bold;
  transition: all 0.3s ease;
}

.browse-btn:hover {
  background: #e07b39;
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
}

@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

.animate {
  opacity: 0;
  transform: translateY(20px);
  animation: fadeInUp 0.6s ease-out forwards;
}

@media (max-width: 768px) {
  .orders-page {
    padding: 20px;
  }
  
  h2 {
    font-size: 2rem;
  }
  
  .order-card {
    padding: 15px;
  }
  
  .order-product {
    flex-direction: column;
    text-align: center;
    gap: 10px;
  }
  
  .order-footer {
    flex-direction: column;
    gap: 15px;
  }
  
  .view-details {
    width: 100%;
  }
}
</style>