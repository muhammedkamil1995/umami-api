<!-- src/views/admin/AdminDash.vue -->
<template>
  <div class="admin-wrapper">
    <AdminSidebar />
    <div class="admin-content">
      <UserNav />
      <main class="main-content animate visible">
        <router-view></router-view>
      </main>
    </div>
  </div>
</template>

<script>
import AdminSidebar from "@/components/AdminSidebar.vue";
import UserNav from "@/components/UserNav.vue";

export default {
  name: "AdminDash",
  components: {
    AdminSidebar,
    UserNav,
  },
};
</script>

<style scoped>
.admin-wrapper {
  display: flex !important;
  min-height: 100vh !important;
  background: #000 !important;
  color: #fff !important;
  font-family: "Helvetica Neue", Arial, sans-serif !important;
}

.admin-content {
  flex: 1 !important;
  padding: 20px !important;
  margin-left: 250px !important;
}

.main-content {
  padding: 40px !important;
  background: #0a0a0a !important;
  border-radius: 15px !important;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.4) !important;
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

.animate.visible {
  opacity: 1;
  transform: translateY(0);
}

@media (max-width: 768px) {
  .admin-content {
    margin-left: 0 !important;
  }
}
</style>
