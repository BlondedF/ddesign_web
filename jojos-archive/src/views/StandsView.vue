<template>
    <section class="characters-page">

        <!-- título -->
        <div class="page-heading">
            <h1>STANDS</h1>
            <p class="description">
                Conheça os Stands e as habilidades
                presentes no universo de JoJo´s 
            </p>
        </div>

        <!-- pesquisa -->
        <div class="search-box">
            <input 
                type="text" 
                v-model="pesquisa" 
                placeholder="Pesquisar Stand ou usuário..."
            />
        </div>

        <!--- filtros -->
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

            <!-- contador -->
            <div class="results-heading">
                <h2>GALERIA DE STANDS</h2>
                <span>{{ standsFiltrados.length }} encontrados</span>
            </div>

            <!-- cards -->
            <div class="characters-grid">

                <article 
                  v-for="stand in standsFiltrados"
                  :key="stand.id"
                  class="character-card"
                >
                  <div class="character-image">
                    <img 
                        :src="stand.imagem" 
                        :alt="stand.nome"
                    />

                    <span class="part-tag">
                        {{ stand.parte }}
                    </span>
                  </div>

                  <div class="character-info">

                    <h3>{{ stand.nome }}</h3>

                    <p>
                        <strong>Usuário:</strong>
                        {{ stand.usuario }}
                    </p>

                    <p>
                        <strong>Habilidade:</strong>
                        {{ stand.habilidade }}
                    </p>

                  </div>

                </article>

            </div>

            <!-- mensagem de não encontrar -->
            <div
                v-if="standsFiltrados.length === 0"
                class="empty-message"
            >
                <h3>Nenhum Stand encontrado!</h3>
                <p>
                    Tente pesquisar outro nome ou selecionar
                    uma parte diferente
                </p>
            </div>

            <!-- rodapé -->
            <footer class="characters-footer">
                <p>JOJO´S ARCHIVE @ 2026</p>
                <p>
                    Projeto desenvolvido para fins acadêmicos.
                    Te amamos Hirohiko Araki.
                </p>
            </footer>

        
    </section>
</template>

<script>
import { useStandsStore } from '@/stores/useStandsStore'

export default {
    name: 'StandsView',

    setup() {
        const standsStore = useStandsStore()

        return {
            standsStore
        }
    },

    data() {
        return {
            pesquisa: '',
            filtro: 'TODAS',

            partes: [
                'TODAS',
                'PARTE 3',
                'PARTE 4',
                'PARTE 5',
                'PARTE 6',
                'PARTE 7'
            ]
        }
    },

    computed: {
        standsFiltrados() {
            return this.standsStore.stands.filter(
                stand => {
                    const correspondePesquisa =
                        stand.nome
                            .toLowerCase()
                            .includes(this.pesquisa.toLowerCase()) ||
                        stand.usuario
                            .toLowerCase()
                            .includes(this.pesquisa.toLowerCase())
                    const correspondeParte = 
                        this.filtro === 'TODAS' ||
                        stand.parte === this.filtro

                    return correspondePesquisa && correspondeParte
                }
            )
        }
    }
}
</script>

<style src="@/assets/css/personagens.css"></style>