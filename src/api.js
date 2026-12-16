// Адрес сервера. Есть интернет - первая строка, локальная сеть - вторая (раскомментировать)
export const HOST = 'https://server.vippo.ru'
//  export const HOST = 'http://10.74.10.10'
export const API = HOST + '/api'

// заголовки для обычных запросов
export const HEADERS = {
  'Content-Type': 'application/json',
  'Accept': 'application/json'
}

// заголовки для запросов, где нужен вход (токен берём из localStorage)
export function authHeaders() {
  return {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    'Authorization': 'Bearer ' + localStorage.getItem('token')
  }
}

export function getToken() {
  return localStorage.getItem('token')
}

export function setToken(token) {
  localStorage.setItem('token', token)
}

export function removeToken() {
  localStorage.removeItem('token')
}

// сервер отдаёт адреса фоток вида http://server/... заменяем на настоящий адрес
export function fixPhoto(url) {
  if (!url) return ''
  return url.replace('http://server/', HOST + '/')
}
