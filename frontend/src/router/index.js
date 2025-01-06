import Vue from 'vue'
import VueRouter from 'vue-router'
import FAQ from "../views/FAQ.vue";
import BoutiquePage from "@/views/BoutiquePage.vue";
import Accueil from "@/views/Accueil.vue";

Vue.use(VueRouter)

const routes = [
    {
        path: '/',
        redirect: '/Accueil',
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
    {
        path: '/Login',
        name: "Login",
        component: () => import( '@/views/LoginView.vue')
    },
    {
        path: '/Provider',
        name: 'Provider',
        component: () => import ('@/views/ProviderView.vue')
    },
    {
        path: '/Profile',
        name: 'Profile',
        component: () => import('@/views/UserProfile.vue')
    },
    {
        path: '/Map',
        name: 'Map',
        component: () => import('@/views/MapVue.vue')
    },
    {
        path: '/InscriptionDefiler',
        name: 'InscriptionDefiler',
        component: () => import ('@/views/InscriptionDefiler.vue')
    },
    {
        path: '/Activites',
        name: 'activities',
        component: () => import('../views/ActivitiesView.vue'),
        children: [
            {
                path: 'repas',
                name: 'activity-meal',
                component: () => import('../views/ActiviteRepas.vue'), // Page pour réserver un repas
            },
            {
                path: 'course-tracteur',
                name: 'activity-tractor-race',
                component: () => import('../views/ActiviteCourseTracteur.vue'), // Page pour inscrire un enfant
            },
            {
                path: 'concours',
                name: 'activity-contests',
                component: () => import('../views/ActiviteConcours.vue'), // Page pour participer aux concours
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
