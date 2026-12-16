# Hotel — SPA-приложение (Vue 3 + Vue Router)

Бронирование номеров в отеле. Работает с API `https://server.vippo.ru/api`.

## Запуск

```
npm install
npm run dev
```

Адрес сервера меняется в `src/api.js` (интернет / локальная сеть).

## Вход

- администратор: `admin` / `admin`
- менеджер: `manager` / `manager`

## Страницы

| Маршрут | Файл | Назначение |
|---|---|---|
| `/` | HomeView | форма выбора дат и количества гостей |
| `/add-booking` | AddBookingView | заявка на бронирование, карточки категорий с ценой |
| `/category/:id` | CategoryView | описание категории номера |
| `/booking/:code?` | BookingView | просмотр заявки, смена статуса (менеджер) |
| `/login` | LoginView | вход |
| `/manage` | ManageView | заявки (менеджер), менеджеры и прайсы (администратор) |
| `/add-manager` | AddManagerView | добавление менеджера |
| `/add-price` | AddPriceView | добавление прайса |

Компоненты: `CategoryCard` (карточка категории), `GuestCard` (карточка гостя).
