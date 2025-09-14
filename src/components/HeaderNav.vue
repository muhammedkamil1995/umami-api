<!-- src/components/HeaderNav.vue -->
<template>
  <header class="navbar">
    <div class="navbar-left">
      <router-link to="/" aria-label="Umami Home">
        <img src="@/assets/logo.svg" alt="Umami Logo" class="logo" />
      </router-link>
      <router-link to="/" class="brand-link" aria-label="Umami Home">
        <h1 class="brand-name">Umami</h1>
      </router-link>
    </div>

    <button
      class="menu-toggle"
      @click="toggleMenu"
      v-if="isMobile"
      aria-label="Toggle navigation menu"
      :aria-expanded="menuOpen"
    >
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          v-if="!menuOpen"
          d="M3 12H21M3 6H21M3 18H21"
          stroke="#fff"
          stroke-width="2"
          stroke-linecap="round"
        />
        <path
          v-else
          d="M3 3L21 21M3 21L21 3"
          stroke="#fff"
          stroke-width="2"
          stroke-linecap="round"
        />
      </svg>
    </button>

    <nav class="navbar-center" :class="{ 'mobile-open': menuOpen }">
      <ul class="nav-links">
        <li><router-link to="/" @click="closeMenu">Home</router-link></li>
        <li><router-link to="/shop" @click="closeMenu">Shop</router-link></li>
        <li><router-link to="/product" @click="closeMenu">Products</router-link></li>
        <li><router-link to="/about" @click="closeMenu">About Us</router-link></li>
        <li><router-link to="/services" @click="closeMenu">Services</router-link></li>
        <li><router-link to="/blogs" @click="closeMenu">Blog</router-link></li>
      </ul>
    </nav>

    <div class="navbar-right">
      <!-- Search box -->
      <div class="search-box">
        <input
          type="text"
          placeholder="Search..."
          v-model="searchQuery"
          @input="handleSearch"
          aria-label="Search products"
        />
        <button class="search-icon" aria-label="Submit search">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M11 19C15.4183 19 19 15.4183 19 11C19 6.58172 15.4183 3 11 3C6.58172 3 3 6.58172 3 11C3 15.4183 6.58172 19 11 19Z"
              stroke="#CCCCCC"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M21 21L16.65 16.65"
              stroke="#CCCCCC"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </button>
      </div>

      <!-- User account -->
      <div class="user-actions">
        <router-link to="/login" class="login-link" @click="closeMenu">Login</router-link>
        <span class="divider">/</span>
        <router-link to="/register" class="register-link" @click="closeMenu"
          >Register</router-link
        >
        <button class="user-icon" aria-label="User account">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M20 21V19C20 17.9391 19.5786 16.9217 18.8284 16.1716C18.0783 15.4214 17.0609 15 16 15H8C6.93913 15 5.92172 15.4214 5.17157 16.1716C4.42143 16.9217 4 17.9391 4 19V21"
              stroke="#CCCCCC"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M12 11C14.2091 11 16 9.20914 16 7C16 4.79086 14.2091 3 12 3C9.79086 3 8 4.79086 8 7C8 9.20914 9.79086 11 12 11Z"
              stroke="#CCCCCC"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </button>
      </div>

      <!-- Wishlist and cart -->
      <button class="icon-button wishlist" aria-label="Wishlist">
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M20.84 4.61C20.3292 4.099 19.7228 3.69365 19.0554 3.41708C18.3879 3.14052 17.6725 2.99817 16.95 2.99817C16.2275 2.99817 15.5121 3.14052 14.8446 3.41708C14.1772 3.69365 13.5708 4.099 13.06 4.61L12 5.67L10.94 4.61C9.9083 3.57831 8.50903 2.99871 7.05 2.99871C5.59096 2.99871 4.19169 3.57831 3.16 4.61C2.1283 5.64169 1.54871 7.04097 1.54871 8.5C1.54871 9.95903 2.1283 11.3583 3.16 12.39L4.22 13.45L12 21.23L19.78 13.45L20.84 12.39C21.351 11.8792 21.7563 11.2728 22.0329 10.6054C22.3095 9.93789 22.4518 9.22249 22.4518 8.5C22.4518 7.77751 22.3095 7.06211 22.0329 6.39465C21.7563 5.72719 21.351 5.12075 20.84 4.61V4.61Z"
            stroke="#CCCCCC"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
        <span class="badge">3</span>
      </button>

      <button class="icon-button cart" aria-label="Cart">
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M9 22C9.55228 22 10 21.5523 10 21C10 20.4477 9.55228 20 9 20C8.44772 20 8 20.4477 8 21C8 21.5523 8.44772 22 9 22Z"
            stroke="#CCCCCC"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M20 22C20.5523 22 21 21.5523 21 21C21 20.4477 20.5523 20 20 20C19.4477 20 19 21.5527 19 21C19 21.5523 19.4477 22 20 22Z"
            stroke="#CCCCCC"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M1 1H5L7.68 14.39C7.77144 14.8504 8.02191 15.264 8.38755 15.5583C8.75318 15.8526 9.2107 16.009 9.68 16H19.4C19.8693 16.009 20.3268 15.8526 20.6925 15.5583C21.0581 15.264 21.3086 14.8504 21.4 14.39L23 6H6"
            stroke="#CCCCCC"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
        <span class="badge">5</span>
      </button>
    </div>
  </header>
</template>

<script>
export default {
  data() {
    return {
      searchQuery: "",
      menuOpen: false,
      isMobile: window.innerWidth <= 767,
    };
  },
  methods: {
    toggleMenu() {
      this.menuOpen = !this.menuOpen;
    },
    closeMenu() {
      if (this.isMobile) {
        this.menuOpen = false;
      }
    },
    handleSearch() {
      console.log("Search query:", this.searchQuery);
      // Implement search logic (e.g., API call, route to search page)
    },
    handleResize() {
      this.isMobile = window.innerWidth <= 767;
      if (!this.isMobile) {
        this.menuOpen = false;
      }
    },
  },
  mounted() {
    window.addEventListener("resize", this.handleResize);
  },
  beforeUnmount() {
    window.removeEventListener("resize", this.handleResize);
  },
};
</script>

<style scoped>
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 1000;
  background: #0a0a0a;
  color: white;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem 8vw;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}

.navbar-left {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.logo {
  width: 2.5rem;
  height: 2.5rem;
  transition: transform 0.3s ease;
}

.navbar-left router-link:hover .logo {
  transform: scale(1.1);
}

.brand-link {
  text-decoration: none;
}

.brand-name {
  font-size: 1.6rem;
  font-weight: 700;
  color: #ff8c42;
  transition: color 0.3s ease;
  margin: 0;
}

.brand-link:hover .brand-name {
  color: #e07b3a;
}

.navbar-center {
  flex: 1;
  display: flex;
  justify-content: center;
}

.nav-links {
  display: flex;
  gap: 2rem;
  list-style: none;
  padding: 0;
  margin: 0;
}

.nav-links li {
  opacity: 1;
  transition: opacity 0.3s ease;
}

.nav-links a {
  text-decoration: none;
  color: white;
  font-weight: 500;
  font-size: 1rem;
  position: relative;
  padding-bottom: 0.3rem;
  transition: color 0.3s ease;
}

.nav-links a::after {
  content: "";
  position: absolute;
  width: 0;
  height: 2px;
  left: 0;
  bottom: 0;
  background-color: #ff8c42;
  transition: width 0.3s ease;
}

.nav-links a:hover,
.nav-links a.router-link-active {
  color: #ff8c42;
}

.nav-links a:hover::after,
.nav-links a.router-link-active::after {
  width: 100%;
}

.navbar-right {
  display: flex;
  gap: 1.5rem;
  align-items: center;
}

.menu-toggle {
  background: transparent;
  border: none;
  cursor: pointer;
  display: none;
  padding: 0.5rem;
}

.menu-toggle svg {
  transition: stroke 0.3s ease;
}

.menu-toggle:hover svg path {
  stroke: #ff8c42;
}

/* Search Box */
.search-box {
  display: flex;
  align-items: center;
  background: #1a1a1a;
  border-radius: 20px;
  padding: 0.5rem 0.75rem;
  gap: 0.5rem;
  transition: all 0.3s ease;
}

.search-box:hover {
  background: #252525;
}

.search-box input {
  background: transparent;
  border: none;
  outline: none;
  color: #fff;
  font-size: 0.9rem;
  width: 8rem;
  transition: border-bottom 0.3s ease;
}

.search-box input:focus {
  border-bottom: 1px solid #ff8c42;
}

.search-icon {
  background: transparent;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
}

.search-icon svg {
  transition: stroke 0.3s ease;
}

.search-box:hover svg path {
  stroke: #ff8c42;
}

/* User Actions */
.user-actions {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.login-link,
.register-link {
  color: #ccc;
  text-decoration: none;
  font-size: 0.85rem;
  font-weight: 500;
  transition: color 0.3s ease;
}

.login-link:hover,
.register-link:hover,
.login-link.router-link-active,
.register-link.router-link-active {
  color: #ff8c42;
}

.divider {
  color: #555;
  font-size: 0.85rem;
}

.user-icon {
  background: transparent;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  margin-left: 0.3rem;
}

.user-icon svg path {
  transition: stroke 0.3s ease;
}

.user-icon:hover svg path {
  stroke: #ff8c42;
}

/* Icon Buttons */
.icon-button {
  position: relative;
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 0.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.3s ease;
}

.icon-button:hover {
  transform: scale(1.1);
}

.icon-button svg path {
  transition: stroke 0.3s ease;
}

.icon-button:hover svg path {
  stroke: #ff8c42;
}

.badge {
  position: absolute;
  top: -0.3rem;
  right: -0.3rem;
  background-color: #ff8c42;
  color: white;
  border-radius: 50%;
  width: 1.2rem;
  height: 1.2rem;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.6rem;
  font-weight: bold;
  transition: transform 0.3s ease;
}

.icon-button:hover .badge {
  transform: scale(1.15);
}

/* Responsive Adjustments */
@media (min-width: 2560px) {
  .navbar {
    padding: 2rem 10vw;
  }
  .logo {
    width: 3.5rem;
    height: 3.5rem;
  }
  .brand-name {
    font-size: 2.2rem;
  }
  .nav-links a {
    font-size: 1.3rem;
  }
  .search-box input {
    width: 12rem;
    font-size: 1.1rem;
  }
  .login-link,
  .register-link {
    font-size: 1.1rem;
  }
  .divider {
    font-size: 1.1rem;
  }
}

@media (max-width: 1366px) {
  .navbar {
    padding: 1.2rem 6vw;
  }
  .logo {
    width: 2.2rem;
    height: 2.2rem;
  }
  .brand-name {
    font-size: 1.4rem;
  }
  .nav-links {
    gap: 1.5rem;
  }
  .nav-links a {
    font-size: 0.95rem;
  }
  .search-box input {
    width: 7rem;
  }
  .navbar-right {
    gap: 1rem;
  }
}

@media (max-width: 1024px) {
  .navbar {
    padding: 1rem 5vw;
  }
  .nav-links {
    gap: 1.2rem;
  }
  .nav-links a {
    font-size: 0.9rem;
  }
  .search-box input {
    width: 6rem;
  }
  .login-link,
  .register-link {
    font-size: 0.8rem;
  }
  .divider {
    font-size: 0.8rem;
  }
}

@media (max-width: 767px) {
  .navbar {
    padding: 1rem 4vw;
    flex-wrap: wrap;
  }
  .menu-toggle {
    display: block;
  }
  .navbar-center {
    display: none;
    position: absolute;
    top: 100%;
    left: 0;
    width: 100%;
    background: #0a0a0a;
    padding: 1.5rem;
    transform: translateY(-1rem);
    opacity: 0;
    transition: transform 0.4s ease, opacity 0.4s ease;
  }
  .navbar-center.mobile-open {
    display: block;
    transform: translateY(0);
    opacity: 1;
  }
  .nav-links {
    flex-direction: column;
    align-items: center;
    gap: 1.5rem;
  }
  .nav-links li {
    opacity: 0;
    transform: translateY(0.5rem);
    transition: opacity 0.3s ease, transform 0.3s ease;
  }
  .navbar-center.mobile-open .nav-links li {
    opacity: 1;
    transform: translateY(0);
  }
  .nav-links li:nth-child(1) {
    transition-delay: 0.1s;
  }
  .nav-links li:nth-child(2) {
    transition-delay: 0.2s;
  }
  .nav-links li:nth-child(3) {
    transition-delay: 0.3s;
  }
  .nav-links li:nth-child(4) {
    transition-delay: 0.4s;
  }
  .nav-links li:nth-child(5) {
    transition-delay: 0.5s;
  }
  .nav-links li:nth-child(6) {
    transition-delay: 0.6s;
  }
  .nav-links a {
    font-size: 1.1rem;
  }
  .navbar-right {
    gap: 1rem;
  }
  .search-box input {
    width: 5rem;
  }
}

@media (max-width: 480px) {
  .navbar {
    padding: 0.8rem 3vw;
  }
  .logo {
    width: 2rem;
    height: 2rem;
  }
  .brand-name {
    font-size: 1.2rem;
  }
  .search-box {
    padding: 0.4rem 0.6rem;
  }
  .search-box input {
    width: 4rem;
    font-size: 0.8rem;
  }
  .user-actions {
    gap: 0.3rem;
  }
  .login-link,
  .register-link {
    font-size: 0.75rem;
  }
  .divider {
    font-size: 0.75rem;
  }
  .icon-button svg {
    width: 1.2rem;
    height: 1.2rem;
  }
}

@media (max-width: 320px) {
  .navbar-right {
    flex-wrap: wrap;
    gap: 0.5rem;
  }
  .search-box {
    width: 100%;
    justify-content: center;
  }
  .search-box input {
    width: 100%;
  }
  .user-actions {
    justify-content: center;
  }
}
</style>
