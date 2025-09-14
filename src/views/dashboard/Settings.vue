<template>
  <div class="settings-page animate">
    <h2>Account Settings</h2>

    <!-- Payment Section -->
    <div class="settings-group">
      <h3>Payment Methods</h3>
      <div class="payment-methods">
        <div class="payment-card" v-for="method in paymentMethods" :key="method.id">
          <div class="card-info">
            <img :src="getCardIcon(method.type)" :alt="method.type" class="card-icon" />
            <p>{{ method.type }} ending in {{ method.last4 }}</p>
          </div>
          <button class="remove-method" @click="removeMethod(method)">Remove</button>
        </div>
        <button class="add-method" @click="addMethod">+ Add New Card</button>
      </div>
    </div>

    <!-- Notifications Section -->
    <div class="settings-group">
      <h3>Notifications</h3>
      <div class="toggle-group">
        <label class="toggle-label">
          <input type="checkbox" v-model="notifications.email" />
          <span class="slider"></span>
          Email Notifications
        </label>
        <label class="toggle-label">
          <input type="checkbox" v-model="notifications.sms" />
          <span class="slider"></span>
          SMS Notifications
        </label>
      </div>
    </div>

    <button class="save-settings" @click="saveSettings">💾 Save All Changes</button>
  </div>
</template>

<script>
export default {
  name: 'SettingsPage',
  data() {
    return {
      paymentMethods: [
        { id: 1, type: 'Visa', last4: '1234' },
        { id: 2, type: 'MasterCard', last4: '5678' },
      ],
      notifications: {
        email: true,
        sms: false,
      },
    };
  },
  methods: {
    getCardIcon(type) {
      const icons = {
        Visa: 'https://upload.wikimedia.org/wikipedia/commons/4/41/Visa_Logo.png',
        MasterCard: 'https://upload.wikimedia.org/wikipedia/commons/0/04/Mastercard-logo.png',
      };
      return icons[type] || '';
    },
    removeMethod(method) {
      this.paymentMethods = this.paymentMethods.filter((m) => m.id !== method.id);
      alert(`Removed ${method.type} card`);
    },
    addMethod() {
      alert('Modal for adding a new card should appear here.');
    },
    saveSettings() {
      console.log('Settings saved:', this.notifications);
      alert('Settings saved successfully!');
    },
  },
};
</script>

<style scoped>
.settings-page {
  padding: 30px;
  background-color: #121212;
  color: #fff;
}

h2 {
  font-size: 2.5rem;
  color: #ff8c42;
  margin-bottom: 30px;
  text-align: center;
}

.settings-group {
  margin-bottom: 40px;
}

.settings-group h3 {
  font-size: 1.6rem;
  color: #fff;
  margin-bottom: 20px;
}

.payment-methods {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.payment-card {
  background: #1e1e1e;
  border-radius: 10px;
  padding: 15px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
}

.card-info {
  display: flex;
  align-items: center;
  gap: 15px;
}

.card-icon {
  width: 40px;
  height: auto;
}

.payment-card p {
  font-size: 1rem;
  color: #ccc;
}

.remove-method {
  background-color: #ff4d4d;
  color: #fff;
  border: none;
  padding: 8px 15px;
  border-radius: 8px;
  cursor: pointer;
  font-weight: bold;
  transition: background-color 0.3s ease;
}

.remove-method:hover {
  background-color: #cc3333;
}

.add-method {
  background-color: #ff8c42;
  color: #fff;
  border: none;
  padding: 12px 20px;
  font-size: 1rem;
  font-weight: bold;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.3s ease;
  align-self: flex-start;
  margin-top: 10px;
}

.add-method:hover {
  background-color: #e07b39;
}

/* Notification Toggles */
.toggle-group {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.toggle-label {
  position: relative;
  padding-left: 50px;
  cursor: pointer;
  font-size: 1.1rem;
  color: #ccc;
}

.toggle-label input {
  display: none;
}

.slider {
  position: absolute;
  top: 3px;
  left: 0;
  width: 40px;
  height: 20px;
  background-color: #555;
  border-radius: 34px;
  transition: 0.4s;
}

.slider::before {
  content: '';
  position: absolute;
  height: 16px;
  width: 16px;
  left: 2px;
  bottom: 2px;
  background-color: white;
  transition: 0.4s;
  border-radius: 50%;
}

.toggle-label input:checked + .slider {
  background-color: #ff8c42;
}

.toggle-label input:checked + .slider::before {
  transform: translateX(20px);
}

/* Save Button */
.save-settings {
  background-color: #ff8c42;
  color: #fff;
  border: none;
  padding: 15px 30px;
  font-size: 1.2rem;
  font-weight: bold;
  border-radius: 10px;
  cursor: pointer;
  transition: background-color 0.3s ease, transform 0.2s ease;
  display: block;
  margin: 0 auto;
}

.save-settings:hover {
  background-color: #e07b39;
  transform: scale(1.05);
}

@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

.animate {
  opacity: 0;
  transform: translateY(20px);
  animation: fadeInUp 0.6s ease-out forwards;
}
</style>
