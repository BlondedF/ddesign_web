<script>
import { useFavoritosStore } from '@/stores/useFavoritosStore'

export default {
    name: 'FavoritosView',

    setup() {
        const FavoritosStore = useFavoritosStore()

        const remover = (id) => {
            FavoritosStore.removerFavorito(id)   
        }

        return {
            favoritos: FavoritosStore.favoritos,
            remover
        }
    }
}
</script>

<template>
    <article>
        <h2>Meus Favoritos</h2>
        
        <div v-if="favoritos.length === 0">
            <p>Você ainda não possui favoritos</p>
        </div>

        <div v-for="personagem in favoritos" :key="personagem.id">
            <h3>{{ personagem.nome }}</h3>
            <p>{{ personagem.parte }}</p>

            <button @click="remover(personagem.id)">
                remover
            </button>
        </div>
    </article>
</template>
