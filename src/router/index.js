// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router';

const routes = [
  { path: '/', name: 'HomePage', component: () => import('../views/Home.vue') },
  { path: '/about', name: 'AboutPage', component: () => import('../views/About.vue') },
  { path: '/services', name: 'ServicesPage', component: () => import('../views/Services.vue') },
  { path: '/blogs', name: 'BlogsPage', component: () => import('../views/Blogs.vue') },
  { path: '/shop', name: 'ShopPage', component: () => import('../views/Shop.vue') },
  { path: '/product', name: 'ProductsListPage', component: () => import('../views/Product.vue') },
  { path: '/login', name: 'LoginPage', component: () => import('../views/Login.vue') },
  { path: '/register', name: 'RegisterPage', component: () => import('../views/Register.vue') },

  // User Dashboard Routes
  {
    path: '/dashboard',
    name: 'DashboardPage',
    component: () => import('../views/dashboard/Dashboard.vue'),
    children: [
      { path: '', redirect: 'overview' },
      { path: 'overview', name: 'Overview', component: () => import('../views/dashboard/Overview.vue') },
      { path: 'products', name: 'ProductsPage', component: () => import('../views/dashboard/Products.vue') },
      { path: 'cart', name: 'CartPage', component: () => import('../views/dashboard/Cart.vue') },
      { path: 'orders', name: 'OrdersPage', component: () => import('../views/dashboard/Orders.vue') },
      { path: 'wishlist', name: 'WishlistPage', component: () => import('../views/dashboard/Wishlist.vue') },
      { path: 'services', name: 'MyServices', component: () => import('../views/dashboard/MyServices.vue') },
      { path: 'profile', name: 'ProfilePage', component: () => import('../views/dashboard/Profile.vue') },
      { path: 'settings', name: 'SettingsPage', component: () => import('../views/dashboard/Settings.vue') },
      { path: 'chat', name: 'UserChat', component: () => import('../views/dashboard/Chat.vue') },
    ],
  },

  // Admin Dashboard Routes
  {
    path: '/admin',
    name: 'AdminDash',
    component: () => import('../views/admin/AdminDash.vue'),
    children: [
      { path: '', redirect: 'overview' },
      { path: 'overview', name: 'AdminOverview', component: () => import('../views/admin/AdminOverview.vue') },
      { path: 'chat', name: 'AdminChat', component: () => import('../views/admin/ChatView.vue') },
      { path: 'orders', name: 'AdminOrders', component: () => import('../views/admin/OrdersView.vue') },
      { path: 'payments', name: 'AdminPayments', component: () => import('../views/admin/PaymentsView.vue') },
      { path: 'users', name: 'AdminUsers', component: () => import('../views/admin/UsersView.vue') },
      { path: 'products', name: 'AdminProducts', component: () => import('../views/admin/ProductsView.vue') },
      { path: 'services', name: 'AdminServiceBookings', component: () => import('../views/admin/AdminServiceBookings.vue') },
      { path: 'online-users', name: 'AdminOnlineUsers', component: () => import('../views/admin/OnlineUsersView.vue') },
      { path: 'settings', name: 'AdminSettings', component: () => import('../views/admin/Settings.vue') },
    ],
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 };
  },
});

export default router;