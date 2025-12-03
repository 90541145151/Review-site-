<template>
  <div class="container" v-if="review">
    <h1>{{ review.title }}</h1>
    <p>{{ review.content }}</p>
  </div>
</template>

<script>
export default {
  data() {
    return {
      review: null
    };
  },
  mounted() {
    const id = this.$route.params.id;

    fetch("http://localhost:1337/api/reviews/" + id)
      .then(res => res.json())
      .then(data => {
        this.review = {
          title: data.data.attributes.title,
          content: data.data.attributes.content
        };
      });
  }
};
</script>
