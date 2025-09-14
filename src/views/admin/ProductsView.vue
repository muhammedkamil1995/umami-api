<template>
  <div
    class="products-container"
    :class="{ 'dark-theme': isDarkTheme, 'light-theme': !isDarkTheme }"
  >
    <header class="products-header">
      <h1>Manage Products</h1>
      <button class="theme-toggle" @click="toggleTheme">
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
    </header>

    <div class="product-form-section">
      <div class="form-card" data-aos="fade-up">
        <div class="card-header">
          <h3>{{ editingProduct ? "Edit Product" : "Add New Product" }}</h3>
          <div class="header-actions">
            <button class="btn-secondary" type="button">Save to draft</button>
            <button class="btn-primary" type="submit" @click="saveProduct">
              {{ editingProduct ? "Update Product" : "Publish Product" }}
            </button>
          </div>
        </div>

        <form @submit.prevent="saveProduct">
          <div class="form-row">
            <div class="form-column basic-details">
              <h4>Basic Details</h4>
              <div class="form-group product-name-group">
                <label for="productName">Product Name</label>
                <input
                  id="productName"
                  v-model="productForm.name"
                  placeholder="Enter product name"
                  required
                  class="product-name-input"
                />
              </div>
              <div class="form-group">
                <label for="productDescription">Product Description</label>
                <textarea
                  id="productDescription"
                  v-model="productForm.description"
                  placeholder="Enter product description"
                ></textarea>
              </div>

              <h4>Pricing</h4>
              <div class="form-group">
                <label for="productPrice">Product Price</label>
                <input
                  id="productPrice"
                  v-model.number="productForm.price"
                  type="number"
                  placeholder="Enter price"
                  required
                  min="0"
                />
              </div>
              <div class="form-group row-checkbox">
                <input
                  type="checkbox"
                  id="taxIncluded"
                  v-model="productForm.taxIncluded"
                />
                <label for="taxIncluded">Tax Included</label>
              </div>
              <div class="form-group">
                <label for="discountedPrice">Discounted Price (Optional)</label>
                <input
                  id="discountedPrice"
                  v-model.number="productForm.discountedPrice"
                  type="number"
                  placeholder="Enter discounted price"
                  min="0"
                />
              </div>
            </div>

            <div class="form-column image-and-category">
              <h4>Upload Product Image</h4>
              <div class="image-upload-area">
                <div
                  v-if="productForm.selectedImages.length === 0"
                  class="image-placeholder"
                >
                  <span class="placeholder-icon">📷</span>
                  <p>No image selected</p>
                </div>
                <div v-else class="main-image-preview">
                  <img :src="productForm.selectedImages[0]" alt="Main Product Image" />
                  <button
                    @click="removeSelectedImage(0)"
                    class="remove-image-btn"
                    type="button"
                  >
                    &times;
                  </button>
                </div>

                <div class="image-controls">
                  <label for="imageUpload" class="btn-secondary upload-btn">
                    Browse
                    <input
                      id="imageUpload"
                      type="file"
                      accept="image/*"
                      multiple
                      @change="handleMultipleImageUpload"
                      style="display: none"
                    />
                  </label>
                  <button
                    type="button"
                    class="btn-secondary"
                    @click="productForm.selectedImages = []"
                  >
                    Replace
                  </button>
                </div>

                <div class="thumbnail-previews">
                  <div
                    v-for="(image, index) in productForm.selectedImages.slice(1, 4)"
                    :key="index"
                    class="thumbnail-item"
                  >
                    <img :src="image" alt="Thumbnail" />
                    <button
                      @click="removeSelectedImage(index + 1)"
                      class="remove-image-btn"
                      type="button"
                    >
                      &times;
                    </button>
                  </div>
                  <div
                    v-if="productForm.selectedImages.length < 4"
                    class="thumbnail-item add-new"
                    @click="$refs.imageUploadInput.click()"
                  >
                    <span>+ Add Image</span>
                  </div>
                </div>
                <input
                  ref="imageUploadInput"
                  type="file"
                  accept="image/*"
                  multiple
                  @change="handleMultipleImageUpload"
                  style="display: none"
                />
              </div>

              <h4>Product Attributes</h4>
              <div class="form-group">
                <label for="productCategory">Category</label>
                <select id="productCategory" v-model="productForm.category">
                  <option value="Perfume">Perfume</option>
                  <option value="Cologne">Cologne</option>
                  <option value="Fragrance">Fragrance</option>
                  <option value="Beauty">Beauty</option>
                  <option value="Skincare">Skincare</option>
                  <option value="Makeup">Makeup</option>
                  <option value="Haircare">Haircare</option>
                  <option value="Home Fragrance">Home Fragrance</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div class="form-group">
                <label for="productVolume">Volume</label>
                <input
                  id="productVolume"
                  v-model="productForm.volume"
                  placeholder="e.g., 50ml, 100ml"
                  type="text"
                />
              </div>

              <div class="form-group">
                <label for="productTag">Product Tag</label>
                <select id="productTag" v-model="productForm.productTag">
                  <option disabled value="">Please select a tag</option>
                  <option v-for="tag in availableTags" :key="tag" :value="tag">
                    {{ tag }}
                  </option>
                </select>
              </div>

              <h4>Inventory</h4>
              <div class="form-group">
                <label for="stockQuantity">Stock Quantity</label>
                <input
                  id="stockQuantity"
                  v-model.number="productForm.stockQuantity"
                  type="number"
                  min="0"
                  placeholder="Enter stock quantity"
                  :disabled="productForm.unlimitedStock"
                />
              </div>
              <div class="form-group">
                <label for="stockStatus">Stock Status</label>
                <select id="stockStatus" v-model="productForm.stockStatus">
                  <option value="In Stock">In Stock</option>
                  <option value="Out of Stock">Out of Stock</option>
                  <option value="Low Stock">Low Stock</option>
                </select>
              </div>
              <div class="form-group row-checkbox">
                <input
                  type="checkbox"
                  id="unlimitedStock"
                  v-model="productForm.unlimitedStock"
                />
                <label for="unlimitedStock">Unlimited Stock</label>
              </div>
              <div class="form-group row-checkbox">
                <input type="checkbox" id="isFeatured" v-model="productForm.isFeatured" />
                <label for="isFeatured"
                  >Highlight this product in a featured section.</label
                >
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>

    <div class="product-list-section" data-aos="fade-up" data-aos-delay="200">
      <div class="list-header">
        <h3>Product List ({{ filteredProducts.length }})</h3>
        <div class="list-controls">
          <div class="search-input-wrapper">
            <input
              v-model="searchQuery"
              @input="filterProducts"
              placeholder="Search products..."
              class="search-input"
            />
            <svg
              class="search-icon"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </div>
          <div class="category-and-icons">
            <select
              v-model="selectedCategoryFilter"
              @change="filterProducts"
              class="category-filter-select"
            >
              <option value="">All Categories</option>
              <option v-for="category in allCategories" :key="category" :value="category">
                {{ category }}
              </option>
            </select>
            <button class="btn-icon" type="button" aria-label="Filter">
              <svg
                class="icon"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon>
              </svg>
            </button>
            <button class="btn-icon" type="button" aria-label="Sort">
              <svg
                class="icon"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M3 9l4-4 4 4M7 18V5M17 14l-4 4 4 4M17 6v12"></path>
              </svg>
            </button>
          </div>
        </div>
      </div>

      <div class="products-table-container">
        <table class="products-table">
          <thead>
            <tr>
              <th>No.</th>
              <th>Product Name</th>
              <th>Category</th>
              <th>Volume</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-if="filteredProducts.length === 0">
              <td colspan="7" class="no-products-message">No products found.</td>
            </tr>
            <tr v-for="(product, index) in paginatedProducts" :key="product.id">
              <td>{{ (currentPage - 1) * productsPerPage + index + 1 }}</td>
              <td class="product-name-cell">
                <img
                  :src="product.image || 'https://via.placeholder.com/50'"
                  alt="Product"
                  class="product-thumb"
                />
                <span>{{ product.name }}</span>
              </td>
              <td>{{ product.category }}</td>
              <td>{{ product.volume || "N/A" }}</td>
              <td>₦{{ product.price.toLocaleString() }}</td>
              <td>
                {{
                  product.unlimitedStock ? "Unlimited" : product.stockQuantity || "N/A"
                }}
              </td>
              <td class="action-buttons">
                <button
                  @click="editProduct(product)"
                  class="action-button edit"
                  type="button"
                >
                  Edit
                </button>
                <button
                  @click="deleteProduct(product.id)"
                  class="action-button delete"
                  type="button"
                >
                  Delete
                </button>
                <button
                  @click="openProductModal(product)"
                  class="action-button view"
                  type="button"
                >
                  View
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="pagination-controls">
        <button @click="prevPage" :disabled="currentPage === 1" type="button">
          Previous
        </button>
        <span>Page {{ currentPage }} of {{ totalPages }}</span>
        <button @click="nextPage" :disabled="currentPage === totalPages" type="button">
          Next
        </button>
      </div>
    </div>

    <div v-if="showModal" class="modal" @click.self="closeModal">
      <div class="modal-content">
        <h3>{{ selectedProduct.name }}</h3>
        <img
          :src="selectedProduct.image || 'https://via.placeholder.com/150'"
          class="modal-image"
          alt="Product Image"
        />
        <p><strong>Price:</strong> ₦{{ selectedProduct.price.toLocaleString() }}</p>
        <p><strong>Description:</strong> {{ selectedProduct.description || "N/A" }}</p>
        <p><strong>Category:</strong> {{ selectedProduct.category }}</p>
        <p><strong>Volume:</strong> {{ selectedProduct.volume || "N/A" }}</p>
        <p><strong>Tag:</strong> {{ selectedProduct.productTag || "None" }}</p>
        <p>
          <strong>Stock:</strong>
          {{
            selectedProduct.unlimitedStock
              ? "Unlimited"
              : selectedProduct.stockQuantity || "N/A"
          }}
        </p>
        <button @click="closeModal" class="close-button" type="button">Close</button>
      </div>
    </div>
  </div>
</template>

<script>
import { mapState } from "vuex";
import AOS from "aos";
import "aos/dist/aos.css";

export default {
  name: "ProductsView",
  data() {
    return {
      productForm: {
        name: "",
        price: 0,
        description: "",
        category: "Perfume",
        volume: "",
        selectedImages: [],
        discountedPrice: null,
        taxIncluded: false,
        stockQuantity: 0,
        stockStatus: "In Stock",
        unlimitedStock: false,
        isFeatured: false,
        productTag: "",
      },
      editingProduct: null,
      isDarkTheme: true,
      showModal: false,
      selectedProduct: null,
      searchQuery: "",
      selectedCategoryFilter: "",
      currentPage: 1,
      productsPerPage: 5,
      availableTags: [
        "New Arrival",
        "Bestseller",
        "Limited Edition",
        "Seasonal",
        "Exclusive",
        "Popular",
      ],
      allCategories: [
        "Perfume",
        "Cologne",
        "Fragrance",
        "Beauty",
        "Skincare",
        "Makeup",
        "Haircare",
        "Home Fragrance",
        "Other",
      ],
    };
  },
  computed: {
    ...mapState(["adminProducts"]),
    filteredProducts() {
      let products = this.adminProducts;

      // Apply search query filter
      if (this.searchQuery) {
        const query = this.searchQuery.toLowerCase();
        products = products.filter(
          (product) =>
            product.name.toLowerCase().includes(query) ||
            product.category.toLowerCase().includes(query) ||
            (product.description && product.description.toLowerCase().includes(query)) ||
            (product.volume && product.volume.toLowerCase().includes(query)) ||
            (product.productTag && product.productTag.toLowerCase().includes(query))
        );
      }

      // Apply category filter
      if (this.selectedCategoryFilter) {
        products = products.filter(
          (product) => product.category === this.selectedCategoryFilter
        );
      }

      return products;
    },
    totalPages() {
      return Math.ceil(this.filteredProducts.length / this.productsPerPage);
    },
    paginatedProducts() {
      const start = (this.currentPage - 1) * this.productsPerPage;
      const end = start + this.productsPerPage;
      return this.filteredProducts.slice(start, end);
    },
  },
  created() {
    this.$store.dispatch("fetchAdminProducts");
    AOS.init({ duration: 800, once: true });
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) {
      this.isDarkTheme = savedTheme === "dark";
    } else {
      this.isDarkTheme = true;
    }
  },
  watch: {
    isDarkTheme(newVal) {
      localStorage.setItem("theme", newVal ? "dark" : "light");
    },
  },
  methods: {
    saveProduct() {
      const productToSave = {
        ...this.productForm,
        image: this.productForm.selectedImages[0] || "", // Use the first image as the main image
        stockQuantity: this.productForm.unlimitedStock
          ? null
          : this.productForm.stockQuantity,
      };

      if (this.editingProduct) {
        this.$store.dispatch("updateAdminProduct", {
          ...productToSave,
          id: this.editingProduct.id,
        });
      } else {
        this.$store.dispatch("addAdminProduct", {
          ...productToSave,
          id: Date.now(), // Simple unique ID generation
        });
      }
      this.resetForm();
    },
    editProduct(product) {
      this.productForm = {
        ...product,
        selectedImages: product.image ? [product.image] : [],
        stockQuantity: product.unlimitedStock ? 0 : product.stockQuantity,
        productTag: product.productTag || "",
      };
      this.editingProduct = product;
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    deleteProduct(productId) {
      if (confirm("Are you sure you want to delete this product?")) {
        this.$store.dispatch("deleteAdminProduct", productId);
      }
    },
    handleMultipleImageUpload(event) {
      const files = event.target.files;
      if (files.length > 0) {
        const currentImageCount = this.productForm.selectedImages.length;
        for (let i = 0; i < files.length; i++) {
          if (currentImageCount + i < 4) {
            const file = files[i];
            const reader = new FileReader();
            reader.onload = (e) => {
              this.productForm.selectedImages.push(e.target.result);
            };
            reader.readAsDataURL(file);
          } else {
            alert(
              `You can only upload a maximum of 4 images. You tried to add ${files.length} more.`
            );
            break;
          }
        }
      }
    },
    removeSelectedImage(index) {
      this.productForm.selectedImages.splice(index, 1);
    },
    openProductModal(product) {
      this.selectedProduct = product;
      this.showModal = true;
    },
    closeModal() {
      this.showModal = false;
      this.selectedProduct = null;
    },
    toggleTheme() {
      this.isDarkTheme = !this.isDarkTheme;
    },
    resetForm() {
      this.productForm = {
        name: "",
        price: 0,
        description: "",
        category: "Perfume",
        volume: "",
        selectedImages: [],
        discountedPrice: null,
        taxIncluded: false,
        stockQuantity: 0,
        stockStatus: "In Stock",
        unlimitedStock: false,
        isFeatured: false,
        productTag: "",
      };
      this.editingProduct = null;
    },
    filterProducts() {
      this.currentPage = 1; // Reset to first page when filters change
    },
    nextPage() {
      if (this.currentPage < this.totalPages) {
        this.currentPage++;
      }
    },
    prevPage() {
      if (this.currentPage > 1) {
        this.currentPage--;
      }
    },
  },
};
</script>

<style scoped>
/* General Layout */
html,
body {
  height: 100%;
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.products-container {
  min-height: 100vh;
  width: 100%;
  padding: 20px;
  margin: 0 auto;
  box-sizing: border-box;
  transition: background-color 0.3s ease, color 0.3s ease;
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
}

.dark-theme {
  background: #0a0a0a;
  color: #e0e0e0;
}

.light-theme {
  background: #f0f2f5;
  color: #333;
}

.products-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
}

.products-header h1 {
  font-size: 2.8rem;
  color: #ff8c42;
  animation: fadeInDown 1s ease-out;
  font-weight: 700;
}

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
  font-size: 0.95rem;
  font-weight: 600;
}

.theme-toggle:hover {
  background: #e07b3a;
  transform: translateY(-2px);
}

.theme-icon {
  width: 20px;
  height: 20px;
}

/* Form Section */
.product-form-section {
  margin-bottom: 40px;
}

.form-card {
  background: #1a1a1a;
  padding: 30px;
  border-radius: 12px;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.4);
}

.light-theme .form-card {
  background: #fff;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 25px;
  padding-bottom: 15px;
  border-bottom: 1px solid #333;
}

.light-theme .card-header {
  border-bottom: 1px solid #eee;
}

.card-header h3 {
  font-size: 2rem;
  color: #ff8c42;
  margin: 0;
  font-weight: 600;
}

.header-actions {
  display: flex;
  gap: 15px;
}

.btn-primary,
.btn-secondary {
  padding: 10px 20px;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.3s ease;
  font-size: 0.95rem;
}

.btn-primary {
  background: #ff8c42;
  color: #fff;
  border: none;
}

.btn-primary:hover {
  background: #e07b3a;
  transform: translateY(-1px);
}

.btn-secondary {
  background: transparent;
  color: #ff8c42;
  border: 1px solid #ff8c42;
}

.btn-secondary:hover {
  background: #ff8c42;
  color: #fff;
  transform: translateY(-1px);
}

.form-row {
  display: flex;
  gap: 30px;
}

.form-column {
  flex: 1;
}

.form-column h4 {
  font-size: 1.5rem;
  color: #ff8c42;
  margin-top: 0;
  margin-bottom: 20px;
  padding-bottom: 10px;
  border-bottom: 1px dashed #333;
}

.light-theme .form-column h4 {
  border-bottom: 1px dashed #ddd;
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  font-size: 1rem;
  color: inherit;
  margin-bottom: 8px;
  font-weight: 500;
}

/* Specific styling for Product Name Input */
.form-group.product-name-group input {
  background: none; /* Remove background */
  border: none; /* Remove border */
  padding: 0; /* Remove padding */
  font-size: 1.8rem; /* Larger font size */
  font-weight: 700; /* Bolder text */
  color: #e0e0e0; /* Match text color with general theme */
  box-shadow: none; /* Remove any box shadow */
  padding-bottom: 5px; /* Small padding at bottom to separate from label */
  border-bottom: 1px solid #555; /* Subtle underline for input area */
  border-radius: 0; /* No border radius */
  transition: border-color 0.3s ease; /* Maintain transition */
}

.light-theme .form-group.product-name-group input {
  color: #333;
  border-bottom: 1px solid #ddd;
}

.form-group.product-name-group input:focus {
  outline: none;
  border-bottom-color: #ff8c42; /* Highlight underline on focus */
  box-shadow: none;
}

/* General Input/Textarea/Select Styling */
.form-group input:not(.product-name-input),
.form-group textarea,
.form-group select,
.category-filter-select {
  width: 100%;
  padding: 12px 15px;
  background: #333;
  border: 1px solid #555;
  border-radius: 8px;
  color: #e0e0e0;
  font-size: 1rem;
  box-sizing: border-box;
  transition: border-color 0.3s ease;
}

.light-theme .form-group input:not(.product-name-input),
.light-theme .form-group textarea,
.light-theme .form-group select,
.light-theme .category-filter-select {
  background: #f9f9f9;
  color: #333;
  border: 1px solid #ddd;
}

.form-group input:focus:not(.product-name-input),
.form-group textarea:focus,
.form-group select:focus,
.category-filter-select:focus {
  outline: none;
  border-color: #ff8c42;
  box-shadow: 0 0 0 3px rgba(255, 140, 66, 0.2);
}

.form-group textarea {
  min-height: 120px;
  resize: vertical;
}

/* Styling for select dropdowns (single select) */
.form-group select,
.category-filter-select {
  -webkit-appearance: none;
  -moz-appearance: none;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23ff8c42'%3E%3Cpath d='M7 10l5 5 5-5z'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 15px center;
  background-size: 18px;
}

.form-group small {
  display: block;
  margin-top: 5px;
  font-size: 0.85rem;
  color: #888;
}

.row-checkbox {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: -10px; /* Adjust spacing for checkboxes */
}

.row-checkbox input[type="checkbox"] {
  width: 20px;
  height: 20px;
  accent-color: #ff8c42;
  cursor: pointer;
}

.row-checkbox label {
  margin-bottom: 0;
  font-size: 0.95rem;
}

/* Image Upload Area */
.image-upload-area {
  background: #0a0a0a;
  border: 2px dashed #555;
  border-radius: 12px;
  padding: 20px;
  text-align: center;
  margin-bottom: 25px;
  min-height: 250px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: relative;
}

.light-theme .image-upload-area {
  background: #f0f0f0;
  border: 2px dashed #bbb;
}

.image-placeholder {
  color: #777;
  font-size: 1.1rem;
}

.image-placeholder .placeholder-icon {
  font-size: 3rem;
  display: block;
  margin-bottom: 10px;
}

.main-image-preview {
  width: 150px;
  height: 150px;
  margin-bottom: 15px;
  border-radius: 10px;
  overflow: hidden;
  position: relative;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
}

.main-image-preview img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.remove-image-btn {
  position: absolute;
  top: 5px;
  right: 5px;
  background: rgba(255, 0, 0, 0.7);
  color: white;
  border: none;
  border-radius: 50%;
  width: 25px;
  height: 25px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1rem;
  cursor: pointer;
  z-index: 10;
}

.image-controls {
  display: flex;
  gap: 10px;
  margin-top: 15px;
}

.upload-btn {
  display: inline-block;
  cursor: pointer;
}

.thumbnail-previews {
  display: flex;
  gap: 10px;
  margin-top: 20px;
  flex-wrap: wrap; /* Allow thumbnails to wrap */
  justify-content: center;
}

.thumbnail-item {
  width: 70px;
  height: 70px;
  border-radius: 8px;
  overflow: hidden;
  position: relative;
  cursor: pointer;
  background: #333;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #bbb;
  font-size: 0.8rem;
  flex-shrink: 0;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.2);
}

.light-theme .thumbnail-item {
  background: #e0e0e0;
  color: #666;
}

.thumbnail-item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.thumbnail-item.add-new {
  border: 2px dashed #ff8c42;
  color: #ff8c42;
  font-weight: 600;
  transition: background 0.2s ease;
}

.thumbnail-item.add-new:hover {
  background: rgba(255, 140, 66, 0.1);
}

/* Product List Section (New) */
.product-list-section {
  background: #1a1a1a;
  padding: 30px;
  border-radius: 12px;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.4);
}

.light-theme .product-list-section {
  background: #fff;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

.list-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 25px;
  padding-bottom: 15px;
  border-bottom: 1px solid #333;
}

.light-theme .list-header {
  border-bottom: 1px solid #eee;
}

.list-header h3 {
  font-size: 2rem;
  color: #ff8c42;
  margin: 0;
  font-weight: 600;
}

.list-controls {
  display: flex;
  gap: 10px;
  align-items: center;
  flex-wrap: wrap; /* Allow controls to wrap */
}

/* Search Input Wrapper */
.search-input-wrapper {
  position: relative;
  flex-grow: 1; /* Allow search input to take more space */
  max-width: 250px; /* Limit max width */
  min-width: 150px;
}

.search-input {
  width: 100%; /* Fill parent wrapper */
  padding: 10px 15px 10px 40px; /* Adjusted padding for icon */
  border: 1px solid #555;
  border-radius: 8px;
  background: #333;
  color: #e0e0e0;
  font-size: 1rem;
  box-sizing: border-box; /* Important for padding/width calculation */
  transition: border-color 0.3s ease;
}

.light-theme .search-input {
  background: #f9f9f9;
  color: #333;
  border: 1px solid #ddd;
}

.search-input::placeholder {
  color: #999;
}

.search-input:focus {
  outline: none;
  border-color: #ff8c42;
  box-shadow: 0 0 0 3px rgba(255, 140, 66, 0.2);
}

.search-icon {
  position: absolute;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
  width: 20px;
  height: 20px;
  color: #ff8c42; /* Changed to orange */
  transition: color 0.3s ease;
}

.light-theme .search-icon {
  color: #ff8c42; /* Changed to orange */
}

.search-input-wrapper:focus-within .search-icon {
  color: #e07b3a; /* Slightly darker orange on focus, optional */
}

/* Category and Icons Wrapper */
.category-and-icons {
  display: flex;
  gap: 10px;
  align-items: center;
  flex-grow: 1; /* Allows it to take available space */
  max-width: 350px; /* Adjust max-width as needed */
  min-width: 200px;
}

.category-filter-select {
  flex-grow: 1; /* Allow category filter to take more space */
  min-width: 120px;
}

.btn-icon {
  background: none;
  border: 1px solid #555;
  color: #ff8c42; /* Icon color */
  width: 40px;
  height: 40px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background-color 0.3s ease, border-color 0.3s ease;
  flex-shrink: 0; /* Prevent icons from shrinking */
}

.light-theme .btn-icon {
  border: 1px solid #ddd;
  color: #ff8c42;
}

.btn-icon:hover {
  background: rgba(255, 140, 66, 0.1);
  border-color: #ff8c42;
}

.btn-icon .icon {
  width: 20px; /* Size for SVG icon */
  height: 20px;
  stroke: currentColor; /* Inherit color from button */
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
  fill: none; /* Ensure no fill by default */
}

.products-table-container {
  overflow-x: auto;
  margin-bottom: 20px;
}

.products-table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0 8px; /* Space between rows */
  margin-top: -8px; /* Compensate for top spacing */
}

.products-table thead th {
  background: #2a2a2a;
  color: #ff8c42;
  padding: 15px 20px;
  text-align: left;
  font-weight: 600;
  font-size: 0.95rem;
  text-transform: uppercase;
}

.light-theme .products-table thead th {
  background: #e9ecef;
  color: #ff8c42;
}

.products-table tbody tr {
  background: #1a1a1a;
  border-radius: 8px;
  transition: background-color 0.3s ease, transform 0.2s ease;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2);
}

.light-theme .products-table tbody tr {
  background: #fff;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);
}

.products-table tbody tr:hover {
  background: #2a2a2a;
  transform: translateY(-2px);
}

.light-theme .products-table tbody tr:hover {
  background: #f0f0f0;
}

.products-table td {
  padding: 15px 20px;
  color: #e0e0e0;
  font-size: 0.9rem;
  vertical-align: middle;
}

.light-theme .products-table td {
  color: #444;
}

.products-table tbody tr td:first-child {
  border-top-left-radius: 8px;
  border-bottom-left-radius: 8px;
}

.products-table tbody tr td:last-child {
  border-top-right-radius: 8px;
  border-bottom-right-radius: 8px;
}

.product-name-cell {
  display: flex;
  align-items: center;
  gap: 12px;
  font-weight: 600;
  color: #fff;
}

.light-theme .product-name-cell {
  color: #333;
}

.product-thumb {
  width: 40px;
  height: 40px;
  border-radius: 6px;
  object-fit: cover;
  border: 1px solid #444;
}

.light-theme .product-thumb {
  border: 1px solid #ddd;
}

.action-buttons {
  display: flex;
  gap: 8px;
}

.action-button {
  padding: 8px 12px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.85rem;
  font-weight: 500;
  transition: background-color 0.3s ease;
}

.action-button.edit {
  background: #4caf50; /* Green */
  color: #fff;
}

.action-button.delete {
  background: #f44336; /* Red */
  color: #fff;
}

.action-button.view {
  background: #2196f3; /* Blue */
  color: #fff;
}

.action-button:hover {
  filter: brightness(110%);
}

.no-products-message {
  text-align: center;
  padding: 40px;
  font-style: italic;
  color: #999;
  font-size: 1.1rem;
}

/* Pagination */
.pagination-controls {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 20px;
  margin-top: 30px;
}

.pagination-controls button {
  background: #ff8c42;
  color: #fff;
  border: none;
  padding: 10px 18px;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  transition: background-color 0.3s ease, transform 0.2s ease;
}

.pagination-controls button:disabled {
  background: #555;
  cursor: not-allowed;
  transform: none;
}

.pagination-controls button:hover:not(:disabled) {
  background: #e07b3a;
  transform: translateY(-2px);
}

.pagination-controls span {
  font-size: 1rem;
  color: #e0e0e0;
}

.light-theme .pagination-controls span {
  color: #333;
}

/* Modal */
.modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
  backdrop-filter: blur(5px);
}

.modal-content {
  background: #1a1a1a;
  padding: 30px;
  border-radius: 15px;
  max-width: 550px;
  width: 90%;
  text-align: center;
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.6);
  animation: zoomIn 0.3s ease-out;
}

.light-theme .modal-content {
  background: #fff;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.2);
}

.modal-image {
  width: 200px;
  height: 200px;
  border-radius: 10px;
  margin-bottom: 25px;
  object-fit: cover;
  border: 2px solid #ff8c42;
}

.modal-content h3 {
  font-size: 2.2rem;
  color: #ff8c42;
  margin-bottom: 15px;
}

.modal-content p {
  font-size: 1.1rem;
  color: #e0e0e0;
  margin: 10px 0;
  line-height: 1.6;
}

.light-theme .modal-content p {
  color: #444;
}

.modal-content p strong {
  color: #fff;
}

.light-theme .modal-content p strong {
  color: #333;
}

.close-button {
  background: #ff8c42;
  color: #fff;
  border: none;
  padding: 12px 25px;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.3s ease, transform 0.2s ease;
  margin-top: 30px;
  font-size: 1rem;
  font-weight: 600;
}

.close-button:hover {
  background: #e07b3a;
  transform: translateY(-2px);
}

/* Animations */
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

@keyframes zoomIn {
  from {
    opacity: 0;
    transform: scale(0.9);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

/* Media Queries */
@media (max-width: 992px) {
  .form-row {
    flex-direction: column;
  }
  .form-column {
    width: 100%;
  }
  .image-upload-area {
    min-height: 200px;
  }
  .list-controls {
    flex-direction: column;
    align-items: stretch; /* Stretch items to full width */
  }
  .search-input-wrapper, /* Apply to wrapper */
  .category-and-icons {
    /* Apply to new wrapper */
    max-width: 100%; /* Take full width */
    width: 100%;
  }
  .btn-icon {
    width: 100%; /* Make icon buttons full width */
  }
}

@media (max-width: 768px) {
  .products-container {
    padding: 15px;
  }
  .products-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 15px;
  }
  .products-header h1 {
    font-size: 2.2rem;
  }
  .card-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 15px;
  }
  .list-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 15px;
  }
  .list-controls {
    width: 100%;
    flex-wrap: wrap;
  }
  .search-input-wrapper,
  .category-and-icons {
    /* Ensure this wrapper also adapts */
    flex-grow: 1;
  }
  .products-table th,
  .products-table td {
    padding: 10px 15px;
    font-size: 0.85rem;
  }
  .products-table th:nth-child(4), /* Volume column */
  .products-table td:nth-child(4) {
    display: none; /* Hide volume column on small screens */
  }
  .product-name-cell {
    flex-direction: column;
    align-items: flex-start;
    gap: 5px;
  }
  .product-thumb {
    width: 35px;
    height: 35px;
  }
  /* On smaller screens, allow category and icons to wrap to a new line if necessary */
  .category-and-icons {
    flex-wrap: wrap;
    justify-content: flex-start; /* Align items to the start */
  }
  .category-filter-select {
    width: 100%; /* Make dropdown full width when wrapped */
  }
  .category-and-icons .btn-icon {
    width: auto; /* Allow buttons to be natural width or small fixed width */
    flex-grow: 1; /* Allow them to grow if needed */
    max-width: unset; /* Remove max-width restriction */
  }
}

@media (max-width: 480px) {
  .products-container {
    padding: 10px;
  }
  .products-header h1 {
    font-size: 1.8rem;
  }
  .theme-toggle {
    padding: 8px 15px;
    font-size: 0.85rem;
  }
  .form-card,
  .product-list-section,
  .modal-content {
    padding: 20px;
  }
  .card-header h3,
  .list-header h3 {
    font-size: 1.6rem;
  }
  .btn-primary,
  .btn-secondary,
  .action-button,
  .close-button,
  .pagination-controls button {
    padding: 8px 12px;
    font-size: 0.85rem;
  }
  .modal-image {
    width: 150px;
    height: 150px;
  }
  .modal-content p {
    font-size: 1rem;
  }
  .form-group.product-name-group input {
    font-size: 1.4rem;
  }
}
</style>
