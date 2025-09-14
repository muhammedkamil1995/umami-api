<template>
  <div class="shop-wrapper">
    <HeaderNav />

    <!-- Hero -->
    <section class="shop-hero">
      <div class="shop-hero-content">
        <h1>Welcome to Umami Perfumes</h1>
        <p>Where scent meets soul. Visit us to experience luxury fragrances like never before.</p>
      </div>
    </section>

    <!-- Why Shop With Us -->
    <section class="shop-benefits">
      <h2>Why Shop With Us</h2>
      <div class="benefit-grid">
        <div class="benefit-card">
          <h3>Premium Quality</h3>
          <p>Crafted with the finest ingredients sourced globally to ensure unmatched luxury.</p>
        </div>
        <div class="benefit-card">
          <h3>Personalized Experience</h3>
          <p>Our fragrance specialists help you find your signature scent in-store.</p>
        </div>
        <div class="benefit-card">
          <h3>Authentic & Long-lasting</h3>
          <p>Every bottle is designed to last — in scent, elegance, and memory.</p>
        </div>
      </div>
    </section>

    <!-- Testimonials -->
    <section class="testimonials">
      <h2>What Our Customers Say</h2>
      <div class="testimonial-grid">
        <div class="testimonial-card">
          <p>"Umami perfumes are simply divine! The 'Golden Legacy' is my absolute favorite."</p>
          <h4>- Sarah M.</h4>
        </div>
        <div class="testimonial-card">
          <p>"Exceptional quality and unique scents. Every fragrance tells a story."</p>
          <h4>- John D.</h4>
        </div>
        <div class="testimonial-card">
          <p>"I always receive compliments when I wear Umami. They’re truly captivating."</p>
          <h4>- Emily R.</h4>
        </div>
      </div>
    </section>

    <!-- Contact & Location -->
    <section class="store-location">
      <h2>Visit Our Flagship Store</h2>
      <p>Come and immerse yourself in our world of captivating aromas. Let your senses guide you.</p>

      <div class="contact-grid">
        <div class="contact-details">
          <h3>Store Info</h3>
          <p><strong>Address:</strong> 12 Oshodi Street, Lagos Island, Nigeria</p>
          <p><strong>Phone:</strong> +234 907 360 6049</p>
          <p><strong>Email:</strong> contact@umamiperfumes.com</p>
          <p><strong>Hours:</strong> Mon - Sat: 9am - 8pm</p>
        </div>
        <div id="map" class="google-map"></div>
      </div>
    </section>

    <FooterSection />
  </div>
</template>

<script>
/* global google */

import HeaderNav from '@/components/HeaderNav.vue';
import FooterSection from '@/components/FooterSection.vue';

export default {
  name: 'ShopPage',
  components: {
    HeaderNav,
    FooterSection,
  },
  data() {
    return {
      mapLoaded: false,
      mapCenter: { lat: 6.5244, lng: 3.3792 },
      mapMarker: { lat: 6.5244, lng: 3.3792 },
    };
  },
  methods: {
    loadGoogleMapsScript() {
      if (this.mapLoaded) return;

      const script = document.createElement('script');
      script.src = `https://www.google.com/maps/embed?pb=!1m16!1m12!1m3!1d24317.81153000722!2d72.81890115031484!3d21.16083766263981!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!2m1!1smap!5e0!3m2!1sen!2sin!4v1657616658476!5m2!1sen!2sin`;
      script.async = true;
      script.defer = true;
      window.initMap = this.initMap;
      document.head.appendChild(script);
    },
    initMap() {
      this.mapLoaded = true;
      const map = new google.maps.Map(document.getElementById('map'), {
        zoom: 14,
        center: this.mapCenter,
        disableDefaultUI: true,
      });

      new google.maps.Marker({
        position: this.mapMarker,
        map,
        title: 'Umami Perfumes Store',
      });
    },
  },
  mounted() {
    this.loadGoogleMapsScript();
  },
};
</script>

<style scoped>
.shop-wrapper {
  background: #000;
  color: #fff;
  font-family: 'Segoe UI', sans-serif;
}

/* Hero Section */
.shop-hero {
  padding: 120px 10%;
  min-height: 80vh; /* ensures it fills the screen */
  background: linear-gradient(rgba(0, 0, 0, 0.75), rgba(0, 0, 0, 0.75)),
    url('@/assets/images/pexels.png') center/cover no-repeat;
  text-align: center;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}


.shop-hero-content {
  z-index: 1;
  text-align: center;
}

.shop-hero-content h1 {
  font-size: 3.5rem;
  margin-bottom: 20px;
  color: #fff;
  text-shadow: 1px 1px 5px rgba(0, 0, 0, 0.8);
}

.shop-hero-content p {
  font-size: 1.3rem;
  color: #ccc;
  max-width: 700px;
  margin: 0 auto;
  text-shadow: 1px 1px 3px rgba(0, 0, 0, 0.6);
}

/* Benefits Section */
.shop-benefits {
  background: #111;
  padding: 80px 10%;
  text-align: center;
}

.shop-benefits h2 {
  font-size: 2.8rem;
  margin-bottom: 60px;
}

.benefit-grid {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 40px;
}

.benefit-card {
  background: #1a1a1a;
  padding: 30px;
  border-radius: 12px;
  max-width: 300px;
  box-shadow: 0 4px 10px rgba(0,0,0,0.3);
}

.benefit-card h3 {
  color: #ff8c42;
  margin-bottom: 15px;
  font-size: 1.4rem;
}

.benefit-card p {
  color: #ccc;
  font-size: 1.1rem;
  line-height: 1.6;
}

/* Testimonials */
.testimonials {
  padding: 80px 10%;
  background: #0a0a0a;
  text-align: center;
}

.testimonials h2 {
  font-size: 2.8rem;
  margin-bottom: 50px;
}

.testimonial-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 30px;
}

.testimonial-card {
  background: #1a1a1a;
  padding: 30px;
  border-radius: 12px;
  box-shadow: 0 6px 15px rgba(0, 0, 0, 0.4);
  font-style: italic;
  transition: transform 0.3s ease;
}

.testimonial-card:hover {
  transform: translateY(-5px);
}

.testimonial-card p {
  color: #ddd;
  margin-bottom: 20px;
}

.testimonial-card h4 {
  color: #ff8c42;
  font-size: 1.2rem;
}

/* Contact + Map Section */
.store-location {
  padding: 100px 10%;
  background: #000;
  text-align: center;
}

.store-location h2 {
  font-size: 2.8rem;
  margin-bottom: 20px;
}

.store-location p {
  color: #ccc;
  max-width: 700px;
  margin: 0 auto 60px;
  font-size: 1.2rem;
}

.contact-grid {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 50px;
  align-items: flex-start;
}

.contact-details {
  max-width: 350px;
  text-align: left;
  color: #ccc;
  font-size: 1rem;
  line-height: 1.6;
}

.google-map {
  width: 100%;
  max-width: 500px;
  height: 400px;
  border-radius: 15px;
  background: #1a1a1a;
  box-shadow: 0 8px 20px rgba(0,0,0,0.6);
}

/* Responsive */
@media (max-width: 768px) {
  .shop-hero-content h1 {
    font-size: 2.5rem;
  }
  .benefit-grid {
    flex-direction: column;
  }
  .contact-grid {
    flex-direction: column;
    align-items: center;
  }
}
</style>
