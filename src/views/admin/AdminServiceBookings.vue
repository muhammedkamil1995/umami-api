<!-- src/views/admin/AdminServiceBookings.vue -->
<template>
  <div class="admin-service-bookings">
    <section class="bookings-content">
      <h2>Manage Service Bookings</h2>
      <p class="subtitle">
        Review and manage customer bookings to ensure a seamless fragrance experience.
      </p>
      <div class="filters-search">
        <select v-model="statusFilter" @change="filterBookings">
          <option value="">All Statuses</option>
          <option value="PENDING">Pending</option>
          <option value="CONFIRMED">Confirmed</option>
          <option value="CANCELLED">Cancelled</option>
        </select>
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Search by service or user..."
          @input="filterBookings"
        />
      </div>
      <div v-if="paginatedBookings.length" class="bookings-table">
        <table>
          <thead>
            <tr>
              <th>Service</th>
              <th>User</th>
              <th>Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="(booking, index) in paginatedBookings"
              :key="booking.id"
              class="booking-row"
              :style="{ '--index': index }"
            >
              <td>
                <div class="service-info">
                  <div
                    class="service-icon"
                    v-html="getServiceSvg(booking.service_name)"
                  ></div>
                  <span>{{ booking.service_name }}</span>
                </div>
              </td>
              <td>
                {{ booking.user_name }}<br /><small>{{ booking.user_email }}</small>
              </td>
              <td>{{ formatDate(booking.booking_date) }}</td>
              <td>
                <span :class="statusClass(booking.status)">{{ booking.status }}</span>
              </td>
              <td>
                <div class="actions">
                  <button
                    v-if="booking.status === 'PENDING'"
                    @click="openModal(booking, 'confirm')"
                    class="action-btn confirm"
                  >
                    Confirm
                  </button>
                  <button
                    v-if="booking.status !== 'CANCELLED'"
                    @click="openModal(booking, 'cancel')"
                    class="action-btn cancel"
                  >
                    Cancel
                  </button>
                  <router-link
                    :to="`/admin/chat?user=${booking.user_email}`"
                    class="action-btn contact"
                  >
                    Contact
                  </router-link>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
        <div class="pagination">
          <button
            :disabled="currentPage === 1"
            @click="currentPage--"
            class="pagination-btn"
          >
            Previous
          </button>
          <span class="page-info">Page {{ currentPage }} of {{ totalPages }}</span>
          <button
            :disabled="currentPage === totalPages"
            @click="currentPage++"
            class="pagination-btn"
          >
            Next
          </button>
        </div>
      </div>
      <p v-else class="no-bookings">No bookings found for the selected criteria.</p>
      <transition name="modal">
        <div v-if="showModal" class="modal-overlay">
          <div class="modal">
            <h3>
              {{ modalAction === "confirm" ? "Confirm Booking" : "Cancel Booking" }}
            </h3>
            <p>
              Are you sure you want to {{ modalAction }} the booking for
              <strong>{{ selectedBooking?.service_name }}</strong> by
              <strong>{{ selectedBooking?.user_name }}</strong
              >?
            </p>
            <div class="modal-actions">
              <button
                class="modal-btn"
                :class="{
                  'confirm-btn': modalAction === 'confirm',
                  'cancel-btn': modalAction === 'cancel',
                }"
                @click="
                  updateBookingStatus({
                    bookingId: selectedBooking.id,
                    status: modalAction.toUpperCase(),
                  })
                "
              >
                {{ modalAction === "confirm" ? "Confirm" : "Cancel" }}
              </button>
              <button class="modal-btn secondary" @click="showModal = false">
                Close
              </button>
            </div>
          </div>
        </div>
      </transition>
    </section>
  </div>
</template>

<script>
import { mapState, mapActions } from "vuex";
import moment from "moment";

export default {
  name: "AdminServiceBookings",
  data() {
    return {
      statusFilter: "",
      searchQuery: "",
      showModal: false,
      modalAction: "",
      selectedBooking: null,
      currentPage: 1,
      itemsPerPage: 10,
      services: [
        {
          name: "Personal Fragrance Consultation",
          svg: `
            <svg width="50" height="50" viewBox="0 0 300 200" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="300" height="200" fill="#1a1a1a"/>
              <path d="M150 40C150 30 140 20 130 20H110C100 20 90 30 90 40V80C90 90 100 100 110 100H130C140 100 150 90 150 80V40Z" fill="#ff8c42"/>
              <path d="M120 100V120C120 140 140 160 150 180C160 160 180 140 180 120V100H120Z" fill="#e07b3a"/>
              <circle cx="150" cy="40" r="10" fill="#fff"/>
              <path d="M140 60H160V70H140V60Z" fill="#ccc"/>
            </svg>
          `,
        },
        {
          name: "Custom Fragrance Creation",
          svg: `
            <svg width="50" height="50" viewBox="0 0 300 200" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="300" height="200" fill="#1a1a1a"/>
              <path d="M140 50C140 45 135 40 130 40H110C105 40 100 45 100 50V90C100 95 105 100 110 100H130C135 100 140 95 140 90V50Z" fill="#ff8c42"/>
              <path d="M120 100V130C120 150 140 170 150 180C160 170 180 150 180 130V100H120Z" fill="#e07b3a"/>
              <path d="M130 30C135 30 140 25 140 20C140 15 135 10 130 10C125 10 120 15 120 20C120 25 125 30 130 30Z" fill="#fff"/>
            </svg>
          `,
        },
        {
          name: "Scented Gift Selection",
          svg: `
            <svg width="50" height="50" viewBox="0 0 300 200" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="300" height="200" fill="#1a1a1a"/>
              <path d="M100 60H200V140H100V60Z" fill="#ff8c42"/>
              <path d="M120 40C120 30 130 20 140 20C150 20 160 30 160 40V60H120V40Z" fill="#e07b3a"/>
              <path d="M150 60V140" stroke="#fff" stroke-width="4"/>
              <circle cx="150" cy="100" r="10" fill="#fff"/>
            </svg>
          `,
        },
        {
          name: "Fragrance Events and Workshops",
          svg: `
            <svg width="50" height="50" viewBox="0 0 300 200" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="300" height="200" fill="#1a1a1a"/>
              <path d="M110 50C110 40 120 30 130 30H170C180 30 190 40 190 50V120H110V50Z" fill="#ff8c42"/>
              <path d="M130 120V150C130 160 140 170 150 170C160 170 170 160 170 150V120H130Z" fill="#e07b3a"/>
              <circle cx="150" cy="50" r="10" fill="#fff"/>
            </svg>
          `,
        },
        {
          name: "Corporate Gifting Solutions",
          svg: `
            <svg width="50" height="50" viewBox="0 0 300 200" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="300" height="200" fill="#1a1a1a"/>
              <path d="M100 60H200V140H100V60Z" fill="#ff8c42"/>
              <path d="M130 40C130 30 140 20 150 20C160 20 170 30 170 40V60H130V40Z" fill="#e07b3a"/>
              <path d="M100 100H200" stroke="#fff" stroke-width="4"/>
              <circle cx="150" cy="100" r="15" fill="#fff"/>
            </svg>
          `,
        },
        {
          name: "Online Shopping Convenience",
          svg: `
            <svg width="50" height="50" viewBox="0 0 300 200" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="300" height="200" fill="#1a1a1a"/>
              <path d="M110 60H190V120H110V60Z" fill="#ff8c42"/>
              <path d="M130 40C130 30 140 20 150 20C160 20 170 30 170 40V60H130V40Z" fill="#e07b3a"/>
              <circle cx="130" cy="90" r="10" fill="#fff"/>
              <circle cx="170" cy="90" r="10" fill="#fff"/>
            </svg>
          `,
        },
      ],
    };
  },
  computed: {
    ...mapState(["bookings"]),
    filteredBookings() {
      let filtered = this.bookings;
      if (this.statusFilter) {
        filtered = filtered.filter((booking) => booking.status === this.statusFilter);
      }
      if (this.searchQuery) {
        filtered = filtered.filter(
          (booking) =>
            booking.service_name.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
            booking.user_name.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
            booking.user_email.toLowerCase().includes(this.searchQuery.toLowerCase())
        );
      }
      return filtered;
    },
    totalPages() {
      return Math.ceil(this.filteredBookings.length / this.itemsPerPage);
    },
    paginatedBookings() {
      const start = (this.currentPage - 1) * this.itemsPerPage;
      const end = start + this.itemsPerPage;
      return this.filteredBookings.slice(start, end);
    },
  },
  methods: {
    ...mapActions(["fetchAllBookings", "updateBookingStatus"]),
    formatDate(date) {
      return moment(date).format("MMMM Do YYYY, h:mm a");
    },
    statusClass(status) {
      return {
        "status-pending": status === "PENDING",
        "status-confirmed": status === "CONFIRMED",
        "status-cancelled": status === "CANCELLED",
      };
    },
    getServiceSvg(serviceName) {
      const service = this.services.find((s) => s.name === serviceName);
      return service ? service.svg : "";
    },
    async filterBookings() {
      try {
        await this.fetchAllBookings(this.statusFilter);
        this.currentPage = 1;
      } catch (error) {
        console.error("Error filtering bookings:", error);
      }
    },
    openModal(booking, action) {
      this.selectedBooking = booking;
      this.modalAction = action;
      this.showModal = true;
    },
  },
  async mounted() {
    await this.fetchAllBookings();
  },
};
</script>

<style scoped>
.admin-service-bookings {
  background: #0a0a0a;
  color: #fff;
  font-family: "Helvetica Neue", Arial, sans-serif;
  min-height: 100vh;
  padding: 40px 5%;
  display: flex;
  justify-content: center;
}

.bookings-content {
  max-width: 1400px;
  width: 100%;
  animation: fadeIn 1s ease-out;
}

h2 {
  font-size: 2.8rem;
  color: #ff8c42;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
  margin-bottom: 15px;
  text-align: center;
}

.subtitle {
  font-size: 1.2rem;
  color: #ccc;
  text-align: center;
  margin-bottom: 30px;
}

.filters-search {
  display: flex;
  gap: 15px;
  justify-content: center;
  margin-bottom: 30px;
}

.filters-search select,
.filters-search input {
  padding: 12px;
  border-radius: 8px;
  background: #2a2a2a;
  color: #fff;
  border: 2px solid #ff8c42;
  font-size: 1rem;
  transition: border-color 0.3s ease, box-shadow 0.3s ease;
}

.filters-search select {
  width: 200px;
}

.filters-search input {
  flex: 1;
  max-width: 400px;
}

.filters-search select:focus,
.filters-search input:focus {
  outline: none;
  border-color: #e07b3a;
  box-shadow: 0 0 8px rgba(255, 140, 66, 0.3);
}

.bookings-table {
  background: #1a1a1a;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.3);
}

table {
  width: 100%;
  border-collapse: collapse;
}

th,
td {
  padding: 15px;
  text-align: left;
  font-size: 1rem;
}

th {
  background: #ff8c42;
  color: #fff;
  text-transform: uppercase;
  font-weight: 600;
  letter-spacing: 0.05em;
}

td {
  border-bottom: 1px solid #333;
}

.booking-row {
  transition: background-color 0.3s ease;
  animation: fadeInRow 0.5s ease-in forwards;
  animation-delay: calc(0.1s * var(--index));
}

.booking-row:hover {
  background: #2a2a2a;
}

.service-info {
  display: flex;
  align-items: center;
  gap: 12px;
}

.service-icon {
  width: 50px;
  height: 50px;
}

.service-icon svg {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.service-info span {
  font-size: 1.1rem;
}

td small {
  color: #ccc;
  font-size: 0.9rem;
}

.status-pending {
  color: #ffca28;
  font-weight: 600;
}

.status-confirmed {
  color: #4caf50;
  font-weight: 600;
}

.status-cancelled {
  color: #f44336;
  font-weight: 600;
}

.actions {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.action-btn {
  padding: 10px 20px;
  border-radius: 8px;
  font-size: 0.95rem;
  text-decoration: none;
  color: #fff;
  transition: background-color 0.3s ease, transform 0.3s ease;
}

.action-btn.confirm {
  background: #4caf50;
}

.action-btn.cancel {
  background: #f44336;
}

.action-btn.contact {
  background: #ff8c42;
}

.action-btn:hover:not(:disabled) {
  transform: translateY(-2px);
}

.action-btn.confirm:hover {
  background: #388e3c;
}

.action-btn.cancel:hover {
  background: #d32f2f;
}

.action-btn.contact:hover {
  background: #e07b3a;
}

.action-btn:disabled {
  background: #555;
  cursor: not-allowed;
}

.no-bookings {
  font-size: 1.2rem;
  color: #ccc;
  text-align: center;
  padding: 40px;
}

.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 12px;
  margin-top: 30px;
  padding: 15px;
  background: #1a1a1a;
  border-radius: 8px;
  max-width: 400px;
  margin-left: auto;
  margin-right: auto;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
}

.pagination-btn {
  background: #ff8c42;
  color: #fff;
  padding: 10px 20px;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  font-size: 1rem;
  transition: background-color 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease;
  flex: 1;
  max-width: 120px;
  text-align: center;
}

.pagination-btn:disabled {
  background: #555;
  cursor: not-allowed;
}

.pagination-btn:hover:not(:disabled) {
  background: #e07b3a;
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(255, 140, 66, 0.3);
}

.page-info {
  font-size: 1rem;
  color: #ccc;
  flex: 1;
  text-align: center;
}

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.85);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.modal {
  background: #1a1a1a;
  padding: 30px;
  border-radius: 12px;
  max-width: 500px;
  width: 90%;
  text-align: center;
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.5);
  animation: slideIn 0.3s ease-out;
}

.modal h3 {
  font-size: 1.8rem;
  color: #ff8c42;
  margin-bottom: 20px;
}

.modal p {
  font-size: 1.1rem;
  color: #ccc;
  margin-bottom: 20px;
}

.modal-actions {
  display: flex;
  gap: 15px;
  justify-content: center;
}

.modal-btn {
  padding: 10px 20px;
  border-radius: 8px;
  font-size: 1rem;
  cursor: pointer;
  transition: background-color 0.3s ease, transform 0.3s ease;
  color: #fff;
}

.confirm-btn {
  background: #4caf50;
}

.confirm-btn:hover:not(:disabled) {
  background: #388e3c;
  transform: translateY(-2px);
}

.cancel-btn {
  background: #f44336;
}

.cancel-btn:hover:not(:disabled) {
  background: #d32f2f;
  transform: translateY(-2px);
}

.secondary {
  background: #555;
}

.secondary:hover {
  background: #444;
  transform: translateY(-2px);
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fadeInRow {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes slideIn {
  from {
    transform: translateY(-20px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

@media (max-width: 1024px) {
  .bookings-table {
    font-size: 0.95rem;
  }
  th,
  td {
    padding: 12px;
  }
  .service-icon {
    width: 40px;
    height: 40px;
  }
}

@media (max-width: 768px) {
  .bookings-content {
    padding: 20px 5%;
  }
  h2 {
    font-size: 2.2rem;
  }
  .subtitle {
    font-size: 1rem;
  }
  .filters-search {
    flex-direction: column;
    align-items: center;
  }
  .filters-search select,
  .filters-search input {
    width: 100%;
    max-width: 100%;
  }
  table {
    display: block;
    overflow-x: auto;
    white-space: nowrap;
  }
  .service-icon {
    width: 35px;
    height: 35px;
  }
  .pagination {
    max-width: 100%;
    padding: 10px;
  }
  .pagination-btn {
    max-width: 100px;
    padding: 8px 15px;
  }
}

@media (max-width: 480px) {
  h2 {
    font-size: 1.8rem;
  }
  .subtitle {
    font-size: 0.9rem;
  }
  .modal h3 {
    font-size: 1.5rem;
  }
  .modal p {
    font-size: 1rem;
  }
  .action-btn {
    padding: 8px 15px;
    font-size: 0.85rem;
  }
  .pagination-btn {
    font-size: 0.9rem;
    padding: 8px 12px;
  }
  .page-info {
    font-size: 0.9rem;
  }
}
</style>
