<template>
  <section class=" container p-5 border bg-light col-4 mt-4">
      <div class="mb-4 d-flex justify-content-between align-items-center">
          <h2>Добавление менеджера</h2>
      </div>
      <form class="rounded-3" @submit.prevent="submit">
          <div class="mb-3">
              <label>Фамилия</label>
              <input type="text" class="form-control" placeholder="Фамилия" v-model="surname">
          </div>
          <div class="mb-3">
              <label>Имя*</label>
              <input type="text" class="form-control" placeholder="Имя" v-model="name">
          </div>
          <div class="mb-3">
              <label>Отчество</label>
              <input type="text" class="form-control" placeholder="Отчество" v-model="patronymic">
          </div>
          <div class="mb-3">
              <label>Логин*</label>
              <input type="text" class="form-control" placeholder="Логин" v-model="login">
          </div>
          <div class="mb-3">
              <label>Пароль</label>
              <input type="password" class="form-control" placeholder="Пароль" v-model="password">
          </div>
          <div class="mb-3">
              <label>Фото*</label>
              <input type="file" class="form-control" @change="onFile">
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
import { API, getToken } from '../api.js'

export default {
  name: 'AddManagerView',
  data() {
    return {
      surname: '',
      name: '',
      patronymic: '',
      login: '',
      password: '',
      photo: null,
      errors: {},
      message: ''
    }
  },
  mounted() {
    // без входа на эту страницу нельзя
    if (!getToken()) {
      this.$router.push('/login')
    }
  },
  methods: {
    // запоминаем выбранный файл
    onFile(event) {
      this.photo = event.target.files[0]
    },
    async submit() {
      this.errors = {}
      this.message = ''

      // файл можно отправить только через FormData
      const form = new FormData()
      form.append('surname', this.surname)
      form.append('name', this.name)
      form.append('patronymic', this.patronymic)
      form.append('login', this.login)
      form.append('password', this.password)
      if (this.photo) form.append('photo_file', this.photo)

      // Content-Type не указываем - браузер сам поставит нужный для FormData
      const res = await fetch(API + '/user', {
        method: 'POST',
        headers: { 'Accept': 'application/json', 'Authorization': 'Bearer ' + getToken() },
        body: form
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
