<template>
  <div class="container w-75 border bg-light mt-5">
      <section class="p-5">
          <div class="mb-4 d-flex justify-content-between align-items-center">
              <h2>Заявка на бронирование номера</h2>
          </div>
          <form @submit.prevent="submit">
              <div class="row">
                  <div class="col-6 mb-3">

                      <div class="form-outline mb-2">
                          <label class="form-label">Дата заезда*</label>
                          <input type="date" class="form-control" v-model="arrDate" @change="loadPrices">
                      </div>
                  </div>
                  <div class="col-6 mb-3">

                      <div class="form-outline mb-2">
                          <label class="form-label">Дата отъезда*</label>
                          <input type="date" class="form-control" v-model="depDate" @change="loadPrices">
                      </div>
                  </div>
              </div>

              <div class="form-outline mb-4">
                  <div class="row">
                      <div class="col-3" v-for="c in availableCategories" :key="c.id">
                          <CategoryCard :category="c" :selected="categoryId === c.id" @select="categoryId = $event" />
                      </div>
                  </div>
              </div>

              <div class="form-outline mb-4">
                  <div class="card mb-3" v-for="(guest, i) in guests" :key="i">
                      <div class="card-header d-flex justify-content-between bg-secondary bg-opacity-75 text-white">
                          <h5 class="card-title">
                              Данные гостя №{{ i + 1 }}
                          </h5>
                          <button type="button" class="btn-close btn-close-white" aria-label="Close"
                                  :disabled="guests.length === 1" @click="removeGuest(i)"></button>
                      </div>
                      <div class="card-body">
                          <div class="row">
                              <div class="form-outline mb-4 col-4">
                                  <label class="form-label">Фамилия*</label>
                                  <input type="text" class="form-control" v-model="guest.surname">
                              </div>
                              <div class="form-outline mb-4 col-4">
                                  <label class="form-label">Имя*</label>
                                  <input type="text" class="form-control" v-model="guest.name">
                              </div>
                              <div class="form-outline mb-4 col-4">
                                  <label class="form-label">Отчество</label>
                                  <input type="text" class="form-control" v-model="guest.patronymic">
                              </div>
                          </div>
                          <div class="row">
                              <div class="col-6 mb-3">
                                  <div class="form-outline mb-2">
                                      <label class="form-label">Дата рождения*</label>
                                      <input type="date" class="form-control" v-model="guest.birthday">
                                  </div>
                              </div>
                              <div class="col-6 mb-3">
                                  <label class="form-label">Пол*</label>
                                  <div class="d-flex flex-row border p-1">
                                      <div class="form-check mx-2">
                                          <input class="form-check-input" type="radio" :name="'gender' + i"
                                                 :id="'male' + i" value="м" v-model="guest.gender">
                                          <label class="form-check-label" :for="'male' + i">мужской</label>
                                      </div>
                                      <div class="form-check mx-2">
                                          <input class="form-check-input" type="radio" :name="'gender' + i"
                                                 :id="'female' + i" value="ж" v-model="guest.gender">
                                          <label class="form-check-label" :for="'female' + i">женский</label>
                                      </div>
                                  </div>
                              </div>
                          </div>
                          <div class="row">
                              <label class="form-label">Документ, удостоверяющий личность*</label>
                              <div class="input-group mb-3">
                                  <select class="form-select" v-model="guest.document_type_id">
                                      <option disabled value="">Выбор типа документа</option>
                                      <option value="1">Паспорт гражданина РФ</option>
                                  </select>
                                  <input type="text" class="form-control" placeholder="Номер документа"
                                         v-model="guest.document_number">
                              </div>
                          </div>
                      </div>
                  </div>
              </div>

              <div class="d-grid gap-2">
                  <button type="button" class="btn btn-outline-primary small" @click="addGuest">
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor"
                           class="bi bi-person-plus-fill" viewBox="0 0 16 16">
                          <path d="M1 14s-1 0-1-1 1-4 6-4 6 3 6 4-1 1-1 1H1zm5-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"/>
                          <path fill-rule="evenodd"
                                d="M13.5 5a.5.5 0 0 1 .5.5V7h1.5a.5.5 0 0 1 0 1H14v1.5a.5.5 0 0 1-1 0V8h-1.5a.5.5 0 0 1 0-1H13V5.5a.5.5 0 0 1 .5-.5z"/>
                      </svg>
                      Добавить гостя
                  </button>
              </div>

              <div class="row mt-5">
                  <div class="col-6 mb-3">
                      <div class="form-outline mb-2">
                          <label class="form-label">Email</label>
                          <input type="email" class="form-control" v-model="email">
                      </div>
                  </div>
                  <div class="col-6 mb-3">
                      <div class="form-outline mb-2">
                          <label class="form-label">Телефон</label>
                          <input type="text" class="form-control" v-model="phone">
                      </div>
                  </div>
              </div>
              <div class="form-outline mb-4">
                  <label class="form-label">Город</label>
                  <input type="text" class="form-control" v-model="city">
              </div>

              <div v-if="message" class="alert alert-danger">
                  {{ message }}
                  <ul class="mb-0">
                      <li v-for="(list, field) in errors" :key="field">{{ field }}: {{ list.join(', ') }}</li>
                  </ul>
              </div>
              
                <div v-if="created" class="alert alert-success">
                    Заявка создана, ваш код: <b>{{ created.data.code }}</b>
                    <router-link :to="'/booking/' + created.data.code" class="alert-link ms-2">Посмотреть заявку</router-link>
                </div>

              <button type="submit" class="btn btn-success mt-4">Бронировать</button>
          </form>
      </section>
  </div>
</template>

<script>
import { API, HEADERS } from '../api.js'
import CategoryCard from '../components/CategoryCard.vue'

export default {
  name: 'AddBookingView',
  components: { CategoryCard },
  data() {
    return {
      // даты и количество гостей приходят с главной страницы
      arrDate: this.$route.query.arr_date || '',
      depDate: this.$route.query.dep_date || '',
      categories: [],
      categoryId: null,
      guests: [],
      email: '',
      phone: '',
      city: '',
      errors: {},
      message: '',
      created: null
    }
  },
  computed: {
    // показываем только категории, в которые помещаются все гости
    availableCategories() {
      return this.categories.filter(c => c.guests >= this.guests.length)
    }
  },
  async mounted() {
    const count = Number(this.$route.query.guests) || 1
    for (let i = 0; i < count; i++) {
      this.addGuest()
    }
    const res = await fetch(API + '/category', { headers: HEADERS })
    const data = await res.json()
    this.categories = data.data
    this.loadPrices()
  },
  methods: {
    addGuest() {
      this.guests.push({
        surname: '',
        name: '',
        patronymic: '',
        birthday: '',
        gender: 'м',
        document_type_id: '',
        document_number: ''
      })
    },
    removeGuest(i) {
      this.guests.splice(i, 1)
    },
    // считаем стоимость проживания по выбранным датам для каждой категории
    async loadPrices() {
      if (!this.arrDate || !this.depDate) return
      for (const c of this.categories) {
        const res = await fetch(API + '/calculation', {
            method: 'POST',
            headers: HEADERS,
            body: JSON.stringify({
                arr_date: this.arrDate,
                dep_date: this.depDate,
                room_category_id: c.id
            })

        })
        const data = await res.json()
        if (res.ok && data.data && data.data.length > 0) {
          c.price = data.data[0].value
        } else {
          c.price = null
        }
      }
    },
    async submit() {
      this.errors = {}
      this.message = ''
      this.created = null

      // отчество необязательное отправляем только если заполнено
      const guests = []
      for (const g of this.guests) {
        const item = {
          name: g.name,
          surname: g.surname,
          birthday: g.birthday,
          gender: g.gender,
          document_type_id: g.document_type_id,
          document_number: g.document_number
        }
        if (g.patronymic) item.patronymic = g.patronymic
        guests.push(item)
      }

      const res = await fetch(API + '/booking', {
        method: 'POST',
        headers: HEADERS,
        body: JSON.stringify({
          arr_date: this.arrDate,
          dep_date: this.depDate,
          room_category_id: this.categoryId,
          email: this.email,
          phone: this.phone,
          city: this.city,
          guests: guests
        })
      })
      const data = await res.json()
      if (res.ok) {
        this.created = data
      } else {
        this.message = data.error.message
        this.errors = data.error.errors || {}
      }
    }
  }
}
</script>
