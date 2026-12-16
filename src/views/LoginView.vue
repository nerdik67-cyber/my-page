<template>
  <div class="d-flex justify-content-center mt-5">
    <section class="p-5 border bg-light col-3">
      <div class="mb-4 d-flex justify-content-between align-items-center">
        <h2>Вход</h2>
      </div>

      <form class="rounded-3" @submit.prevent="signIn">
        <div class="mb-3">
          <label>Логин</label>
          <input type="text" class="form-control" placeholder="Логин" v-model="userLogin">
        </div>
        <div class="mb-3">
          <label>Пароль</label>
          <input type="password" class="form-control" placeholder="Пароль" v-model="userPassword">
        </div>
        <div v-if="error" class="alert alert-danger py-2">{{ error }}</div>
        <button type="submit" class="btn btn-success">Войти</button>
      </form>
    </section>
  </div>
</template>

<script>
import { API, HEADERS, setToken } from '../api.js'

export default {
  name: 'LoginView',
  emits: ['login'],
  data() {
    return {
      userLogin: '',
      userPassword: '',
      error: ''
    }
  },
  methods: {
    async signIn() {
      this.error = ''
      const res = await fetch(API + '/login', {
        method: 'POST',
        headers: HEADERS,
        body: JSON.stringify({
          login: this.userLogin,
          password: this.userPassword
        })
      })
      const data = await res.json()
      if (res.ok) {
        setToken(data.data.user_token)
        this.$emit('login')
        this.$router.push('/manage')
      } else {
        this.error = 'Неверный логин или пароль'
      }
    }
  }
}
</script>
