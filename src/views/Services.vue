<!-- src/views/OurServicesPage.vue -->
<template>
  <div class="services-wrapper">
    <HeaderNav />

    <!-- Hero Section -->
    <section class="services-hero">
      <div class="services-hero-content">
        <h1>Our Services</h1>
        <p>
          At Umami, we offer a range of bespoke services designed to elevate your
          fragrance experience. From personalized consultations to unique event
          offerings, we are dedicated to bringing the art of perfumery to you.
        </p>
      </div>
    </section>

    <!-- Services List Section -->
    <section class="services-list">
      <!-- Item 01: Text left, Image right -->
      <div class="service-item">
        <div class="service-number">01.</div>
        <div class="service-body content-left-image-right">
          <div class="service-content">
            <h3>Personal Fragrance Consultation</h3>
            <p>
              Discover your signature scent with our expert guidance. Our personalized
              consultations help you explore a curated selection of fragrances that match
              your unique style and preferences, ensuring you find the perfect match.
            </p>
          </div>
          <div class="service-image">
            <img src="@/assets/images/women.png" alt="Woman applying makeup" loading="lazy" />
          </div>
        </div>
      </div>

      <!-- Item 02: Image left, Text right -->
      <div class="service-item">
        <div class="service-number">02.</div>
        <div class="service-body image-left-content-right">
          <div class="service-image">
            <img src="@/assets/images/holding.png" alt="Person holding a perfume bottle" loading="lazy" />
          </div>
          <div class="service-content">
            <h3>Custom Fragrance Creation</h3>
            <p>
              Unleash your creativity and design your own unique perfume. Work with our
              master perfumers to blend exquisite notes and create a one-of-a-kind scent
              that tells your personal story.
            </p>
          </div>
        </div>
      </div>

      <!-- Item 03: Text left, Image right -->
      <div class="service-item">
        <div class="service-number">03.</div>
        <div class="service-body content-left-image-right">
          <div class="service-content">
            <h3>Scented Gift Selection</h3>
            <p>
              Make every gift unforgettable. Our team assists you in selecting the ideal
              fragrances and gift sets for any occasion, ensuring your loved ones receive a
              truly special and memorable present.
            </p>
          </div>
          <div class="service-image">
            <img src="@/assets/images/love-blossoms.png" alt="Gift box with flowers" loading="lazy" />
          </div>
        </div>
      </div>

      <!-- Item 04: Image left, Text right -->
      <div class="service-item">
        <div class="service-number">04.</div>
        <div class="service-body image-left-content-right">
          <div class="service-image">
            <img src="@/assets/images/cerenzen.png" alt="Perfume workshop" loading="lazy" />
          </div>
          <div class="service-content">
            <h3>Fragrance Events and Workshops</h3>
            <p>
              Immerse yourself in the world of perfumery through our exclusive events and
              workshops. Learn about scent families, blending techniques, and the history
              of fragrance in an interactive and engaging environment.
            </p>
          </div>
        </div>
      </div>

      <!-- Item 05: Text left, Image right -->
      <div class="service-item">
        <div class="service-number">05.</div>
        <div class="service-body content-left-image-right">
          <div class="service-content">
            <h3>Corporate Gifting Solutions</h3>
            <p>
              Elevate your corporate gifting with luxurious and personalized fragrances.
              Impress clients and reward employees with bespoke perfume gifts that reflect
              your brand's sophistication and appreciation.
            </p>
          </div>
          <div class="service-image">
            <img src="@/assets/images/young.png" alt="People at a business meeting" loading="lazy" />
          </div>
        </div>
      </div>

      <!-- Item 06: Image left, Text right -->
      <div class="service-item">
        <div class="service-number">06.</div>
        <div class="service-body image-left-content-right">
          <div class="service-image">
            <img src="@/assets/images/smiling.png" alt="Woman smiling while holding a phone" loading="lazy" />
          </div>
          <div class="service-content">
            <h3>Online Shopping Convenience</h3>
            <p>
              Enjoy a seamless shopping experience from the comfort of your home. Browse
              our extensive collection, read detailed descriptions, and have your favorite
              fragrances delivered right to your doorstep with ease.
            </p>
          </div>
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
  name: 'OurServicesPage',
  components: {
    HeaderNav,
    FooterSection,
  },
  mounted() {
    // Debug: Log to confirm component rendering and layout classes
    console.log('OurServicesPage mounted');
    const items = document.querySelectorAll('.service-item');
    items.forEach((item, index) => {
      const body = item.querySelector('.service-body');
      console.log(`Item ${index + 1}: ${body.className}, Flex Direction: ${window.getComputedStyle(body).flexDirection}`);
    });
  },
};
</script>

<style scoped>
.services-wrapper {
  width: 100%;
  min-height: 100vh;
  background: #000;
  color: #fff;
  font-family: 'Helvetica Neue', Arial, sans-serif;
  margin-top: 80px; /* Account for fixed HeaderNav */
}

/* Services Hero Section */
.services-hero {
  padding: 6rem 0;
  text-align: center;
  background: url('@/assets/images/background.png') no-repeat center / cover;
  min-height: 80vh;
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 100vw;
  margin: 0;
}

.services-hero::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.7);
  z-index: 1;
}

.services-hero-content {
  position: relative;
  z-index: 2;
  max-width: 800px;
  padding: 0 8vw;
  opacity: 0;
  animation: fadeInUp 1s ease-out forwards;
}

.services-hero-content h1 {
  font-size: 3.8rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  margin-bottom: 20px;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
}

.services-hero-content p {
  font-size: 1.25rem;
  line-height: 1.8;
  color: #eee;
  animation-delay: 0.3s;
}

/* Services List Section */
.services-list {
  padding: 80px 10%;
  background-color: #0a0a0a;
  display: flex;
  flex-direction: column;
  gap: 60px;
}

.service-item {
  display: flex;
  align-items: center;
  gap: 50px;
  opacity: 0;
  animation: fadeInUp 1s ease-out forwards;
}

.service-item:nth-child(1) { animation-delay: 0.2s; }
.service-item:nth-child(2) { animation-delay: 0.4s; }
.service-item:nth-child(3) { animation-delay: 0.6s; }
.service-item:nth-child(4) { animation-delay: 0.8s; }
.service-item:nth-child(5) { animation-delay: 1.0s; }
.service-item:nth-child(6) { animation-delay: 1.2s; }

.service-number {
  font-size: 3.5rem;
  font-weight: 700;
  color: #ff8c42;
  flex-shrink: 0;
  width: 80px;
  text-align: center;
  /* Debug: Add border to visualize number position */
  border: 1px solid transparent;
}

.service-body {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 50px;
  /* Debug: Add border to visualize layout */
  border: 1px solid transparent;
}

.service-body.content-left-image-right {
  flex-direction: row !important; /* Text left, image right */
}

.service-body.image-left-content-right {
  flex-direction: row-reverse !important; /* Image left, text right */
}

.service-content {
  flex: 1;
  max-width: 50%;
}

.service-body.content-left-image-right .service-content {
  text-align: left;
}

.service-body.image-left-content-right .service-content {
  text-align: right;
}

.service-content h3 {
  font-size: 2.2rem;
  color: #fff;
  margin-bottom: 15px;
  line-height: 1.3;
}

.service-content p {
  font-size: 1.1rem;
  line-height: 1.7;
  color: #ccc;
}

.service-image {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
  transition: transform 0.3s ease;
  /* Debug: Add border to visualize image position */
  border: 1px solid transparent;
}

.service-image:hover {
  transform: translateY(-5px);
}

.service-image img {
  width: 100%;
  height: 350px;
  object-fit: cover;
  display: block;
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
@media (min-width: 2560px) {
  .services-hero {
    padding: 8rem 0;
    min-height: 90vh;
  }
  .services-hero-content h1 {
    font-size: 4.5rem;
  }
  .services-hero-content p {
    font-size: 1.5rem;
    max-width: 1000px;
  }
  .services-list {
    padding: 100px 12%;
    gap: 80px;
  }
  .service-number {
    font-size: 4rem;
    width: 100px;
  }
  .service-content h3 {
    font-size: 2.8rem;
  }
  .service-content p {
    font-size: 1.3rem;
  }
  .service-image img {
    height: 400px;
  }
}

@media (max-width: 1200px) {
  .service-content {
    max-width: 55%;
  }
  .service-image img {
    height: 300px;
  }
}

@media (max-width: 1024px) {
  .services-hero-content h1 {
    font-size: 3.2rem;
  }
  .services-hero-content p {
    font-size: 1.15rem;
  }
  .services-list {
    padding: 60px 8%;
    gap: 50px;
  }
  .service-number {
    font-size: 3rem;
    width: 70px;
  }
  .service-content h3 {
    font-size: 1.8rem;
  }
  .service-content p {
    font-size: 1rem;
  }
  .service-image img {
    height: 280px;
  }
}

@media (max-width: 768px) {
  .services-hero {
    padding: 4rem 0;
    min-height: 60vh;
  }
  .services-hero-content h1 {
    font-size: 2.8rem;
  }
  .services-hero-content p {
    font-size: 1rem;
  }
  .services-list {
    padding: 50px 5%;
  }
  .service-item {
    flex-direction: column;
    text-align: center;
    gap: 30px;
  }
  .service-body {
    flex-direction: column !important;
    gap: 20px;
    width: 100%;
    max-width: 500px;
  }
  .service-content {
    max-width: 100%;
    text-align: center !important;
  }
  .service-content h3 {
    font-size: 1.6rem;
  }
  .service-content p {
    font-size: 0.95rem;
  }
  .service-image {
    width: 100%;
    max-width: 500px;
  }
  .service-image img {
    height: 250px;
  }
}

@media (max-width: 480px) {
  .services-hero {
    padding: 3rem 0;
    min-height: 50vh;
  }
  .services-hero-content h1 {
    font-size: 2.2rem;
  }
  .services-hero-content p {
    font-size: 0.9rem;
  }
  .service-number {
    font-size: 2.5rem;
    width: 60px;
  }
  .service-content h3 {
    font-size: 1.4rem;
  }
  .service-content p {
    font-size: 0.85rem;
  }
  .service-image img {
    height: 200px;
  }
}
</style>