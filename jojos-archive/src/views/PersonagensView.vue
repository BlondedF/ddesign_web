import { usePersonagensStore } = 

<template>
  <section class="characters-page">

    <!-- TÍTULO -->
    <div class="page-heading">
      <h1>PERSONAGENS</h1>
      <p class="description">
        Conheça os protagonistas e personagens
        das suas aventuras favoritas.
      </p>
    </div>

    <!-- FILTROS -->
    <div class="filters">
      <h2>FILTRAR POR PARTE</h2>

      <div class="filter-buttons">
        <button
          v-for="parte in partes"
          :key="parte"
          :class="{ active: filtro === parte }"
          @click="filtro = parte"
        >
          {{ parte }}
        </button>
      </div>
    </div>

    <!-- CONTADOR -->
    <div class="results-heading">
      <h2>GALERIA DE PERSONAGENS</h2>
      <span>{{ personagensFiltrados.length }} encontrados</span>
    </div>

    <!-- CARDS -->
    <div class="characters-grid">

      <article
        v-for="personagem in personagensFiltrados"
        :key="personagem.id"
        class="character-card"
      >

        <div class="character-image">
          <img
            :src="personagem.imagem"
            :alt="personagem.nome"
          />

          <span class="part-tag">
            {{ personagem.parte }}
          </span>
        </div>

        <div class="character-info">

          <h3>{{ personagem.nome }}</h3>

          <p>{{ personagem.habilidade }}</p>

          <button
            class="favorite-button"
            :class="{
              favorited: isFavorite(personagem.id)
            }"
            @click="toggleFavorite(personagem)"
          >
            {{ isFavorite(personagem.id)
              ? '♥ Favoritado'
              : '♡ Favoritar'
            }}
          </button>

        </div>

      </article>

    </div>

    <!-- RODAPÉ -->
    <footer class="characters-footer">
      <p>JOJO'S ARCHIVE © 2026</p>
      <p>Projeto desenvolvido para fins acadêmicos. Te amamos Hirohiko Araki.</p>
    </footer>

  </section>
</template>

<script>
import { usePersonagensStore } from '@/stores/usePersonagensStore'
import { useFavoritosStore } from '@/stores/useFavoritosStore'

export default {
  name: 'PersonagensView',

  setup() {
    const personagensStore = usePersonagensStore()
    const favoritosStore = useFavoritosStore()

    return {
      personagensStore,
      favoritosStore
    }
  },

  data() {
    return {
      pesquisa: '',
      filtro: 'TODAS',

      partes: [
        'TODAS',
        'PARTE 1',
        'PARTE 2',
        'PARTE 4',
        'PARTE 5',
        'PARTE 6',
        'PARTE 7'
      ]
    }
  },

    

  computed: {
    personagensFiltrados() {
      return this.personagensStore.personagens.filter(
        personagem => {

        const correspondePesquisa =
          personagem.nome
            .toLowerCase()
            .includes(this.pesquisa.toLowerCase())

        const correspondeParte =
          this.filtro === 'TODAS' ||
          personagem.parte === this.filtro

        return correspondePesquisa && correspondeParte
      })
    }
  },

  methods: {
    isFavorite(id) {
      return this.favoritosStore.favoritos.some(
        item => item.id === id
      )
    },

    toggleFavorite(personagem) {
      if (this.isFavorite(personagem.id)) {
        this.favoritosStore.removerFavorito(personagem.id)
      } else {
        this.favoritosStore.adicionarFavorito(personagem)
      }
    }
  }
}
</script>
