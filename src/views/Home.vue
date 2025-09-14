<!-- src/views/HomePage.vue -->
<template>
  <div class="home-wrapper">
    <!-- Header Navigation -->
    <HeaderNav />

    <!-- Hero Section -->
    <section class="hero">
      <div class="hero-left">
        <h1>Elevate Your Spirit with<br />Victory Scented Fragrances!</h1>
        <p>Shop now and embrace the sweet smell of victory with Umami.</p>
        <button class="shop-now">Shop Now</button>
      </div>
      <div class="hero-right">
        <img src="@/assets/images/bottle.png" alt="Perfume Bottle" />
      </div>
    </section>

    <!-- About Section with Background Image -->
    <section class="about">
      <h2>Welcome to Umami</h2>
      <p>
        Welcome to Umami Perfumes, where the spirit of victory and triumph come alive
        through the finest aromas in your world. Our curated collection blends majestic
        scents with timeless sophistication, capturing the very essence of excellence.
        From sweet florals to deep woody accords, every Umami fragrance tells a story of
        elegance and empowerment. Crafted to elevate your senses, they stand as a symbol
        of your inner strength. Explore now and indulge in timeless beauty that stirs the
        soul.
      </p>
    </section>

    <!-- Values Section with Left Image and Right Text -->
    <section class="values">
      <div class="values-image">
        <img src="@/assets/images/white-bottle.png" alt="White Bottle" />
      </div>
      <div class="values-content">
        <h2>Our Values</h2>
        <p>
          At Umami Face, our perfumes reflect a vision built on a foundation of passion
          and authenticity. We believe in preserving the rich individuality of scent while
          offering premium, eco-friendly craftsmanship that respects nature. Our dedicated
          team of fragrance enthusiasts is committed to curating a harmonious blend of
          artistry, nature, and science. We connect you to stories, legends, and
          inspirations.
        </p>
      </div>
    </section>

    <!-- Products Section -->
    <section class="products">
      <h2>Best Selling Products</h2>
      <div class="product-grid">
        <div class="product" v-for="product in products" :key="product.name">
          <img :src="product.image" :alt="product.name" />
          <h3>{{ product.name }}</h3>
          <p>₦{{ product.price }} - {{ product.volume }}</p>
        </div>
      </div>
    </section>

    <!-- Collections Section -->
    <section class="collections">
      <h2>Our Collections</h2>
      <div class="collection-grid">
        <div class="collection" v-for="col in collections" :key="col.name">
          <img :src="col.image" :alt="col.name" />
          <p>{{ col.name }}</p>
        </div>
      </div>
    </section>

    <!-- Promo Section with Left-Aligned Content -->
    <section class="promo">
      <div class="promo-content">
        <h2>Perfume Year-End Sale! Up to 50% OFF</h2>
        <p>
          Discover an exclusive selection of luxury perfumes at unbeatable prices in our
          year-end sale.
        </p>
        <button>Know More</button>
      </div>
    </section>

    <!-- Articles Section -->
    <section class="articles">
      <h2>Latest Articles</h2>
      <div class="article-grid">
        <div class="article" v-for="article in articles" :key="article.title">
          <img :src="article.image" :alt="article.title" />
          <h3>{{ article.title }}</h3>
          <p>{{ article.description }}</p>
          <button>Read More</button>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <FooterSection />
  </div>
</template>

<script>
import HeaderNav from "@/components/HeaderNav.vue";
import FooterSection from "@/components/FooterSection.vue";

export default {
  name: "HomePage",
  components: {
    HeaderNav,
    FooterSection,
  },
  data() {
    return {
      products: [
        {
          name: "Luxurious Elixir Rough",
          price: "25,000",
          volume: "100ml",
          image: require("@/assets/images/Old_balck_perfume.png"),
        },
        {
          name: "The Golden Legacy",
          price: "30,000",
          volume: "50ml",
          image: require("@/assets/images/Old_gold_perfume.png"),
        },
        {
          name: "Luxurious Elixir",
          price: "28,000",
          volume: "50ml",
          image: require("@/assets/images/Old_perfume.png"),
        },
        {
          name: "Luxurious Essence",
          price: "26,000",
          volume: "100ml",
          image: require("@/assets/images/nice_perfume.png"),
        },
      ],
      collections: [
        {
          name: "Designer Delights Collection",
          image: require("@/assets/images/Darkstar_victorian.png"),
        },
        {
          name: "Travel Essentials Collection",
          image: require("@/assets/images/wcwsc 1.png"),
        },
        {
          name: "Special Occasion Collection",
          image: require("@/assets/images/kuroswan.png"),
        },
        {
          name: "Seasonal Sensations Collection",
          image: require("@/assets/images/Nele_he_perfume.png"),
        },
        {
          name: "Vintage Treasures Collection",
          image: require("@/assets/images/black & gold.png"),
        },
        {
          name: "Limited Edition Treasures",
          image: require("@/assets/images/kuroswan2.png"),
        },
        {
          name: "Modern Classics Collection",
          image: require("@/assets/images/Perfum_vogue.png"),
        },
        {
          name: "Chance Chanel",
          image: require("@/assets/images/chance.png"),
        },
      ],
      articles: [
        {
          title: "The Soothing Symphony of Lavender",
          description: "Unveiling the secrets of a fragrant life.",
          image: require("@/assets/images/Aline_Zanette.png"),
        },
        {
          title: "The Art of Curating a Luxury Collection",
          description: "A symphony of scents and stories.",
          image: require("@/assets/images/dartistana.png"),
        },
        {
          title: "The Timeless Elegance of Rose Perfume",
          description: "Unveiling the Queen of Flowers in fragrance.",
          image: require("@/assets/images/doobedoobedoob.png"),
        },
      ],
    };
  },
};
</script>

<style scoped>
/* Main Wrapper */
.home-wrapper {
  width: 100%;
  min-height: 100vh;
  background: #000;
  color: #fff;
  font-family: "Helvetica Neue", Arial, sans-serif;
}

/* Hero Section */
.hero {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 80px 10%;
  background: #0a0a0a;
  position: relative;
  overflow: hidden;
}

.hero-left {
  flex: 1;
  max-width: 50%;
  text-align: left;
}

.hero-left h1 {
  font-size: 3.8rem;
  line-height: 1.1;
  margin-bottom: 20px;
}

.hero-left p {
  font-size: 1.1rem;
  color: #ccc;
  margin-bottom: 30px;
}

.shop-now {
  background: #ff8c42;
  color: #fff;
  border: none;
  padding: 16px 32px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 1.1rem;
  font-weight: bold;
  transition: background-color 0.3s ease, transform 0.2s ease;
}

.shop-now:hover {
  background-color: #e07b3a;
  transform: scale(1.05);
}

.hero-right {
  flex: 1;
  display: flex;
  justify-content: flex-end;
  align-items: center;
}

.hero-right img {
  width: 500px;
  max-width: 100%;
  height: auto;
  object-fit: contain;
}

/* About Section */
.about {
  padding: 100px 10%;
  text-align: center;
  background: url("@/assets/images/vectorback.png") no-repeat top center / 100% auto;
  min-height: 800px;
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

.about::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.6);
  z-index: 1;
}

.about h2,
.about p {
  position: relative;
  z-index: 2;
  opacity: 0;
  animation: fadeInUp 1s ease-out forwards;
}

.about h2 {
  font-size: 3.2rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  margin-bottom: 30px;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
}

.about p {
  font-size: 1.25rem;
  line-height: 1.8;
  max-width: 800px;
  color: #eee;
  animation-delay: 0.3s;
}

/* Animation for Sections */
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

/* Values Section */
.values {
  padding: 100px 10%;
  display: flex;
  flex-direction: row;
  align-items: center;
  position: relative;
  background: #0a0a0a;
}

.values-image {
  flex: 1;
  max-width: 40%;
}

.values-image img {
  width: 100%;
  height: auto;
  object-fit: contain;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  transition: transform 0.3s ease;
}

.values-image img:hover {
  transform: scale(1.03);
}

.values-content {
  flex: 1;
  max-width: 50%;
  padding-left: 40px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.values-content h2,
.values-content p {
  opacity: 0;
  animation: fadeInUp 1s ease-out forwards;
}

.values-content h2 {
  font-size: 3.2rem;
  font-weight: 700;
  color: #ff8c42; /* Orange color as requested */
  letter-spacing: 0.05em;
  margin-bottom: 30px;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
}

.values-content p {
  font-size: 1.25rem;
  line-height: 1.8;
  color: #eee;
  animation-delay: 0.3s;
}

/* Products Section */
.products {
  padding: 80px 10%;
  text-align: center;
}

.products h2 {
  font-size: 2.8rem;
  margin-bottom: 40px;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 30px;
  margin-top: 50px;
}

.product {
  background: #1a1a1a;
  padding: 20px;
  border-radius: 10px;
  text-align: center;
  transition: transform 0.3s ease;
}

.product:hover {
  transform: translateY(-5px);
}

.product img {
  width: 100%;
  height: 250px;
  object-fit: contain;
  object-position: center;
  border-radius: 8px;
  margin-bottom: 15px;
}

.product h3 {
  font-size: 1.3rem;
  margin-bottom: 10px;
  color: #fff;
}

.product p {
  font-size: 1rem;
  color: #ccc;
}

/* Collections Section */
.collections {
  padding: 80px 10%;
  text-align: center;
}

.collections h2 {
  font-size: 2.8rem;
  margin-bottom: 40px;
}

.collection-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 30px;
  margin-top: 50px;
}

.collection {
  background: #1a1a1a;
  padding: 20px;
  border-radius: 10px;
  text-align: center;
  transition: transform 0.3s ease;
}

.collection:hover {
  transform: translateY(-5px);
}

.collection img {
  width: 100%;
  height: 250px;
  object-fit: contain;
  object-position: center;
  border-radius: 8px;
  margin-bottom: 15px;
}

.collection p {
  font-size: 1.3rem;
  color: #fff;
}

/* Promo Section */
.promo {
  padding: 120px 10% 100px;
  background: url("@/assets/images/pexels.png") no-repeat top center / 100% auto;
  min-height: 800px;
  position: relative;
}

.promo::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.6);
  z-index: 1;
}

.promo-content {
  max-width: 50%;
  text-align: left;
  position: relative;
  z-index: 2;
  margin-top: 80px;
}

.promo-content h2,
.promo-content p,
.promo-content button {
  opacity: 0;
  animation: fadeInUp 1s ease-out forwards;
}

.promo h2 {
  font-size: 3.8rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  color: #fff;
  margin-bottom: 25px;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
}

.promo p {
  font-size: 1.3rem;
  color: #eee;
  line-height: 1.8;
  margin-bottom: 40px;
  animation-delay: 0.3s;
}

.promo button {
  background: #ff8c42;
  color: #fff;
  padding: 18px 40px;
  border: none;
  border-radius: 8px;
  font-size: 1.2rem;
  font-weight: bold;
  cursor: pointer;
  transition: background-color 0.3s ease, transform 0.2s ease, box-shadow 0.3s ease;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
  animation-delay: 0.6s;
}

.promo button:hover {
  background-color: #e07b3a;
  transform: scale(1.05);
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.4);
}

/* Articles Section */
.articles {
  padding: 80px 10%;
  text-align: center;
}

.articles h2 {
  font-size: 2.8rem;
  margin-bottom: 40px;
}

.article-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 30px;
  margin-top: 50px;
}

.article {
  background: #1a1a1a;
  padding: 20px;
  border-radius: 10px;
  text-align: center;
  transition: transform 0.3s ease;
}

.article:hover {
  transform: translateY(-5px);
}

.article img {
  width: 100%;
  height: 250px;
  object-fit: contain;
  object-position: center;
  border-radius: 8px;
  margin-bottom: 15px;
}

.article h3 {
  font-size: 1.3rem;
  margin-bottom: 10px;
  color: #fff;
}

.article p {
  font-size: 0.95rem;
  color: #ccc;
  line-height: 1.5;
  margin-bottom: 15px;
}

.article button {
  background: transparent;
  color: #ff8c42;
  border: 1px solid #ff8c42;
  padding: 8px 15px;
  border-radius: 5px;
  cursor: pointer;
  font-size: 0.9rem;
  transition: background-color 0.3s ease, color 0.3s ease;
}

.article button:hover {
  background-color: #ff8c42;
  color: #fff;
}

/* Responsive Adjustments */
@media (max-width: 1024px) {
  .hero-left h1 {
    font-size: 3rem;
  }
  .hero-right img {
    width: 400px;
  }
  h2 {
    font-size: 2.2rem;
  }
  .product-grid,
  .collection-grid {
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  }
  .articles .article-grid {
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  }
  .values {
    flex-direction: column;
    padding: 80px 10%;
  }
  .values-image {
    max-width: 100%;
    margin-bottom: 40px;
  }
  .values-content {
    max-width: 100%;
    padding-left: 0;
    text-align: center;
  }
  .values-content h2 {
    font-size: 2.8rem;
  }
  .values-content p {
    font-size: 1.15rem;
  }
  .promo-content {
    max-width: 100%;
    margin-top: 60px;
  }
  .about,
  .promo {
    min-height: 600px;
    background-size: 100% auto;
    background-position: top center;
    padding: 80px 10%;
  }
  .about h2 {
    font-size: 2.8rem;
  }
  .promo h2 {
    font-size: 3.2rem;
  }
}

@media (max-width: 768px) {
  .hero {
    flex-direction: column;
    text-align: center;
    padding: 50px 5%;
  }
  .hero-left,
  .hero-right {
    max-width: 100%;
  }
  .hero-right {
    justify-content: center;
    margin-top: 30px;
  }
  .hero-right img {
    width: 300px;
  }
  .hero-left h1 {
    font-size: 2.5rem;
  }
  .about,
  .values,
  .products,
  .collections,
  .promo,
  .articles {
    padding: 50px 5%;
  }
  h2 {
    font-size: 2rem;
  }
  .product-grid,
  .collection-grid,
  .article-grid {
    grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  }
  .values-content h2 {
    font-size: 2.4rem;
  }
  .values-content p {
    font-size: 1.1rem;
  }
  .promo h2 {
    font-size: 2.8rem;
  }
  .about,
  .promo {
    min-height: 500px;
    background-size: 100% auto;
    background-position: top center;
  }
  .about h2 {
    font-size: 2.4rem;
  }
  .about p,
  .promo p {
    font-size: 1.15rem;
  }
  .promo-content {
    margin-top: 40px;
  }
}

@media (max-width: 480px) {
  .hero-left h1 {
    font-size: 2rem;
  }
  .shop-now,
  .promo button {
    padding: 12px 25px;
    font-size: 1rem;
  }
  h2 {
    font-size: 1.8rem;
  }
  .product-grid,
  .collection-grid,
  .article-grid {
    grid-template-columns: 1fr;
  }
  .product img,
  .collection img,
  .article img {
    height: 150px;
  }
  .values-content h2 {
    font-size: 2rem;
  }
  .values-content p {
    font-size: 1rem;
  }
  .about,
  .promo {
    min-height: 400px;
    background-size: 100% auto;
    background-position: top center;
  }
  .about h2 {
    font-size: 2rem;
  }
  .promo h2 {
    font-size: 2.4rem;
  }
  .about p,
  .promo p {
    font-size: 1rem;
  }
  .promo-content {
    margin-top: 30px;
  }
}
</style>
