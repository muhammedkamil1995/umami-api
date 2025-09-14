<template>
  <div class="products-page">
    <section class="products">
      <h2>All Products</h2>
      <div class="category-filter">
        <button
          :class="{ active: selectedCategory === 'All' }"
          @click="selectedCategory = 'All'"
        >
          All
        </button>
        <button
          :class="{ active: selectedCategory === 'Fragrance' }"
          @click="selectedCategory = 'Fragrance'"
        >
          Fragrance
        </button>
        <button
          :class="{ active: selectedCategory === 'Wigs' }"
          @click="selectedCategory = 'Wigs'"
        >
          Wigs
        </button>
        <button
          :class="{ active: selectedCategory === 'Moisturizers' }"
          @click="selectedCategory = 'Moisturizers'"
        >
          Moisturizers
        </button>
        <button
          :class="{ active: selectedCategory === 'Makeup' }"
          @click="selectedCategory = 'Makeup'"
        >
          Makeup
        </button>
      </div>
      <div class="product-grid">
        <div
          v-for="product in filteredProducts"
          :key="product.id"
          class="product"
        >
          <img :src="product.image" :alt="product.name" />
          <h3>{{ product.name }}</h3>
          <p>{{ product.category }} | ₦{{ product.price }} | {{ product.volume }}</p>
          <div class="price-action">
            <span class="price">₦{{ product.price }}</span>
            <button class="add-to-cart">Add to Cart</button>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  name: 'ProductsPage',
  data() {
    return {
      selectedCategory: 'All',
      products: [
        // Fragrance products from ProductsListPage.vue with local assets
        {
          id: 1,
          name: 'Luxurious Elixir Rough',
          category: 'Fragrance',
          price: '25,000',
          volume: '100ml',
          image: require('@/assets/images/Old_balck_perfume.png'),
        },
        {
          id: 2,
          name: 'The Golden Legacy',
          category: 'Fragrance',
          price: '30,000',
          volume: '50ml',
          image: require('@/assets/images/Old_gold_perfume.png'),
        },
        {
          id: 3,
          name: 'Luxurious Elixir',
          category: 'Fragrance',
          price: '28,000',
          volume: '50ml',
          image: require('@/assets/images/Old_perfume.png'),
        },
        {
          id: 4,
          name: 'Luxurious Essence',
          category: 'Fragrance',
          price: '26,000',
          volume: '100ml',
          image: require('@/assets/images/nice_perfume.png'),
        },
        {
          id: 5,
          name: 'Mystic Aura Blend',
          category: 'Fragrance',
          price: '27,500',
          volume: '75ml',
          image: require('@/assets/images/product_placeholder_1.png'),
        },
        {
          id: 6,
          name: 'Timeless Charm',
          category: 'Fragrance',
          price: '32,000',
          volume: '100ml',
          image: require('@/assets/images/product_placeholder_2.png'),
        },
        {
          id: 7,
          name: 'Velvet Embrace',
          category: 'Fragrance',
          price: '29,000',
          volume: '60ml',
          image: require('@/assets/images/product_placeholder_3.png'),
        },
        {
          id: 8,
          name: 'Midnight Bloom',
          category: 'Fragrance',
          price: '31,500',
          volume: '90ml',
          image: require('@/assets/images/product_placeholder_4.png'),
        },
        {
          id: 9,
          name: 'Sandalwood Serenity',
          category: 'Fragrance',
          price: '24,000',
          volume: '50ml',
          image: require('@/assets/images/product_placeholder_5.png'),
        },
        {
          id: 10,
          name: 'Ocean Whisper',
          category: 'Fragrance',
          price: '26,500',
          volume: '100ml',
          image: require('@/assets/images/product_placeholder_6.png'),
        },
        {
          id: 11,
          name: 'Enchanted Forest',
          category: 'Fragrance',
          price: '33,000',
          volume: '75ml',
          image: require('@/assets/images/product_placeholder_7.png'),
        },
        {
          id: 12,
          name: 'Citrus Zest',
          category: 'Fragrance',
          price: '22,000',
          volume: '50ml',
          image: require('@/assets/images/product_placeholder_8.png'),
        },
        // Wigs (unchanged)
        {
          id: 13,
          name: 'Luxe Wave Wig',
          category: 'Wigs',
          price: '45,000',
          volume: '18 inches',  
        image: 'https://www.luvmehair.com/...water-wave-18in.jpg',
        },
        {
          id: 14,
          name: 'Silky Straight Wig',
          category: 'Wigs',
          price: '50,000',
          volume: '22 inches',
          image: 'https://images.unsplash.com/photo-1600585152915-d208bec867a1',
        },
        {
          id: 15,
          name: 'Curly Charm Wig',
          category: 'Wigs',
          price: '48,000',
          volume: '20 inches',
          image: 'https://images.unsplash.com/photo-1600585153490-419d8b0c14eb',
        },
        // Moisturizers (unchanged)
         {
          id: 16,
          name: 'Hydra Glow Moisturizer',
          category: 'Moisturizers',
          price: '15,000',
          volume: '50ml',
          image: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=688&q=80',
        },
        {
          id: 17,
          name: 'Radiance Cream',
          category: 'Moisturizers',
          price: '18,000',
          volume: '75ml',
          image: 'https://images.unsplash.com/photo-1625772452859-1c03d5bf1137?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
        },
        {
          id: 18,
          name: 'Dewy Skin Lotion',
          category: 'Moisturizers',
          price: '12,000',
          volume: '100ml',
          image: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=688&q=80',
        },
        // Makeup (unchanged)
        {
         id: 19,
          name: 'Matte Lipstick Red',
          category: 'Makeup',
          price: '8,000',
          volume: '3.5g',
          image: 'https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
        },
        {
          id: 20,
          name: 'Glow Foundation',
          category: 'Makeup',
          price: '10,000',
          volume: '30ml',
          image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
        },
        {
          id: 21,
          name: 'Smokey Eyeshadow Palette',
          category: 'Makeup',
          price: '14,000',
          volume: '12g',
          image: 'https://images.unsplash.com/photo-1625772452859-1c03d5bf1137?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
        },
      ],
    };
  },
  computed: {
    filteredProducts() {
      if (this.selectedCategory === 'All') {
        return this.products;
      }
      return this.products.filter(
        (product) => product.category === this.selectedCategory
      );
    },
  },
};
</script>

<style scoped>
/* Main Wrapper */
.products-page {
  width: 100%;
  min-height: 100vh;
  background: #000;
  color: #fff;
  font-family: 'Helvetica Neue', Arial, sans-serif;
  overflow-x: hidden;
}

/* Products Section */
.products {
  padding: 80px 10%;
  background: #0a0a0a;
  text-align: center;
}

h2 {
  font-size: 2.8rem;
  margin-bottom: 40px;
  color: #ff8c42;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
}

/* Category Filter */
.category-filter {
  display: flex;
  justify-content: center;
  gap: 15px;
  margin-bottom: 40px;
}

.category-filter button {
  background: #1a1a1a;
  color: #fff;
  border: 1px solid #ff8c42;
  padding: 10px 20px;
  border-radius: 25px;
  cursor: pointer;
  font-size: 1rem;
  font-weight: 600;
  transition: background-color 0.3s ease, transform 0.2s ease;
}

.category-filter button.active,
.category-filter button:hover {
  background: #ff8c42;
  transform: scale(1.05);
}

/* Product Grid */
.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 30px;
  justify-content: center;
  margin-top: 20px;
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
  justify-content: space-between;
}

.product:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.4);
}

.product img {
  width: 100%;
  height: 200px;
  object-fit: contain;
  border-radius: 8px;
  margin-bottom: 15px;
}

.product h3 {
  font-size: 1.3rem;
  margin-bottom: 5px;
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
  margin-top: auto;
  padding-top: 10px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.price {
  font-size: 1.2rem;
  font-weight: bold;
  color: #ff8c42;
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

/* Responsive Adjustments */
@media (max-width: 1200px) {
  .product-grid {
    grid-template-columns: repeat(3, 1fr);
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
}

@media (max-width: 768px) {
  .products {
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
  .category-filter {
    flex-wrap: wrap;
    gap: 10px;
  }
  .category-filter button {
    padding: 8px 15px;
    font-size: 0.9rem;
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
    height: 180px;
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
}
</style>