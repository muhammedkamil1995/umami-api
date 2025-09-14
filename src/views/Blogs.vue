<template>
  <div class="blog-wrapper">
    <HeaderNav />

    <section class="blog-hero">
      <div class="blog-hero-container">
        <div class="blog-hero-content">
          <h1>Our Blog Collection</h1>
          <p class="hero-subtitle">Discover the Art of Perfumery</p>
          <p class="hero-description">
            Welcome to our curated collection of articles, insights, and stories from the
            enchanting world of fragrances. Dive deep into the history of perfumery,
            explore the latest trends, and learn the secrets behind your favorite scents.
            Whether you're a seasoned connoisseur or a curious newcomer, our blog offers
            something for everyone who appreciates the finer notes in life.
          </p>
        </div>
        <div class="blog-hero-image">
          <img
            src="@/assets/images/Frame.png"
            alt="Collection of perfumes"
            loading="eager"
          />
        </div>
      </div>
    </section>

    <section class="blog-controls-section">
      <div class="blog-controls-container">
        <div class="search-bar">
          <input type="text" placeholder="Search our blog..." />
          <button><i class="fas fa-search"></i></button>
        </div>
        <div class="category-dropdown">
          <span class="category-label">Explore by Category:</span>
          <select id="category">
            <option value="all">All Categories</option>
            <option value="history">History of Perfume</option>
            <option value="trends">Fragrance Trends</option>
            <option value="ingredients">Ingredients Spotlight</option>
            <option value="tips">Perfumery Tips</option>
          </select>
        </div>
      </div>
    </section>

    <section class="blog-posts-grid-section">
      <div class="blog-posts-grid">
        <div class="blog-card" v-for="post in blogPosts" :key="post.id">
          <img :src="getImageUrl(post.image)" :alt="post.title" loading="lazy" />
          <div class="card-content">
            <h3>{{ post.title }}</h3>
            <p>{{ post.description }}</p>
            <button class="read-more-btn">Read More</button>
          </div>
        </div>
      </div>
    </section>

    <section class="load-more-section">
      <button class="load-more-btn">Load More</button>
    </section>

    <FooterSection />
  </div>
</template>

<script>
import HeaderNav from "@/components/HeaderNav.vue";
import FooterSection from "@/components/FooterSection.vue";

export default {
  name: "BlogsPage",
  components: {
    HeaderNav,
    FooterSection,
  },
  data() {
    return {
      blogPosts: [
        {
          id: 1,
          image: "Aline.png",
          title: "Finding Your Signature Scent: A Guide to Personalized Perfumery",
          description:
            "Embark on a journey to discover the fragrance that truly represents you. Our guide helps you navigate through notes...",
        },
        {
          id: 2,
          image: "cometic_perfume.png",
          title:
            "The Art of Curating a Luxury Perfume Collection: Essential Tips for Connoisseurs",
          description:
            "Building a distinguished perfume collection is an art form. Learn how to select, store, and display your treasured fragrances...",
        },
        {
          id: 3,
          image: "dartistana1.png",
          title: "Decoding Fragrance Notes: Unveiling the Secrets Behind Every Scent",
          description:
            "Understanding the intricate layers of top, middle, and base notes is key to appreciating the complexity of perfumes...",
        },
        {
          id: 4,
          image: "mercedeslaluna.png",
          title:
            "The Soothing Symphony of Lavender Perfumes: Unlocking the Secrets of a Timeless Aroma",
          description:
            "Explore the calming and versatile world of lavender fragrances. From fields to bottles, uncover its timeless appeal...",
        },
        {
          id: 5,
          image: "mirefire.png",
          title: "A Journey Through Time: Unveiling Perfumery's Rich History",
          description:
            "Step back in time to explore the ancient origins and evolution of perfumery, from ancient Egypt to modern masterpieces...",
        },
        {
          id: 6,
          image: "doobedoobedoob_small.png",
          title:
            "The Timeless Elegance of Rose Perfumes: Decoding the Queen of Flowers in Fragrance",
          description:
            "Discover why rose remains the quintessential floral note in perfumery, and how its multifaceted scent captivates...",
        },
      ],
    };
  },
  methods: {
    getImageUrl(imageName) {
      try {
        return require(`@/assets/images/${imageName}`);
      } catch (e) {
        console.error(`Image not found: ${imageName}`);
        return "@/assets/images/placeholder.png"; // Fallback image
      }
    },
  },
  mounted() {
    console.log("BlogPage mounted");
  },
};
</script>

<style scoped>
.blog-wrapper {
  width: 100%;
  min-height: 100vh;
  background: #000;
  color: #fff;
  font-family: "Helvetica Neue", Arial, sans-serif;
  margin-top: 80px;
  overflow-x: hidden;
}

/* Blog Hero Section */
.blog-hero {
  background-color: #000;
  padding: 6rem 0;
  text-align: center;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  margin: 0;
  min-height: 600px;
}

.blog-hero-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 5%;
  gap: 50px;
  position: relative;
  z-index: 2;
}

.blog-hero::before {
  display: none;
}

.blog-hero-content {
  flex: 1;
  text-align: left;
  max-width: 50%;
  opacity: 0;
  animation: fadeInUp 1s ease-out forwards;
}

.blog-hero-content h1 {
  font-size: 3.8rem;
  font-weight: 700;
  letter-spacing: 0.02em;
  margin-bottom: 10px;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
  color: #fff;
}

.blog-hero-content .hero-subtitle {
  font-size: 1.5rem;
  line-height: 1.5;
  color: #ff8c42;
  animation-delay: 0.2s;
  margin-bottom: 20px;
  font-weight: 500;
}

.blog-hero-content .hero-description {
  font-size: 1.1rem;
  line-height: 1.7;
  color: #eee;
  margin-top: 0;
  animation-delay: 0.4s;
  max-width: 600px;
}

.blog-hero-image {
  flex: 1;
  display: flex;
  justify-content: flex-end;
  max-width: 50%;
}

.blog-hero-image img {
  max-width: 100%;
  height: auto;
  border-radius: 10px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.4);
}

/* Search and Categories Section */
.blog-controls-section {
  background-color: #0a0a0a;
  padding: 40px 0;
}

.blog-controls-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 5%;
  gap: 30px;
}

.search-bar {
  display: flex;
  flex-grow: 1;
  max-width: 450px;
  border: 1px solid #333;
  border-radius: 5px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
}

.search-bar input {
  flex-grow: 1;
  padding: 12px 15px;
  border: none;
  background-color: #1a1a1a;
  color: #fff;
  font-size: 1rem;
  outline: none;
}

.search-bar input::placeholder {
  color: #888;
}

.search-bar button {
  background-color: #ff8c42;
  border: none;
  padding: 12px 20px;
  cursor: pointer;
  color: #fff;
  font-size: 1.1rem;
  transition: background-color 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
}

.search-bar button:hover {
  background-color: #e07d38;
}

.category-dropdown {
  display: flex;
  align-items: center;
  gap: 15px;
}

.category-dropdown .category-label {
  font-size: 1rem;
  color: #ccc;
  white-space: nowrap;
}

.category-dropdown select {
  padding: 10px 15px;
  border: 1px solid #333;
  border-radius: 5px;
  background-color: #1a1a1a;
  color: #fff;
  font-size: 1rem;
  outline: none;
  cursor: pointer;
  -webkit-appearance: none;
  -moz-appearance: none;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23ccc'%3E%3Cpath d='M7 10l5 5 5-5z'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 10px center;
  background-size: 18px;
}

.category-dropdown select:focus {
  border-color: #ff8c42;
}

/* Blog Posts Grid */
.blog-posts-grid-section {
  background-color: #0a0a0a;
  padding: 60px 0;
}

.blog-posts-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 30px;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 5%;
}

.blog-card {
  background-color: #1a1a1a;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  display: flex;
  flex-direction: column;
}

.blog-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.5);
}

.blog-card img {
  width: 100%;
  height: 220px; /* Fixed height for consistency */
  object-fit: cover; /* Ensures images fill the space without distortion */
  object-position: center; /* Center the image content */
  display: block;
  border-top-left-radius: 10px; /* Match card border-radius */
  border-top-right-radius: 10px;
  transition: transform 0.3s ease; /* Smooth zoom effect on hover */
}

.blog-card:hover img {
  transform: scale(1.05); /* Slight zoom on hover for visual appeal */
}

.card-content {
  padding: 20px;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
}

.card-content h3 {
  font-size: 1.35rem;
  color: #fff;
  margin-bottom: 10px;
  line-height: 1.3;
}

.card-content p {
  font-size: 0.9rem;
  color: #ccc;
  line-height: 1.6;
  flex-grow: 1;
  margin-bottom: 15px;
}

.read-more-btn {
  background-color: #ff8c42;
  color: #fff;
  border: none;
  padding: 8px 18px;
  border-radius: 5px;
  cursor: pointer;
  font-size: 0.85rem;
  font-weight: bold;
  text-transform: uppercase;
  transition: background-color 0.3s ease;
  align-self: flex-start;
  margin-top: auto;
}

.read-more-btn:hover {
  background-color: #e07d38;
}

/* Load More Section */
.load-more-section {
  text-align: center;
  padding: 40px 10%;
  background-color: #0a0a0a;
}

.load-more-btn {
  background-color: #ff8c42;
  color: #fff;
  border: none;
  padding: 12px 30px;
  border-radius: 5px;
  cursor: pointer;
  font-size: 1.1rem;
  font-weight: bold;
  transition: background-color 0.3s ease;
}

.load-more-btn:hover {
  background-color: #e07d38;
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

/* Responsive Adjustments */
@media (min-width: 1400px) {
  .blog-hero-container,
  .blog-controls-container,
  .blog-posts-grid {
    max-width: 1400px;
    padding: 0 3%;
  }
  .blog-hero-content h1 {
    font-size: 4.5rem;
  }
  .blog-hero-content .hero-subtitle {
    font-size: 1.8rem;
  }
  .blog-hero-content .hero-description {
    font-size: 1.2rem;
  }
  .blog-card img {
    height: 240px; /* Slightly taller images on larger screens */
  }
}

@media (max-width: 1024px) {
  .blog-hero {
    min-height: 500px;
  }
  .blog-hero-container {
    flex-direction: column;
    text-align: center;
    gap: 30px;
  }
  .blog-hero-content {
    max-width: 100%;
    text-align: center;
  }
  .blog-hero-image {
    max-width: 80%;
    justify-content: center;
  }
  .blog-hero-image img {
    max-height: 300px;
    object-fit: contain;
  }
  .blog-hero-content h1 {
    font-size: 3.2rem;
  }
  .blog-hero-content .hero-subtitle {
    font-size: 1.3rem;
  }
  .blog-hero-content .hero-description {
    font-size: 1rem;
  }
  .blog-controls-container {
    padding: 0 5%;
    gap: 20px;
  }
  .search-bar input,
  .category-dropdown select {
    font-size: 0.95rem;
  }
  .search-bar button {
    font-size: 1rem;
  }
  .category-dropdown .category-label {
    font-size: 0.95rem;
  }
  .blog-posts-grid {
    padding: 0 5%;
    gap: 25px;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  }
  .blog-card img {
    height: 200px; /* Adjusted for tablets */
  }
  .card-content h3 {
    font-size: 1.2rem;
  }
  .card-content p {
    font-size: 0.85rem;
  }
}

@media (max-width: 768px) {
  .blog-hero {
    min-height: auto;
    padding: 3rem 0;
  }
  .blog-hero-container {
    flex-direction: column;
    gap: 20px;
  }
  .blog-hero-content {
    max-width: 90%;
  }
  .blog-hero-image {
    max-width: 90%;
  }
  .blog-hero-image img {
    max-height: 250px;
  }
  .blog-hero-content h1 {
    font-size: 2.5rem;
  }
  .blog-hero-content .hero-subtitle {
    font-size: 1.1rem;
  }
  .blog-hero-content .hero-description {
    font-size: 0.9rem;
  }
  .blog-controls-container {
    flex-direction: column;
    padding: 30px 5%;
    gap: 15px;
  }
  .search-bar {
    max-width: 100%;
  }
  .category-dropdown {
    width: 100%;
    justify-content: center;
  }
  .blog-posts-grid {
    grid-template-columns: 1fr;
    padding: 0 5%;
    max-width: 400px;
  }
  .blog-card img {
    height: 180px; /* Adjusted for mobile */
  }
  .card-content h3 {
    font-size: 1.1rem;
  }
  .card-content p {
    font-size: 0.8rem;
  }
  .read-more-btn {
    padding: 10px 20px;
    font-size: 0.85rem;
  }
}

@media (max-width: 480px) {
  .blog-hero {
    padding: 2rem 0;
  }
  .blog-hero-content h1 {
    font-size: 2rem;
  }
  .blog-hero-content .hero-subtitle {
    font-size: 0.95rem;
  }
  .blog-hero-content .hero-description {
    font-size: 0.8rem;
  }
  .blog-hero-image img {
    max-height: 200px;
  }
  .blog-controls-container {
    padding: 20px 4%;
  }
  .search-bar input {
    padding: 10px 12px;
    font-size: 0.85rem;
  }
  .search-bar button {
    padding: 10px 15px;
    font-size: 0.9rem;
  }
  .category-dropdown label,
  .category-dropdown select {
    font-size: 0.85rem;
  }
  .blog-posts-grid {
    padding: 0 4%;
    gap: 15px;
  }
  .blog-card img {
    height: 160px; /* Adjusted for small screens */
  }
  .card-content h3 {
    font-size: 1rem;
  }
  .card-content p {
    font-size: 0.75rem;
  }
  .read-more-btn,
  .load-more-btn {
    padding: 7px 12px;
    font-size: 0.75rem;
  }
}
</style>
