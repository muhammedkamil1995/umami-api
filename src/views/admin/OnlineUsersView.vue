<template>
  <div
    class="online-users-container"
    :class="{ 'dark-theme': isDarkTheme, 'light-theme': !isDarkTheme }"
  >
    <header class="users-header">
      <h1>Online Users</h1>
      <button class="theme-toggle" @click="toggleTheme">
        <svg
          v-if="isDarkTheme"
          class="theme-icon"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
        >
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
        <svg
          v-else
          class="theme-icon"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
        >
          <circle cx="12" cy="12" r="5" />
          <line x1="12" y1="1" x2="12" y2="3" />
          <line x1="12" y1="21" x2="12" y2="23" />
          <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
          <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
          <line x1="1" y1="12" x2="3" y2="12" />
          <line x1="21" y1="12" x2="23" y2="12" />
          <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
          <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
        </svg>
        {{ isDarkTheme ? "Light Mode" : "Dark Mode" }}
      </button>
    </header>

    <div class="metrics" data-aos="fade-up">
      <h3>Total Users Online: {{ adminOnlineUsers }}</h3>
    </div>

    <div class="users-grid">
      <div
        v-for="user in onlineUsers"
        :key="user.id"
        class="user-card"
        data-aos="fade-up"
      >
        <div class="avatar-wrapper">
          <img
            :src="
              user.profilePicture ||
              `https://ui-avatars.com/api/?name=${encodeURIComponent(
                user.name
              )}&background=ff8c42&color=fff&rounded=true&size=80`
            "
            class="user-avatar"
            alt="User Avatar"
          />
          <span class="online-indicator"></span>
        </div>
        <div class="user-info">
          <h3>{{ user.name }}</h3>
          <p>{{ user.email }}</p>
          <p>{{ user.address || "No address provided" }}</p>
          <p>{{ user.phone || "No phone provided" }}</p>
          <p>Last Active: {{ user.lastActive || "2025-07-11 10:00" }}</p>
        </div>
        <div class="user-actions">
          <button @click="startChat(user.email)" class="action-button chat">
            <svg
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
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapState } from "vuex";
import AOS from "aos";
import "aos/dist/aos.css";

export default {
  name: "OnlineUsersView",
  data() {
    return {
      isDarkTheme: true,
    };
  },
  computed: {
    ...mapState(["adminOnlineUsers", "adminUsers"]),
    onlineUsers() {
      return this.adminUsers
        .slice(0, this.adminOnlineUsers % (this.adminUsers.length + 1))
        .map((user) => ({
          ...user,
          lastActive: new Date().toLocaleString(),
        }));
    },
  },
  created() {
    this.$store.dispatch("updateAdminOnlineUsers", Math.floor(Math.random() * 100));
    setInterval(() => {
      this.$store.dispatch("updateAdminOnlineUsers", Math.floor(Math.random() * 100));
    }, 5000);
    AOS.init({ duration: 800, once: true });
  },
  methods: {
    startChat(email) {
      this.$router.push({ name: "AdminChat", query: { user: email } });
    },
    toggleTheme() {
      this.isDarkTheme = !this.isDarkTheme;
    },
  },
};
</script>

<style scoped>
.online-users-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  padding: 20px;
  width: 100%;
  transition: background-color 0.3s ease, color 0.3s ease;
}

.dark-theme {
  background: #0a0a0a;
  color: #fff;
}

.light-theme {
  background: #f5f5f5;
  color: #333;
}

.users-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.users-header h1 {
  font-size: 2.8rem;
  color: #ff8c42;
  animation: fadeInDown 1s ease-out;
}

.theme-toggle {
  display: flex;
  align-items: center;
  gap: 8px;
  background: #ff8c42;
  color: #fff;
  border: none;
  padding: 10px 20px;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.theme-toggle:hover {
  background: #e07b3a;
}

.theme-icon {
  width: 20px;
  height: 20px;
}

.metrics {
  background: #1a1a1a;
  padding: 20px;
  border-radius: 12px;
  text-align: center;
  margin-bottom: 30px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
}

.light-theme .metrics {
  background: #fff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.metrics h3 {
  font-size: 1.8rem;
  color: #ff8c42;
}

.users-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
}

.user-card {
  background: #1a1a1a;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  transition: transform 0.3s ease;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.light-theme .user-card {
  background: #fff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.user-card:hover {
  transform: translateY(-5px);
}

.avatar-wrapper {
  position: relative;
  width: fit-content;
  margin-bottom: 10px;
}

.user-avatar {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid #ff8c42;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
}

.online-indicator {
  position: absolute;
  bottom: 4px;
  right: 4px;
  width: 14px;
  height: 14px;
  background-color: #00e676;
  border: 2px solid #fff;
  border-radius: 50%;
  box-shadow: 0 0 6px rgba(0, 230, 118, 0.8);
}

.user-info h3 {
  font-size: 1.6rem;
  color: #ff8c42;
  margin: 0 0 10px;
}

.user-info p {
  font-size: 1rem;
  color: inherit;
  margin: 5px 0;
}

.user-actions {
  display: flex;
  gap: 10px;
  margin-top: 10px;
}

.action-button.chat {
  display: flex;
  align-items: center;
  gap: 8px;
  background: #673ab7; /* Consistent chat button color */
  color: #fff;
  border: none;
  padding: 8px 15px;
  border-radius: 5px;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.action-button.chat:hover {
  background: #5e35b1;
}

.action-button.chat svg {
  width: 20px;
  height: 20px;
}

@keyframes fadeInDown {
  from {
    opacity: 0;
    transform: translateY(-20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 768px) {
  .online-users-container {
    padding: 15px;
  }
  .users-header h1 {
    font-size: 2.2rem;
  }
  .users-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 480px) {
  .online-users-container {
    padding: 10px;
  }
  .users-header h1 {
    font-size: 1.8rem;
  }
}
</style>
