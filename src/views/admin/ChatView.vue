<!-- src/views/admin/ChatView.vue -->
<template>
  <div
    class="chat-container"
    :class="{ 'dark-theme': isDarkTheme, 'light-theme': !isDarkTheme }"
  >
    <header class="chat-header">
      <div class="header-content">
        <h2>Admin Chat</h2>
        <p>Connect with customers in real-time.</p>
      </div>
      <div class="header-actions">
        <button
          class="select-user-button flex items-center gap-2 bg-umami-orange text-white px-4 py-2 rounded-lg hover:bg-umami-orange-dark transition-transform hover:scale-105"
          @click="toggleDropdown"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            class="w-5 h-5"
          >
            <path d="M3 18v-6a9 9 0 0 0 18 0v6" />
            <path
              d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"
            />
          </svg>
          {{ selectedUser ? "Change User" : "Select User" }}
        </button>
        <label class="background-upload">
          <input
            type="file"
            accept="image/*"
            @change="handleBackgroundUpload"
            ref="backgroundInput"
          />
          <span class="upload-button flex items-center gap-2"> Change Background </span>
        </label>
        <button
          v-if="customBackground"
          class="reset-background flex items-center gap-2"
          @click="resetBackground"
        >
          Reset Background
        </button>
        <button class="theme-toggle flex items-center gap-2" @click="toggleTheme">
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
      </div>
    </header>
    <transition name="slide">
      <div v-if="showDropdown" class="user-dropdown">
        <div
          v-for="user in usersWithMessages"
          :key="user.email"
          :class="[
            'flex items-center gap-2 p-3 rounded-lg cursor-pointer hover:bg-umami-orange-dark hover:text-white transition-colors',
            { 'bg-umami-orange text-white': selectedUser === user.email },
          ]"
          @click="selectUser(user.email)"
          data-aos="fade-up"
        >
          <img
            :src="
              user.profilePicture ||
              `https://ui-avatars.com/api/?name=${encodeURIComponent(
                user.name
              )}&background=ff8c42&color=fff&rounded=true`
            "
            class="avatar"
            alt="User Avatar"
          />
          <span class="flex-1">{{ user.name }}</span>
          <span v-if="user.isOnline" class="w-3 h-3 bg-green-500 rounded-full"></span>
          <span
            v-if="unreadMessages[user.email]"
            class="bg-red-500 text-white rounded-full px-2 py-1 text-xs"
            >{{ unreadMessages[user.email] }}</span
          >
        </div>
      </div>
    </transition>
    <div
      class="chat-messages"
      v-if="selectedUser"
      ref="messagesContainer"
      :style="{ backgroundImage: customBackground ? `url(${customBackground})` : 'none' }"
    >
      <div
        v-for="message in currentMessages"
        :key="message.id"
        :class="['message', message.sender === 'admin' ? 'sent' : 'received']"
        data-aos="fade-up"
      >
        <img
          :src="message.sender === 'admin' ? adminAvatar : getUserAvatar(message.userId)"
          class="avatar"
          alt="Avatar"
        />
        <div class="message-content">
          <p>{{ message.text }}</p>
          <span class="message-time">{{ formatTimestamp(message.timestamp) }}</span>
          <span
            v-if="!message.read && message.sender !== 'admin'"
            class="read-status"
            @click="markAsRead(message.id)"
            >Mark as Read</span
          >
        </div>
      </div>
      <div v-if="isTyping" class="typing-indicator">User is typing...</div>
    </div>
    <form v-if="selectedUser" @submit.prevent="sendMessage" class="chat-form">
      <input
        v-model="newMessage"
        placeholder="Type your response..."
        required
        @input="handleTyping"
        class="flex-1 p-3 bg-gray-700 dark:bg-gray-700 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-umami-orange"
      />
      <button type="submit" class="send-button flex items-center gap-2">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          class="w-5 h-5"
        >
          <line x1="22" y1="2" x2="11" y2="13" />
          <polygon points="22 2 15 22 11 13 2 9 22 2" />
        </svg>
        Send
      </button>
    </form>
    <div v-if="!selectedUser" class="no-user-selected">
      <p class="text-lg text-gray-400 dark:text-gray-400">
        Select a user to start chatting
      </p>
    </div>
  </div>
</template>

<script>
import { mapState } from "vuex";
import AOS from "aos";
import "aos/dist/aos.css";

export default {
  name: "AdminChat",
  data() {
    return {
      selectedUser: null,
      newMessage: "",
      showDropdown: false,
      isTyping: false,
      typingTimeout: null,
      customBackground: localStorage.getItem("adminChatBackground") || null,
      isDarkTheme: localStorage.getItem("theme") !== "light",
    };
  },
  computed: {
    ...mapState(["adminMessages", "adminUsers"]),
    usersWithMessages() {
      const userEmails = [...new Set(this.adminMessages.map((msg) => msg.userId))];
      return this.adminUsers
        .filter((user) => userEmails.includes(user.email))
        .map((user) => ({
          ...user,
          lastMessage: this.adminMessages
            .filter((msg) => msg.userId === user.email)
            .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))[0]?.timestamp,
          isOnline: Math.random() > 0.5, // Mock online status
        }))
        .sort((a, b) => new Date(b.lastMessage) - new Date(a.lastMessage));
    },
    currentMessages() {
      return this.adminMessages
        .filter((msg) => msg.userId === this.selectedUser)
        .sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));
    },
    unreadMessages() {
      const unread = {};
      this.adminUsers.forEach((user) => {
        unread[user.email] = this.adminMessages.filter(
          (msg) => msg.userId === user.email && msg.sender !== "admin" && !msg.read
        ).length;
      });
      return unread;
    },
    adminAvatar() {
      return "https://ui-avatars.com/api/?name=Admin&background=333&color=fff&rounded=true";
    },
  },
  methods: {
    toggleDropdown() {
      this.showDropdown = !this.showDropdown;
    },
    selectUser(email) {
      this.selectedUser = email;
      this.showDropdown = false;
      this.$router.push({ name: "AdminChat", query: { user: email } });
      this.scrollToBottom();
      this.adminMessages
        .filter((msg) => msg.userId === email && msg.sender !== "admin" && !msg.read)
        .forEach((msg) => this.$store.dispatch("markMessageRead", msg.id));
    },
    sendMessage() {
      if (this.newMessage.trim()) {
        const message = {
          userId: this.selectedUser,
          sender: "admin",
          text: this.newMessage,
          timestamp: new Date().toISOString(),
          read: true,
        };
        this.$store.dispatch("sendAdminMessage", message);
        this.newMessage = "";
        this.scrollToBottom();
      }
    },
    markAsRead(messageId) {
      this.$store.dispatch("markMessageRead", messageId);
    },
    getUserAvatar(email) {
      const user = this.adminUsers.find((u) => u.email === email);
      return (
        user?.profilePicture ||
        `https://ui-avatars.com/api/?name=${encodeURIComponent(
          user?.name || email
        )}&background=ff8c42&color=fff&rounded=true`
      );
    },
    formatTimestamp(timestamp) {
      return new Date(timestamp).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      });
    },
    scrollToBottom() {
      this.$nextTick(() => {
        const container = this.$refs.messagesContainer;
        if (container) container.scrollTop = container.scrollHeight;
      });
    },
    handleTyping() {
      this.isTyping = true;
      clearTimeout(this.typingTimeout);
      this.typingTimeout = setTimeout(() => {
        this.isTyping = false;
      }, 2000);
    },
    handleBackgroundUpload(event) {
      const file = event.target.files[0];
      if (!file) return;

      // Validate file type
      if (!file.type.startsWith("image/")) {
        alert("Please upload an image file (e.g., JPG, PNG).");
        return;
      }

      // Validate file size (max 5MB)
      const maxSize = 5 * 1024 * 1024; // 5MB in bytes
      if (file.size > maxSize) {
        alert("Image size exceeds 5MB. Please choose a smaller file.");
        return;
      }

      // Read and store the image
      const reader = new FileReader();
      reader.onload = (e) => {
        this.customBackground = e.target.result;
        localStorage.setItem("adminChatBackground", e.target.result);
      };
      reader.onerror = () => {
        alert("Error reading the image file. Please try again.");
      };
      reader.readAsDataURL(file);
    },
    resetBackground() {
      this.customBackground = null;
      localStorage.removeItem("adminChatBackground");
      this.$refs.backgroundInput.value = "";
    },
    toggleTheme() {
      this.isDarkTheme = !this.isDarkTheme;
      localStorage.setItem("theme", this.isDarkTheme ? "dark" : "light");
    },
  },
  created() {
    if (this.$route.query.user) {
      this.selectedUser = this.$route.query.user;
    }
    AOS.init({ duration: 800, once: true });
  },
  updated() {
    this.scrollToBottom();
  },
};
</script>

<style scoped>
.chat-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  padding: 20px;
  max-width: 100%;
  width: 100%;
  margin: 0 auto;
  transition: background-color 0.3s ease, color 0.3s ease;
}

.dark-theme {
  background: linear-gradient(to right, #0a0a0a, #141414);
  color: #fff;
}

.light-theme {
  background: #f5f5f5;
  color: #333;
}

.chat-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.header-content h2 {
  font-size: 2.8rem;
  color: #ff8c42;
  animation: fadeInDown 1s ease-out;
}

.header-content p {
  font-size: 1.2rem;
  color: inherit;
  animation: fadeInUp 1s ease-out 0.2s;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}

.background-upload {
  display: inline-block;
}

.background-upload input[type="file"] {
  display: none;
}

.select-user-button,
.upload-button,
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
  transition: background-color 0.3s ease, transform 0.2s ease;
  font-size: 0.9rem;
}

.select-user-button:hover,
.upload-button:hover,
.theme-toggle:hover {
  background: #e07b3a;
  transform: scale(1.05);
}

.reset-background {
  display: flex;
  align-items: center;
  gap: 8px;
  background: #6b7280;
  color: #fff;
  border: none;
  padding: 10px 20px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 0.9rem;
  transition: background-color 0.3s ease, transform 0.2s ease;
}

.reset-background:hover {
  background: #4b5563;
  transform: scale(1.05);
}

.theme-icon {
  width: 20px;
  height: 20px;
}

.user-dropdown {
  position: absolute;
  top: 100px;
  left: 20px;
  right: 20px;
  max-height: 300px;
  overflow-y: auto;
  background: #1a1a1a;
  border-radius: 12px;
  padding: 15px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  z-index: 10;
}

.light-theme .user-dropdown {
  background: #fff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.chat-messages {
  flex: 1;
  overflow-y: auto;
  padding: 20px;
  border-radius: 12px;
  margin-bottom: 20px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  position: relative;
}

.dark-theme .chat-messages:not([style*="background-image"]) {
  background: #1a1a1a;
}

.light-theme .chat-messages:not([style*="background-image"]) {
  background: #fff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.chat-messages::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.4);
  z-index: 0;
  display: none;
}

.chat-messages[style*="background-image"]::before {
  display: block;
}

.message {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  margin-bottom: 15px;
  position: relative;
  z-index: 1;
}

.message.sent {
  justify-content: flex-end;
}

.message.received {
  justify-content: flex-start;
}

.avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  object-fit: cover;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
  border: 2px solid #fff;
}

.message-content {
  max-width: 75%;
  padding: 14px 20px;
  border-radius: 18px;
  position: relative;
  animation: slideIn 0.3s ease-out;
}

.message.sent .message-content {
  background: linear-gradient(135deg, #ff8c42, #e07b3a);
  color: #fff;
}

.message.received .message-content {
  background: #2c2c2c;
  color: #fff;
}

.light-theme .message.received .message-content {
  background: #ddd;
  color: #333;
}

.chat-messages[style*="background-image"] .message.received .message-content {
  background: rgba(44, 44, 44, 0.8);
}

.light-theme
  .chat-messages[style*="background-image"]
  .message.received
  .message-content {
  background: rgba(221, 221, 221, 0.8);
}

.message-time {
  font-size: 0.8rem;
  color: #ccc;
  display: block;
  margin-top: 5px;
}

.read-status {
  font-size: 0.7rem;
  color: #4caf50;
  margin-top: 5px;
  display: block;
  cursor: pointer;
}

.read-status:hover {
  text-decoration: underline;
}

.typing-indicator {
  font-size: 0.9rem;
  color: #ff8c42;
  padding: 10px;
  animation: pulse 1.5s infinite;
  position: relative;
  z-index: 1;
}

.chat-form {
  display: flex;
  gap: 10px;
  padding: 10px;
  background: #1a1a1a;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
}

.light-theme .chat-form {
  background: #fff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.chat-form input {
  flex: 1;
  padding: 12px;
  background: #333;
  border: none;
  border-radius: 5px;
  color: #fff;
  font-size: 1rem;
}

.light-theme .chat-form input {
  background: #ccc;
  color: #333;
}

.chat-form input:focus {
  outline: none;
  border: 1px solid #ff8c42;
}

.send-button {
  display: flex;
  align-items: center;
  gap: 8px;
  background: #ff8c42;
  color: #fff;
  border: none;
  padding: 12px 20px;
  border-radius: 5px;
  cursor: pointer;
  transition: background-color 0.3s ease, transform 0.2s ease;
  font-size: 0.9rem;
}

.send-button:hover {
  background: #e07b3a;
  transform: scale(1.05);
}

.send-button svg {
  width: 20px;
  height: 20px;
}

.no-user-selected {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 1.2rem;
}

.slide-enter-active,
.slide-leave-active {
  transition: all 0.3s ease;
}

.slide-enter-from,
.slide-leave-to {
  transform: translateY(-20px);
  opacity: 0;
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes pulse {
  0% {
    opacity: 0.5;
  }
  50% {
    opacity: 1;
  }
  100% {
    opacity: 0.5;
  }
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

@media (max-width: 768px) {
  .chat-container {
    padding: 15px;
  }
  .header-content h2 {
    font-size: 2.2rem;
  }
  .header-content p {
    font-size: 1.1rem;
  }
  .header-actions {
    flex-direction: column;
    gap: 8px;
  }
  .user-dropdown {
    left: 10px;
    right: 10px;
    max-height: 200px;
  }
  .chat-messages {
    max-height: 400px;
  }
}

@media (max-width: 480px) {
  .chat-container {
    padding: 10px;
  }
  .header-content h2 {
    font-size: 1.8rem;
  }
  .header-content p {
    font-size: 0.9rem;
  }
  .chat-form input {
    font-size: 0.9rem;
  }
  .select-user-button,
  .upload-button,
  .reset-background,
  .theme-toggle,
  .send-button {
    padding: 8px 15px;
    font-size: 0.85rem;
  }
}
</style>
