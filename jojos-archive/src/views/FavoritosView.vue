
<template>
  <main class="favoritos-page">

    <!-- Cabeçalho -->
    <header class="favoritos-header">

      <h1>MEUS <span>FAVORITOS</span></h1>

      <p>
        Seus personagens favoritos reunidos em um só lugar.
      </p>

      <div class="contador">
        <span>♥</span>
        {{ favoritosStore.favoritos.length }}
        {{ favoritosStore.favoritos.length === 1 ? 'favorito' : 'favoritos' }}
      </div>
    </header>

    <!-- Quando não existem favoritos -->
    <section
      v-if="favoritosStore.favoritos.length === 0"
      class="vazio"
    >
      <div class="coracao-vazio">♡</div>

      <h2>Nenhum favorito por enquanto...</h2>

      <p>
        Parece que sua aventura ainda não começou!
        Visite a página de personagens e escolha seus favoritos.
      </p>

      <RouterLink to="/personagens" class="botao-explorar">
        Explorar personagens →
      </RouterLink>
    </section>

    <!-- Lista de favoritos -->
    <TransitionGroup
      v-else
      name="card"
      tag="section"
      class="favoritos-grid"
    >
      <article
        v-for="personagem in favoritosStore.favoritos"
        :key="personagem.id"
        class="favorito-card"
      >

        <div class="imagem-container">
          <img
            :src="personagem.imagem"
            :alt="personagem.nome"
          />

          <span class="parte-tag">
            {{ personagem.parte }}
          </span>
        </div>

        <div class="card-info">
          <span class="card-legenda">PERSONAGEM FAVORITO</span>

          <h2>{{ personagem.nome }}</h2>

          <div class="card-footer">
            <span class="status">
              <span class="status-bolinha"></span>
              SALVO NA COLEÇÃO
            </span>

            <button
              class="botao-remover"
              @click="favoritosStore.removerFavorito(personagem.id)"
              title="Remover dos favoritos"
              aria-label="Remover dos favoritos"
            >
              ♥
            </button>
          </div>
        </div>

      </article>
    </TransitionGroup>

    <!-- Rodapé -->
    <footer class="favoritos-footer">
      <span>"I REFUSE" - ROHAN KISHIBE...</span>
      <p>JOJO'S ARCHIVE © 2026</p>
    </footer>

  </main>
</template>

<script>
import { useFavoritosStore } from '@/stores/useFavoritosStore'
import '@/assets/css/FavoritosView.css'
export default {
  name: 'FavoritosView',

  setup() {
    const favoritosStore = useFavoritosStore()

    return {
      favoritosStore
    }
  }
}
</script>