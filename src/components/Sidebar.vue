<!-- src/components/Sidebar.vue -->
<template>
  <aside class="sidebar animate">
    <div class="sidebar-logo">
      <img src="@/assets/logo.svg" alt="Umami Logo" class="logo" />
      <h2 class="brand-name">Umami</h2>
    </div>
    <nav class="sidebar-nav">
      <router-link to="/dashboard/overview" class="nav-item">
        <svg
          class="nav-icon"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
        >
          <path d="M3 3h18v18H3zM8 12h8M12 8v8" />
        </svg>
        Overview
      </router-link>
      <router-link to="/dashboard/products" class="nav-item">
        <svg
          class="nav-icon"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
        >
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <polyline points="9 22 9 12 15 12 15 22" />
        </svg>
        Products
      </router-link>
      <router-link to="/dashboard/cart" class="nav-item">
        <svg
          class="nav-icon"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
        >
          <circle cx="9" cy="21" r="1" />
          <circle cx="20" cy="21" r="1" />
          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
        </svg>
        Cart
      </router-link>
      <router-link to="/dashboard/orders" class="nav-item">
        <svg
          class="nav-icon"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
        >
          <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
          <path d="M3 6h18" />
          <path d="M16 10a4 4 0 0 1-8 0" />
        </svg>
        Orders
      </router-link>
      <router-link to="/dashboard/wishlist" class="nav-item">
        <svg
          class="nav-icon"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
        >
          <path
            d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l8.84-8.84 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
          />
        </svg>
        Wishlist
      </router-link>
      <router-link to="/dashboard/services" class="nav-item">
        <svg
          class="nav-icon"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
        >
          <path
            d="M12 22s-8-4.5-8-11.8A8 8 0 0 1 12 2a8 8 0 0 1 8 8.2c0 7.3-8 11.8-8 11.8z"
          />
          <circle cx="12" cy="10" r="3" />
        </svg>
        Services
      </router-link>
      <router-link to="/dashboard/chat" class="nav-item">
        <svg
          class="nav-icon"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
        >
          <path d="M21 11.5a8.38 8.38 0 0 1-8.5 8.5H3l-3-3h3V3h18v8.5z" />
          <path d="M21 11.5v7a2 2 0 0 1-2 2h-7.5" />
        </svg>
        Chat
      </router-link>
    </nav>
    <div class="sidebar-bottom">
      <router-link to="/dashboard/settings" class="nav-item">
        <svg
          class="nav-icon"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
        >
          <circle cx="12" cy="12" r="3" />
          <path
            d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"
          />
        </svg>
        Settings
      </router-link>
      <button class="nav-item logout" @click="logout">
        <svg
          class="nav-icon"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
        >
          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
          <polyline points="16 17 21 12 16 7" />
          <line x1="21" y1="12" x2="9" y2="12" />
        </svg>
        Logout
      </button>
    </div>
  </aside>
</template>

<script>
export default {
  name: "SidebarPage",
  methods: {
    logout() {
      localStorage.removeItem("user");
      this.$router.push("/login");
    },
  },
};
</script>

<style scoped>
.sidebar {
  width: 260px;
  background: #1a1a1a;
  padding: 30px 20px;
  position: fixed;
  height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  box-shadow: 2px 0 12px rgba(0, 0, 0, 0.6);
  z-index: 999;
  transition: transform 0.3s ease;
  font-family: "Helvetica Neue", Arial, sans-serif;
}

.sidebar-logo {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 12px;
  margin-bottom: 50px;
}

.logo {
  width: 48px;
  height: 48px;
  object-fit: contain;
  transition: transform 0.5s ease;
}

.logo:hover {
  transform: rotate(360deg);
}

.brand-name {
  font-size: 2rem;
  color: #ff8c42;
  font-weight: 700;
  margin: 0;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
}

.sidebar-nav {
  display: flex;
  flex-direction: column;
  gap: 18px;
  margin-top: 20px; /* Shifted down to align with AdminSidebar.vue */
  flex-grow: 1;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 18px;
  color: #ccc;
  text-decoration: none;
  font-size: 1.2rem;
  border-radius: 10px;
  transition: background 0.3s ease, color 0.3s ease, transform 0.3s ease;
  border: none;
  outline: none;
}

.nav-item:hover,
.nav-item.router-link-active {
  background: linear-gradient(45deg, #ff8c42, #e07b3a);
  color: #fff;
  transform: translateX(5px);
}

.nav-icon {
  width: 24px;
  height: 24px;
  stroke: currentColor;
}

.logout {
  background: none;
  border: none;
  cursor: pointer;
  width: 100%;
  text-align: left;
}

.sidebar-bottom {
  display: flex;
  flex-direction: column;
  gap: 18px;
  padding-top: 20px;
  border-top: 1px solid #2a2a2a;
}

@keyframes slideIn {
  from {
    transform: translateX(-100%);
  }
  to {
    transform: translateX(0);
  }
}

.animate {
  animation: slideIn 0.5s ease-out forwards;
}

@media (max-width: 768px) {
  .sidebar {
    width: 220px;
    padding: 20px 15px;
    transform: translateX(-100%);
  }

  .sidebar.active {
    transform: translateX(0);
  }

  .logo {
    width: 40px;
    height: 40px;
  }

  .brand-name {
    font-size: 1.8rem;
  }

  .nav-item {
    font-size: 1.1rem;
    padding: 12px 15px;
  }

  .nav-icon {
    width: 20px;
    height: 20px;
  }
}

@media (max-width: 480px) {
  .sidebar {
    width: 200px;
    padding: 15px 10px;
  }

  .brand-name {
    font-size: 1.6rem;
  }

  .nav-item {
    font-size: 1rem;
    padding: 10px 12px;
  }

  .nav-icon {
    width: 18px;
    height: 18px;
  }
}
</style>
