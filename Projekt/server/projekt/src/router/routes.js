const routes = [
  {
    path: '/',
    component: () => import('@/layouts/MainLayout.vue'),
    children: [
      { path: '', component: () => import('@/pages/IndexPage.vue') },
      { path: 'prijava', component: () => import('@/pages/prijava_page.vue') },
      { path: 'registracija', component: () => import('@/pages/registracija_page.vue') },
      { path: 'profil', component: () => import('@/pages/profil_page.vue'), meta: { traziPrijavu: true } },
    ],
  },

  {
    path: '/:catchAll(.*)*',
    redirect: '/',
  },
]

export default routes