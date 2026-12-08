import axios from 'axios'

const client = axios.create({ baseURL: '/api' })
const setToken = token => {
  if (token) client.defaults.headers.common.Authorization = `Bearer ${token}`
  else delete client.defaults.headers.common.Authorization
}
const getAll = async () => (await client.get('/blogs')).data
const getUsers = async () => (await client.get('/users')).data
const create = async blog => (await client.post('/blogs', blog)).data
const update = async (id, blog) => (await client.put(`/blogs/${id}`, blog)).data
const remove = async id => client.delete(`/blogs/${id}`)
const login = async credentials => (await client.post('/login', credentials)).data
const addComment = async (id, comment) => (await client.post(`/blogs/${id}/comments`, { comment })).data

export default { getAll, getUsers, create, update, remove, login, addComment, setToken }
