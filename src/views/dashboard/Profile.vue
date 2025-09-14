<template>
  <div class="profile-page animate">
    <h2>Your Profile</h2>

    <div class="profile-card">
      <div class="profile-header">
        <img :src="user.avatar" alt="User Avatar" class="avatar" />
        <div>
          <h3>{{ user.name }}</h3>
          <p>{{ user.email }}</p>
        </div>
      </div>

      <form class="profile-form" @submit.prevent="saveProfile">
        <div class="form-group">
          <label for="name">Full Name</label>
          <input type="text" id="name" v-model="user.name" required />
        </div>

        <div class="form-group">
          <label for="email">Email Address</label>
          <input type="email" id="email" v-model="user.email" required />
        </div>

        <div class="form-group">
          <label for="address">Shipping Address</label>
          <textarea id="address" v-model="user.address" required></textarea>
        </div>

        <div class="form-group">
          <label for="password">Change Password</label>
          <input type="password" id="password" v-model="user.password" placeholder="Leave blank to keep current" />
        </div>

        <div class="form-actions">
          <button type="submit" class="save-button">Save Changes</button>
          <button type="button" class="delete-button" @click="deleteAccount">Delete Account</button>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ProfilePage',
  data() {
    return {
      user: {
        name: 'John Doe',
        email: 'john@example.com',
        address: '123 Lagos Street, Nigeria',
        password: '',
        avatar: 'https://i.pravatar.cc/100?img=12', // Placeholder avatar
      },
    };
  },
  methods: {
    saveProfile() {
      console.log('Saving profile:', this.user); // Replace with backend call
      alert('Profile updated successfully!');
    },
    deleteAccount() {
      const confirmDelete = confirm('Are you sure you want to delete your account?');
      if (confirmDelete) {
        console.log('Deleting account...'); // Replace with backend call
        alert('Account deleted.');
      }
    },
  },
};
</script>

<style scoped>
.profile-page {
  padding: 30px;
  color: #fff;
  background-color: #121212;
}

h2 {
  font-size: 2.5rem;
  color: #ff8c42;
  margin-bottom: 30px;
  text-align: center;
}

.profile-card {
  max-width: 600px;
  margin: 0 auto;
  background: #1a1a1a;
  padding: 30px;
  border-radius: 15px;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.5);
}

.profile-header {
  display: flex;
  align-items: center;
  gap: 20px;
  margin-bottom: 30px;
}

.avatar {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid #ff8c42;
}

.profile-header h3 {
  font-size: 1.5rem;
  margin-bottom: 5px;
}

.profile-header p {
  font-size: 0.95rem;
  color: #ccc;
}

.profile-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.form-group {
  display: flex;
  flex-direction: column;
}

.form-group label {
  margin-bottom: 5px;
  font-size: 1.1rem;
  color: #fff;
}

.form-group input,
.form-group textarea {
  padding: 12px;
  border-radius: 8px;
  border: 1px solid #333;
  background: #2a2a2a;
  color: #fff;
  font-size: 1rem;
  transition: border 0.3s ease;
}

.form-group input:focus,
.form-group textarea:focus {
  border: 1px solid #ff8c42;
  outline: none;
}

textarea {
  min-height: 100px;
  resize: vertical;
}

.form-actions {
  display: flex;
  gap: 15px;
  justify-content: flex-start;
  margin-top: 10px;
}

.save-button {
  background: #ff8c42;
  color: #fff;
  border: none;
  padding: 12px 24px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 1.1rem;
  font-weight: bold;
  transition: background 0.3s ease, transform 0.2s ease;
}

.save-button:hover {
  background: #e07b39;
  transform: scale(1.05);
}

.delete-button {
  background: #e74c3c;
  color: #fff;
  border: none;
  padding: 12px 24px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 1.1rem;
  font-weight: bold;
  transition: background 0.3s ease;
}

.delete-button:hover {
  background: #c0392b;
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

.animate {
  opacity: 0;
  transform: translateY(20px);
  animation: fadeInUp 0.6s ease-out forwards;
}
</style>
