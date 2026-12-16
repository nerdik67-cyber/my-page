<template>
  <div class="container w-50 border bg-light mt-5">
      <section class="p-5">
          <div class="d-flex justify-content-between">
              <h2>Заявка на бронирование номера</h2>
              <div class="badge bg-primary" v-if="booking"><h2>{{ booking.code }}</h2></div>
          </div>

          <p v-if="!$route.params.code" class="mt-3">Введите код заявки в поиск сверху.</p>
          <div v-if="error" class="alert alert-danger mt-3">{{ error }}</div>

          <div v-if="booking">
              <div class="my-2"><b>Категория номера:</b> {{ booking.room_category }}</div>
              <div class="my-2"><b>Email:</b> {{ booking.email }}</div>
              <div class="my-2"><b>Телефон:</b> {{ booking.phone }}</div>
              <div class="my-2"><b>Город:</b> {{ booking.city }}</div>
              <div class="my-2"><b>Дата заезда:</b> {{ booking.arr_date }}</div>
              <div class="my-2"><b>Дата отъезда:</b> {{ booking.dep_date }}</div>
              <div class="my-2"><b>Статус заявки:</b> {{ statuses[booking.status] || booking.status }}</div>

              <div class="row mt-4">
                  <div class="col-4" v-for="(g, i) in booking.guests" :key="i">
                      <GuestCard :guest="g" :number="i + 1" />
                  </div>
              </div>

              <form v-if="isAuth" @submit.prevent="saveStatus">
                  <label class="form-label"><b>Новый статус заявки: </b></label>
                  <select class="form-select" v-model="statusId">
                      <option disabled value="">Статус заявки</option>
                      <option value="1">Ожидание</option>
                      <option value="2">Согласована</option>
                      <option value="3">Отклонена</option>
                  </select>
                  <div v-if="saveError" class="alert alert-danger mt-3">{{ saveError }}</div>
                  <button type="submit" class="btn btn-success mt-4">Сохранить</button>
              </form>
          </div>
      </section>
  </div>
</template>

<script>
import { API, HEADERS, authHeaders, getToken } from '../api.js'
import GuestCard from '../components/GuestCard.vue'

export default {
  name: 'BookingView',
  components: { GuestCard },
  data() {
    return {
      booking: null,
      error: '',
      statuses: { 1: 'Ожидание', 2: 'Согласована', 3: 'Отклонена' },
      // форму смены статуса видит только вошедший менеджер
      isAuth: !!getToken(),
      statusId: '',
      saveError: ''
    }
  },
  // загружаем заявку по коду из адреса (/booking/:code)
  async mounted() {
    const code = this.$route.params.code
    if (!code) return
    const res = await fetch(API + '/booking/' + code, { headers: HEADERS })
    const data = await res.json()
    if (res.ok) {
      this.booking = data.data
    } else {
      this.error = 'Заявка с таким кодом не найдена'
    }
  },
  methods: {
    async saveStatus() {
      this.saveError = ''
      if (!this.statusId) {
        this.saveError = 'Выберите статус'
        return
      }
      const res = await fetch(API + '/booking/' + this.booking.id, {
        method: 'PATCH',
        headers: authHeaders(),
        body: JSON.stringify({ booking_status_id: this.statusId })
      })
      if (res.ok) {
        this.$router.push('/manage')
      } else {
        this.saveError = 'Не удалось сохранить статус'
      }
    }
  }
}
</script>
