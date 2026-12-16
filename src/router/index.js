import { createRouter, createWebHashHistory } from 'vue-router'

import HomeView from '../views/HomeView.vue'
import LoginView from '../views/LoginView.vue'
import ManageView from '../views/ManageView.vue'
import BookingView from '../views/BookingView.vue'
import CategoryView from '../views/CategoryView.vue'
import AddBookingView from '../views/AddBookingView.vue'
import AddManagerView from '../views/AddManagerView.vue'
import AddPriceView from '../views/AddPriceView.vue'

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/login', name: 'login', component: LoginView },
    { path: '/manage', name: 'manage', component: ManageView },
    { path: '/booking/:code?', name: 'booking', component: BookingView },
    { path: '/category/:id', name: 'category', component: CategoryView },
    { path: '/add-booking', name: 'add-booking', component: AddBookingView },
    { path: '/add-manager', name: 'add-manager', component: AddManagerView },
    { path: '/add-price', name: 'add-price', component: AddPriceView }
  ]
})

export default router
