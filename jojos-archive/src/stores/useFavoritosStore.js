
import { defineStore } from 'pinia'
import { ref, watch } from 'vue'

export const useFavoritosStore = defineStore(
  'favoritos',
  () => {

    const STORAGE_KEY = 'jojos_favoritos'

    const carregarFavoritos = () => {
      const dadosSalvos = localStorage.getItem(STORAGE_KEY)

      if (dadosSalvos) {
        try {
          return JSON.parse(dadosSalvos)
        } catch (e) {
          console.error('Erro ao carregar favoritos')
        }
      }

      return []
    }

    const favoritos = ref(carregarFavoritos())

    const adicionarFavorito = (personagem) => {
      const existe = favoritos.value.some(
        item => item.id === personagem.id
      )

      if (!existe) {
        favoritos.value.push(personagem)
      }
    }

    const removerFavorito = (id) => {
      favoritos.value = favoritos.value.filter(
        item => item.id !== id
      )
    }

    watch(
      favoritos,
      (novosFavoritos) => {
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify(novosFavoritos)
        )
      },
      { deep: true }
    )

    return {
      favoritos,
      adicionarFavorito,
      removerFavorito
    }
  }
)
