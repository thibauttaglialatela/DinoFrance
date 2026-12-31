import HomePage from '@/pages/HomePage.vue'
import DinoPage from '@/pages/DinoPage.vue'
import { createRouter, createWebHistory } from 'vue-router'
import CollectionPage from '@/pages/CollectionPage.vue'

const DEFAULT_DESCRIPTION =
  'Explorez les collections et gisements de dinosaures en Europe à partir des données PBDB : filtres par pays, périodes géologiques et fiches détaillées.'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: HomePage,
      meta: {
        title: 'Accueil — Collections de dinosaures PBDB',
        description: DEFAULT_DESCRIPTION,
      },
    },
    {
      path: '/gisements',
      component: CollectionPage,
      meta: {
        title: 'Collections européennes — Dinosaures PBDB',
        description:
          'Filtrez les collections de dinosaures par pays européen et consultez leurs intervalles stratigraphiques.',
      },
    },
    {
      path: '/dinosaur-info/:id',
      component: DinoPage,
      props: true,
      meta: {
        title: 'Fiche dinosaure — Dinosaures PBDB',
        description:
          'Consultez la classification, la période géologique et les informations détaillées de ce dinosaure.',
      },
    },
  ],
})

router.afterEach((to) => {
  if (to.meta?.title) {
    document.title = String(to.meta.title)
  }

  const description =
    typeof to.meta?.description === 'string'
      ? to.meta.description
      : DEFAULT_DESCRIPTION

  let metaTag = document.querySelector('meta[name="description"]')

  if (!metaTag) {
    metaTag = document.createElement('meta')
    metaTag.setAttribute('name', 'description')
    document.head.appendChild(metaTag)
  }

  metaTag.setAttribute('content', description)
})

export default router
