import Vue from 'vue';
import VueRouter from 'vue-router';

import FAQ from "@/views/FAQ.vue";
import BoutiquePage from "@/views/Boutique/BoutiquePage.vue";
import Accueil from "@/views/Accueil.vue";
import LoginView from "@/views/AuthView.vue";
import AccountHome from "@/views/AccountHome.vue";
import UserProfile from "@/views/UserProfile.vue";
import inscriptionPresta from "@/views/inscriptionPrestataire.vue";
import AddGoodies from "@/views/GoodiesForm.vue";

Vue.use(VueRouter);

const routes = [
    // Redirections
    { path: '/', redirect: '/Accueil' },

    // Pages principales
    { path: '/Accueil', name: 'Accueil', component: Accueil },
    { path: '/FAQ', name: 'FAQ', component: FAQ },
    { path: '/about', name: 'about', component: () => import('@/views/AboutView.vue') },

    // Prestataires
    { path: '/Provider', name: 'Provider', component: () => import('@/views/ProviderView.vue') },
    { path: '/provider/:id', name: 'PublicProviderView', component: () => import('@/views/PublicProviderView.vue') },

    // Profil & Authentification
    {
        path: '/account',
        component: AccountHome,
        children: [
            { path: 'login', name: 'Login', component: LoginView },
            { path: 'profile', name: 'Profile', component: UserProfile },
        ]
    },

    // Activités
    {
        path: '/Activites',
        name: 'activities',
        component: () => import('@/views/ActivitiesView.vue'),
        children: [
            { path: 'repas', name: 'activity-meal', component: () => import('@/views/ActiviteRepas.vue') },
            { path: 'course-tracteur', name: 'activity-tractor-race', component: () => import('@/views/ActiviteCourseTracteur.vue') },
            { path: 'concours', name: 'activity-contests', component: () => import('@/views/ActiviteConcours.vue') },
        ]
    },

    // Inscription et gestion
    { path: '/InscriptionDefiler', name: 'InscriptionDefiler', component: () => import('@/views/InscriptionDefiler.vue') },
    { path: '/InscriptionPrestataire', name: 'InscriptionPrestataire', component: inscriptionPresta },

    // Boutique & Panier
    { path: '/Boutique', name: 'BoutiquePage', component: BoutiquePage },
    { path: '/Panier', name: 'Panier', component: () => import('@/views/PanierView.vue') },
    { path: '/commande', name: 'OrderForm', component: () => import('@/views/OrderForm.vue') },

    // Cartographie
    { path: '/Map', name: 'Map', component: () => import('@/views/MapVue.vue') },
    { path: '/adminMap', name: 'AdminMap', component: () => import('@/views/MapAdminGestion.vue') },

    // Goodies
    { path: '/goodies', component: AddGoodies },
    { path: '/goodie/edit/:id', name: 'EditGoodie', component: () => import('@/views/Boutique/GoodiesForm.vue') },
    { path: '/goodie/add', name: 'AddGoodie', component: () => import('@/views/Boutique/GoodiesForm.vue') },

    // Admin et autres pages sécurisées
    { path: "/admin/newsletter", name: "AdminNewsletter", component: () => import("@/components/AdminNewsletter.vue"), meta: { requiresAuth: true, adminOnly: true } }
];

const router = new VueRouter({
    mode: 'history',
    base: process.env.BASE_URL,
    routes
import Vue from 'vue';
import VueRouter from 'vue-router';

});

export default router;
