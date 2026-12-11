<template>
  <main class="partes-container">

    <section class="titulo-pagina">

      <h1>EXPLORE AS PARTES DE JOJO'S</h1>
    </section>

    <section class="partes-lista">

      <article
        v-for="parte in partes"
        :key="parte.id"
        :class="['parte-card', parte.classe]"
      >

        <div class="parte-imagem">
          <img
            :src="parte.imagem"
            :alt="parte.titulo"
          />

          <span class="numero">
            {{ parte.numero }}
          </span>
        </div>

        <div class="parte-info">

          <span class="subtitulo">
            {{ parte.nome }}
          </span>

          <h2>{{ parte.titulo }}</h2>

          <p class="protagonista">
            Protagonista: {{ parte.protagonista }}
          </p>

          <p class="descricao">
            {{ parte.descricao }}
          </p>

          <div class="tecnica">
            {{ parte.tecnica }}
          </div>

        </div>

      </article>

    </section>

  </main>
  <!-- RODAPÉ -->
    <footer class="characters-footer">
      <p>JOJO'S ARCHIVE © 2026</p>
      <p>Projeto desenvolvido para fins acadêmicos. Te amamos Hirohiko Araki.</p>
    </footer>
</template>

<script>
import '@/assets/css/PartesView.css'

export default {
  name: 'PartesView',

  data() {
    return {
      partes: [
        {
          id: 1,
          numero: '01',
          nome: 'PHANTOM BLOOD',
          titulo: 'O Início da Jornada',
          protagonista: 'Jonathan Joestar',
          descricao:
        'A história começa com Jonathan Joestar enfrentando seu irmão adotivo, Dio Brando, em uma batalha épica que define o destino da família Joestar.',
          tecnica: 'HAMON',
          imagem: '/imagens/partes/phantom_blood.jpg',
          classe: 'parte1'
        },
        {
          id: 2,
          numero: '02',
          nome: 'BATTLE TENDENCY',
          titulo: 'A Batalha Continua',
          protagonista: 'Joseph Joestar',
          descricao:
            'Joseph enfrenta os misteriosos Homens do Pilar em uma aventura cheia de ação, estratégia e descobertas.',
          tecnica: 'HAMON',
          imagem: '/imagens/partes/battle tendency.jpg',
          classe: 'parte2'
        },

        {
          id: 3,
          numero: '04',
          nome: 'DIAMOND IS UNBREAKABLE',
          titulo: 'O Mistério de Morioh',
          protagonista: 'Josuke Higashikata',
          descricao:
            'Na cidade de Morioh, Josuke e seus amigos enfrentam acontecimentos estranhos e usuários de Stand.',
          tecnica: 'STANDS',
          imagem: '/imagens/partes/diamondis.jpg',
          classe: 'parte4'
        },

        {
          id: 4,
          numero: '05',
          nome: 'GOLDEN WIND',
          titulo: 'O Sonho de Giorno',
          protagonista: 'Giorno Giovanna',
          descricao:
            'Giorno entra para a organização Passione e busca transformar o mundo do crime na Itália.',
          tecnica: 'STANDS',
          imagem: '/imagens/partes/golduen.jpg',
          classe: 'parte5'
        },
        {
          id: 5,
          numero: '06',
          nome: 'STONE OCEAN',
          titulo: 'O Oceano de Pedra',
          protagonista: 'Jolyne Cujoh',
          descricao:
            'Jolyne enfrenta desafios após ser presa e lutar por sua liberdade, enfrentando um padre.',
          tecnica: 'STANDS',
          imagem: '/imagens/partes/stone_ocean.jpg',
          classe: 'parte6'
        },

        {
          id: 6,
          numero: '07',
          nome: 'STEEL BALL RUN',
          titulo: 'A Grande Corrida',
          protagonista: 'Johnny Joestar',
          descricao:
            'Uma corrida atravessa os Estados Unidos e reúne competidores em uma jornada cheia de mistérios.',
          tecnica: 'SPIN & STANDS',
          imagem: '/imagens/partes/balls.jpg',
          classe: 'parte7'
        }
      ]
    }
  }
}

</script>
