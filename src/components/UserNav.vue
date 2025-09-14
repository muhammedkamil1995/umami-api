<template>
  <header class="user-nav">
    <!-- Left: Empty -->
    <div class="nav-left"></div>

    <!-- Right: Notification, Cart, User -->
    <div class="nav-right">
      <!-- Notification Icon -->
      <button class="icon-button" aria-label="Notifications" @click="toggleNotifications">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="icon"
          width="24"
          height="24"
          fill="none"
          viewBox="0 0 24 24"
          stroke="#ff8c42"
          stroke-width="2"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11c0-3.071-1.641-5.64-5-6.32V4a1 1 0 10-2 0v.68C7.641 5.36 6 7.929 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0a3.001 3.001 0 01-6 0h6z"
          />
        </svg>
      </button>

      <!-- Notification Panel -->
      <transition name="modern-slide">
        <div
          v-if="showNotifications"
          class="notification-panel"
          v-click-outside="closeNotifications"
        >
          <h4>Notifications</h4>
          <ul class="notification-list">
            <li>New fragrance "Ocean Breeze" is now in stock!</li>
            <li>Your order for "Luxury Curly Wig" has been shipped.</li>
            <li>20% off on "Hydrating Moisturizer" this week only!</li>
            <li>Your fragrance "Midnight Rose" has arrived.</li>
          </ul>
        </div>
      </transition>

      <!-- Cart Icon -->
      <router-link to="/dashboard/cart" class="icon-button" aria-label="Cart">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="icon"
          width="24"
          height="24"
          fill="none"
          viewBox="0 0 24 24"
          stroke="#ff8c42"
          stroke-width="2"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-1.34 5.36a1 1 0 00.98 1.24h10.72a1 1 0 00.98-1.24L17 13M9 21h.01M15 21h.01"
          />
        </svg>
      </router-link>

      <!-- User Dropdown -->
      <div class="user-dropdown" @click.stop="toggleDropdown">
        <img
          class="avatar"
          src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e"
          alt="User Avatar"
        />
        <span class="user-name">Muhammed Kamil</span>
        <span class="dropdown-icon">▾</span>
      </div>

      <transition name="dropdown">
        <div v-if="dropdownOpen" class="dropdown-menu" v-click-outside="closeDropdown">
          <router-link
            to="/dashboard/profile"
            class="dropdown-item"
            @click="closeDropdown"
          >
            <svg
              class="dropdown-icon"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              stroke="currentColor"
              fill="none"
            >
              <path d="M12 15c1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3 1.34 3 3 3z" />
            </svg>
            Edit Profile
          </router-link>
          <button class="dropdown-item logout" @click="logout">
            <svg
              class="dropdown-icon"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              stroke="currentColor"
              fill="none"
            >
              <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" />
              <path d="M16 17l5-5-5-5" />
              <path d="M21 12H9" />
            </svg>
            Logout
          </button>
        </div>
      </transition>
    </div>
  </header>
</template>

<script>
export default {
  name: "UserNav",
  directives: {
    "click-outside": {
      bind(el, binding, vnode) {
        el.clickOutsideEvent = function (event) {
          if (!(el === event.target || el.contains(event.target))) {
            vnode.context[binding.expression](event);
          }
        };
        document.body.addEventListener("click", el.clickOutsideEvent);
      },
      unbind(el) {
        document.body.removeEventListener("click", el.clickOutsideEvent);
      },
    },
  },
  data() {
    return {
      dropdownOpen: false,
      showNotifications: false,
    };
  },
  methods: {
    toggleDropdown() {
      this.dropdownOpen = !this.dropdownOpen;
    },
    closeDropdown() {
      this.dropdownOpen = false;
    },
    toggleNotifications() {
      this.showNotifications = !this.showNotifications;
    },
    closeNotifications() {
      this.showNotifications = false;
    },
    logout() {
      this.$router.push("/");
    },
  },
};
</script>

<style scoped>
.user-nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 20px;
  background: transparent;
  position: relative;
  z-index: 10;
}

/* Right Section */
.nav-right {
  display: flex;
  align-items: center;
  gap: 15px;
  position: relative;
}

/* Icon Buttons */
.icon-button {
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
}

.icon-button .icon {
  stroke: #ff8c42;
  transition: transform 0.2s ease;
}

.icon-button:hover .icon {
  transform: scale(1.15);
}

/* User Dropdown */
.user-dropdown {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  color: #fff;
  padding: 4px 8px;
  border-radius: 20px;
  transition: background 0.2s;
}

.user-dropdown:hover {
  background: rgba(255, 255, 255, 0.1);
}

.avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  object-fit: cover;
}

.user-name {
  font-size: 0.9rem;
  font-weight: 500;
  color: #fff;
}

.dropdown-icon {
  font-size: 0.85rem;
  color: #fff;
}

/* Dropdown */
.dropdown-enter-active,
.dropdown-leave-active {
  transition: all 0.2s ease;
}

.dropdown-enter-from,
.dropdown-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

.dropdown-menu {
  position: absolute;
  top: 50px;
  right: 0;
  background: #2c2c2c;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.4);
  z-index: 999;
  width: 180px;
}

.dropdown-item {
  display: flex;
  align-items: center;
  padding: 10px 16px;
  color: #eee;
  text-decoration: none;
  font-size: 0.9rem;
  transition: all 0.2s;
  width: 100%;
  text-align: left;
  gap: 10px;
}

.dropdown-item:hover {
  background-color: #ff8c42;
  color: #fff;
}

.dropdown-item svg {
  flex-shrink: 0;
}

.logout {
  border: none;
  background: none;
  cursor: pointer;
}

/* Notification Panel */
.notification-panel {
  position: absolute;
  top: 60px;
  right: 60px;
  width: 320px;
  background: #1f1f1f;
  color: #fff;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
  border-radius: 12px;
  padding: 20px;
  z-index: 1000;
  overflow-y: auto;
  max-height: 400px;
}

.notification-panel h4 {
  margin-bottom: 12px;
  font-size: 1.1rem;
  color: #ff8c42;
  border-bottom: 1px solid #444;
  padding-bottom: 8px;
  font-weight: 600;
}

.notification-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.notification-list li {
  padding: 12px;
  background: #2c2c2c;
  margin-bottom: 8px;
  border-radius: 8px;
  font-size: 0.95rem;
  transition: background 0.3s, transform 0.2s;
}

.notification-list li:hover {
  background: #ff8c42;
  color: #fff;
  transform: translateX(5px);
}

/* Modern Slide Animation */
.modern-slide-enter-active,
.modern-slide-leave-active {
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.modern-slide-enter-from,
.modern-slide-leave-to {
  transform: translateX(50px) scale(0.95);
  opacity: 0;
}

/* Responsive */
@media (max-width: 768px) {
  .user-name {
    display: none;
  }
  .dropdown-menu {
    width: 150px;
  }
  .notification-panel {
    right: 20px;
    width: 90%;
  }
}
</style>
