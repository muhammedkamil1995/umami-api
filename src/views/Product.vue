<template>
  <div class="products-list-wrapper">
    <HeaderNav />

    <section class="products">
      <h2>Best Selling Products</h2>
      <div class="product-grid">
        <div class="product" v-for="product in products" :key="product.name">
          <img :src="product.image" :alt="product.name" />
          <h3>{{ product.name }}</h3>
          <p>₦{{ product.price }} - {{ product.volume }}</p>
          <div class="price-action">
            <span class="price">₦{{ product.price }}</span>
            <button class="add-to-cart">Add to Cart</button>
          </div>
        </div>
      </div>
    </section>

    <section class="special-offers">
      <h2>Special Offers</h2>
      <div class="offer-item aqua-offer">
        <div class="offer-image">
          <img src="@/assets/images/aqua_serenity_perfume.png" alt="Aqua Serenity Perfume" />
        </div>
        <div class="offer-content">
          <h3>Limited Time Offer: 20% OFF<br />on Aqua Serenity Perfume!</h3>
          <h4>Aqua Serenity</h4>
          <p>Embrace the Tranquil Tides</p>
          <button class="shop-now-offer">Shop Now</button>
        </div>
      </div>
      <div class="offer-item golden-offer reverse">
        <div class="offer-content">
          <h3>Limited Time Offer: 25% OFF<br />on Golden Angel Perfume!</h3>
          <h4>Golden Angel</h4>
          <p>Unleash Your Divine Glow</p>
          <button class="shop-now-offer">Shop Now</button>
        </div>
        <div class="offer-image">
          <img src="@/assets/images/golden_angel_perfume.png" alt="Golden Angel Perfume" />
        </div>
      </div>
    </section>

    <FooterSection />
  </div>
</template>

<script>
import HeaderNav from '@/components/HeaderNav.vue';
import FooterSection from '@/components/FooterSection.vue';

export default {
  name: 'ProductsListPage', 
  components: {
    HeaderNav,
    FooterSection,
  },
  data() {
    return {
      products: [
        {
          name: 'Luxurious Elixir Rough',
          price: '25,000',
          volume: '100ml',
          image: require('@/assets/images/Old_balck_perfume.png'),
        },
        {
          name: 'The Golden Legacy',
          price: '30,000',
          volume: '50ml',
          image: require('@/assets/images/Old_gold_perfume.png'),
        },
        {
          name: 'Luxurious Elixir',
          price: '28,000',
          volume: '50ml',
          image: require('@/assets/images/Old_perfume.png'),
        },
        {
          name: 'Luxurious Essence',
          price: '26,000',
          volume: '100ml',
          image: require('@/assets/images/nice_perfume.png'),
        },
        {
          name: 'Mystic Aura Blend',
          price: '27,500',
          volume: '75ml',
          image: require('@/assets/images/product_placeholder_1.png'), // Placeholder image
        },
        {
          name: 'Timeless Charm',
          price: '32,000',
          volume: '100ml',
          image: require('@/assets/images/product_placeholder_2.png'), // Placeholder image
        },
        {
          name: 'Velvet Embrace',
          price: '29,000',
          volume: '60ml',
          image: require('@/assets/images/product_placeholder_3.png'), // Placeholder image
        },
        {
          name: 'Midnight Bloom',
          price: '31,500',
          volume: '90ml',
          image: require('@/assets/images/product_placeholder_4.png'), // Placeholder image
        },
        {
          name: 'Sandalwood Serenity',
          price: '24,000',
          volume: '50ml',
          image: require('@/assets/images/product_placeholder_5.png'), // Placeholder image
        },
        {
          name: 'Ocean Whisper',
          price: '26,500',
          volume: '100ml',
          image: require('@/assets/images/product_placeholder_6.png'), // Placeholder image
        },
        {
          name: 'Enchanted Forest',
          price: '33,000',
          volume: '75ml',
          image: require('@/assets/images/product_placeholder_7.png'), // Placeholder image
        },
        {
          name: 'Citrus Zest',
          price: '22,000',
          volume: '50ml',
          image: require('@/assets/images/product_placeholder_8.png'), // Placeholder image
        },
      ],
    };
  },
};
</script>

<style scoped>
/* Main Wrapper */
.products-list-wrapper {
  width: 100%;
  min-height: 100vh;
  background: #000;
  color: #fff;
  font-family: 'Helvetica Neue', Arial, sans-serif;
  overflow-x: hidden; /* Prevent horizontal scroll */
}

/* Base styles for sections */
section {
  padding: 80px 10%;
  text-align: center;
}

h2 {
  font-size: 2.8rem;
  margin-bottom: 40px;
  color: #ff8c42; /* Using the orange from your HomePage */
  font-weight: 700;
  letter-spacing: 0.05em;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
}

/* Products Section (Best Selling Products) */
.products {
  background: #0a0a0a;
  padding-top: 120px; /* More space from header */
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 30px;
  justify-content: center; /* Center items if less than 4 */
  margin-top: 50px;
}

.product {
  background: #1a1a1a;
  padding: 20px;
  border-radius: 10px;
  text-align: center;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
  display: flex;
  flex-direction: column;
  justify-content: space-between; /* Pushes price/button to bottom */
}

.product:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.4);
}

.product img {
  width: 100%;
  height: 200px; /* Adjusted to fit 12 products cleanly */
  object-fit: contain;
  object-position: center;
  border-radius: 8px;
  margin-bottom: 15px;
}

.product h3 {
  font-size: 1.3rem;
  margin-bottom: 5px; /* Reduced margin */
  color: #fff;
  font-weight: 600;
}

.product p {
  font-size: 0.95rem;
  color: #ccc;
  margin-bottom: 15px;
}

.price-action {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: auto; /* Push to the bottom */
  padding-top: 10px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.price {
  font-size: 1.2rem;
  font-weight: bold;
  color: #ff8c42; /* Orange for price */
}

.add-to-cart {
  background: #ff8c42;
  color: #fff;
  border: none;
  padding: 8px 15px;
  border-radius: 5px;
  cursor: pointer;
  font-size: 0.9rem;
  font-weight: 600;
  transition: background-color 0.3s ease, transform 0.2s ease;
}

.add-to-cart:hover {
  background-color: #e07b3a;
  transform: scale(1.05);
}

/* Special Offers Section */
.special-offers {
  padding: 100px 10%;
  background: #000;
}

.special-offers h2 {
  margin-bottom: 60px;
}

.offer-item {
  display: flex;
  align-items: center;
  gap: 60px; /* Increased gap for better spacing */
  margin-bottom: 80px; /* Space between offers */
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.4);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  background-color: #1a1a1a; /* Default background */
  min-height: 450px; /* Ensure consistent height */
}

.offer-item:hover {
  transform: translateY(-10px);
  box-shadow: 0 12px 25px rgba(0, 0, 0, 0.5);
}

.offer-item.aqua-offer {
  background: linear-gradient(to right, #0a0a0a, #001a2c); /* Dark blue gradient */
}

.offer-item.golden-offer {
  background: linear-gradient(to left, #0a0a0a, #331a00); /* Dark gold gradient */
}

.offer-item.reverse {
  flex-direction: row-reverse;
}

.offer-image {
  flex: 1;
  min-width: 50%; /* Adjusted to match screenshot ratio more closely */
  max-width: 50%;
  display: flex; /* For centering content within */
  justify-content: center;
  align-items: center;
  padding: 20px; /* Padding inside the image container */
}

.offer-image img {
  width: 100%;
  height: auto;
  max-height: 400px; /* Control image height */
  object-fit: contain; /* Ensure full image is visible */
  display: block;
  border-radius: 10px;
}

.offer-content {
  flex: 1;
  padding: 40px;
  text-align: left;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.offer-content h3 {
  font-size: 2.5rem;
  line-height: 1.2;
  margin-bottom: 15px;
  color: #fff;
  text-align: left;
}

.offer-content h4 {
  font-size: 1.8rem;
  color: #ff8c42; /* Orange color */
  margin-bottom: 10px;
  text-align: left;
  font-weight: 500;
}

.offer-content p {
  font-size: 1.1rem;
  color: #ccc;
  margin-bottom: 30px;
  line-height: 1.6;
  text-align: left;
}

.shop-now-offer {
  background: #ff8c42;
  color: #fff;
  border: none;
  padding: 16px 32px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 1.1rem;
  font-weight: bold;
  transition: background-color 0.3s ease, transform 0.2s ease, box-shadow 0.3s ease;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
  align-self: flex-start; /* Align button to the left */
}

.shop-now-offer:hover {
  background-color: #e07b3a;
  transform: scale(1.05);
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.4);
}

/* Responsive Adjustments */
@media (max-width: 1200px) {
  .product-grid {
    grid-template-columns: repeat(3, 1fr);
  }
  .offer-item {
    gap: 30px;
  }
  .offer-content h3 {
    font-size: 2.2rem;
  }
  .offer-content h4 {
    font-size: 1.6rem;
  }
}

@media (max-width: 1024px) {
  h2 {
    font-size: 2.5rem;
  }
  .product-grid {
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  }
  .product img {
    height: 160px;
  }
  .offer-item {
    flex-direction: column;
    text-align: center;
    min-height: auto;
  }
  .offer-item.reverse {
    flex-direction: column; /* Ensure it stays column on smaller screens */
  }
  .offer-image, .offer-image img {
    width: 100%;
    max-width: 100%;
    height: auto;
    max-height: 300px;
  }
  .offer-content {
    padding: 30px;
    text-align: center;
  }
  .offer-content h3, .offer-content h4, .offer-content p {
    text-align: center;
  }
  .shop-now-offer {
    align-self: center; /* Center button in column layout */
  }
  .offer-content h3 {
    font-size: 2rem;
  }
  .offer-content h4 {
    font-size: 1.4rem;
  }
}

@media (max-width: 768px) {
  section {
    padding: 50px 5%;
  }
  h2 {
    font-size: 2.2rem;
  }
  .product-grid {
    grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
    gap: 20px;
  }
  .product img {
    height: 140px;
  }
  .product h3 {
    font-size: 1.1rem;
  }
  .price {
    font-size: 1.1rem;
  }
  .add-to-cart {
    padding: 6px 12px;
    font-size: 0.85rem;
  }
  .special-offers {
    padding: 60px 5%;
  }
  .offer-item {
    margin-bottom: 40px;
    gap: 20px;
  }
  .offer-content h3 {
    font-size: 1.8rem;
  }
  .offer-content h4 {
    font-size: 1.2rem;
  }
  .offer-content p {
    font-size: 1rem;
  }
  .shop-now-offer {
    padding: 14px 28px;
    font-size: 1rem;
  }
}

@media (max-width: 480px) {
  h2 {
    font-size: 1.8rem;
  }
  .product-grid {
    grid-template-columns: 1fr;
    gap: 25px;
  }
  .product img {
    height: 180px; /* Slightly larger for single column */
  }
  .product h3 {
    font-size: 1.2rem;
  }
  .price {
    font-size: 1.15rem;
  }
  .add-to-cart {
    padding: 8px 15px;
    font-size: 0.9rem;
  }
  .offer-content h3 {
    font-size: 1.5rem;
  }
  .offer-content h4 {
    font-size: 1rem;
  }
  .offer-content p {
    font-size: 0.9rem;
  }
  .shop-now-offer {
    padding: 12px 25px;
    font-size: 0.95rem;
  }
}
</style>