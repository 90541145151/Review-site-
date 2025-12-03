<template>
  <div class="container">
    <h1>Welcome to Our Review Site</h1>
    <p>Browse the latest reviews on movies, games, books, and more!</p>

    <router-link to="/reviews">
      <button>View All Reviews</button>
    </router-link>
  </div>
</template>

<style>
button {
  padding: 10px 20px;
  background: #0077cc;
  color: white;
  border: none;
  border-radius: 5px;
}
</style>
