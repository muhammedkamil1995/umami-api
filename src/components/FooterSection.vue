<template>
  <footer class="footer">
    <div class="footer-content">
      <div class="footer-column brand-column">
        <img src="@/assets/logo.svg" alt="Umami Logo" class="footer-logo" />
        <h3>Umami Perfumes</h3>
        <p>Unveil your elegance. Join our newsletter for the latest drops and offers.</p>
        <form class="newsletter">
          <input type="email" placeholder="Your email" />
          <button type="submit">Subscribe</button>
        </form>
        <div class="social-icons">
          <a href="#"><i class="fab fa-facebook-f"></i></a>
          <a href="#"><i class="fab fa-twitter"></i></a>
          <a href="#"><i class="fab fa-instagram"></i></a>
          <a href="#"><i class="fab fa-tiktok"></i></a>
        </div>
      </div>

      <div class="footer-column">
        <h4>Customer Care</h4>
        <ul>
          <li><a href="#">Help Center</a></li>
          <li><a href="#">Returns</a></li>
          <li><a href="#">Track Order</a></li>
          <li><a href="#">Support</a></li>
        </ul>
      </div>

      <div class="footer-column">
        <h4>Company</h4>
        <ul>
          <li><a href="#">About Us</a></li>
          <li><a href="#">Our Story</a></li>
          <li><a href="#">Careers</a></li>
          <li><a href="#">Affiliate</a></li>
        </ul>
      </div>

      <div class="footer-column">
        <h4>Explore</h4>
        <ul>
          <li><a href="#">Shop</a></li>
          <li><a href="#">Blog</a></li>
          <li><a href="#">Gift Cards</a></li>
          <li><a href="#">Offers</a></li>
        </ul>
      </div>
    </div>

    <div class="footer-bottom">
      <p>© 2025 Umami. Crafted with passion. All rights reserved.</p>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background: linear-gradient(to right, #1c1c1e, #121212);
  color: #f1f1f1;
  padding: 60px 10% 40px;
  font-family: 'Segoe UI', sans-serif;
}

.footer-content {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 40px;
}

.footer-column {
  flex: 1 1 200px;
  min-width: 200px;
}

.brand-column {
  flex: 1 1 300px;
}

.footer-logo {
  width: 60px;
  height: 60px;
  margin-bottom: 15px;
}

h3 {
  color: #ff8c42;
  font-size: 1.8rem;
  margin-bottom: 10px;
}

h4 {
  font-size: 1.2rem;
  margin-bottom: 15px;
  color: #ffffff;
}

ul {
  list-style: none;
  padding: 0;
}

li {
  margin-bottom: 10px;
}

a {
  color: #ccc;
  text-decoration: none;
  transition: 0.3s;
}

a:hover {
  color: #ff8c42;
}

.newsletter {
  display: flex;
  margin: 20px 0;
  max-width: 300px;
}

.newsletter input {
  flex: 1;
  padding: 10px;
  border: none;
  border-top-left-radius: 5px;
  border-bottom-left-radius: 5px;
  background: #2b2b2e;
  color: white;
}

.newsletter button {
  padding: 10px 20px;
  border: none;
  background: #ff8c42;
  color: white;
  font-weight: bold;
  border-top-right-radius: 5px;
  border-bottom-right-radius: 5px;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.newsletter button:hover {
  background-color: #e07b3a;
}

.social-icons {
  margin-top: 15px;
}

.social-icons a {
  color: #ccc;
  margin-right: 15px;
  font-size: 1.2rem;
  transition: color 0.3s;
}

.social-icons a:hover {
  color: #ff8c42;
}

.footer-bottom {
  text-align: center;
  border-top: 1px solid #333;
  margin-top: 40px;
  padding-top: 20px;
  font-size: 0.9rem;
  color: #aaa;
}
</style>
