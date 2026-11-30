import { createRouter, createWebHistory } from "vue-router";
import HomeView from "@/views/HomeView.vue"
import PartesView from "@/views/PartesView.vue"
import PersonagensView from "@/views/PersonagensView.vue"
import StandsView from "@/views/StandsView.vue"
import FavoritosView from "@/views/FavoritosView.vue"

const routes = [
    {
        path: '/',
        name: 'Home',
        component: HomeView
    },
    {
        path: '/partes',
        name: 'Partes',
        component: PartesView
    },
    {
        path: '/personagens',
        name: 'Personagens',
        component: PersonagensView
    },
    {
        path: '/stands',
        name: 'Stands',
        component: StandsView
    },
    {
        path: '/favoritos',
        name: 'Favoritos',
        component: FavoritosView
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router