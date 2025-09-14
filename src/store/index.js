import { createStore } from 'vuex';

export default createStore({
  state: {
    user: JSON.parse(localStorage.getItem('user')) || null,
    adminUsers: [
      { id: 1, name: 'John Doe', email: 'john@example.com', address: '123 Main St, Lagos', phone: '+2341234567890', profilePicture: '', role: 'USER' },
      { id: 2, name: 'Jane Smith', email: 'jane@example.com', address: '456 Broad St, Abuja', phone: '+2340987654321', profilePicture: '', role: 'USER' },
      { id: 3, name: 'Kamzy Coded', email: 'kamzycoded@gmail.com', address: '789 Park Ave, Port Harcourt', phone: '+2345555555555', profilePicture: '', role: 'USER' },
      { id: 4, name: 'Admin User', email: 'admin@example.com', address: '101 Admin Rd, Lagos', phone: '+2341111111111', profilePicture: '', role: 'ADMIN' },
    ],
    adminProducts: [
      {
        id: 1,
        name: "Luxurious Elixir Rough",
        price: 25000,
        volume: "100ml",
        category: "Fragrance",
        description: "A rugged and sophisticated fragrance for men.",
        image: require("@/assets/images/Old_balck_perfume.png"),
        selectedImages: [require("@/assets/images/Old_balck_perfume.png")],
        discountedPrice: null,
        taxIncluded: true,
        stockQuantity: 150,
        stockStatus: "In Stock",
        unlimitedStock: false,
        isFeatured: true,
        productTags: ["Bestseller"],
      },
      {
        id: 2,
        name: "The Golden Legacy",
        price: 30000,
        volume: "50ml",
        category: "Perfume",
        description: "A rich and timeless perfume, perfect for special occasions.",
        image: require("@/assets/images/Old_gold_perfume.png"),
        selectedImages: [require("@/assets/images/Old_gold_perfume.png")],
        discountedPrice: null,
        taxIncluded: true,
        stockQuantity: 80,
        stockStatus: "In Stock",
        unlimitedStock: false,
        isFeatured: false,
        productTags: ["Limited Edition"],
      },
      {
        id: 3,
        name: "Luxurious Elixir",
        price: 28000,
        volume: "50ml",
        category: "Fragrance",
        description: "A sophisticated blend for daily elegance.",
        image: require("@/assets/images/Old_perfume.png"),
        selectedImages: [require("@/assets/images/Old_perfume.png")],
        discountedPrice: null,
        taxIncluded: true,
        stockQuantity: 200,
        stockStatus: "In Stock",
        unlimitedStock: false,
        isFeatured: false,
        productTags: [],
      },
      {
        id: 4,
        name: "Luxurious Essence",
        price: 26000,
        volume: "100ml",
        category: "Perfume",
        description: "Fresh and vibrant, a perfect everyday scent.",
        image: require("@/assets/images/nice_perfume.png"),
        selectedImages: [require("@/assets/images/nice_perfume.png")],
        discountedPrice: null,
        taxIncluded: true,
        stockQuantity: 120,
        stockStatus: "In Stock",
        unlimitedStock: false,
        isFeatured: true,
        productTags: ["New Arrival"],
      },
      {
        id: 5,
        name: "Mystic Aura Blend",
        price: 27500,
        volume: "75ml",
        category: "Fragrance",
        description: "An enigmatic and deep aroma with a hint of mystery.",
        image: require("@/assets/images/product_placeholder_1.png"),
        selectedImages: [require("@/assets/images/product_placeholder_1.png")],
        discountedPrice: null,
        taxIncluded: false,
        stockQuantity: 90,
        stockStatus: "In Stock",
        unlimitedStock: false,
        isFeatured: false,
        productTags: ["Exclusive"],
      },
      {
        id: 6,
        name: "Timeless Charm",
        price: 32000,
        volume: "100ml",
        category: "Perfume",
        description: "A classic and enduring scent that leaves a lasting impression.",
        image: require("@/assets/images/product_placeholder_2.png"),
        selectedImages: [require("@/assets/images/product_placeholder_2.png")],
        discountedPrice: null,
        taxIncluded: true,
        stockQuantity: 70,
        stockStatus: "In Stock",
        unlimitedStock: false,
        isFeatured: true,
        productTags: ["Bestseller"],
      },
      {
        id: 7,
        name: "Velvet Embrace",
        price: 29000,
        volume: "60ml",
        category: "Fragrance",
        description: "Soft and alluring, like a gentle, warm hug.",
        image: require("@/assets/images/product_placeholder_3.png"),
        selectedImages: [require("@/assets/images/product_placeholder_3.png")],
        discountedPrice: null,
        taxIncluded: false,
        stockQuantity: 110,
        stockStatus: "In Stock",
        unlimitedStock: false,
        isFeatured: false,
        productTags: [],
      },
      {
        id: 8,
        name: "Midnight Bloom",
        price: 31500,
        volume: "90ml",
        category: "Perfume",
        description: "A captivating floral scent that blossoms under the night sky.",
        image: require("@/assets/images/product_placeholder_4.png"),
        selectedImages: [require("@/assets/images/product_placeholder_4.png")],
        discountedPrice: null,
        taxIncluded: true,
        stockQuantity: 60,
        stockStatus: "Low Stock",
        unlimitedStock: false,
        isFeatured: true,
        productTags: ["Seasonal"],
      },
      {
        id: 9,
        name: "Sandalwood Serenity",
        price: 24000,
        volume: "50ml",
        category: "Fragrance",
        description: "Calm and earthy, bringing a sense of peace and tranquility.",
        image: require("@/assets/images/product_placeholder_5.png"),
        selectedImages: [require("@/assets/images/product_placeholder_5.png")],
        discountedPrice: null,
        taxIncluded: false,
        stockQuantity: 180,
        stockStatus: "In Stock",
        unlimitedStock: false,
        isFeatured: false,
        productTags: [],
      },
      {
        id: 10,
        name: "Ocean Whisper",
        price: 26500,
        volume: "100ml",
        category: "Perfume",
        description: "A refreshing marine scent reminiscent of ocean breezes.",
        image: require("@/assets/images/product_placeholder_6.png"),
        selectedImages: [require("@/assets/images/product_placeholder_6.png")],
        discountedPrice: null,
        taxIncluded: true,
        stockQuantity: 130,
        stockStatus: "In Stock",
        unlimitedStock: false,
        isFeatured: false,
        productTags: ["New Arrival"],
      },
      {
        id: 11,
        name: "Enchanted Forest",
        price: 33000,
        volume: "75ml",
        category: "Fragrance",
        description: "Woody and mystical, like a walk through an ancient, magical forest.",
        image: require("@/assets/images/product_placeholder_7.png"),
        selectedImages: [require("@/assets/images/product_placeholder_7.png")],
        discountedPrice: null,
        taxIncluded: false,
        stockQuantity: 40,
        stockStatus: "Low Stock",
        unlimitedStock: false,
        isFeatured: true,
        productTags: ["Limited Edition"],
      },
      {
        id: 12,
        name: "Citrus Zest",
        price: 22000,
        volume: "50ml",
        category: "Perfume",
        description: "Bright and invigorating, a burst of fresh citrus energy.",
        image: require("@/assets/images/product_placeholder_8.png"),
        selectedImages: [require("@/assets/images/product_placeholder_8.png")],
        discountedPrice: null,
        taxIncluded: true,
        stockQuantity: 220,
        stockStatus: "In Stock",
        unlimitedStock: false,
        isFeatured: false,
        productTags: [],
      },
    ],
    adminOrders: [
      { id: "#ORD0001", customerName: "Alice Smith", productName: "Luxurious Elixir Rough", date: "01-01-2025", price: 25000, paymentStatus: "Paid", status: "Delivered" },
      { id: "#ORD0002", customerName: "Bob Johnson", productName: "The Golden Legacy", date: "01-01-2025", price: 55000, paymentStatus: "Unpaid", status: "Pending" },
      { id: "#ORD0003", customerName: "Charlie Brown", productName: "Luxurious Elixir", date: "01-01-2025", price: 15000, paymentStatus: "Paid", status: "Delivered" },
      { id: "#ORD0004", customerName: "Diana Prince", productName: "Luxurious Essence", date: "01-01-2025", price: 8000, paymentStatus: "Paid", status: "Shipped" },
      { id: "#ORD0005", customerName: "Eve Adams", productName: "Mystic Aura Blend", date: "02-01-2025", price: 12000, paymentStatus: "Paid", status: "Pending" },
      { id: "#ORD0006", customerName: "Frank Green", productName: "Timeless Charm", date: "02-01-2025", price: 30000, paymentStatus: "Unpaid", status: "Canceled" },
      { id: "#ORD0007", customerName: "Grace Hall", productName: "Velvet Embrace", date: "03-01-2025", price: 25000, paymentStatus: "Paid", status: "Shipped" },
      { id: "#ORD0008", customerName: "Henry White", productName: "Midnight Bloom", date: "03-01-2025", price: 55000, paymentStatus: "Paid", status: "Delivered" },
    ],
    adminPayments: [
      { id: '#CUST001', name: 'John Doe', date: '01-01-2025', total: 2904, method: 'CC', status: 'Complete' },
      { id: '#CUST001', name: 'John Doe', date: '01-01-2025', total: 2904, method: 'PayPal', status: 'Complete' },
      { id: '#CUST001', name: 'John Doe', date: '01-01-2025', total: 2904, method: 'Bank', status: 'Complete' },
      { id: '#CUST001', name: 'Jane Smith', date: '01-01-2025', total: 2904, method: 'CC', status: 'Canceled' },
      { id: '#CUST001', name: 'Emily Davis', date: '01-01-2025', total: 2904, method: 'PayPal', status: 'Pending' },
      { id: '#CUST001', name: 'Jane Smith', date: '01-01-2025', total: 2904, method: 'Bank', status: 'Canceled' },
      { id: '#CUST001', name: 'John Doe', date: '01-01-2025', total: 2904, method: 'CC', status: 'Complete' },
      { id: '#CUST001', name: 'Emily Davis', date: '01-01-2025', total: 2904, method: 'PayPal', status: 'Pending' },
      { id: '#CUST001', name: 'Jane Smith', date: '01-01-2025', total: 2904, method: 'Bank', status: 'Canceled' },
    ],
    totalRevenue: 15045, // Example data
    completedTransactions: 3150, // Example data
    pendingTransactions: 150, // Example data
    failedTransactions: 75, // Example data
    adminOnlineUsers: 42,
    adminMessages: [
      { id: 1, userId: 'kamzycoded@gmail.com', sender: 'kamzycoded@gmail.com', text: 'Hello, how can I help you?', timestamp: '2025-07-11 10:00', read: false },
      { id: 2, userId: 'kamzycoded@gmail.com', sender: 'admin', text: 'I have a question about Product A.', timestamp: '2025-07-11 10:05', read: true },
    ],
    bookings: [],
  },
  mutations: {
    SET_USER(state, user) {
      state.user = user;
      localStorage.setItem('user', JSON.stringify(user));
    },
    CLEAR_USER(state) {
      state.user = null;
      localStorage.removeItem('user');
    },
    SET_ADMIN_USERS(state, users) {
      state.adminUsers = users;
    },
    ADD_ADMIN_USER(state, user) {
      state.adminUsers.push(user);
    },
    UPDATE_ADMIN_USER(state, updatedUser) {
      const index = state.adminUsers.findIndex(u => u.id === updatedUser.id);
      if (index !== -1) state.adminUsers.splice(index, 1, updatedUser);
    },
    DELETE_ADMIN_USER(state, userId) {
      state.adminUsers = state.adminUsers.filter(u => u.id !== userId);
    },
    SET_ADMIN_PRODUCTS(state, products) {
      state.adminProducts = products;
    },
    ADD_ADMIN_PRODUCT(state, product) {
      state.adminProducts.push(product);
    },
    UPDATE_ADMIN_PRODUCT(state, updatedProduct) {
      const index = state.adminProducts.findIndex(p => p.id === updatedProduct.id);
      if (index !== -1) {
        state.adminProducts.splice(index, 1, updatedProduct);
      }
    },
    DELETE_ADMIN_PRODUCT(state, productId) {
      state.adminProducts = state.adminProducts.filter(p => p.id !== productId);
    },
    SET_ADMIN_ORDERS(state, orders) {
      state.adminOrders = orders;
    },
    SET_ADMIN_PAYMENTS(state, payments) {
      state.adminPayments = payments;
    },
    SET_TOTAL_REVENUE(state, revenue) {
      state.totalRevenue = revenue;
    },
    SET_COMPLETED_TRANSACTIONS(state, count) {
      state.completedTransactions = count;
    },
    SET_PENDING_TRANSACTIONS(state, count) {
      state.pendingTransactions = count;
    },
    SET_FAILED_TRANSACTIONS(state, count) {
      state.failedTransactions = count;
    },
    SET_ADMIN_ONLINE_USERS(state, count) {
      state.adminOnlineUsers = count;
    },
    ADD_ADMIN_MESSAGE(state, message) {
      state.adminMessages.push(message);
    },
    MARK_MESSAGE_READ(state, messageId) {
      const message = state.adminMessages.find(msg => msg.id === messageId);
      if (message) message.read = true;
    },
    SET_BOOKINGS(state, bookings) {
      state.bookings = bookings;
    },
    UPDATE_BOOKING_STATUS(state, { bookingId, status }) {
      const booking = state.bookings.find(b => b.id === bookingId);
      if (booking) booking.status = status;
    },
  },
  actions: {
    login({ commit }, user) {
      commit('SET_USER', user);
    },
    logout({ commit }) {
      commit('CLEAR_USER');
    },
    fetchAdminUsers({ commit, state }) {
      commit('SET_ADMIN_USERS', state.adminUsers);
    },
    addAdminUser({ commit, state }, user) {
      const newUser = { ...user, id: state.adminUsers.length + 1 };
      commit('ADD_ADMIN_USER', newUser);
    },
    updateAdminUser({ commit }, user) {
      commit('UPDATE_ADMIN_USER', user);
    },
    deleteAdminUser({ commit }, userId) {
      commit('DELETE_ADMIN_USER', userId);
    },
    fetchAdminProducts({ commit, state }) {
      const productsWithImages = state.adminProducts.map(p => ({
        ...p,
        selectedImages: p.image ? [p.image] : [],
        stockQuantity: p.stockQuantity !== null ? p.stockQuantity : 0,
        unlimitedStock: p.unlimitedStock || false,
        isFeatured: p.isFeatured || false,
        productTags: p.productTags || [],
      }));
      commit('SET_ADMIN_PRODUCTS', productsWithImages);
    },
    addAdminProduct({ commit, state }, product) {
      const newProduct = { ...product, id: state.adminProducts.length + 1 };
      commit('ADD_ADMIN_PRODUCT', newProduct);
    },
    updateAdminProduct({ commit }, product) {
      commit('UPDATE_ADMIN_PRODUCT', product);
    },
    deleteAdminProduct({ commit }, productId) {
      commit('DELETE_ADMIN_PRODUCT', productId);
    },
    fetchAdminOrders({ commit, state }) {
      const ordersWithImages = state.adminOrders.map(order => {
        const product = state.adminProducts.find(p => p.name === order.productName);
        return {
          ...order,
          productImage: product ? product.image : '',
        };
      });
      commit('SET_ADMIN_ORDERS', ordersWithImages);
    },
    fetchAdminPayments({ commit, state }) {
      commit('SET_ADMIN_PAYMENTS', state.adminPayments);
    },
    fetchPaymentAnalytics({ commit, state }) {
      // Simulate fetching or calculating these values
      commit('SET_TOTAL_REVENUE', state.totalRevenue);
      commit('SET_COMPLETED_TRANSACTIONS', state.completedTransactions);
      commit('SET_PENDING_TRANSACTIONS', state.pendingTransactions);
      commit('SET_FAILED_TRANSACTIONS', state.failedTransactions);
    },
    updateAdminOnlineUsers({ commit }, count) {
      commit('SET_ADMIN_ONLINE_USERS', count);
    },
    sendAdminMessage({ commit, state }, message) {
      const newMessage = { ...message, id: state.adminMessages.length + 1 };
      commit('ADD_ADMIN_MESSAGE', newMessage);
    },
    markMessageRead({ commit }, messageId) {
      commit('MARK_MESSAGE_READ', messageId);
    },
    fetchUserBookings({ commit }, userId) {
      const userBookings = [
        {
          id: 1,
          service_name: 'Personal Fragrance Consultation',
          service_image: `<svg width="50" height="50" viewBox="0 0 300 200" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="300" height="200" fill="#1a1a1a"/><path d="M150 40C150 30 140 20 130 20H110C100 20 90 30 90 40V80C90 90 100 100 110 100H130C140 100 150 90 150 80V40Z" fill="#ff8c42"/><path d="M120 100V120C120 140 140 160 150 180C160 160 180 140 180 120V100H120Z" fill="#e07b3a"/><circle cx="150" cy="40" r="10" fill="#fff"/><path d="M140 60H160V70H140V60Z" fill="#ccc"/></svg>`,
          booking_date: '2025-07-15 10:00:00',
          status: 'CONFIRMED',
          user_id: 3,
          description: 'Discover your signature scent with our expert guidance.',
        },
        {
          id: 2,
          service_name: 'Custom Fragrance Creation',
          service_image: `<svg width="50" height="50" viewBox="0 0 300 200" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="300" height="200" fill="#1a1a1a"/><path d="M140 50C140 45 135 40 130 40H110C105 40 100 45 100 50V90C100 95 105 100 110 100H130C135 100 140 95 140 90V50Z" fill="#ff8c42"/><path d="M120 100V130C120 150 140 170 150 180C160 170 180 150 180 130V100H120Z" fill="#e07b3a"/><path d="M130 30C135 30 140 25 140 20C140 15 135 10 130 10C125 10 120 15 120 20C120 25 125 30 130 30Z" fill="#fff"/></svg>`,
          booking_date: '2025-07-16 14:00:00',
          status: 'PENDING',
          user_id: 3,
          description: 'Design your own unique perfume with our master perfumers.',
        },
        {
          id: 3,
          service_name: 'Fragrance Events and Workshops',
          service_image: `<svg width="50" height="50" viewBox="0 0 300 200" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="300" height="200" fill="#1a1a1a"/><path d="M110 50C110 40 120 30 130 30H170C180 30 190 40 190 50V120H110V50Z" fill="#ff8c42"/><path d="M130 120V150C130 160 140 170 150 170C160 170 170 160 170 150V120H130Z" fill="#e07b3a"/><circle cx="150" cy="50" r="10" fill="#fff"/></svg>`,
          booking_date: '2025-07-17 16:00:00',
          status: 'PENDING',
          user_id: 3,
          description: 'Immerse yourself in the world of perfumery through our exclusive events.',
        },
        {
          id: 4,
          service_name: 'Scented Gift Selection',
          service_image: `<svg width="50" height="50" viewBox="0 0 300 200" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="300" height="200" fill="#1a1a1a"/><path d="M100 60H200V140H100V60Z" fill="#ff8c42"/><path d="M120 40C120 30 130 20 140 20C150 20 160 30 160 40V60H120V40Z" fill="#e07b3a"/><path d="M150 60V140" stroke="#fff" stroke-width="4"/><circle cx="150" cy="100" r="10" fill="#fff"/></svg>`,
          booking_date: '2025-07-18 12:00:00',
          status: 'CONFIRMED',
          user_id: 3,
          description: 'Make every gift unforgettable with ideal fragrances.',
        },
        {
          id: 5,
          service_name: 'Corporate Gifting Solutions',
          service_image: `<svg width="50" height="50" viewBox="0 0 300 200" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="300" height="200" fill="#1a1a1a"/><path d="M100 60H200V140H100V60Z" fill="#ff8c42"/><path d="M130 40C130 30 140 20 150 20C160 20 170 30 170 40V60H130V40Z" fill="#e07b3a"/><path d="M100 100H200" stroke="#fff" stroke-width="4"/><circle cx="150" cy="100" r="15" fill="#fff"/></svg>`,
          booking_date: '2025-07-19 09:00:00',
          status: 'PENDING',
          user_id: 3,
          description: 'Elevate corporate gifting with luxurious fragrances.',
        },
      ];
      const filteredBookings = userBookings.filter(b => b.user_id === userId);
      commit('SET_BOOKINGS', filteredBookings);
    },
    fetchAllBookings({ commit }, status = '') {
      const allBookings = [
        {
          id: 1,
          service_name: 'Personal Fragrance Consultation',
          service_image: `<svg width="50" height="50" viewBox="0 0 300 200" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="300" height="200" fill="#1a1a1a"/><path d="M150 40C150 30 140 20 130 20H110C100 20 90 30 90 40V80C90 90 100 100 110 100H130C140 100 150 90 150 80V40Z" fill="#ff8c42"/><path d="M120 100V120C120 140 140 160 150 180C160 160 180 140 180 120V100H120Z" fill="#e07b3a"/><circle cx="150" cy="40" r="10" fill="#fff"/><path d="M140 60H160V70H140V60Z" fill="#ccc"/></svg>`,
          user_name: 'Kamzee',
          user_email: 'kamzycoded@gmail.com',
          booking_date: '2025-07-15 10:00:00',
          status: 'CONFIRMED',
          description: 'Discover your signature scent with our expert guidance.',
        },
        {
          id: 2,
          service_name: 'Custom Fragrance Creation',
          service_image: `<svg width="50" height="50" viewBox="0 0 300 200" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="300" height="200" fill="#1a1a1a"/><path d="M140 50C140 45 135 40 130 40H110C105 40 100 45 100 50V90C100 95 105 100 110 100H130C135 100 140 95 140 90V50Z" fill="#ff8c42"/><path d="M120 100V130C120 150 140 170 150 180C160 170 180 150 180 130V100H120Z" fill="#e07b3a"/><path d="M130 30C135 30 140 25 140 20C140 15 135 10 130 10C125 10 120 15 120 20C120 25 125 30 130 30Z" fill="#fff"/></svg>`,
          user_name: 'Kamil',
          user_email: 'kamzeemazeratti@gmail.com',
          booking_date: '2025-07-16 14:00:00',
          status: 'PENDING',
          description: 'Design your own unique perfume with our master perfumers.',
        },
        {
          id: 3,
          service_name: 'Fragrance Events and Workshops',
          service_image: `<svg width="50" height="50" viewBox="0 0 300 200" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="300" height="200" fill="#1a1a1a"/><path d="M110 50C110 40 120 30 130 30H170C180 30 190 40 190 50V120H110V50Z" fill="#ff8c42"/><path d="M130 120V150C130 160 140 170 150 170C160 170 170 160 170 150V120H130Z" fill="#e07b3a"/><circle cx="150" cy="50" r="10" fill="#fff"/></svg>`,
          user_name: 'Kamzee',
          user_email: 'kamzycoded@gmail.com',
          booking_date: '2025-07-17 16:00:00',
          status: 'PENDING',
          description: 'Immerse yourself in the world of perfumery through our exclusive events.',
        },
        {
          id: 4,
          service_name: 'Scented Gift Selection',
          service_image: `<svg width="50" height="50" viewBox="0 0 300 200" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="300" height="200" fill="#1a1a1a"/><path d="M100 60H200V140H100V60Z" fill="#ff8c42"/><path d="M120 40C120 30 130 20 140 20C150 20 160 30 160 40V60H120V40Z" fill="#e07b3a"/><path d="M150 60V140" stroke="#fff" stroke-width="4"/><circle cx="150" cy="100" r="10" fill="#fff"/></svg>`,
          user_name: 'Kamil',
          user_email: 'kamzeemazeratti@gmail.com',
          booking_date: '2025-07-18 12:00:00',
          status: 'CONFIRMED',
          description: 'Make every gift unforgettable with ideal fragrances.',
        },
        {
          id: 5,
          service_name: 'Corporate Gifting Solutions',
          service_image: `<svg width="50" height="50" viewBox="0 0 300 200" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="300" height="200" fill="#1a1a1a"/><path d="M100 60H200V140H100V60Z" fill="#ff8c42"/><path d="M130 40C130 30 140 20 150 20C160 20 170 30 170 40V60H130V40Z" fill="#e07b3a"/><path d="M100 100H200" stroke="#fff" stroke-width="4"/><circle cx="150" cy="100" r="15" fill="#fff"/></svg>`,
          booking_date: '2025-07-19 09:00:00',
          status: 'PENDING',
          user_id: 3,
          description: 'Elevate corporate gifting with luxurious fragrances.',
        },
      ];
      commit('SET_BOOKINGS', status ? allBookings.filter(b => b.status === status) : allBookings);
    },
    updateBookingStatus({ commit }, { bookingId, status }) {
      commit('UPDATE_BOOKING_STATUS', { bookingId, status });
    },
  },
  getters: {
    isAuthenticated: state => !!state.user,
    userRole: state => state.user?.role || null,
    userBookings: state => state.bookings,
    allBookings: state => state.bookings,
  },
});