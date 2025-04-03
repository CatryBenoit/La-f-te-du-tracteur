import Vue from 'vue'
import VueRouter from 'vue-router'
import FAQ from "@/views/FAQ.vue";
import BoutiquePage from "@/views/Boutique/BoutiquePage.vue";
import Accueil from "@/views/Accueil.vue";
import LoginView from "@/views/AuthView.vue";
import AccountHome from "@/views/AccountHome.vue";
import UserProfile from "@/views/UserProfile.vue";
import inscriptionPresta from "@/views/inscriptionPrestataire.vue"

Vue.use(VueRouter)

const routes = [{
    path: '/', redirect: '/Accueil',
}, {
    path: '/about', name: 'about', component: () => import('@/views/AboutView.vue')
}, {
    path: '/FAQ', name: 'FAQ', component: FAQ
}, {
    path: '/Accueil', name: 'Accueil', component: Accueil
}, {
    path: '/Provider', name: 'Provider', component: () => import ('@/views/ProviderView.vue')
}, {
    path: '/Profile', name: 'Profile', component: () => import('@/views/UserProfile.vue')
}, {
    path: '/Map', name: 'Map', component: () => import('@/views/MapVue.vue')
}, {
    path: '/Activites', name: 'activities', component: () => import('@/views/ActivitiesView.vue'), children: [{
        path: 'repas', name: 'activity-meal', component: () => import('@/views/ActiviteRepas.vue'), // Page pour réserver un repas
    }, {
        path: 'course-tracteur',
        name: 'activity-tractor-race',
        component: () => import('@/views/ActiviteCourseTracteur.vue'), // Page pour inscrire un enfant
    }, {
        path: 'concours', name: 'activity-contests', component: () => import('@/views/ActiviteConcours.vue'), // Page pour participer aux concours
    }]
}, {
    path: '/account',
    component: AccountHome,
    children: [{path: 'login', name: 'Login', component: LoginView},
        {path: 'profile', name: 'Profile', component: UserProfile},
        /*{path: 'profile/edit', name: 'EditProfile', component: EditProfile},
        {path: 'events', name: 'EventSchedule', component: EventSchedule}*/]
}, {
    path: '/InscriptionDefiler', name: 'InscriptionDefiler', component: () => import ('@/views/InscriptionDefiler.vue')
}, {
    path: '/Activites', name: 'activities', component: () => import('@/views/ActivitiesView.vue'), children: [{
        path: 'repas', name: 'activity-meal', component: () => import('@/views/ActiviteRepas.vue'), // Page pour réserver un repas
    }, {
        path: 'course-tracteur',
        name: 'activity-tractor-race',
        component: () => import('@/views/ActiviteCourseTracteur.vue'), // Page pour inscrire un enfant
    }, {
        path: 'concours', name: 'activity-contests', component: () => import('@/views/ActiviteConcours.vue'), // Page pour participer aux concours
    }]
}, {
    path: '/Panier', name: 'Panier', component: () => import('@/views/PanierView.vue')
}, {
    path: "/commande", name: "OrderForm", component: () => import('@/views/OrderForm.vue')
},{
    path: "/adminMap", name: "AdminMap", component: () => import('../views/MapAdminGestion.vue')
},{
    path: '/provider/:id',
    name: 'PublicProviderView',
    component: () => import('@/views/PublicProviderView.vue'),
},{
    path: '/InscriptionPrestataire', name: 'InscriptionPrestataire', component : inscriptionPresta
}, {
    path: '/goodie/edit/:id', name: 'EditGoodie', component:()=>import('@/views/Boutique/GoodiesForm.vue')
}, {
    path: '/goodie/add', name: 'AddGoodie', component:()=>import('@/views/Boutique/GoodiesForm.vue')
}, {
    path: '/Boutique', name: 'BoutiquePage', component: BoutiquePage,
}, {
    path: "/admin/newsletter",
    name: "AdminNewsletter",
    component: () => import("@/components/AdminNewsletter.vue"), // bien dans components/
    meta: { requiresAuth: true, adminOnly: true },
}, {
    path: "/admin/faq",
    name: "AdminFAQ",
    component: () => import("@/components/AdminFAQ.vue"),
    meta: { requiresAuth: true, adminOnly: true }
}
]

const router = new VueRouter({
    mode: 'history', base: process.env.BASE_URL, routes
})

export default router