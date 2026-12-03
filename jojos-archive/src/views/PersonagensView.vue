<script>
import { usePersonagensStore, usePersonagensStore } from '@/stores/usePersonagensStore'
import { useFavoritosStore } from '@/stores/useFavoritosStore'
import CharactherCard from '@/components/CharactherCard.vue'

export default {
    name: 'PersonagensView',

    components: {
        CharactherCard
    },
    setup() {
        const PersonagensStore = usePersonagensStore()
        const FavoritosStore = useFavoritosStore()

        const favoritar = (personagem) => {
            FavoritosStore.adicionarFavorito(personagem)
        }
        
        return {
            personagens: PersonagensStore.personagens,
            favoritar
        }
    }
}
</script>

<template>
    <article>
        <h2>Personagens</h2>
        
        <div class="personagens-lista">
            <CharactherCard
                v-for="personagem in personagens"
                :key="personagem.id"
                :nome="personagem.nome"
                :parte="personagem.parte"
                :imagem="personagem.imagem"
                @favoritar="favoritar(personagem)"
            />
        </div>
    </article>
</template>