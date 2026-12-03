import { defineStore } from 'pinia'

export const useFavoritosStore = defineStore('favoritos', {
  state: () => ({
    favoritos: JSON.parse(
      localStorage.getItem('jojos-favoritos') || '[]'
    )
  }),

  actions: {

    // Personagens adicionados como favoritos
    adicionarFavorito(personagem) {
      const existe = this.favoritos.some(
        item => item.id === personagem.id
      )

      if (!existe) {
        this.favoritos.push(personagem)
        this.salvarFavoritos()
      }
    },

    // Remover personagem dos favoritos
    removerFavorito(id) {
      this.favoritos = this.favoritos.filter(
        item => item.id !== id
      )

      this.salvarFavoritos()
    },

    // Salvar no navegador
    salvarFavoritos() {
      localStorage.setItem(
        'jojos-favoritos',
        JSON.stringify(this.favoritos)
      )
    }

  }
})
