import { route } from 'quasar/wrappers'
import { createRouter, createWebHashHistory } from 'vue-router'
import routes from './routes'
import { trenutniKorisnik } from '@/services/auth'

export default route(function () {
  const Router = createRouter({
    scrollBehavior: () => ({ left: 0, top: 0 }),
    routes,
    history: createWebHashHistory(),
  })

  Router.beforeEach(async (to) => {
    if (to.meta.traziPrijavu) {
      const user = await trenutniKorisnik()
      if (!user) return '/prijava'
    }
  })

  return Router
})