
<template>
  <main class="favoritos-page">

    <!-- Cabeçalho -->
    <header class="favoritos-header">
      <span class="subtitulo">JOJO'S ARCHIVE</span>

      <h1>MEUS <span>FAVORITOS</span></h1>

      <p>
        Seus personagens favoritos reunidos em um só lugar.
      </p>

      <div class="contador">
        <span>♥</span>
        {{ favoritosStore.favoritos.length }}
        {{ favoritosStore.favoritos.length === 1 ? 'favorito salvo' : 'favoritos salvos' }}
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
      <span>YARE YARE DAZE...</span>
      <p>JOJO'S ARCHIVE © 2026</p>
    </footer>

  </main>
</template>

<script>
import { useFavoritosStore } from '@/stores/useFavoritosStore'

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

<style scoped>
.favoritos-page {
  min-height: 100vh;
  padding: 55px 7%;
  background:
    radial-gradient(ellipse at top, #302044 0%, #17111f 45%, #100d16 100%);
  color: white;
}

/* CABEÇALHO */

.favoritos-header {
  text-align: center;
  margin-bottom: 55px;
}

.subtitulo {
  color: #c5a2ff;
  font-size: 12px;
  letter-spacing: 5px;
  font-weight: bold;
}

.favoritos-header h1 {
  font-size: clamp(32px, 5vw, 52px);
  margin: 15px 0;
  font-weight: 900;
  letter-spacing: 2px;
}

.favoritos-header h1 span {
  color: #c5a2ff;
}

.favoritos-header p {
  color: #bdb3c9;
  font-size: 15px;
}

.contador {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  margin-top: 20px;
  padding: 10px 22px;
  border: 1px solid #75529b;
  border-radius: 30px;
  background: #291d38;
  color: #e3d2ff;
  font-size: 14px;
}

.contador span {
  color: #d7a6ff;
  font-size: 18px;
}

/* GRID DE FAVORITOS */

.favoritos-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
  gap: 28px;
  max-width: 1200px;
  margin: auto;
}

/* CARD */

.favorito-card {
  overflow: hidden;
  border: 1px solid #49335e;
  border-radius: 17px;
  background: #21182d;
  transition: 0.3s ease;
  box-shadow: 0 8px 25px #00000030;
}

.favorito-card:hover {
  transform: translateY(-9px);
  border-color: #c5a2ff;
  box-shadow: 0 12px 30px #a56bff30;
}

/* IMAGEM */

.imagem-container {
  height: 280px;
  position: relative;
  overflow: hidden;
  background: #30223f;
}

.imagem-container img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.favorito-card:hover .imagem-container img {
  transform: scale(1.07);
}

.parte-tag {
  position: absolute;
  bottom: 12px;
  left: 12px;
  padding: 7px 12px;
  border-radius: 20px;
  background: #17111fe8;
  color: #d9c2ff;
  font-size: 11px;
  font-weight: bold;
}

/* INFORMAÇÕES */

.card-info {
  padding: 20px;
}

.card-legenda {
  color: #a88bc7;
  font-size: 10px;
  letter-spacing: 2px;
  font-weight: bold;
}

.card-info h2 {
  margin: 10px 0 20px;
  font-size: 21px;
  color: white;
}

.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-top: 1px solid #49335e;
  padding-top: 15px;
}

.status {
  color: #aaa0b8;
  font-size: 9px;
  letter-spacing: 1px;
}

.status-bolinha {
  display: inline-block;
  width: 7px;
  height: 7px;
  margin-right: 5px;
  border-radius: 50%;
  background: #b18aff;
}

/* BOTÃO REMOVER */

.botao-remover {
  width: 38px;
  height: 38px;
  border: 1px solid #77528f;
  border-radius: 50%;
  background: #352342;
  color: #d9a8ff;
  font-size: 19px;
  cursor: pointer;
  transition: 0.3s;
}

.botao-remover:hover {
  background: #a33d72;
  color: white;
  transform: scale(1.12);
}

/* ESTADO VAZIO */

.vazio {
  max-width: 480px;
  margin: 80px auto;
  padding: 45px 30px;
  text-align: center;
  border: 1px solid #49335e;
  border-radius: 20px;
  background: #21182d;
}

.coracao-vazio {
  font-size: 75px;
  color: #a77bd2;
  margin-bottom: 15px;
}

.vazio h2 {
  font-size: 22px;
  margin-bottom: 15px;
}

.vazio p {
  color: #bdb3c9;
  line-height: 1.7;
  font-size: 14px;
}

.botao-explorar {
  display: inline-block;
  margin-top: 22px;
  padding: 12px 22px;
  border-radius: 8px;
  background: #8256b5;
  color: white;
  text-decoration: none;
  font-weight: bold;
  transition: 0.3s;
}

.botao-explorar:hover {
  background: #a477dc;
  transform: translateY(-3px);
}

/* ANIMAÇÕES */

.card-enter-active,
.card-leave-active {
  transition: all 0.35s ease;
}

.card-enter-from,
.card-leave-to {
  opacity: 0;
  transform: translateY(20px) scale(0.95);
}

.card-leave-active {
  position: absolute;
}

/* RODAPÉ */

.favoritos-footer {
  text-align: center;
  margin-top: 90px;
  padding-top: 25px;
  border-top: 1px solid #49335e;
  color: #a88bc7;
  letter-spacing: 3px;
  font-size: 11px;
}

.favoritos-footer p {
  margin-top: 10px;
  color: #766b82;
  letter-spacing: 1px;
}

/* RESPONSIVIDADE */

@media (max-width: 600px) {
  .favoritos-page {
    padding: 35px 5%;
  }

  .favoritos-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
  }

  .imagem-container {
    height: 190px;
  }

  .card-info {
    padding: 12px;
  }

  .card-info h2 {
    font-size: 16px;
  }

  .status {
    font-size: 8px;
  }
}

@media (max-width: 360px) {
  .favoritos-grid {
    grid-template-columns: 1fr;
  }
}
</style>
