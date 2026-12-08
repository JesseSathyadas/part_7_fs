const SERVER_URL = 'http://localhost:3001'

export const resetDatabase = async request => request.post(`${SERVER_URL}/api/testing/reset`)
export const createUser = async (request, user) => (await request.post(`${SERVER_URL}/api/users`, { data: user })).json()
export const apiLogin = async (request, credentials) => (await request.post(`${SERVER_URL}/api/login`, { data: credentials })).json()
export const createBlogViaApi = async (request, token, blog) => (await request.post(`${SERVER_URL}/api/blogs`, {
  data: blog,
  headers: { Authorization: `Bearer ${token}` },
})).json()
export const login = async (page, { username, password }) => {
  await page.getByRole('link', { name: 'login', exact: true }).click()
  const inputs = page.locator('form input')
  await inputs.nth(0).fill(username)
  await inputs.nth(1).fill(password)
  await page.getByRole('button', { name: 'login' }).click()
  await page.getByRole('button', { name: 'logout' }).waitFor()
}
