<template>
  <div class="wishlist animate">
    <h2>My Wishlist</h2>
    <p>You haven’t saved any products yet.</p>
  </div>
</template>

<script>
export default {
  name: 'WishlistPage',
};
</script>

<style scoped>
.wishlist {
  padding: 30px;
  color: #fff;
}

h2 {
  color: #ff8c42;
  font-size: 2rem;
  margin-bottom: 20px;
}

p {
  font-size: 1.1rem;
  color: #ccc;
}
</style>
