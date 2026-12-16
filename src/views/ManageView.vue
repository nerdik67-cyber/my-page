<template>
    <div class="container my-2">

  <div v-if="error" class="alert alert-danger mt-4">{{ error }}</div>
  <div v-if="message" class="alert alert-success mt-4">{{ message }}</div>

  <!-- заявки: доступны менеджеру -->
  <section class="py-5" v-if="bookings">
    <div class="mb-4 d-flex justify-content-between align-items-center">
      <h2>Управление заявками на бронирование</h2>
    </div>
    <table class="table">
      <tr>
        <th>#</th>
        <th>code</th>
        <th>Статус</th>
        <th>Дата заезда</th>
        <th>Дата отъезда</th>
        <th>Категория номера</th>
        <th></th>
      </tr>
      <tr v-for="(b, i) in bookings" :key="b.id">
        <td>{{ i + 1 }}</td>
        <td>{{ b.code }}</td>
        <td>{{ b.status }}</td>
        <td>{{ b.arr_date }}</td>
        <td>{{ b.dep_date }}</td>
        <td>{{ b.room_category }}</td>
        <td>
          <router-link :to="'/booking/' + b.code" class="btn btn-primary btn-sm">Редактировать</router-link>
        </td>
      </tr>
    </table>
  </section>

  <!-- менеджеры: доступны администратору -->
  <template v-if="managers">
    <hr v-if="bookings">
    <section class="py-5">
      <div class="mb-4 d-flex justify-content-between align-items-center">
        <h2>Управление менеджерами</h2>
        <router-link to="/add-manager" class="btn btn-sm btn-success">Добавить менеджера</router-link>
      </div>
      <table class="table">
        <tr>
          <th>#</th>
          <th>ФИО</th>
          <th>login</th>
          <th>Статус</th>
          <th>Фото</th>
          <th></th>
        </tr>
        <tr v-for="(m, i) in managers" :key="m.id">
          <td>{{ i + 1 }}</td>
          <td>{{ m.surname }} {{ m.name }} {{ m.patronymic }}</td>
          <td>{{ m.login }}</td>
          <td>{{ m.status }}</td>
          <td><img :src="photo(m)" class="img-thumbnail" width="100px" alt=""></td>
          <td>
            <a href="#" class="btn btn-danger btn-sm" @click.prevent="dismiss(m)">Уволить</a>
          </td>
        </tr>
      </table>
    </section>
  </template>

  <!-- прайсы: доступны администратору -->
  <template v-if="prices">
    <hr>
    <section class="py-5">
      <div class="mb-4 d-flex justify-content-between align-items-center">
        <h2>Управление прайсами</h2>
        <router-link to="/add-price" class="btn btn-sm btn-success">Добавить прайс</router-link>
      </div>
      <table class="table">
        <tr>
          <th>#</th>
          <th>code</th>
          <th>Категория номера</th>
          <th>Дата начала действия</th>
          <th>Цена за номер в день</th>
        </tr>
        <tr v-for="(p, i) in prices" :key="p.id">
          <td>{{ i + 1 }}</td>
          <td>{{ p.code }}</td>
          <td>{{ p.room_category }}</td>
          <td>{{ p.start_date }}</td>
          <td>
            <form class="d-flex d-inline-flex" @submit.prevent="savePrice(p)">
              <input type="text" class="form-control" v-model="p.value">
              <button type="submit" class="btn btn-primary">Сохранить</button>
            </form>
          </td>
        </tr>
      </table>
    </section>
  </template>

    </div>
</template>


<script>
import { API, authHeaders, getToken, fixPhoto } from '../api.js'

export default {
  name: 'ManageView',
  data() {
    return {
      // null - раздел недоступен для этой роли и на странице не показывается
      bookings: null,
      managers: null,
      prices: null,
      error: '',
      message: ''
    }
  },
  async mounted() {
    // без входа на эту страницу нельзя
    if (!getToken()) {
      this.$router.push('/login')
      return
    }
    // менеджер получит только заявки, администратор - менеджеров и прайсы
    this.bookings = await this.load('/booking')
    this.managers = await this.load('/user')
    this.prices = await this.load('/price')
  },
  methods: {
    // загрузка списка: вернёт массив или null, если доступа нет
    async load(url) {
      const res = await fetch(API + url, { headers: authHeaders() })
      if (!res.ok) return null
      const data = await res.json()
      return data.data
    },
    photo(manager) {
      return fixPhoto(manager.photo_file || manager.photo)
    },
    async dismiss(manager) {
      this.error = ''
      this.message = ''
      const res = await fetch(API + '/user/' + manager.id + '/to-dismiss', { headers: authHeaders() })
      if (res.ok) {
        this.message = 'Менеджер уволен'
        this.managers = await this.load('/user')
      } else {
        this.error = 'Не удалось уволить менеджера'
      }
    },
    async savePrice(price) {
      this.error = ''
      this.message = ''
      const res = await fetch(API + '/price/' + price.id, {
        method: 'PATCH',
        headers: authHeaders(),
        body: JSON.stringify({ value: price.value })
      })
      if (res.ok) {
        this.message = 'Прайс сохранён'
      } else {
        this.error = 'Не удалось сохранить прайс'
      }
    }
  }
}
</script>
