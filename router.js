import { createRouter, createWebHistory } from "vue-router";
import Home from "./pages/Home.vue";
import Reviews from "./pages/Reviews.vue";
import SingleReview from "./pages/SingleReview.vue";

const routes = [
  { path: "/", component: Home },
  { path: "/reviews", component: Reviews },
  { path: "/review/:id", component: SingleReview }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;
