<template>
  <div class="home-page">

    <!-- CABEÇALHO -->
    <header class="header">
      <h1>JOJO'S ARCHIVE</h1>

      <nav>
        <router-link to="/">HOME</router-link>
        <router-link to="/partes">PARTES</router-link>
        <router-link to="/personagens">PERSONAGENS</router-link>
        <router-link to="/stands">STANDS</router-link>
        <router-link to="/favoritos">FAVORITOS</router-link>
      </nav>
    </header>

    <!-- BANNER DE APRESENTAÇÃO -->
    <section class="hero">
      <div class="hero-content">
        <h3>BEM-VINDO(A) AO MUNDO BIZARRO</h3>

        <h2>EXPLORE O UNIVERSO DE JOJO'S!</h2>

        <p>
          Conheça os personagens, descubra os Stands
          e explore cada aventura.
        </p>

        <router-link to="/partes" class="explore-button">
          EXPLORAR →
        </router-link>
      </div>
    </section>

    <!-- IMAGEM PRINCIPAL -->
    <section class="banner">
      <img
        src="/imagens/banner.jpeg"
        alt="Personagens de JoJo's Bizarre Adventure"
      />
    </section>

    <!-- PERSONAGENS EM DESTAQUE -->
    <section class="highlights">

      <h2>DESTAQUES</h2>

      <div class="characters">

        <div class="character">
          <img
            src="/images/joseph.jpg"
            alt="Joseph Joestar"
          />
          <h3>Joseph</h3>
          <p>Battle Tendency</p>
        </div>

        <div class="character">
          <img
            src="/images/giorno.jpg"
            alt="Giorno Giovanna"
          />
          <h3>Giorno</h3>
          <p>Golden Wind</p>
        </div>

        <div class="character">
          <img
            src="/images/josuke.jpg"
            alt="Josuke Higashikata"
          />
          <h3>Josuke</h3>
          <p>Diamond is Unbreakable</p>
        </div>

      </div>

    </section>

    <!-- BOTÃO DE FAVORITOS -->
    <section class="favorites">
      <router-link to="/favoritos">
        DESCUBRA OS FAVORITOS!
      </router-link>
    </section>

  </div>
</template>

<script>
export default {
  name: 'HomeView'
}
</script>
