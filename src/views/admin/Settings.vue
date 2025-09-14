<!-- src/views/admin/Settings.vue -->
<template>
  <div class="settings">
    <h1>Settings</h1>
    <div class="settings-form">
      <h3>Admin Preferences</h3>
      <form>
        <label>
          Theme
          <select v-model="theme">
            <option value="dark">Dark</option>
            <option value="light">Light</option>
          </select>
        </label>
        <label>
          Notifications
          <input type="checkbox" v-model="notifications" />
        </label>
        <button type="submit" @click="saveSettings">Save Settings</button>
      </form>
    </div>
  </div>
</template>

<script>
export default {
  name: "AdminSettings", // Changed from 'Settings' to 'AdminSettings'
  data() {
    return {
      theme: "dark",
      notifications: true,
    };
  },
  methods: {
    saveSettings() {
      alert("Settings saved!");
    },
  },
};
</script>

<style scoped>
.settings {
  padding: 20px;
}

.settings-form {
  background: #1a1a1a;
  padding: 15px;
  border-radius: 10px;
}

.settings-form form {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.settings-form label {
  display: flex;
  align-items: center;
  gap: 10px;
}

.settings-form select,
.settings-form input {
  padding: 10px;
  border: none;
  border-radius: 5px;
  background: #333;
  color: #fff;
}

.settings-form button {
  padding: 10px 20px;
  background: #ff8c42;
  border: none;
  border-radius: 5px;
  color: #fff;
  cursor: pointer;
}
</style>
