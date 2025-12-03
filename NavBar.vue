<template>
  <nav class="navbar">
    <h2>Review Site</h2>
    <div class="links">
      <router-link to="/">Home</router-link>
      <router-link to="/reviews">Reviews</router-link>
    </div>
  </nav>
</template>

<style>
.navbar {
  display: flex;
  justify-content: space-between;
  padding: 15px;
  background: black;
  color: white;
}
.navbar a {
  color: white;
  margin-left: 15px;
}
</style>
