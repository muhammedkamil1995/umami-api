<!-- src/views/Login.vue -->
<template>
  <div class="auth-wrapper">
    <HeaderNav />
    <section class="auth-container">
      <div class="auth-background"></div>
      <div class="auth-form-container">
        <div class="auth-form">
          <h2>Login to Umami</h2>
          <p>Access your account to explore luxury fragrances or manage as an admin.</p>
          <div v-if="errorMessage" class="error-message">{{ errorMessage }}</div>
          <form @submit.prevent="handleLogin">
            <div class="form-group">
              <label for="email">Email Address</label>
              <input
                type="email"
                id="email"
                v-model="email"
                placeholder="Enter your email (e.g., admin@example.com)"
                required
              />
            </div>
            <div class="form-group">
              <label for="password">Password</label>
              <input
                type="password"
                id="password"
                v-model="password"
                placeholder="Enter your password (e.g., admin123)"
                required
              />
            </div>
            <div class="form-options">
              <label class="remember-me">
                <input type="checkbox" v-model="rememberMe" />
                Remember Me
              </label>
              <a href="#" class="forgot-password">Forgot Password?</a>
            </div>
            <button type="submit" class="auth-button">Login</button>
          </form>
          <div class="social-login">
            <p>Or login with</p>
            <div class="social-buttons">
              <button class="social-button google" @click="handleSocialLogin('google')">
                <svg
                  class="social-icon"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M12.24 10.667H7.406v2.667h4.834c-.414 1.333-1.747 2.667-4.834 2.667-2.894 0-5.24-2.346-5.24-5.334s2.346-5.334 5.24-5.334c1.36 0 2.587.533 3.467 1.4l1.894-1.894C10.827 3.133 8.72 2 6.167 2 2.76 2 0 4.76 0 8.167s2.76 6.167 6.167 6.167c3.614 0 6.167-2.553 6.167-6.167v-.667z"
                  />
                </svg>
                Google
              </button>
              <button class="social-button apple" @click="handleSocialLogin('apple')">
                <svg
                  class="social-icon"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M17.05 20.4c-.8.9-1.8 1.3-2.8 1.3-1.2 0-2.3-.6-3.3-1.8-1-.9-1.8-2.1-2.7-3.5-1.2-1.9-2-3.7-2-5.5 0-2.8 1.8-4.6 3.7-4.6 1 0 1.9.4 2.7 1 .6.5 1.1 1.1 1.4 1.8.4-.7.9-1.3 1.5-1.8 1-.6 2.1-1 3.2-1 2.2 0 4 1.8 4 4.5 0 2.4-1.3 4.5-3.3 6.1zM12 3.5c0 1.1.9 2 2 2s2-.9 2-2-1-2-2-2-2 .9-2 2z"
                  />
                </svg>
                Apple
              </button>
              <button
                class="social-button facebook"
                @click="handleSocialLogin('facebook')"
              >
                <svg
                  class="social-icon"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.76 0 2.023.116 2.023.116v2.801h-1.143c-1.148 0-1.507.698-1.507 1.717v1.897h2.868l-.41 3.667h-2.458v7.98c6.755-.236 11.965-5.694 11.965-12.024C24 5.477 18.523 0 12 0 5.477 0 0 5.477 0 12c0 6.33 5.21 11.788 11.965 12.024"
                  />
                </svg>
                Facebook
              </button>
              <button class="social-button x" @click="handleSocialLogin('x')">
                <svg
                  class="social-icon"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932 6.064-6.933zM16.684 20.623h2.045L7.316 3.377H5.17l11.514 17.246z"
                  />
                </svg>
                X
              </button>
            </div>
          </div>
          <p class="auth-switch">
            Don't have an account? <router-link to="/register">Register</router-link>
          </p>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import HeaderNav from "@/components/HeaderNav.vue";

export default {
  name: "LoginPage",
  components: {
    HeaderNav,
  },
  data() {
    return {
      email: "",
      password: "",
      rememberMe: false,
      errorMessage: "",
    };
  },
  methods: {
    handleLogin() {
      // Demo user credentials
      const demoUserEmail = "kamzycoded@gmail.com";
      const demoUserPassword = "password1995";
      // Demo admin credentials
      const demoAdminEmail = "admin@example.com";
      const demoAdminPassword = "admin123";

      if (
        this.email.trim().toLowerCase() === demoUserEmail &&
        this.password === demoUserPassword
      ) {
        // Store user data with role
        localStorage.setItem("user", JSON.stringify({ email: this.email, role: "user" }));
        this.$router.push("/dashboard/overview");
        this.errorMessage = "";
      } else if (
        this.email.trim().toLowerCase() === demoAdminEmail &&
        this.password === demoAdminPassword
      ) {
        // Store admin data with role
        localStorage.setItem(
          "user",
          JSON.stringify({ email: this.email, role: "admin" })
        );
        this.$router.push("/admin/overview");
        this.errorMessage = "";
      } else {
        this.errorMessage =
          "Invalid email or password. Try demo credentials: User (kamzycoded@gmail.com/password1995) or Admin (admin@example.com/admin123)";
      }
    },
    handleSocialLogin(provider) {
      console.log(`Login with ${provider}`);
      alert(`Demo social login with ${provider} is not available.`);
    },
  },
};
</script>

<style scoped>
.auth-wrapper {
  width: 100%;
  min-height: 100vh;
  background: #000;
  color: #fff;
  font-family: "Helvetica Neue", Arial, sans-serif;
  position: relative;
  overflow-y: auto;
}

.auth-container {
  display: flex;
  min-height: calc(100vh - 80px);
  margin-top: 80px;
}

.auth-background {
  flex: 1;
  background: url("@/assets/images/still-life.jpg") no-repeat center / cover;
  min-height: 100%;
  position: sticky;
  top: 80px;
}

.auth-form-container {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 60px 10%;
  background: #0a0a0a;
  min-height: 100%;
}

.auth-form {
  max-width: 500px;
  width: 100%;
  text-align: left;
}

.auth-form h2 {
  font-size: 3.2rem;
  font-weight: 700;
  color: #ff8c42;
  margin-bottom: 15px;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
  animation: fadeInUp 1s ease-out forwards;
}

.auth-form p {
  font-size: 1.2rem;
  color: #eee;
  margin-bottom: 30px;
  animation: fadeInUp 1s ease-out forwards;
  animation-delay: 0.2s;
}

.error-message {
  color: #ff4d4d;
  font-size: 1rem;
  margin-bottom: 20px;
  text-align: center;
  background: rgba(255, 77, 77, 0.1);
  padding: 10px;
  border-radius: 5px;
}

.form-group {
  margin-bottom: 25px;
}

.form-group label {
  display: block;
  font-size: 1.1rem;
  color: #eee;
  margin-bottom: 10px;
}

.form-group input {
  width: 100%;
  padding: 14px;
  background: transparent;
  border: none;
  border-bottom: 2px solid #444;
  color: #fff;
  font-size: 1.1rem;
  outline: none;
  transition: border-color 0.3s ease;
}

.form-group input:focus {
  border-color: #ff8c42;
}

.form-options {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 25px;
}

.remember-me {
  display: flex;
  align-items: center;
  font-size: 0.95rem;
  color: #eee;
}

.remember-me input {
  margin-right: 8px;
}

.forgot-password {
  color: #ff8c42;
  text-decoration: none;
  font-size: 0.95rem;
}

.forgot-password:hover {
  text-decoration: underline;
}

.auth-button {
  width: 100%;
  background: #ff8c42;
  color: #fff;
  border: none;
  padding: 16px;
  border-radius: 8px;
  font-size: 1.2rem;
  font-weight: bold;
  cursor: pointer;
  transition: background-color 0.3s ease, transform 0.2s ease, box-shadow 0.3s ease;
  animation: fadeInUp 1s ease-out forwards;
  animation-delay: 0.4s;
}

.auth-button:hover {
  background-color: #e07b3a;
  transform: scale(1.05);
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.4);
}

.social-login {
  margin: 30px 0;
  text-align: center;
}

.social-login p {
  font-size: 0.95rem;
  color: #ccc;
  margin-bottom: 15px;
}

.social-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  justify-content: center;
}

.social-button {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 20px;
  border: 1px solid #444;
  border-radius: 8px;
  background: transparent;
  color: #fff;
  font-size: 0.95rem;
  cursor: pointer;
  transition: background-color 0.3s ease, border-color 0.3s ease, transform 0.2s ease;
}

.social-button:hover {
  background: #252525;
  border-color: #ff8c42;
  transform: scale(1.05);
}

.social-button.google svg path {
  fill: #fff;
}
.social-button.apple svg path {
  fill: #fff;
}
.social-button.facebook svg path {
  fill: #fff;
}
.social-button.x svg path {
  fill: #fff;
}

.social-icon {
  width: 20px;
  height: 20px;
}

.auth-switch {
  text-align: center;
  font-size: 0.95rem;
  color: #ccc;
  animation: fadeInUp 1s ease-out forwards;
  animation-delay: 0.6s;
}

.auth-switch a {
  color: #ff8c42;
  text-decoration: none;
}

.auth-switch a:hover {
  text-decoration: underline;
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

@media (max-width: 1024px) {
  .auth-container {
    flex-direction: column;
  }
  .auth-background {
    min-height: 300px;
    position: static;
  }
  .auth-form-container {
    padding: 60px 5%;
  }
  .auth-form h2 {
    font-size: 2.8rem;
  }
}

@media (max-width: 768px) {
  .auth-form-container {
    padding: 40px 5%;
  }
  .auth-form h2 {
    font-size: 2.4rem;
  }
  .auth-form p {
    font-size: 1.1rem;
  }
  .auth-button {
    font-size: 1.1rem;
    padding: 14px;
  }
}

@media (max-width: 480px) {
  .auth-form-container {
    padding: 30px 5%;
  }
  .auth-form h2 {
    font-size: 2rem;
  }
  .auth-form p {
    font-size: 1rem;
  }
  .form-group input {
    font-size: 1rem;
    padding: 12px;
  }
  .social-button {
    font-size: 0.9rem;
    padding: 10px 15px;
  }
}
</style>
