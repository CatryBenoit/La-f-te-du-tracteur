import Vue from 'vue'
import VueRouter from 'vue-router'
import HomeView from '../views/HomeView.vue'
import FAQ from "../views/FAQ.vue";
import BoutiquePage from "@/components/BoutiquePage.vue";
import Accueil from "@/components/Accueil.vue";

Vue.use(VueRouter)

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/about',
    name: 'about',
    // route level code-splitting
    // this generates a separate chunk (about.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component: () => import(/* webpackChunkName: "about" */ '../views/AboutView.vue')
  },
  {
    path: '/FAQ',
    name: 'FAQ',
    component: FAQ
  },
  {
    path: '/Boutique',
    name: 'BoutiquePage',
    component: BoutiquePage
  },
  {
    path: '/Accueil',
    name: 'Accueil',
    component: Accueil
  },

  // =================== Routes des activités ====================
  {
    path: '/Activites',
    name: 'activities',
    component: () => import('../views/ActivitiesView.vue'),
    children: [
      {
        path: 'repas',
        name: 'activite-repas',
        component: () => import('../views/ActiviteRepas.vue'), // Page pour réserver un repas
      },
      {
        path: 'course-tracteur',
        name: 'activite-course"tracteur',
        component: () => import('../views/ActiviteCourseTracteur.vue'), // Page pour inscrire un enfant
      },
      {
        path: 'concours',
        name: 'activite-concours',
        component: () => import('../views/ActiviteConcours'), // Page pour participer aux concours
      }
    ]
  }

]

const router = new VueRouter({
  mode: 'history',
  base: process.env.BASE_URL,
  routes
})

export default router
