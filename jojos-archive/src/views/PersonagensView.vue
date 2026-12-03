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

    <!-- MENSAGEM SEM RESULTADOS -->
    <div
      v-if="personagensFiltrados.length === 0"
      class="empty-message"
    >
      <h3>Nenhum personagem encontrado!</h3>
      <p>Tente pesquisar outro nome ou selecionar outra parte.</p>
    </div>

    <!-- RODAPÉ -->
    <footer class="characters-footer">
      <p>JOJO'S ARCHIVE © 2026</p>
      <p>Todo universo JoJo em um só lugar.</p>
    </footer>

  </section>
</template>

<script>
import { useFavoritosStore } from '@/stores/useFavoritosStore'

export default {
  name: 'PersonagensView',

  setup() {
    const favoritosStore = useFavoritosStore()

    return {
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
        'PARTE 7'
      ],

      personagens: [
        {
          id: 1,
          nome: 'Jonathan Joestar',
          parte: 'PARTE 1',
          habilidade: 'Hamon',
          imagem: '/images/jonathan.jpg'
        },
        {
          id: 2,
          nome: 'Joseph Joestar',
          parte: 'PARTE 2',
          habilidade: 'Hamon',
          imagem: '/images/joseph.jpg'
        },
        {
          id: 3,
          nome: 'Caesar Zeppeli',
          parte: 'PARTE 2',
          habilidade: 'Hamon',
          imagem: '/images/caesar.jpg'
        },
        {
          id: 4,
          nome: 'Josuke Higashikata',
          parte: 'PARTE 4',
          habilidade: 'Crazy Diamond',
          imagem: '/images/josuke.jpg'
        },
        {
          id: 5,
          nome: 'Okuyasu Nijimura',
          parte: 'PARTE 4',
          habilidade: 'The Hand',
          imagem: '/images/okuyasu.jpg'
        },
        {
          id: 6,
          nome: 'Rohan Kishibe',
          parte: 'PARTE 4',
          habilidade: 'Heaven\'s Door',
          imagem: '/images/rohan.jpg'
        },
        {
          id: 7,
          nome: 'Giorno Giovanna',
          parte: 'PARTE 5',
          habilidade: 'Gold Experience',
          imagem: '/images/giorno.jpg'
        },
        {
          id: 8,
          nome: 'Bruno Bucciarati',
          parte: 'PARTE 5',
          habilidade: 'Sticky Fingers',
          imagem: '/images/bruno.jpg'
        },
        {
          id: 9,
          nome: 'Guido Mista',
          parte: 'PARTE 5',
          habilidade: 'Sex Pistols',
          imagem: '/images/mista.jpg'
        },
        {
          id: 10,
          nome: 'Johnny Joestar',
          parte: 'PARTE 7',
          habilidade: 'Tusk',
          imagem: '/images/johnny.jpg'
        },
        {
          id: 11,
          nome: 'Gyro Zeppeli',
          parte: 'PARTE 7',
          habilidade: 'Spin',
          imagem: '/images/gyro.jpg'
        }
      ]
    }
  },

  computed: {
    personagensFiltrados() {
      return this.personagens.filter(personagem => {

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
