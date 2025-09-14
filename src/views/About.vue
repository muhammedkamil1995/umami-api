<template>
  <div class="about-us-wrapper">
    <HeaderNav />

    <section class="about-hero">
      <div class="about-hero-content">
        <h1>About Us</h1>
        <p>
          At Umami, we believe that perfumes are more than just scents; they are
          expressions of individuality, artistry, and heritage. We are passionate about
          crafting unique and memorable fragrances that become a part of your story,
          enhancing your presence and leaving a lasting impression.
        </p>
      </div>
    </section>

    <section class="our-story">
      <div class="story-content">
        <h2>Our Story</h2>
        <p>
          Umami Perfumes was founded by a group of perfume enthusiasts with a shared desire to
          create a brand that truly embodies the essence of local craftsmanship and global luxury.
          Our journey began with extensive research into the world of perfumery, exploring
          ancient traditions and modern innovations. Each fragrance is a tribute to the art
          of scent, carefully composed to evoke emotions and memories. We are dedicated to
          bringing you a collection that reflects sophistication, authenticity, and a touch of
          the extraordinary.
        </p>
      </div>
      <div class="story-image">
        <img src="@/assets/images/huang.png" alt="Perfume bottles display" />
      </div>
    </section>

    <section class="what-makes-us-unique">
      <h2>What Makes Us Unique</h2>
      <div class="unique-grid">
        <div class="unique-item">
          <h3>Locally Inspired</h3>
          <p>
            Our fragrances are thoughtfully crafted to capture the rich heritage and
            diverse beauty of our local culture. Each scent tells a story, blending
            traditional elements with modern elegance, ensuring a unique and authentic
            experience that connects you to the heart of our community.
          </p>
        </div>
        <div class="unique-item">
          <h3>High-Quality Ingredients</h3>
          <p>
            We source only the finest, sustainably-harvested ingredients from around
            the world. Our commitment to quality ensures that every bottle contains
            the purest essences, providing a luxurious and long-lasting aroma that
            stands apart from the rest.
          </p>
        </div>
        <div class="unique-item">
          <h3>Personalized Service</h3>
          <p>
            We pride ourselves on offering the most personalized perfume experience.
            Our team is dedicated to helping you find your signature scent, providing
            expert advice and tailored recommendations. From consultation to creation,
            we guide you every step of the way.
          </p>
        </div>
      </div>
      <p class="unique-tagline">
        Join us as we explore the captivating world of scents and discover the enchanting aromas that
        connect the essence of local culture and global artistry. Immerse yourself in the beauty of our
        shared journey, where every note tells a unique story.
      </p>
      <p class="unique-closing">Thank you for being part of our journey.</p>
      <p class="unique-signoff">With fragrant regards,</p>
      <p class="unique-brand">Umami Team</p>
    </section>

    <FooterSection />
  </div>
</template>

<script>
import HeaderNav from '@/components/HeaderNav.vue';
import FooterSection from '@/components/FooterSection.vue';

export default {
  name: 'AboutUsPage',
  components: {
    HeaderNav,
    FooterSection,
  },
};
</script>

<style scoped>
.about-us-wrapper {
  width: 100%;
  min-height: 100vh;
  background: #000;
  color: #fff;
  font-family: 'Helvetica Neue', Arial, sans-serif;
}

/* About Us Hero Section */
.about-hero {
  padding: 120px 10%;
  text-align: center;
  background: url('@/assets/images/about.png') no-repeat center center / cover;
  min-height: 500px;
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

.about-hero::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.7); /* Dark overlay */
  z-index: 1;
}

.about-hero-content {
  position: relative;
  z-index: 2;
  max-width: 800px;
  opacity: 0;
  animation: fadeInUp 1s ease-out forwards;
}

.about-hero-content h1 {
  font-size: 3.8rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  margin-bottom: 20px;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
}

.about-hero-content p {
  font-size: 1.25rem;
  line-height: 1.8;
  color: #eee;
  animation-delay: 0.3s;
}

/* Our Story Section */
.our-story {
  padding: 80px 10%;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  background-color: #0a0a0a;
}

.story-content {
  max-width: 800px;
  margin-bottom: 40px;
}

.story-content h2 {
  font-size: 3.2rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  color: #ff8c42; /* Orange color */
  margin-bottom: 30px;
  opacity: 0;
  animation: fadeInUp 1s ease-out forwards;
}

.story-content p {
  font-size: 1.25rem;
  line-height: 1.8;
  color: #eee;
  opacity: 0;
  animation: fadeInUp 1s ease-out forwards;
  animation-delay: 0.3s;
}

.story-image {
  width: 100%;
  max-width: 1000px;
  margin-top: 40px;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.4);
}

.story-image img {
  width: 100%;
  height: auto;
  display: block;
  object-fit: cover;
}

/* What Makes Us Unique Section */
.what-makes-us-unique {
  padding: 100px 10%;
  text-align: center;
  background-color: #000;
}

.what-makes-us-unique h2 {
  font-size: 3.2rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  margin-bottom: 60px;
  color: #fff;
  opacity: 0;
  animation: fadeInUp 1s ease-out forwards;
}

.unique-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 40px;
  margin-bottom: 60px;
}

.unique-item {
  background: #1a1a1a;
  padding: 30px;
  border-radius: 10px;
  text-align: center;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  opacity: 0;
  animation: fadeInUp 1s ease-out forwards;
}

.unique-item:nth-child(1) { animation-delay: 0.2s; }
.unique-item:nth-child(2) { animation-delay: 0.4s; }
.unique-item:nth-child(3) { animation-delay: 0.6s; }


.unique-item:hover {
  transform: translateY(-10px);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.5);
}

.unique-item h3 {
  font-size: 1.8rem;
  color: #ff8c42; /* Orange color */
  margin-bottom: 15px;
}

.unique-item p {
  font-size: 1.1rem;
  line-height: 1.7;
  color: #ccc;
}

.unique-tagline {
  font-size: 1.3rem;
  line-height: 1.8;
  max-width: 900px;
  margin: 0 auto 30px;
  color: #eee;
  opacity: 0;
  animation: fadeInUp 1s ease-out forwards;
  animation-delay: 0.8s;
}

.unique-closing,
.unique-signoff,
.unique-brand {
  font-size: 1.1rem;
  color: #ccc;
  margin-bottom: 5px;
  opacity: 0;
  animation: fadeInUp 1s ease-out forwards;
}

.unique-closing { animation-delay: 1s; }
.unique-signoff { animation-delay: 1.1s; }
.unique-brand { animation-delay: 1.2s; }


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
@media (max-width: 1024px) {
  .about-hero-content h1,
  .story-content h2,
  .what-makes-us-unique h2 {
    font-size: 2.8rem;
  }
  .about-hero-content p,
  .story-content p {
    font-size: 1.15rem;
  }
  .unique-grid {
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  }
  .unique-item h3 {
    font-size: 1.6rem;
  }
  .unique-item p {
    font-size: 1rem;
  }
  .unique-tagline {
    font-size: 1.2rem;
  }
}

@media (max-width: 768px) {
  .about-hero,
  .our-story,
  .what-makes-us-unique {
    padding: 60px 5%;
  }
  .about-hero-content h1,
  .story-content h2,
  .what-makes-us-unique h2 {
    font-size: 2.2rem;
  }
  .about-hero-content p,
  .story-content p {
    font-size: 1.05rem;
  }
  .story-image {
    margin-top: 30px;
  }
  .unique-grid {
    grid-template-columns: 1fr;
    gap: 30px;
  }
  .unique-item h3 {
    font-size: 1.4rem;
  }
  .unique-item p {
    font-size: 0.95rem;
  }
  .unique-tagline {
    font-size: 1.1rem;
  }
}

@media (max-width: 480px) {
  .about-hero-content h1,
  .story-content h2,
  .what-makes-us-unique h2 {
    font-size: 1.8rem;
  }
  .about-hero-content p,
  .story-content p,
  .unique-tagline,
  .unique-closing,
  .unique-signoff,
  .unique-brand {
    font-size: 0.9rem;
  }
  .unique-item h3 {
    font-size: 1.2rem;
  }
  .unique-item p {
    font-size: 0.85rem;
  }
  .about-hero {
    min-height: 400px;
  }
}
</style>