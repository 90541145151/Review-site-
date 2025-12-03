<template>
  <div class="container">
    <h1>All Reviews</h1>

    <input
      type="text"
      v-model="searchTerm"
      placeholder="Search reviews..."
      class="search"
    />

    <div v-for="review in filteredReviews" :key="review.id" class="review-card">
      <h2>{{ review.title }}</h2>
      <p>{{ review.summary }}</p>

      <router-link :to="'/review/' + review.id">Read More</router-link>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      reviews: [],
      searchTerm: ""
    };
  },
  computed: {
    filteredReviews() {
      return this.reviews.filter(r =>
        r.title.toLowerCase().includes(this.searchTerm.toLowerCase())
      );
    }
  },
  mounted() {
    fetch("http://localhost:1337/api/reviews")
      .then(res => res.json())
      .then(data => {
        this.reviews = data.data.map(item => ({
          id: item.id,
          title: item.attributes.title,
          summary: item.attributes.summary
        }));
      });
  }
};
</script>

<style>
.search {
  width: 100%;
  padding: 10px;
  margin-bottom: 20px;
}
</style>
