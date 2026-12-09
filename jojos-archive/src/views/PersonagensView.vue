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
        'PARTE 6',
        'PARTE 7'
      ],

      personagens: [
        {
          id: 1,
          nome: 'Jonathan Joestar',
          parte: 'PARTE 1',
          habilidade: 'Hamon',
          imagem: '/imagens/jonathan.jpg'
        },
        {
          id: 2,
          nome: 'Joseph Joestar',
          parte: 'PARTE 2',
          habilidade: 'Hamon',
          imagem: '/imagens/joseph.jpg'
        },
        {
          id: 3,
          nome: 'Caesar Zeppeli',
          parte: 'PARTE 2',
          habilidade: 'Hamon',
          imagem: '/imagens/caesar.jpg'
        },
        {
          id: 5,
          nome: ' Robert Speedwagon',
          parte: 'PARTE 1',
          habilidade: 'malandragem e lealdade',
          imagem: '/imagens/speedwagon.jpg'
        },
        {
          id: 4,
          nome: 'Josuke Higashikata',
          parte: 'PARTE 4',
          habilidade: 'Crazy Diamond',
          imagem: '/imagens/josuke.jpg'
        },
        {
          id: 6,
          nome: 'Okuyasu Nijimura',
          parte: 'PARTE 4',
          habilidade: 'The Hand',
          imagem: '/imagens/okuyasu.jpg'
        },
        {
          id: 7,
          nome: 'Rohan Kishibe',
          parte: 'PARTE 4',
          habilidade: 'Heaven\'s Door',
          imagem: '/imagens/rohan_kishibe_chatonildo.jpg'
        },
        {
          id: 8,
          nome: 'Giorno Giovanna',
          parte: 'PARTE 5',
          habilidade: 'Gold Experience',
          imagem: '/imagens/giorno.jpg'
        },
        {
          id: 9,
          nome: 'Bruno Bucciarati',
          parte: 'PARTE 5',
          habilidade: 'Sticky Fingers',
          imagem: '/imagens/bruno.jpg'
        },
        {
          id: 10,
          nome: 'Guido Mista',
          parte: 'PARTE 5',
          habilidade: 'Sex Pistols',
          imagem: '/imagens/mista.jpg'
        },
        {
          id: 11,
          nome: 'Johnny Joestar',
          parte: 'PARTE 7',
          habilidade: 'Tusk',
          imagem: '/imagens/johnny.jpg'
        },
        {
          id: 12,
          nome: 'Gyro Zeppeli',
          parte: 'PARTE 7',
          habilidade: 'Steel Ball',
          imagem: '/imagens/gyro.jpg'
        },
        {
          id: 13,
          nome: 'Dio Brando',
          parte: 'PARTE 1',
          habilidade: 'Vampiro com o poder da máscara de pedra',
          imagem: '/imagens/dio_demonio.jpg'
        },
        {
          id: 14,
          nome: 'Diego Brando',
          parte: 'PARTE 7',
          habilidade: 'Scary Monsters',
          imagem: '/imagens/diego.jpg'
        },
        {
          id: 15,
          nome: 'Jolyne Cujoh',
          parte: 'PARTE 6',
          habilidade: 'Stone Free',
          imagem: '/imagens/jolyne.jpg'
        },
        {
          id: 16,
          nome: 'Ermes Costello',
          parte: 'PARTE 6',
          habilidade: 'Kiss',
          imagem: '/imagens/ermes.jpg'
        },
        {
          id: 17,
          nome: 'F.F',
          parte: 'PARTE 6',
          habilidade: 'FF é seu próprio Stand e Stand User.',
          imagem: '/imagens/f.f.jpg'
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
