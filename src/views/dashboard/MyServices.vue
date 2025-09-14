<!-- src/views/dashboard/BookService.vue -->
<template>
  <div class="book-service animate">
    <section class="book-service-content">
      <h2>Book a Service</h2>
      <p class="subtitle">
        Elevate your fragrance experience with our bespoke services. Select a service and
        schedule your appointment below.
      </p>
      <div class="booking-card animate">
        <form @submit.prevent="submitBooking" class="booking-form">
          <!-- Service Selection -->
          <div class="form-group">
            <label for="service">Select Service</label>
            <select v-model="form.service" id="service" required>
              <option value="" disabled>Select a service</option>
              <option v-for="service in services" :key="service.id" :value="service.name">
                {{ service.name }}
              </option>
            </select>
          </div>

          <!-- Date and Time -->
          <div class="form-group">
            <label for="booking-date">Preferred Date & Time</label>
            <input
              type="datetime-local"
              id="booking-date"
              v-model="form.bookingDate"
              required
              :min="minDate"
            />
          </div>

          <!-- Additional Notes -->
          <div class="form-group">
            <label for="notes">Additional Notes (Optional)</label>
            <textarea
              id="notes"
              v-model="form.notes"
              placeholder="Any special requests or details..."
              rows="5"
            ></textarea>
          </div>

          <!-- Submit Button -->
          <button type="submit" class="submit-btn" :disabled="isSubmitting">
            {{ isSubmitting ? "Booking..." : "Book Now" }}
          </button>
        </form>

        <!-- Service Preview -->
        <div v-if="form.service" class="service-preview">
          <h3>Selected Service: {{ form.service }}</h3>
          <p>{{ selectedServiceDescription }}</p>
          <div class="preview-image" v-html="selectedServiceSvg"></div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  name: "BookService",
  data() {
    return {
      form: {
        service: "",
        bookingDate: "",
        notes: "",
      },
      isSubmitting: false,
      services: [
        {
          id: 1,
          name: "Personal Fragrance Consultation",
          description: "Discover your signature scent with our expert guidance.",
          svg: `
            <svg width="300" height="200" viewBox="0 0 300 200" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="300" height="200" fill="#1a1a1a"/>
              <path d="M150 40C150 30 140 20 130 20H110C100 20 90 30 90 40V80C90 90 100 100 110 100H130C140 100 150 90 150 80V40Z" fill="#ff8c42"/>
              <path d="M120 100V120C120 140 140 160 150 180C160 160 180 140 180 120V100H120Z" fill="#e07b3a"/>
              <circle cx="150" cy="40" r="10" fill="#fff"/>
              <path d="M140 60H160V70H140V60Z" fill="#ccc"/>
            </svg>
          `,
        },
        {
          id: 2,
          name: "Custom Fragrance Creation",
          description: "Design your own unique perfume with our master perfumers.",
          svg: `
            <svg width="300" height="200" viewBox="0 0 300 200" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="300" height="200" fill="#1a1a1a"/>
              <path d="M140 50C140 45 135 40 130 40H110C105 40 100 45 100 50V90C100 95 105 100 110 100H130C135 100 140 95 140 90V50Z" fill="#ff8c42"/>
              <path d="M120 100V130C120 150 140 170 150 180C160 170 180 150 180 130V100H120Z" fill="#e07b3a"/>
              <path d="M130 30C135 30 140 25 140 20C140 15 135 10 130 10C125 10 120 15 120 20C120 25 125 30 130 30Z" fill="#fff"/>
            </svg>
          `,
        },
        {
          id: 3,
          name: "Scented Gift Selection",
          description: "Make every gift unforgettable with ideal fragrances.",
          svg: `
            <svg width="300" height="200" viewBox="0 0 300 200" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="300" height="200" fill="#1a1a1a"/>
              <path d="M100 60H200V140H100V60Z" fill="#ff8c42"/>
              <path d="M120 40C120 30 130 20 140 20C150 20 160 30 160 40V60H120V40Z" fill="#e07b3a"/>
              <path d="M150 60V140" stroke="#fff" stroke-width="4"/>
              <circle cx="150" cy="100" r="10" fill="#fff"/>
            </svg>
          `,
        },
        {
          id: 4,
          name: "Fragrance Events and Workshops",
          description:
            "Immerse yourself in the world of perfumery through our exclusive events.",
          svg: `
            <svg width="300" height="200" viewBox="0 0 300 200" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="300" height="200" fill="#1a1a1a"/>
              <path d="M110 50C110 40 120 30 130 30H170C180 30 190 40 190 50V120H110V50Z" fill="#ff8c42"/>
              <path d="M130 120V150C130 160 140 170 150 170C160 170 170 160 170 150V120H130Z" fill="#e07b3a"/>
              <circle cx="150" cy="50" r="10" fill="#fff"/>
            </svg>
          `,
        },
        {
          id: 5,
          name: "Corporate Gifting Solutions",
          description: "Elevate corporate gifting with luxurious fragrances.",
          svg: `
            <svg width="300" height="200" viewBox="0 0 300 200" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="300" height="200" fill="#1a1a1a"/>
              <path d="M100 60H200V140H100V60Z" fill="#ff8c42"/>
              <path d="M130 40C130 30 140 20 150 20C160 20 170 30 170 40V60H130V40Z" fill="#e07b3a"/>
              <path d="M100 100H200" stroke="#fff" stroke-width="4"/>
              <circle cx="150" cy="100" r="15" fill="#fff"/>
            </svg>
          `,
        },
        {
          id: 6,
          name: "Online Shopping Convenience",
          description: "Browse and purchase fragrances from the comfort of your home.",
          svg: `
            <svg width="300" height="200" viewBox="0 0 300 200" fill="none" xmlns="http://www.w3.org/2000/svg">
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
    minDate() {
      const today = new Date();
      return today.toISOString().slice(0, 16);
    },
    selectedServiceDescription() {
      const service = this.services.find((s) => s.name === this.form.service);
      return service ? service.description : "";
    },
    selectedServiceSvg() {
      const service = this.services.find((s) => s.name === this.form.service);
      return service ? service.svg : "";
    },
  },
  methods: {
    async submitBooking() {
      if (!this.$store.getters.isAuthenticated) {
        alert("Please log in to book a service.");
        this.$router.push("/login");
        return;
      }
      this.isSubmitting = true;
      try {
        const newBooking = {
          id: Math.max(...this.$store.state.bookings.map((b) => b.id), 0) + 1,
          service_name: this.form.service,
          service_image: this.selectedServiceSvg,
          user_name: this.$store.state.user.name,
          user_email: this.$store.state.user.email,
          booking_date: this.form.bookingDate,
          status: "PENDING",
          description: this.selectedServiceDescription,
          user_id: this.$store.state.user.id,
        };
        this.$store.commit("SET_BOOKINGS", [...this.$store.state.bookings, newBooking]);
        alert("Booking submitted successfully!");
        this.$router.push("/dashboard/my-services");
      } catch (error) {
        console.error("Error submitting booking:", error);
        alert("An error occurred while booking. Please try again.");
      } finally {
        this.isSubmitting = false;
      }
    },
  },
};
</script>

<style scoped>
.book-service {
  padding: 40px 20px;
  color: #fff;
  background: linear-gradient(180deg, #121212 0%, #0a0a0a 100%);
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100vw;
  max-width: 100%;
  width: 100%;
  margin: 0 auto;
  font-family: "Playfair Display", serif;
}

.book-service-content {
  max-width: 1400px;
  width: 100%;
  text-align: center;
  animation: fadeInUp 0.6s ease-out forwards;
}

h2 {
  font-size: 3rem;
  color: #ff8c42;
  margin-bottom: 20px;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.4);
  font-weight: 700;
  letter-spacing: 0.05em;
}

.subtitle {
  font-size: 1.3rem;
  color: #ccc;
  max-width: 700px;
  margin: 0 auto 40px;
  line-height: 1.6;
  font-family: "Helvetica Neue", Arial, sans-serif;
}

.booking-card {
  background: #1a1a1a;
  border-radius: 12px;
  padding: 40px;
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.4);
  border: 1px solid #2a2a2a;
  display: flex;
  flex-direction: row;
  gap: 40px;
  max-width: 1200px;
  margin: 0 auto;
  animation: fadeInUp 0.6s ease-out forwards;
  animation-delay: 0.2s;
}

.booking-form {
  flex: 1;
  background: #222222;
  padding: 30px;
  border-radius: 10px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
}

.form-group {
  margin-bottom: 25px;
  text-align: left;
}

.form-group label {
  display: block;
  font-size: 1.2rem;
  color: #ff8c42;
  margin-bottom: 10px;
  font-weight: 600;
}

.form-group select,
.form-group input,
.form-group textarea {
  width: 100%;
  padding: 14px;
  border-radius: 8px;
  background: #2a2a2a;
  color: #fff;
  border: 2px solid #ff8c42;
  font-size: 1rem;
  transition: border-color 0.3s ease, box-shadow 0.3s ease, transform 0.3s ease;
  font-family: "Helvetica Neue", Arial, sans-serif;
}

.form-group select:hover,
.form-group input:hover,
.form-group textarea:hover {
  border-color: #e07b3a;
  box-shadow: 0 0 10px rgba(255, 140, 66, 0.3);
  transform: translateY(-2px);
}

.form-group select:focus,
.form-group input:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #e07b3a;
  box-shadow: 0 0 12px rgba(255, 140, 66, 0.4);
}

.form-group textarea {
  resize: vertical;
}

.submit-btn {
  background: linear-gradient(45deg, #ff8c42, #e07b3a);
  color: #fff;
  padding: 14px 30px;
  border-radius: 8px;
  border: none;
  font-size: 1.2rem;
  cursor: pointer;
  transition: background 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease;
  width: 100%;
  font-weight: 600;
}

.submit-btn:hover:not(:disabled) {
  background: linear-gradient(45deg, #e07b3a, #d76b2e);
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(255, 140, 66, 0.4);
}

.submit-btn:disabled {
  background: #555;
  cursor: not-allowed;
}

.service-preview {
  flex: 1;
  background: #222222;
  padding: 30px;
  border-radius: 10px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.service-preview h3 {
  font-size: 1.8rem;
  color: #fff;
  margin-bottom: 15px;
  font-weight: 600;
}

.service-preview p {
  font-size: 1.1rem;
  color: #ccc;
  margin-bottom: 25px;
  line-height: 1.6;
}

.preview-image {
  width: 100%;
  max-width: 300px;
  height: 200px;
  margin: 0 auto;
  transition: transform 0.3s ease;
}

.preview-image:hover {
  transform: scale(1.05);
}

.preview-image svg {
  width: 100%;
  height: 100%;
  object-fit: contain;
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

@media (max-width: 1024px) {
  .booking-card {
    flex-direction: column;
    gap: 30px;
    padding: 30px;
  }

  .booking-form,
  .service-preview {
    padding: 20px;
  }

  h2 {
    font-size: 2.5rem;
  }

  .subtitle {
    font-size: 1.2rem;
  }
}

@media (max-width: 768px) {
  .book-service {
    padding: 20px;
  }

  h2 {
    font-size: 2.2rem;
  }

  .subtitle {
    font-size: 1rem;
  }

  .booking-form,
  .service-preview {
    padding: 15px;
  }

  .preview-image {
    height: 180px;
  }
}

@media (max-width: 480px) {
  h2 {
    font-size: 1.8rem;
  }

  .subtitle {
    font-size: 0.9rem;
  }

  .form-group label {
    font-size: 1rem;
  }

  .form-group select,
  .form-group input,
  .form-group textarea {
    font-size: 0.95rem;
    padding: 12px;
  }

  .submit-btn {
    font-size: 1rem;
  }

  .service-preview h3 {
    font-size: 1.5rem;
  }

  .service-preview p {
    font-size: 1rem;
  }

  .preview-image {
    height: 150px;
  }
}
</style>
