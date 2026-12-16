<template>
  <div class="card mb-4">
    <div class="card-header bg-secondary bg-opacity-75 text-white">
      <h5 class="card-title">Гость №{{ number }}</h5>
    </div>
    <div class="card-body">
      <div><b>ФИО: </b>{{ guest.surname }} {{ guest.name }} {{ guest.patronymic }}</div>
      <div><b>Дата рождения: </b>{{ guest.birthday }}</div>
      <div><b>Пол: </b>{{ guest.gender }}</div>
      <div><b>Тип документа: </b>{{ guest.document_type }}</div>
      <div><b>Номер документа: </b>{{ guest.document_number }}</div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'GuestCard',
  props: {
    guest: Object,
    number: Number
  }
}
</script>
