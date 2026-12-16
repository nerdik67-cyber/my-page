<template>
  <section class=" container p-5 border bg-light col-4 mt-4">
      <div class="mb-4 d-flex justify-content-between align-items-center">
          <h2>Добавление прайса</h2>
      </div>
      <form class="rounded-3" @submit.prevent="submit">
          <div class="mb-3">
              <label>Категория номера</label>
              <select class="form-select" v-model="categoryId">
                  <option disabled value="">Выбор категории номера</option>
                  <option v-for="c in categories" :key="c.id" :value="c.id">{{ c.name }}</option>
              </select>
          </div>
          <div class="mb-3">
              <label>Сумма</label>
              <input type="text" class="form-control" placeholder="Введите сумму" v-model="value">
          </div>
          <div class="mb-3">
              <label>Дата начала действия</label>
              <input type="date" class="form-control" v-model="startDate">
          </div>

          <div v-if="message" class="alert alert-danger">
              {{ message }}
              <ul class="mb-0">
                  <li v-for="(list, field) in errors" :key="field">{{ field }}: {{ list.join(', ') }}</li>
              </ul>
          </div>

          <button type="submit" class="btn btn-success mt-3">Добавить</button>
      </form>
  </section>
</template>

<script>
import { API, HEADERS, authHeaders, getToken } from '../api.js'

export default {
  name: 'AddPriceView',
  data() {
    return {
      categories: [],
      categoryId: '',
      value: '',
      startDate: '',
      errors: {},
      message: ''
    }
  },
  async mounted() {
    // без входа на эту страницу нельзя
    if (!getToken()) {
      this.$router.push('/login')
      return
    }
    // список категорий для выпадающего списка
    const res = await fetch(API + '/category', { headers: HEADERS })
    const data = await res.json()
    this.categories = data.data
  },
  methods: {
    async submit() {
      this.errors = {}
      this.message = ''
      const res = await fetch(API + '/price', {
        method: 'POST',
        headers: authHeaders(),
        body: JSON.stringify({
          room_category_id: this.categoryId,
          value: this.value,
          start_date: this.startDate
        })
      })
      if (res.ok) {
        this.$router.push('/manage')
      } else {
        const data = await res.json()
        this.message = data.error.message
        this.errors = data.error.errors || {}
      }
    }
  }
}
</script>
