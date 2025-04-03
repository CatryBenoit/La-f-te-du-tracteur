import Vue from 'vue';
import VueRouter from 'vue-router';
import Accueil from '@/views/Accueil.vue';
import FAQ from '@/views/FAQ.vue';
import BoutiquePage from '@/views/Boutique/BoutiquePage.vue';
import LoginView from '@/views/AuthView.vue';
import AccountHome from '@/views/AccountHome.vue';
import UserProfile from '@/views/UserProfile.vue';
import InscriptionPresta from '@/views/inscriptionPrestataire.vue';

Vue.use(VueRouter);

const routes = [
    { path: '/', redirect: '/Accueil' },
    { path: '/Accueil', name: 'Accueil', component: Accueil },
    { path: '/about', name: 'about', component: () => import('@/views/AboutView.vue') },
    { path: '/FAQ', name: 'FAQ', component: FAQ },
    { path: '/Boutique', name: 'BoutiquePage', component: BoutiquePage },
    { path: '/Panier', name: 'Panier', component: () => import('@/views/PanierView.vue') },
    { path: '/commande', name: 'OrderForm', component: () => import('@/views/OrderForm.vue') },
    { path: '/InscriptionPrestataire', name: 'InscriptionPrestataire', component: InscriptionPresta },
    { path: '/InscriptionDefiler', name: 'InscriptionDefiler', component: () => import('@/views/InscriptionDefiler.vue') },

    // Routes Account & Auth
    {
        path: '/account',
        component: AccountHome,
        children: [
            { path: 'login', name: 'Login', component: LoginView },
            { path: 'profile', name: 'Profile', component: UserProfile },
        ]
    },

    // Routes Provider
    { path: '/Provider', name: 'Provider', component: () => import('@/views/ProviderView.vue') },
    { path: '/provider/:id', name: 'PublicProviderView', component: () => import('@/views/PublicProviderView.vue') },

    // Routes Activités
    {
        path: '/activities',
        name: 'activities',
        component: () => import('@/views/ProvidersCardsView.vue'),
        children: [
            { path: 'repas', name: 'activity-meal', component: () => import('@/views/ActiviteRepas.vue') },
            { path: 'course-tracteur', name: 'activity-tractor-race', component: () => import('@/views/ActiviteCourseTracteur.vue') },
            { path: 'concours', name: 'activity-contests', component: () => import('@/views/ActiviteConcours.vue') },
        ]
    },

    // Routes Goodies
    { path: '/goodie/edit/:id', name: 'EditGoodie', component: () => import('@/views/Boutique/GoodiesForm.vue') },
    { path: '/goodie/add', name: 'AddGoodie', component: () => import('@/views/Boutique/GoodiesForm.vue') },

    // Routes Map
    { path: '/Map', name: 'Map', component: () => import('@/views/MapVue.vue') },
    { path: '/adminMap', name: 'AdminMap', component: () => import('@/views/MapAdminGestion.vue') },

    // Routes Admin
    {
        path: '/admin/newsletter',
        name: 'AdminNewsletter',
        component: () => import('@/components/AdminNewsletter.vue'),
        meta: { requiresAuth: true, adminOnly: true }
    },
    {
        path: '/admin/faq',
        name: 'AdminFAQ',
        component: () => import('@/components/AdminFAQ.vue'),
        meta: { requiresAuth: true, adminOnly: true }
    }
];

const router = new VueRouter({
    mode: 'history',
    base: process.env.BASE_URL,
    routes
});

export default router;
