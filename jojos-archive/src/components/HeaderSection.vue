<template>
  <header class="header">

    <router-link to="/" class="logo">
      JOJO'S ARCHIVE
    </router-link>

    <nav class="navigation">

      <router-link to="/" class="home-button">
        HOME
      </router-link>

      <router-link to="/partes">
        PARTES
      </router-link>

      <router-link to="/personagens">
        PERSONAGENS
      </router-link>

      <router-link to="/stands">
        STANDS
      </router-link>

      <router-link to="/favoritos">
        FAVORITOS
      </router-link>

    </nav>

  </header>
</template>

<script>
export default {
  name: 'HeaderSection'
}
</script>